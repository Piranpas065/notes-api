import "dotenv/config";
import bcrypt from "bcrypt";
import { prisma } from "../src/lib/prisma.js";

const users = [
  { name: "Anu", email: "anu@test.com" },
  { name: "Priya", email: "priya@test.com" },
  { name: "Ravi", email: "ravi@test.com" },
];
const tagNames = ["react", "node", "work"];

// Local sample password, same for every seed user
const passwordHash = await bcrypt.hash("practice123", 12);

await prisma.user.upsert({
  where: { email: "admin@test.com" },
  update: {},
  create: { name: "Admin", email: "admin@test.com", passwordHash, role: "ADMIN" },
});

for (const [i, userData] of users.entries()) {
  const user = await prisma.user.upsert({
    where: { email: userData.email },
    update: {},
    create: { ...userData, passwordHash },
  });

  const noteCount = await prisma.note.count({ where: { userId: user.id } });
  if (noteCount > 0) continue;

  const name = tagNames[i]!;
  for (let n = 1; n <= 5; n++) {
    await prisma.note.create({
      data: {
        title: `${user.name} note ${n}`,
        content: `Sample content ${n}`,
        userId: user.id,
        noteTags: {
          create: { tag: { connectOrCreate: { where: { name }, create: { name } } } },
        },
        comments: { create: { content: "Nice note!", userId: user.id } },
      },
    });
  }
}

console.log("Seed done. Notes:", await prisma.note.count());
await prisma.$disconnect();