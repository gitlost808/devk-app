import { describe, expect, it, vi } from 'vitest';
import { ProjectStatus } from '@prisma/client';
import { ProjectsService } from './projects.service';

describe('ProjectsService', () => {
  it('builds filtered project queries', async () => {
    const prisma = {
      project: { findMany: vi.fn().mockResolvedValue([]) },
    };
    const service = new ProjectsService(prisma as never);

    await service.findAll({
      status: ProjectStatus.ACTIVE,
      tagId: 3,
      search: 'site',
    });

    expect(prisma.project.findMany).toHaveBeenCalledWith({
      where: {
        status: ProjectStatus.ACTIVE,
        tagId: 3,
        OR: [
          { name: { contains: 'site', mode: 'insensitive' } },
          { description: { contains: 'site', mode: 'insensitive' } },
        ],
      },
      orderBy: [{ status: 'asc' }, { name: 'asc' }],
    });
  });
});
