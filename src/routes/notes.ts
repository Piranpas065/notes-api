import { Router } from "express";
import * as notesController from "../controller/notes.js";
import { validate, validateQuery } from "../middleware/validate.js";
import { createNoteSchema, updateNoteSchema, patchNoteSchema, listNotesQuerySchema } from "../schemas/notes.js";
import { validateParams } from "../middleware/validate.js";
import { noteIdParamSchema } from "../schemas/notes.js";
import * as commentsController from "../controller/comments.js";
import { createCommentSchema } from "../schemas/comments.js";
import { bulkArchiveSchema } from "../schemas/notes.js";
import { requireAuth } from "../middleware/requireAuth.js";

const router = Router();

router.use(requireAuth);

router.get("/", validateQuery(listNotesQuerySchema), notesController.getNotes);
router.get("/stats", notesController.getNoteStats);
router.get("/:id", validateParams(noteIdParamSchema), notesController.getNoteById);
router.post("/", validate(createNoteSchema),notesController.createNote);
router.put("/:id", validateParams(noteIdParamSchema), validate(updateNoteSchema), notesController.updateNote);
router.delete("/:id", validateParams(noteIdParamSchema), notesController.deleteNote);
router.patch("/:id", validateParams(noteIdParamSchema), validate(patchNoteSchema), notesController.patchNote);
router.get("/:id/comments", validateParams(noteIdParamSchema), commentsController.getComments);
router.post("/:id/comments", validateParams(noteIdParamSchema), validate(createCommentSchema), commentsController.createComment);
router.post("/bulk-archive", validate(bulkArchiveSchema), notesController.bulkArchiveNotes);

export default router;