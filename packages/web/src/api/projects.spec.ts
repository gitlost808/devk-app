import { beforeEach, describe, expect, it, vi } from 'vitest';
import { listProjects } from './projects';

describe('projects api', () => {
  beforeEach(() => {
    vi.spyOn(window, 'fetch');
  });

  it('serializes project filters', async () => {
    vi.mocked(window.fetch).mockResolvedValue(
      new Response('[]', {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    );

    await listProjects({
      status: 'ACTIVE',
      tagId: 3,
      search: 'site',
    });

    expect(window.fetch).toHaveBeenCalledWith(
      'http://localhost:3000/api/projects?status=ACTIVE&tagId=3&search=site',
      expect.objectContaining({ headers: expect.any(Headers) }),
    );
  });
});
