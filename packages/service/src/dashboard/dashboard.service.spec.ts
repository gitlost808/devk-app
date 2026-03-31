import { describe, expect, it, vi } from 'vitest';
import { DashboardService } from './dashboard.service';

describe('DashboardService', () => {
  it('queries counts and recent tasks in a transaction', async () => {
    const transaction = vi.fn().mockResolvedValue([1, 2, 3, 1, 1, 4, []]);
    const prisma = {
      $transaction: transaction,
      tag: { count: vi.fn().mockReturnValue('tag-count') },
      project: { count: vi.fn().mockReturnValue('project-count') },
      task: {
        count: vi.fn().mockReturnValue('task-count'),
        findMany: vi.fn().mockReturnValue('recent-tasks'),
      },
      note: { count: vi.fn().mockReturnValue('note-count') },
    };
    const service = new DashboardService(prisma as never);

    const summary = await service.getSummary();

    expect(transaction).toHaveBeenCalledTimes(1);
    expect(summary).toEqual({
      tagCount: 1,
      projectCount: 2,
      taskCount: 3,
      completedTaskCount: 1,
      overdueTaskCount: 1,
      noteCount: 4,
      recentTasks: [],
    });
  });
});
