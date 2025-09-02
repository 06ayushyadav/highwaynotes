import { Router } from "express";
import {
  createNote,
  deleteNote,
  getNotes,
} from "../controllers/noteController";
import { authenticate } from "../middleware/authmiddleware";

const router = Router();

router.post("/create-notes", authenticate, createNote);
router.get("/read-notes", authenticate , getNotes);
router.delete("/delete-notes/:id", authenticate, deleteNote);

export default router;
