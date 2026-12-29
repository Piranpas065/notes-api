import { describe, expect, it } from "vitest";
import request from "supertest";
import { app } from "../src/app.js";
import { prisma } from "../src/lib/prisma.js";
import { createNote, createUser, loginAs } from "./helpers.js";

// User A must get 404 for User B's note, and the note must not change in the database
describe("note ownership", () => {
  it("GET: returns 404 for another user's note", async () => {
    const userA = await createUser();
    const userB = await createUser();
    const note = await createNote(userB);
    const authA = await loginAs(userA);
    const authB = await loginAs(userB);

    const res = await request(app).get(`/api/v1/notes/${note.id}`).set("Authorization", authA);
    expect(res.status).toBe(404);

    // The owner can still read it, so the 404 comes from the owner check
    const ownerRes = await request(app).get(`/api/v1/notes/${note.id}`).set("Authorization", authB);
    expect(ownerRes.status).toBe(200);
  });

  it("PUT: returns 404 and does not change the note", async () => {
    const userA = await createUser();
    const userB = await createUser();
    const note = await createNote(userB);
    const authA = await loginAs(userA);

    const res = await request(app)
      .put(`/api/v1/notes/${note.id}`)
      .set("Authorization", authA)
      .send({ title: "Hacked", content: "Hacked", tags: [] });

    expect(res.status).toBe(404);
    expect(await prisma.note.findUnique({ where: { id: note.id } })).toEqual(note);
  });

  it("DELETE: returns 404 and does not delete the note", async () => {
    const userA = await createUser();
    const userB = await createUser();
    const note = await createNote(userB);
    const authA = await loginAs(userA);

    const res = await request(app).delete(`/api/v1/notes/${note.id}`).set("Authorization", authA);

    expect(res.status).toBe(404);
    expect(await prisma.note.findUnique({ where: { id: note.id } })).toEqual(note);
  });
});
