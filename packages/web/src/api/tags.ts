import type { components } from '@shared-api';
import { apiRequest } from './client';

type TagResponse = {
  id: number;
  name: string;
  color: string | null;
  createdAt: string;
  updatedAt: string;
};

export type Tag = Omit<TagResponse, 'createdAt' | 'updatedAt'> & {
  createdAt: Date;
  updatedAt: Date;
};

export type CreateTagInput = components['schemas']['CreateTagDto'];
export type UpdateTagInput = components['schemas']['UpdateTagDto'];
export type SaveTagInput = Partial<Tag> & CreateTagInput;

function hydrateTag(tag: TagResponse): Tag {
  return {
    ...tag,
    createdAt: new Date(tag.createdAt),
    updatedAt: new Date(tag.updatedAt),
  };
}

export async function listTags(): Promise<Tag[]> {
  const tags = await apiRequest<TagResponse[]>('/api/tags');
  return tags.map(hydrateTag);
}

export async function createTag(input: CreateTagInput): Promise<Tag> {
  const tag = await apiRequest<TagResponse>('/api/tags', {
    method: 'POST',
    body: input,
  });
  return hydrateTag(tag);
}

export async function updateTag(id: number, input: UpdateTagInput): Promise<Tag> {
  const tag = await apiRequest<TagResponse>(`/api/tags/${id}`, {
    method: 'PATCH',
    body: input,
  });
  return hydrateTag(tag);
}

export function deleteTag(id: number): Promise<void> {
  return apiRequest<void>(`/api/tags/${id}`, {
    method: 'DELETE',
  });
}
