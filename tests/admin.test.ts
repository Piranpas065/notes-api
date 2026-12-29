import { describe, expect, it } from "vitest";
import request from "supertest";
import { app } from "../src/app.js";
import { createUser, loginAs } from "./helpers.js";

describe("GET /admin/users", () => {
  it("rejects a request without a token", async () => {
    const res = await request(app).get("/api/v1/admin/users");

    expect(res.status).toBe(401);
  });

  it("rejects a normal user", async () => {
    const auth = await loginAs(await createUser());

    const res = await request(app).get("/api/v1/admin/users").set("Authorization", auth);

    expect(res.status).toBe(403);
    expect(res.body).not.toHaveProperty("data");
  });

  it("returns all users to an admin, without password hashes", async () => {
    const user = await createUser();
    const admin = await createUser("ADMIN");
    const auth = await loginAs(admin);

    const res = await request(app).get("/api/v1/admin/users").set("Authorization", auth);

    expect(res.status).toBe(200);
    expect(res.body.data.map((u: { id: number }) => u.id)).toEqual([user.id, admin.id]);
    expect(JSON.stringify(res.body)).not.toContain("passwordHash");
  });
});
