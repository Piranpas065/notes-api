import { afterAll, beforeEach } from "vitest";
import { prisma } from "../src/lib/prisma.js";

// Safety check: the tests delete every user, so never run them on a real database
const databaseName = new URL(process.env.DATABASE_URL ?? "postgresql://none/none").pathname.slice(1);
if (!databaseName.endsWith("_test")) {
  throw new Error(`Refusing to run tests on database "${databaseName}". Its name must end with _test`);
}

beforeEach(async () => {
  // Notes, comments and refresh tokens are deleted with their user (onDelete: Cascade)
  await prisma.user.deleteMany();
  await prisma.tag.deleteMany();
});

afterAll(async () => {
  await prisma.$disconnect();
});
