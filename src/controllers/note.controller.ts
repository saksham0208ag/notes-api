import { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";
import Note from "../models/note.model";
import { AppError } from "../middleware/error.middleware";
import {
  CreateNoteBody,
  UpdateNoteBody
} from "../types/note.types";

// Helper to handle asynchronous errors
const asyncHandler = (
  fn: (req: Request, res: Response, next: NextFunction) => Promise<void>
) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    fn(req, res, next).catch(next);
  };
};

// CREATE NOTE
export const createNote = asyncHandler(async (req, res) => {
  const { title, content } = req.body as CreateNoteBody;

  if (typeof title !== "string" || !title.trim()) {
    throw new AppError("A valid title is required", 400);
  }

  if (content !== undefined && typeof content !== "string") {
    throw new AppError("Content must be a string", 400);
  }

  const note = await Note.create({
    title: title.trim(),
    content: content ?? ""
  });

  res.status(201).json({
    success: true,
    message: "Note created successfully",
    data: note
  });
});

// GET ALL NOTES
export const getNotes = asyncHandler(async (req, res) => {
  const notes = await Note.find().sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: notes.length,
    data: notes
  });
});

// GET SINGLE NOTE
export const getNoteById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    throw new AppError("Invalid note ID", 400);
  }

  const note = await Note.findById(id);

  if (!note) {
    throw new AppError("Note not found", 404);
  }

  res.status(200).json({
    success: true,
    data: note
  });
});

// UPDATE NOTE
export const updateNote = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { title, content } = req.body as UpdateNoteBody;

  if (!mongoose.isValidObjectId(id)) {
    throw new AppError("Invalid note ID", 400);
  }

  if (title === undefined && content === undefined) {
    throw new AppError("At least one field is required", 400);
  }

  if (title !== undefined &&
      (typeof title !== "string" || !title.trim())) {
    throw new AppError("Title cannot be empty", 400);
  }

  if (content !== undefined && typeof content !== "string") {
    throw new AppError("Content must be a string", 400);
  }

  const updateData: UpdateNoteBody = {};

  if (title !== undefined) {
    updateData.title = title.trim();
  }

  if (content !== undefined) {
    updateData.content = content;
  }

  const note = await Note.findByIdAndUpdate(
    id,
    updateData,
    {
      new: true,
      runValidators: true
    }
  );

  if (!note) {
    throw new AppError("Note not found", 404);
  }

  res.status(200).json({
    success: true,
    message: "Note updated successfully",
    data: note
  });
});

// DELETE NOTE
export const deleteNote = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    throw new AppError("Invalid note ID", 400);
  }

  const note = await Note.findByIdAndDelete(id);

  if (!note) {
    throw new AppError("Note not found", 404);
  }

  res.status(200).json({
    success: true,
    message: "Note deleted successfully"
  });
});