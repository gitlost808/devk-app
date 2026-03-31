import { describe, expect, it, vi } from 'vitest';
import { TaskPriority } from '@prisma/client';
import { TasksService } from './tasks.service';

describe('TasksService', () => {
  it('builds overdue queries', async () => {
    const prisma = {
      task: { findMany: vi.fn().mockResolvedValue([]) },
    };
    const service = new TasksService(prisma as never);

    await service.findAll({
      overdue: true,
      priority: TaskPriority.HIGH,
      search: 'monitor',
    });

    expect(prisma.task.findMany).toHaveBeenCalledWith({
      where: {
        priority: TaskPriority.HIGH,
        OR: [
          { title: { contains: 'monitor', mode: 'insensitive' } },
          { description: { contains: 'monitor', mode: 'insensitive' } },
        ],
        dueDate: { lt: expect.any(Date) },
        status: { not: 'DONE' },
      },
      orderBy: [{ status: 'asc' }, { dueDate: 'asc' }, { createdAt: 'desc' }],
    });
  });
});
