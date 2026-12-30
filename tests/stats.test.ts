import { describe, expect, it } from "vitest";
import request from "supertest";
import { app } from "../src/app.js";
import { createNote, createUser, loginAs } from "./helpers.js";

async function getStats(auth: string) {
  const res = await request(app).get("/api/v1/notes/stats").set("Authorization", auth);
  expect(res.status).toBe(200);
  return res.body.data;
}

describe("GET /notes/stats", () => {
  it("returns 401 without a token", async () => {
    const res = await request(app).get("/api/v1/notes/stats");
    expect(res.status).toBe(401);
  });

  it("serves the second call from the cache", async () => {
    const user = await createUser();
    const auth = await loginAs(user);
    expect(await getStats(auth)).toEqual({ total: 0, archived: 0 });

    // Written straight to the database, so the API does not clear the cache
    await createNote(user);

    expect(await getStats(auth)).toEqual({ total: 0, archived: 0 });
  });

  it("does not show one user's stats to another user", async () => {
    const anu = await createUser();
    const ravi = await createUser();
    await createNote(anu);

    expect(await getStats(await loginAs(anu))).toEqual({ total: 1, archived: 0 });
    expect(await getStats(await loginAs(ravi))).toEqual({ total: 0, archived: 0 });
  });

  it("shows the new count after a note is created", async () => {
    const auth = await loginAs(await createUser());
    expect(await getStats(auth)).toEqual({ total: 0, archived: 0 });

    const res = await request(app)
      .post("/api/v1/notes")
      .set("Authorization", auth)
      .send({ title: "New note", content: "Text", tags: [] });
    expect(res.status).toBe(201);

    expect(await getStats(auth)).toEqual({ total: 1, archived: 0 });
  });

  it("shows the new count after a note is deleted", async () => {
    const user = await createUser();
    const auth = await loginAs(user);
    const note = await createNote(user);
    expect(await getStats(auth)).toEqual({ total: 1, archived: 0 });

    const res = await request(app).delete(`/api/v1/notes/${note.id}`).set("Authorization", auth);
    expect(res.ok).toBe(true);

    expect(await getStats(auth)).toEqual({ total: 0, archived: 0 });
  });

  it("shows the new archived count after a bulk archive", async () => {
    const user = await createUser();
    const auth = await loginAs(user);
    const note = await createNote(user);
    expect(await getStats(auth)).toEqual({ total: 1, archived: 0 });

    const res = await request(app)
      .post("/api/v1/notes/bulk-archive")
      .set("Authorization", auth)
      .send({ ids: [note.id] });
    expect(res.status).toBe(200);

    expect(await getStats(auth)).toEqual({ total: 1, archived: 1 });
  });
});
