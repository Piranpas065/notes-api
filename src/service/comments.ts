import { prisma } from "../lib/prisma.js";

export async function createComment(data: {
  content: string;
  noteId: number;
  userId: number;
}) {
  const { content, noteId, userId } = data;

  return prisma.comment.create({
    data: {
      content,
      noteId,
      userId,
    },
  });
}

export async function findCommentsByNoteId(noteId: number) {
  return prisma.comment.findMany({
    where: { noteId },
    orderBy: { createdAt: "asc" },
    include: { user: { select: { id: true, name: true } } },
  });
}
