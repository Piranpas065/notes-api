import { Router } from "express";
import * as notesController from "../controller/notes.js";
import { validate, validateQuery } from "../middleware/validate.js";
import { createNoteSchema, updateNoteSchema, patchNoteSchema, listNotesQuerySchema } from "../schemas/notes.js";
import { validateParams } from "../middleware/validate.js";
import { noteIdParamSchema } from "../schemas/notes.js";

const router = Router();

router.get("/", validateQuery(listNotesQuerySchema), notesController.getNotes);
router.get("/:id", validateParams(noteIdParamSchema), notesController.getNoteById);
router.post("/", validate(createNoteSchema),notesController.createNote);
router.put("/:id", validateParams(noteIdParamSchema), validate(updateNoteSchema), notesController.updateNote);
router.delete("/:id", validateParams(noteIdParamSchema), notesController.deleteNote);
router.patch("/:id", validateParams(noteIdParamSchema), validate(patchNoteSchema), notesController.patchNote);

export default router;