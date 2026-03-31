import type { components } from '@shared-api';
import { apiRequest } from './client';

export type ProjectFilter = {
  status?: string;
  tagId?: number;
  search?: string;
};

type ProjectResponse = {
  id: number;
  name: string;
  description: string | null;
  status: string;
  tagId: number | null;
  createdAt: string;
  updatedAt: string;
};

export type Project = Omit<ProjectResponse, 'createdAt' | 'updatedAt'> & {
  createdAt: Date;
  updatedAt: Date;
};

export type CreateProjectInput = components['schemas']['CreateProjectDto'];
export type UpdateProjectInput = components['schemas']['UpdateProjectDto'];
export type SaveProjectInput = {
  id?: number;
  name: string;
  description?: string;
  status?: 'PLANNING' | 'ACTIVE' | 'ARCHIVED';
  tagId?: number | null;
};

function hydrateProject(project: ProjectResponse): Project {
  return {
    ...project,
    createdAt: new Date(project.createdAt),
    updatedAt: new Date(project.updatedAt),
  };
}

export async function listProjects(filters: ProjectFilter = {}): Promise<Project[]> {
  const projects = await apiRequest<ProjectResponse[]>('/api/projects', {
    query: filters,
  });
  return projects.map(hydrateProject);
}

export async function createProject(input: CreateProjectInput): Promise<Project> {
  const project = await apiRequest<ProjectResponse>('/api/projects', {
    method: 'POST',
    body: input,
  });
  return hydrateProject(project);
}

export async function updateProject(id: number, input: UpdateProjectInput): Promise<Project> {
  const project = await apiRequest<ProjectResponse>(`/api/projects/${id}`, {
    method: 'PATCH',
    body: input,
  });
  return hydrateProject(project);
}

export function deleteProject(id: number): Promise<void> {
  return apiRequest<void>(`/api/projects/${id}`, {
    method: 'DELETE',
  });
}
