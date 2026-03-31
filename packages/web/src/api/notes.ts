import { apiRequest } from './client';
import type { components } from '@shared-api';

export type Note = {
  id: number;
  title: string | null;
  text: string;
  pinned: boolean;
  timestamp: Date;
  createdAt: Date;
  updatedAt: Date;
};

type NoteResponse = Omit<Note, 'timestamp' | 'createdAt' | 'updatedAt'> & {
  timestamp: string;
  createdAt: string;
  updatedAt: string;
};

function hydrateNote(note: NoteResponse): Note {
  return {
    ...note,
    timestamp: new Date(note.timestamp),
    createdAt: new Date(note.createdAt),
    updatedAt: new Date(note.updatedAt),
  };
}

export type CreateNoteInput = components['schemas']['CreateNoteDto'];
export type UpdateNoteInput = components['schemas']['UpdateNoteDto'];

export async function listNotes(from?: string, to?: string, pinned?: boolean): Promise<Note[]> {
  const notes = await apiRequest<NoteResponse[]>('/api/notes', {
    query: { from, to, pinned },
  });
  return notes.map(hydrateNote);
}

export async function createNote(input: CreateNoteInput): Promise<Note> {
  const note = await apiRequest<NoteResponse>('/api/notes', {
    method: 'POST',
    body: input,
  });
  return hydrateNote(note);
}

export async function updateNote(id: number, input: UpdateNoteInput): Promise<Note> {
  const note = await apiRequest<NoteResponse>(`/api/notes/${id}`, {
    method: 'PATCH',
    body: input,
  });
  return hydrateNote(note);
}

export function deleteNote(id: number): Promise<void> {
  return apiRequest<void>(`/api/notes/${id}`, {
    method: 'DELETE',
  });
}
