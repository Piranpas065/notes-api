import "dotenv/config";
import { prisma } from "../lib/prisma.js";

const TOTAL = 100_000;
const BATCH_SIZE = 5_000;
const USER_COUNT = 100;
const ONE_YEAR_MS = 365 * 24 * 60 * 60 * 1000;

// Run once only: every run adds another 100,000 notes.
// Fake users: this is not a real hash, so nobody can log in as them.
await prisma.user.createMany({
  data: Array.from({ length: USER_COUNT }, (_, i) => ({
    name: `Perf User ${i + 1}`,
    email: `perf${i + 1}@test.com`,
    passwordHash: "not-a-real-hash",
  })),
  skipDuplicates: true,
});

const users = await prisma.user.findMany({
  where: { email: { startsWith: "perf" } },
  select: { id: true },
  orderBy: { id: "asc" },
});

for (let start = 0; start < TOTAL; start += BATCH_SIZE) {
  await prisma.note.createMany({
    data: Array.from({ length: BATCH_SIZE }, (_, i) => ({
      title: `Perf note ${start + i + 1}`,
      content: "Sample content for performance testing",
      userId: users[(start + i) % users.length]!.id,
      createdAt: new Date(Date.now() - Math.random() * ONE_YEAR_MS),
    })),
  });
  console.log(`${start + BATCH_SIZE} / ${TOTAL}`);
}

console.log("Try this user ID:", users[0]!.id);
await prisma.$disconnect();
