import mongoose, { Schema } from "mongoose";
import { NoteDocument } from "../types/note.types";

const noteSchema = new Schema<NoteDocument>(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true
    },
    content: {
      type: String,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

const Note = mongoose.model<NoteDocument>("Note", noteSchema);

export default Note;