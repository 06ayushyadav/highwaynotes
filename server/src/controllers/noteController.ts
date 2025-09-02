import { Request, Response } from "express";
import Note from "../models/note";
import { AuthRequest } from "../middleware/authmiddleware";

export async function createNote(req: AuthRequest, res: Response) {
  const { text } = req.body;
  if (!text || typeof text !== "string" || text.trim().length === 0)
    return res.status(400).json({ message: "Note text required" });
  const note = await Note.create({ user: req.user._id, text });
  return res.json({ note });
}

export async function getNotes(req: AuthRequest, res: Response) {
  try {
    const notes = await Note.find({ user: req.user._id });
    if (!notes) return res.status(404).json({ message: "No notes found" });
    return res.json({ notes });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
}

export async function deleteNote(req: AuthRequest, res: Response) {
  const noteId = req.params.id;
  const note = await Note.findByIdAndDelete(noteId);
  if (!note) return res.status(404).json({ message: "Note not found" });
  if (note.user.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: "Not authorized" });
  }
  return res.status(204).send();
}
