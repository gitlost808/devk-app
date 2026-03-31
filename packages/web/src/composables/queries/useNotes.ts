import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query';
import type { Ref } from 'vue';
import {
  createNote,
  deleteNote,
  listNotes,
  updateNote,
  type CreateNoteInput,
  type Note,
  type UpdateNoteInput,
} from '@/api/notes';

type NoteFilter = {
  from?: string;
  to?: string;
  pinned?: boolean;
};

export function useNotesQuery(filters: Ref<NoteFilter>) {
  return useQuery({
    queryKey: computed(() => [
      'notes',
      filters.value.from ?? null,
      filters.value.to ?? null,
      filters.value.pinned ?? null,
    ]),
    queryFn: () => listNotes(filters.value.from, filters.value.to, filters.value.pinned),
  });
}

export function useCreateNoteMutation(filters: Ref<NoteFilter>) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateNoteInput) => createNote(input),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: [
          'notes',
          filters.value.from ?? null,
          filters.value.to ?? null,
          filters.value.pinned ?? null,
        ],
      });
    },
  });
}

export function useUpdateNoteMutation(filters: Ref<NoteFilter>) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, input }: { id: number; input: UpdateNoteInput }) => {
      return updateNote(id, input);
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: [
          'notes',
          filters.value.from ?? null,
          filters.value.to ?? null,
          filters.value.pinned ?? null,
        ],
      });
    },
  });
}

export function useDeleteNoteMutation(filters: Ref<NoteFilter>) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => deleteNote(id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: [
          'notes',
          filters.value.from ?? null,
          filters.value.to ?? null,
          filters.value.pinned ?? null,
        ],
      });
    },
  });
}

export type { Note };
