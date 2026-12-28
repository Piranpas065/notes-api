import type { Request, Response } from "express";
import type { ListNotesQuery } from "../schemas/notes.js";
import * as notesService from "../service/notes.js";
import { sendSuccess } from "../utils/response.js";
import { NotFoundError } from "../errors/AppError.js";
import type { NoteIdParams } from "../schemas/notes.js";

export async function getNotes(req: Request, res: Response) {
  const query = res.locals.query as ListNotesQuery;
  const { page, limit } = query;

  const { items, total } = await notesService.findAllNotes(query);

  const totalPages = Math.ceil(total / limit);

  sendSuccess(res, items, 200, {
    page,
    limit,
    total,
    totalPages,
  });
}

export async function getNoteById(req: Request<{ id: string }>, res: Response) {
 const { id } = res.locals.params as NoteIdParams;
 const note = await notesService.findNoteById(id);
  if (!note) {
    throw new NotFoundError("Note not found");
  }
  sendSuccess(res, note, 200);
}

export async function createNote(req: Request, res: Response) {
  const { title, content, userId, tags } = req.body;

  const newNote = await notesService.createNote({ title, content, userId, tags });

  sendSuccess(res, newNote, 201);
}

export async function updateNote(req: Request<{ id: string }>, res: Response) {
  const { id } = res.locals.params as NoteIdParams;
  const { title, content } = req.body;

  const updatedNote = await notesService.updateNote(id, { title, content });
  if (!updatedNote) {
    throw new NotFoundError("Note not found");
  }
  sendSuccess(res, updatedNote, 200);
}

export async function patchNote(req: Request<{ id: string }>, res: Response) {
  const { id } = res.locals.params as NoteIdParams;
  const { title, content } = req.body;

  const patchedNote = await notesService.patchNote(id, { title, content });
  if (!patchedNote) {
    throw new NotFoundError("Note not found");
  }
  sendSuccess(res, patchedNote, 200);
}

export async function deleteNote(req: Request<{ id: string }>, res: Response) {
   const { id } = res.locals.params as NoteIdParams;

  const deleted = await notesService.deleteNote(id);
  if (!deleted) {
    throw new NotFoundError("Note not found");
  }

  res.status(204).send();
}

export async function bulkArchiveNotes(req: Request, res: Response) {
  const { ids } = req.body;
  const archivedCount = await notesService.bulkArchiveNotes(ids);
  sendSuccess(res, { archivedCount }, 200);
}
