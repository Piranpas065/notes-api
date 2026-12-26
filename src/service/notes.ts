import type { Note } from "../types.js";
import type { ListNotesQuery } from "../schemas/notes.js";
import { seedNotes } from "../data/seedNotes.js";
import { pool } from "../lib/db.js";

const notes: Note[] = [...seedNotes];

export function findAllNotes(query: ListNotesQuery): {
  items: Note[];
  total: number;
} {
  const { search, tag, page, limit, sort } = query;

  let result = [...notes];

  // 1. Filter
  if (typeof search === "string" && search.trim()) {
    result = result.filter(
      (n) =>
        n.title.toLowerCase().includes(search.toLowerCase()) ||
        n.content.toLowerCase().includes(search.toLowerCase()),
    );
  }

  if (typeof tag === "string" && tag.trim()) {
    result = result.filter((n) => n.tags.includes(tag));
  }

  const total = result.length;

  // "-title" → descending by title, "title" → ascending by title
  const descending = sort.startsWith("-");
  const field = sort === "title" || sort === "-title" ? "title" : "createdAt";

  result.sort((a, b) => {
    const order = a[field].localeCompare(b[field]);
    return descending ? -order : order;
  });

  const start = (page - 1) * limit;
  const items = result.slice(start, start + limit);

  return { items, total };
}

export function findNoteById(id: string): Note | undefined {
  return notes.find((n) => n.id === id);
}

export function createNote(data: {
  title: string;
  tags: string[];
  content: string;
}): Note {
  const now = new Date().toISOString();
  const newNote: Note = {
    id: crypto.randomUUID(),
    title: data.title,
    tags: data.tags,
    createdAt: now,
    updatedAt: now,
    content: data.content,
  };
  notes.push(newNote);
  return newNote;
}

export function updateNote(
  id: string,
  data: {
    title: string;
    tags: string[];
    content: string;
  },
): Note | undefined {
  const index = notes.findIndex((n) => n.id === id);
  const existing = notes[index];
  if (!existing) return undefined;
  const now = new Date().toISOString();
  const updatedNote: Note = {
    ...existing,
    title: data.title,
    tags: data.tags,
    content: data.content,
    updatedAt: now,
  };

  notes[index] = updatedNote;
  return updatedNote;
}

export function patchNote(
  id: string,
  data: {
    title?: string;
    tags?: string[];
    content?: string;
  },
): Note | undefined {
  const index = notes.findIndex((n) => n.id === id);
  const existing = notes[index];
  if (!existing) return undefined;
  const now = new Date().toISOString();
  const patchedNote: Note = {
    ...existing,
    title: data.title ?? existing.title,
    tags: data.tags ?? existing.tags,
    content: data.content ?? existing.content,
    updatedAt: now,
  };

  notes[index] = patchedNote;
  return patchedNote;
}

export function deleteNote(id: string): boolean {
  const index = notes.findIndex((n) => n.id === id);

  if (index !== -1) {
    notes.splice(index, 1);
    return true;
  }

  return false;
}

export async function getNoteByIdFromDb(id: number) {
  const result = await pool.query("SELECT * FROM notes WHERE id = $1", [id]);

  return result.rows[0];
}
