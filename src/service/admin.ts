import { prisma } from "../lib/prisma.js";

export async function findAllUsers() {
  return prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
    },
    orderBy: { id: "asc" },
  });
}
