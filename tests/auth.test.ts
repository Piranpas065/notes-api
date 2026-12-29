import { describe, expect, it } from "vitest";
import request from "supertest";
import { app } from "../src/app.js";
import { prisma } from "../src/lib/prisma.js";

const user = { name: "Anu", email: "a@test.com", password: "correct-password" };

function register(body: object = user) {
  return request(app).post("/api/v1/auth/register").send(body);
}

function login(password = user.password) {
  return request(app).post("/api/v1/auth/login").send({ email: user.email, password });
}

// Returns "refreshToken=..." from the Set-Cookie header
function getRefreshCookie(res: request.Response) {
  const cookies = res.get("Set-Cookie") ?? [];
  const cookie = cookies.find((c) => c.startsWith("refreshToken="));
  if (!cookie) throw new Error("No refreshToken cookie in the response");
  return cookie.split(";")[0]!;
}

describe("POST /auth/register", () => {
  it("creates a user without returning the password", async () => {
    const res = await register();

    expect(res.status).toBe(201);
    expect(res.body.data).toMatchObject({ name: user.name, email: user.email });
    expect(res.body.data).not.toHaveProperty("password");
    expect(res.body.data).not.toHaveProperty("passwordHash");

    const saved = await prisma.user.findUniqueOrThrow({ where: { email: user.email } });
    expect(saved.passwordHash).not.toBe(user.password);
  });

  it("rejects a duplicate email", async () => {
    await register();
    const res = await register();

    expect(res.status).toBe(409);
    expect(await prisma.user.count()).toBe(1);
  });

  it("rejects a bad email", async () => {
    const res = await register({ ...user, email: "not-an-email" });

    expect(res.status).toBe(400);
    expect(res.body.error.details.fieldErrors).toHaveProperty("email");
    expect(await prisma.user.count()).toBe(0);
  });

  it("ignores role ADMIN in the body", async () => {
    const res = await register({ ...user, role: "ADMIN" });

    expect(res.status).toBe(201);
    const saved = await prisma.user.findUniqueOrThrow({ where: { email: user.email } });
    expect(saved.role).toBe("USER");
  });
});

describe("POST /auth/login", () => {
  it("returns an access token and an httpOnly refresh cookie", async () => {
    await register();
    const res = await login();

    expect(res.status).toBe(200);
    expect(res.body.data.accessToken).toEqual(expect.any(String));
    expect(res.get("Set-Cookie")?.[0]).toMatch(/^refreshToken=.+HttpOnly/);
  });

  it("rejects a wrong password", async () => {
    await register();
    const res = await login("wrong-password");

    expect(res.status).toBe(401);
    expect(res.get("Set-Cookie")).toBeUndefined();
  });

  it("gives the same error for an unknown email", async () => {
    await register();
    const wrongPassword = await login("wrong-password");
    const unknownEmail = await request(app)
      .post("/api/v1/auth/login")
      .send({ email: "nobody@test.com", password: user.password });

    expect(unknownEmail.status).toBe(401);
    expect(unknownEmail.body.error.code).toBe(wrongPassword.body.error.code);
    expect(unknownEmail.body.error.message).toBe(wrongPassword.body.error.message);
  });
});

describe("GET /auth/me", () => {
  it("returns the logged-in user", async () => {
    await register();
    const { accessToken } = (await login()).body.data;

    const res = await request(app)
      .get("/api/v1/auth/me")
      .set("Authorization", `Bearer ${accessToken}`);

    expect(res.status).toBe(200);
    expect(res.body.data.email).toBe(user.email);
    expect(res.body.data).not.toHaveProperty("passwordHash");
  });

  it("rejects a request without a token", async () => {
    const res = await request(app).get("/api/v1/auth/me");

    expect(res.status).toBe(401);
  });

  it("rejects a token with a changed payload", async () => {
    await register();
    const { accessToken } = (await login()).body.data;
    const [header, , signature] = accessToken.split(".");
    const saved = await prisma.user.findUniqueOrThrow({ where: { email: user.email } });
    const exp = Math.floor(Date.now() / 1000) + 900;
    const payload = Buffer.from(JSON.stringify({ id: saved.id, role: "ADMIN", exp })).toString("base64url");

    const res = await request(app)
      .get("/api/v1/auth/me")
      .set("Authorization", `Bearer ${header}.${payload}.${signature}`);

    expect(res.status).toBe(401);
  });
});

describe("POST /auth/refresh", () => {
  it("returns a new access token and a new refresh cookie", async () => {
    await register();
    const oldCookie = getRefreshCookie(await login());

    const res = await request(app).post("/api/v1/auth/refresh").set("Cookie", oldCookie);

    expect(res.status).toBe(200);
    expect(res.body.data.accessToken).toEqual(expect.any(String));
    expect(getRefreshCookie(res)).not.toBe(oldCookie);
  });

  it("rejects a refresh token that was already used", async () => {
    await register();
    const oldCookie = getRefreshCookie(await login());
    await request(app).post("/api/v1/auth/refresh").set("Cookie", oldCookie);

    const res = await request(app).post("/api/v1/auth/refresh").set("Cookie", oldCookie);

    expect(res.status).toBe(401);
  });

  it("rejects a request without a cookie", async () => {
    const res = await request(app).post("/api/v1/auth/refresh");

    expect(res.status).toBe(401);
  });
});

describe("POST /auth/logout", () => {
  it("cancels the refresh token", async () => {
    await register();
    const cookie = getRefreshCookie(await login());

    const logout = await request(app).post("/api/v1/auth/logout").set("Cookie", cookie);
    expect(logout.status).toBe(204);

    const res = await request(app).post("/api/v1/auth/refresh").set("Cookie", cookie);
    expect(res.status).toBe(401);
  });
});
