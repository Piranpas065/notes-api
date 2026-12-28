import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client.js";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter, log: ["query"] });

console.log("--- LOOP ---");
const notes = await prisma.note.findMany();
for (const note of notes) {
  await prisma.user.findUnique({ where: { id: note.userId } });
}

console.log("--- INCLUDE ---");
await prisma.note.findMany({ include: { user: true } });

await prisma.$disconnect();