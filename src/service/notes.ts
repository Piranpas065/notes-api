import type { ListNotesQuery } from "../schemas/notes.js";
import { pool } from "../lib/db.js";
import { prisma } from "../lib/prisma.js";
import type { Prisma } from "../generated/prisma/client.js";
import { NotFoundError } from "../errors/AppError.js";

export async function findAllNotes(userId: number, query: ListNotesQuery) {
  const { search, tag, page, limit, sort } = query;
  const direction = sort.startsWith("-") ? "desc" : "asc";

  const where: Prisma.NoteWhereInput = { userId };

  if (search) {
    where.OR = [
      { title: { contains: search, mode: "insensitive" } },
      { content: { contains: search, mode: "insensitive" } },
    ];
  }

  if (tag) {
    where.noteTags = { some: { tag: { name: tag } } };
  }

  const items = await prisma.note.findMany({
    where,
    orderBy: sort.endsWith("title") ? { title: direction } : { createdAt: direction },
    skip: (page - 1) * limit,
    take: limit,
  });
  const total = await prisma.note.count({ where });

  return { items, total };
}

export async function findNoteById(id: number, userId: number) {
  return prisma.note.findFirst({ where: { id, userId },
  include: {
    user: {
      select : {
        id: true, 
        name: true
      }
    },
    comments: true,
    noteTags: {
      include: {
        tag: true
      }
    }
  } });
}

export async function createNote(data: {
  title: string;
  content: string;
  userId: number;
  tags: string[];
}) {
  const { tags, ...noteData } = data;
  const uniqueTags = [...new Set(tags)];

  return prisma.note.create({
    data: {
      ...noteData,
      noteTags: {
        create: uniqueTags.map((name) => ({
          tag: {
            connectOrCreate: {
              where: { name },
              create: { name },
            },
          },
        })),
      },
    },
    include: { noteTags: { include: { tag: true } } },
  });
}

export async function updateNote(
  id: number,
  userId: number,
  data: { title: string; content: string },
) {
  const existing = await findNoteById(id, userId);
  if (!existing) return null;

  return prisma.note.update({ where: { id, userId }, data });
}

export async function patchNote(
  id: number,
  userId: number,
  data: { title?: string; content?: string },
) {
  const existing = await findNoteById(id, userId);
  if (!existing) return null;

  return prisma.note.update({ where: { id, userId }, data });
}

export async function deleteNote(id: number, userId: number) {
  const existing = await findNoteById(id, userId);
  if (!existing) return false;

  await prisma.note.delete({ where: { id, userId } });
  return true;
}
export async function getNoteByIdFromDb(id: number) {
  const result = await pool.query("SELECT * FROM notes WHERE id = $1", [id]);

  return result.rows[0];
}

export async function bulkArchiveNotes(ids: number[], userId: number) {
  const uniqueIds = [...new Set(ids)];

  return prisma.$transaction(async (tx) => {
    const result = await tx.note.updateMany({
      where: { id: { in: uniqueIds }, userId },
      data: { isArchived: true },
    });

    if (result.count !== uniqueIds.length) {
      throw new NotFoundError("One or more notes not found");
    }

    return result.count;
  });
}
