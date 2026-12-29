import type { Request, Response } from "express";
import type { NoteIdParams } from "../schemas/notes.js";
import * as commentsService from "../service/comments.js";
import * as notesService from "../service/notes.js";
import { sendSuccess } from "../utils/response.js";
import { NotFoundError } from "../errors/AppError.js";

export async function getComments(req: Request, res: Response) {
  const { id } = res.locals.params as NoteIdParams;
  const note = await notesService.findNoteById(id, req.user!.id);
  if (!note) throw new NotFoundError("Note not found");

  const comments = await commentsService.findCommentsByNoteId(id);
  sendSuccess(res, comments, 200);
}

export async function createComment(req: Request, res: Response) {
  const { id } = res.locals.params as NoteIdParams;
  const note = await notesService.findNoteById(id, req.user!.id);
  if (!note) throw new NotFoundError("Note not found");

  const { content } = req.body;
  const comment = await commentsService.createComment({ content, userId: req.user!.id, noteId: id });
  sendSuccess(res, comment, 201);
}