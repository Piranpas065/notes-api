import bcrypt from "bcrypt";
import request from "supertest";
import { app } from "../src/app.js";
import { prisma } from "../src/lib/prisma.js";
import type { Note, Role, User } from "../src/generated/prisma/client.js";

const TEST_PASSWORD = "test-password";
// Low cost (4, not 12) keeps the tests fast. Only for tests
const passwordHash = await bcrypt.hash(TEST_PASSWORD, 4);
let userNumber = 0;

export function createUser(role: Role = "USER"): Promise<User> {
  userNumber++;
  return prisma.user.create({
    data: { name: `User ${userNumber}`, email: `user${userNumber}@test.com`, passwordHash, role },
  });
}

// Logs in through the API and returns the Authorization header value
export async function loginAs(user: User): Promise<string> {
  const res = await request(app)
    .post("/api/v1/auth/login")
    .send({ email: user.email, password: TEST_PASSWORD });
  if (res.status !== 200) throw new Error(`Login failed with status ${res.status}`);
  return `Bearer ${res.body.data.accessToken}`;
}

export function createNote(user: User, title = "Test note"): Promise<Note> {
  return prisma.note.create({ data: { title, content: "Test content", userId: user.id } });
}
