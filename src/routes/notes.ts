import { Router } from "express";
import * as notesController from "../controller/notes.js";
import { validate } from "../middleware/validate.js";
import { createNoteSchema, updateNoteSchema, patchNoteSchema } from "../schemas/notes.js";
const router = Router();

router.get("/", notesController.getNotes);
router.get("/:id", notesController.getNoteById);
router.post("/", validate(createNoteSchema),notesController.createNote);
router.put("/:id", validate(updateNoteSchema), notesController.updateNote);
router.delete("/:id", notesController.deleteNote);
router.patch("/:id", validate(patchNoteSchema), notesController.patchNote);

export default router;