import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query';
import {
  createTag,
  deleteTag,
  listTags,
  updateTag,
  type SaveTagInput,
} from '@/api/tags';

export const tagsQueryKey = ['tags'] as const;

export function useTagsQuery() {
  return useQuery({
    queryKey: tagsQueryKey,
    queryFn: listTags,
  });
}

export function useSaveTagMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: SaveTagInput) => {
      if (input.id) {
        return updateTag(input.id, {
          name: input.name,
          color: input.color ?? undefined,
        });
      }

      return createTag({
        name: input.name,
        color: input.color ?? undefined,
      });
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: tagsQueryKey });
    },
  });
}

export function useDeleteTagMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteTag,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: tagsQueryKey });
      await queryClient.invalidateQueries({ queryKey: ['projects'] });
      await queryClient.invalidateQueries({ queryKey: ['dashboard', 'summary'] });
    },
  });
}
