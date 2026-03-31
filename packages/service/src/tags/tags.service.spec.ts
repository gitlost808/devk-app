import { describe, expect, it, vi } from 'vitest';
import { TagsService } from './tags.service';

describe('TagsService', () => {
  it('lists projects for a tag', async () => {
    const prisma = {
      tag: { findUnique: vi.fn().mockResolvedValue({ id: 2, name: 'Frontend' }) },
      project: { findMany: vi.fn().mockResolvedValue([]) },
    };
    const service = new TagsService(prisma as never);

    await service.findProjects(2);

    expect(prisma.project.findMany).toHaveBeenCalledWith({
      where: { tagId: 2 },
      orderBy: { name: 'asc' },
    });
  });
});
