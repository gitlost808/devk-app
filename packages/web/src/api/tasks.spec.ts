import { beforeEach, describe, expect, it, vi } from 'vitest';
import { listTasks } from './tasks';

describe('tasks api', () => {
  beforeEach(() => {
    vi.spyOn(window, 'fetch');
  });

  it('serializes boolean task filters', async () => {
    vi.mocked(window.fetch).mockResolvedValue(
      new Response('[]', {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    );

    await listTasks({
      overdue: true,
      priority: 'HIGH',
      search: 'monitor',
    });

    expect(window.fetch).toHaveBeenCalledWith(
      'http://localhost:3000/api/tasks?overdue=true&priority=HIGH&search=monitor',
      expect.objectContaining({ headers: expect.any(Headers) }),
    );
  });
});
