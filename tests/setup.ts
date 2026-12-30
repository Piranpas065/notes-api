import { afterAll, beforeAll, beforeEach } from "vitest";
import { prisma } from "../src/lib/prisma.js";
import { redis } from "../src/lib/redis.js";

// Safety check: the tests delete every user, so never run them on a real database
const databaseName = new URL(process.env.DATABASE_URL ?? "postgresql://none/none").pathname.slice(1);
if (!databaseName.endsWith("_test")) {
  throw new Error(`Refusing to run tests on database "${databaseName}". Its name must end with _test`);
}

// Same check for Redis: the tests empty it, so never use database 0 (development)
if (redis && !redis.options.db) {
  throw new Error("Refusing to run tests on Redis database 0. End REDIS_URL with /1");
}

beforeAll(async () => {
  if (redis && redis.status !== "ready") {
    await new Promise((resolve) => redis!.once("ready", resolve));
  }
});

beforeEach(async () => {
  await redis?.flushdb();
  // Notes, comments and refresh tokens are deleted with their user (onDelete: Cascade)
  await prisma.user.deleteMany();
  await prisma.tag.deleteMany();
});

afterAll(async () => {
  await prisma.$disconnect();
  redis?.disconnect();
});
