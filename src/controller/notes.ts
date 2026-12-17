import type { Request, Response } from "express";
import * as notesService from "../service/notes.js";
import { sendSuccess } from "../utils/response.js";

export function getNotes(req: Request, res: Response) {
  const { search, tag } = req.query;
  const notes = notesService.findAllNotes(
    typeof search === "string" ? search : undefined,
    typeof tag === "string" ? tag : undefined,
  );
  sendSuccess(res, notes, 200);
}

export function getNoteById(req: Request<{ id: string }>, res: Response) {
  const note = notesService.findNoteById(req.params.id);
  if (!note) {
    return res.status(404).json({ error: "Note is not found" });
  }
  sendSuccess(res, note, 200);
}

export function createNote(req: Request, res: Response) {
  const { title, tags, content } = req.body ?? {};

  if (!title) {
    return res.status(400).json({ error: "Title is required" });
  }
  if (!content) {
    return res.status(400).json({ error: "Content is required" });
  }
  if (!tags || !Array.isArray(tags)) {
    return res.status(400).json({ error: "Tags must be an array" });
  }
  const newNote = notesService.createNote({ title, tags, content });

  sendSuccess(res, newNote, 201);
}

export function updateNote(req: Request<{ id: string }>, res: Response) {
  const { title, tags, content } = req.body ?? {};

  if (!title) {
    return res.status(400).json({ error: "Title is required" });
  }
  if (!content) {
    return res.status(400).json({ error: "Content is required" });
  }
  if (!tags || !Array.isArray(tags)) {
    return res.status(400).json({ error: "Tags must be an array" });
  }

  const updatedNote = notesService.updateNote(req.params.id, {
    title,
    tags,
    content,
  });
  if (!updatedNote) {
    return res.status(404).json({ error: "Note is not found" });
  }
  sendSuccess(res, updatedNote, 200);
}

export function patchNote(req: Request<{ id: string }>, res: Response) {
  const { title, tags, content } = req.body ?? {};
  const patchedNote = notesService.patchNote(req.params.id, {
    title,
    tags,
    content,
  });
  if (!patchedNote) {
    return res.status(404).json({ error: "Note is not found" });
  }
  sendSuccess(res, patchedNote, 200);
}

export function deleteNote(req: Request<{ id: string }>, res: Response) {
  const deleted = notesService.deleteNote(req.params.id);

  if (!deleted) {
    return res.status(404).json({ error: "Note is not found" });
  }

  res.status(204).send();
}
