import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createTag, deleteTag, listTags, updateTag } from './tags';

describe('tags api', () => {
  beforeEach(() => {
    vi.spyOn(window, 'fetch');
  });

  it('loads and hydrates tags', async () => {
    vi.mocked(window.fetch).mockResolvedValue(
      new Response(
        JSON.stringify([
          {
            id: 1,
            name: 'Operations',
            color: '#2563eb',
            createdAt: '2026-03-01T00:00:00.000Z',
            updatedAt: '2026-03-02T00:00:00.000Z',
          },
        ]),
        {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        },
      ),
    );

    const tags = await listTags();

    expect(tags[0]?.createdAt).toBeInstanceOf(Date);
    expect(window.fetch).toHaveBeenCalledWith(
      'http://localhost:3000/api/tags',
      expect.objectContaining({ headers: expect.any(Headers) }),
    );
  });

  it('creates, updates, and deletes tags', async () => {
    vi.mocked(window.fetch)
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            id: 2,
            name: 'Frontend',
            color: '#0f766e',
            createdAt: '2026-03-01T00:00:00.000Z',
            updatedAt: '2026-03-01T00:00:00.000Z',
          }),
          {
            status: 201,
            headers: { 'Content-Type': 'application/json' },
          },
        ),
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            id: 2,
            name: 'Platform',
            color: '#0f766e',
            createdAt: '2026-03-01T00:00:00.000Z',
            updatedAt: '2026-03-02T00:00:00.000Z',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        ),
      )
      .mockResolvedValueOnce(new Response(null, { status: 204 }));

    await createTag({ name: 'Frontend', color: '#0f766e' });
    await updateTag(2, { name: 'Platform' });
    await deleteTag(2);

    expect(window.fetch).toHaveBeenNthCalledWith(
      1,
      'http://localhost:3000/api/tags',
      expect.objectContaining({ method: 'POST' }),
    );
    expect(window.fetch).toHaveBeenNthCalledWith(
      2,
      'http://localhost:3000/api/tags/2',
      expect.objectContaining({ method: 'PATCH' }),
    );
    expect(window.fetch).toHaveBeenNthCalledWith(
      3,
      'http://localhost:3000/api/tags/2',
      expect.objectContaining({ method: 'DELETE' }),
    );
  });
});
