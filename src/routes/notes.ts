import { Router } from "express";
import * as notesController from "../controller/notes.js";

const router = Router();

router.get("/", notesController.getNotes);
router.get("/:id", notesController.getNoteById);
router.post("/", notesController.createNote);
router.put("/:id", notesController.updateNote);
router.delete("/:id", notesController.deleteNote);
router.patch("/:id", notesController.patchNote);

export default router;