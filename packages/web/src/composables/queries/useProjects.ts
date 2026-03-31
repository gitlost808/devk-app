import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query';
import type { Ref } from 'vue';
import {
  createProject,
  deleteProject,
  listProjects,
  updateProject,
  type ProjectFilter,
  type SaveProjectInput,
} from '@/api/projects';

export function useProjectsQuery(filters: Ref<ProjectFilter>) {
  return useQuery({
    queryKey: computed(() => [
      'projects',
      filters.value.status ?? null,
      filters.value.tagId ?? null,
      filters.value.search ?? null,
    ]),
    queryFn: () => listProjects(filters.value),
  });
}

export function useSaveProjectMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: SaveProjectInput) => {
      const payload = {
        name: input.name,
        description: input.description ?? undefined,
        status: input.status ?? undefined,
        tagId: input.tagId ?? undefined,
      };

      if (input.id) {
        return updateProject(input.id, payload);
      }

      return createProject(payload);
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['projects'] });
      await queryClient.invalidateQueries({ queryKey: ['tasks'] });
      await queryClient.invalidateQueries({ queryKey: ['dashboard', 'summary'] });
    },
  });
}

export function useDeleteProjectMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteProject,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['projects'] });
      await queryClient.invalidateQueries({ queryKey: ['tasks'] });
      await queryClient.invalidateQueries({ queryKey: ['dashboard', 'summary'] });
    },
  });
}
