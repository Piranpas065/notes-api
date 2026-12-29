import express from "express";
import request from "supertest";
import { afterEach, describe, expect, it, vi } from "vitest";
import { app } from "../src/app.js";
import { createLogger } from "../src/lib/logger.js";
import { prisma } from "../src/lib/prisma.js";
import { errorHandler } from "../src/middleware/errorHandler.js";
import { createRequestLogger } from "../src/middleware/requestLogger.js";

// A small app that keeps its log lines in an array, so the tests can read them
function createLoggedApp() {
  const lines: string[] = [];
  const logger = createLogger("info", { write: (line) => void lines.push(line) });
  const testApp = express();
  testApp.use(createRequestLogger(logger));
  testApp.get("/ok", (req, res) => {
    req.log.info({ password: "secret-1", body: { password: "secret-2" } }, "Login data");
    res.cookie("refreshToken", "secret-3").json({ ok: true });
  });
  testApp.get("/broken", () => {
    throw new Error("Database password is wrong");
  });
  testApp.use(errorHandler);
  return { testApp, lines };
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("request logging", () => {
  it("does not log passwords, tokens or cookies", async () => {
    const { testApp, lines } = createLoggedApp();

    await request(testApp)
      .get("/ok")
      .set("Authorization", "Bearer secret-4")
      .set("Cookie", "refreshToken=secret-5");

    const log = lines.join("");
    expect(log).toContain("[Redacted]");
    expect(log).toContain("request completed");
    expect(log).not.toContain("secret-");
  });

  it("hides the error from the user and logs it under the same request ID", async () => {
    const { testApp, lines } = createLoggedApp();

    const res = await request(testApp).get("/broken");

    expect(res.status).toBe(500);
    expect(res.body.error.message).toBe("Something went wrong");
    expect(res.text).not.toContain("Database password is wrong");

    const errorLine = lines.map((line) => JSON.parse(line)).find((l) => l.msg === "Unhandled error");
    expect(errorLine.req.id).toBe(res.body.error.requestId);
    expect(errorLine.err.stack).toContain("Database password is wrong");
  });

  it("returns a different request ID for each request", async () => {
    const first = await request(app).get("/api/v1/auth/me");
    const second = await request(app).get("/api/v1/auth/me");

    expect(first.body.error.requestId).toBe(first.get("X-Request-Id"));
    expect(second.body.error.requestId).not.toBe(first.body.error.requestId);
  });
});

describe("GET /health", () => {
  it("returns 200 when the database works", async () => {
    const res = await request(app).get("/health");

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: "ok", database: "ok" });
  });

  it("returns 503 when the database is down", async () => {
    vi.spyOn(prisma, "$queryRaw").mockRejectedValue(new Error("Connection refused"));

    const res = await request(app).get("/health");

    expect(res.status).toBe(503);
    expect(res.text).not.toContain("Connection refused");
  });
});
