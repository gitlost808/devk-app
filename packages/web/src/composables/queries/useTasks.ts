import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query';
import type { Ref } from 'vue';
import {
  createTask,
  deleteTask,
  listTasks,
  updateTask,
  type SaveTaskInput,
  type TaskFilter,
} from '@/api/tasks';

export function useTasksQuery(filters: Ref<TaskFilter>) {
  return useQuery({
    queryKey: computed(() => [
      'tasks',
      filters.value.projectId ?? null,
      filters.value.status ?? null,
      filters.value.priority ?? null,
      filters.value.search ?? null,
      filters.value.overdue ?? null,
    ]),
    queryFn: () => listTasks(filters.value),
  });
}

export function useSaveTaskMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: SaveTaskInput) => {
      const payload = {
        title: input.title,
        description: input.description ?? undefined,
        status: input.status ?? undefined,
        priority: input.priority ?? undefined,
        dueDate: input.dueDate ?? undefined,
        completedAt: input.completedAt ?? undefined,
        projectId: input.projectId ?? undefined,
      };

      if (input.id) {
        return updateTask(input.id, payload);
      }

      return createTask(payload);
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['tasks'] });
      await queryClient.invalidateQueries({ queryKey: ['dashboard', 'summary'] });
    },
  });
}

export function useDeleteTaskMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteTask,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['tasks'] });
      await queryClient.invalidateQueries({ queryKey: ['dashboard', 'summary'] });
    },
  });
}
