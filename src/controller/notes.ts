import type { Request, Response } from "express";
import type { ListNotesQuery } from "../schemas/notes.js";
import * as notesService from "../service/notes.js";
import { sendSuccess } from "../utils/response.js";
import { NotFoundError } from "../errors/AppError.js";

export function getNotes(req: Request, res: Response) {
  const query = res.locals.query as ListNotesQuery;
  const { page, limit } = query;

  const { items, total } = notesService.findAllNotes(query);

  const totalPages = Math.ceil(total / limit);

  sendSuccess(res, items, 200, {
    page,
    limit,
    total,
    totalPages,
  });
}

export async function getNoteById(req: Request<{ id: string }>, res: Response) {
  const note = await notesService.getNoteByIdFromDb(Number(req.params.id));
  if (!note) {
    throw new NotFoundError("Note not found");
  }
  sendSuccess(res, note, 200);
}

export function createNote(req: Request, res: Response) {
  const { title, tags, content } = req.body;

  const newNote = notesService.createNote({ title, tags, content });

  sendSuccess(res, newNote, 201);
}

export function updateNote(req: Request<{ id: string }>, res: Response) {
  const { title, tags, content } = req.body;

  const updatedNote = notesService.updateNote(req.params.id, {
    title,
    tags,
    content,
  });
  if (!updatedNote) {
    throw new NotFoundError("Note not found");
  }
  sendSuccess(res, updatedNote, 200);
}

export function patchNote(req: Request<{ id: string }>, res: Response) {
  const { title, tags, content } = req.body;
  const patchedNote = notesService.patchNote(req.params.id, {
    title,
    tags,
    content,
  });
  if (!patchedNote) {
    throw new NotFoundError("Note not found");
  }
  sendSuccess(res, patchedNote, 200);
}

export function deleteNote(req: Request<{ id: string }>, res: Response) {
  const deleted = notesService.deleteNote(req.params.id);

  if (!deleted) {
   throw new NotFoundError("Note not found");
  }

  res.status(204).send();
}
