import type { components } from '@shared-api';
import { apiRequest } from './client';

export type TaskFilter = {
  projectId?: number;
  status?: string;
  priority?: string;
  search?: string;
  overdue?: boolean;
};

type TaskResponse = {
  id: number;
  title: string;
  description: string | null;
  status: string;
  priority: string;
  dueDate: string | null;
  completedAt: string | null;
  projectId: number | null;
  createdAt: string;
  updatedAt: string;
};

export type Task = Omit<TaskResponse, 'dueDate' | 'completedAt' | 'createdAt' | 'updatedAt'> & {
  dueDate: Date | null;
  completedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
};

export type CreateTaskInput = components['schemas']['CreateTaskDto'];
export type UpdateTaskInput = components['schemas']['UpdateTaskDto'];
export type SaveTaskInput = {
  id?: number;
  title: string;
  description?: string;
  status?: 'TODO' | 'IN_PROGRESS' | 'BLOCKED' | 'DONE';
  priority?: 'LOW' | 'MEDIUM' | 'HIGH';
  dueDate?: string;
  completedAt?: string;
  projectId?: number | null;
};

function hydrateTask(task: TaskResponse): Task {
  return {
    ...task,
    dueDate: task.dueDate ? new Date(task.dueDate) : null,
    completedAt: task.completedAt ? new Date(task.completedAt) : null,
    createdAt: new Date(task.createdAt),
    updatedAt: new Date(task.updatedAt),
  };
}

export async function listTasks(filters: TaskFilter = {}): Promise<Task[]> {
  const tasks = await apiRequest<TaskResponse[]>('/api/tasks', {
    query: filters,
  });
  return tasks.map(hydrateTask);
}

export async function createTask(input: CreateTaskInput): Promise<Task> {
  const task = await apiRequest<TaskResponse>('/api/tasks', {
    method: 'POST',
    body: input,
  });
  return hydrateTask(task);
}

export async function updateTask(id: number, input: UpdateTaskInput): Promise<Task> {
  const task = await apiRequest<TaskResponse>(`/api/tasks/${id}`, {
    method: 'PATCH',
    body: input,
  });
  return hydrateTask(task);
}

export function deleteTask(id: number): Promise<void> {
  return apiRequest<void>(`/api/tasks/${id}`, {
    method: 'DELETE',
  });
}
