import type { Request, Response } from "express";
import type { ListNotesQuery } from "../schemas/notes.js";
import * as notesService from "../service/notes.js";
import { sendSuccess } from "../utils/response.js";
import { NotFoundError } from "../errors/AppError.js";
import type { NoteIdParams } from "../schemas/notes.js";

export async function getNotes(req: Request, res: Response) {
  const query = res.locals.query as ListNotesQuery;
  const { page, limit } = query;

  const { items, total } = await notesService.findAllNotes(req.user!.id, query);

  const totalPages = Math.ceil(total / limit);

  sendSuccess(res, items, 200, {
    page,
    limit,
    total,
    totalPages,
  });
}

export async function getNoteStats(req: Request, res: Response) {
  const stats = await notesService.getNoteStats(req.user!.id);
  sendSuccess(res, stats, 200);
}

export async function getNoteById(req: Request<{ id: string }>, res: Response) {
 const { id } = res.locals.params as NoteIdParams;
 const note = await notesService.findNoteById(id, req.user!.id);
  if (!note) {
    throw new NotFoundError("Note not found");
  }
  sendSuccess(res, note, 200);
}

export async function createNote(req: Request, res: Response) {
  const { title, content, tags } = req.body;

  const newNote = await notesService.createNote({
    title,
    content,
    tags,
    userId: req.user!.id,
  });

  sendSuccess(res, newNote, 201);
}

export async function updateNote(req: Request<{ id: string }>, res: Response) {
  const { id } = res.locals.params as NoteIdParams;
  const { title, content } = req.body;

  const updatedNote = await notesService.updateNote(id, req.user!.id, { title, content });
  if (!updatedNote) {
    throw new NotFoundError("Note not found");
  }
  sendSuccess(res, updatedNote, 200);
}

export async function patchNote(req: Request<{ id: string }>, res: Response) {
  const { id } = res.locals.params as NoteIdParams;
  const { title, content } = req.body;

  const patchedNote = await notesService.patchNote(id, req.user!.id, { title, content });
  if (!patchedNote) {
    throw new NotFoundError("Note not found");
  }
  sendSuccess(res, patchedNote, 200);
}

export async function deleteNote(req: Request<{ id: string }>, res: Response) {
   const { id } = res.locals.params as NoteIdParams;

  const deleted = await notesService.deleteNote(id, req.user!.id);
  if (!deleted) {
    throw new NotFoundError("Note not found");
  }

  res.status(204).send();
}

export async function bulkArchiveNotes(req: Request, res: Response) {
  const { ids } = req.body;
  const archivedCount = await notesService.bulkArchiveNotes(ids, req.user!.id);
  sendSuccess(res, { archivedCount }, 200);
}
