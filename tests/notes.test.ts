import { describe, expect, it } from "vitest";
import request from "supertest";
import { app } from "../src/app.js";
import { prisma } from "../src/lib/prisma.js";
import { createNote, createUser, loginAs } from "./helpers.js";

describe("POST /notes/bulk-archive", () => {
  it("archives all the notes", async () => {
    const user = await createUser();
    const auth = await loginAs(user);
    const first = await createNote(user);
    const second = await createNote(user);

    const res = await request(app)
      .post("/api/v1/notes/bulk-archive")
      .set("Authorization", auth)
      .send({ ids: [first.id, second.id] });

    expect(res.status).toBe(200);
    expect(res.body.data.archivedCount).toBe(2);
    expect(await prisma.note.count({ where: { isArchived: true } })).toBe(2);
  });

  it("archives nothing when one ID does not exist (rollback)", async () => {
    const user = await createUser();
    const auth = await loginAs(user);
    const first = await createNote(user);
    const second = await createNote(user);
    const missingId = second.id + 1000;

    const res = await request(app)
      .post("/api/v1/notes/bulk-archive")
      .set("Authorization", auth)
      .send({ ids: [first.id, second.id, missingId] });

    expect(res.status).toBe(404);
    expect(await prisma.note.count({ where: { isArchived: true } })).toBe(0);
  });
});

describe("POST /notes validation", () => {
  it.each([
    ["a short title", { title: "ab", content: "Text", tags: [] }, "title"],
    ["missing content", { title: "Good title", tags: [] }, "content"],
    ["more than 5 tags", { title: "Good title", content: "Text", tags: ["1", "2", "3", "4", "5", "6"] }, "tags"],
  ])("rejects %s", async (_name, body, field) => {
    const auth = await loginAs(await createUser());

    const res = await request(app).post("/api/v1/notes").set("Authorization", auth).send(body);

    expect(res.status).toBe(400);
    expect(res.body.error.details.fieldErrors).toHaveProperty(field);
    expect(await prisma.note.count()).toBe(0);
  });
});

describe("GET /notes pagination", () => {
  it("returns the last page and correct meta", async () => {
    const user = await createUser();
    const auth = await loginAs(user);
    for (let n = 1; n <= 5; n++) await createNote(user, `Note ${n}`);

    const res = await request(app)
      .get("/api/v1/notes?page=3&limit=2&sort=title")
      .set("Authorization", auth);

    expect(res.status).toBe(200);
    expect(res.body.data.map((note: { title: string }) => note.title)).toEqual(["Note 5"]);
    expect(res.body.meta).toEqual({ page: 3, limit: 2, total: 5, totalPages: 3 });
  });

  it("rejects page 0", async () => {
    const auth = await loginAs(await createUser());

    const res = await request(app).get("/api/v1/notes?page=0").set("Authorization", auth);

    expect(res.status).toBe(400);
  });
});
