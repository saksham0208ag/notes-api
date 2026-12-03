export interface CreateNoteBody {
  title: string;
  content?: string;
}

export interface UpdateNoteBody {
  title?: string;
  content?: string;
}

export interface NoteDocument {
  title: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}