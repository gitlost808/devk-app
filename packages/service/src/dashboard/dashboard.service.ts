import { Injectable } from '@nestjs/common';
import { TaskStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DashboardService {
  constructor(private readonly prisma: PrismaService) {}

  async getSummary() {
    const now = new Date();

    const [
      tagCount,
      projectCount,
      taskCount,
      completedTaskCount,
      overdueTaskCount,
      noteCount,
      recentTasks,
    ] = await this.prisma.$transaction([
      this.prisma.tag.count(),
      this.prisma.project.count(),
      this.prisma.task.count(),
      this.prisma.task.count({ where: { status: TaskStatus.DONE } }),
      this.prisma.task.count({
        where: {
          dueDate: { lt: now },
          status: { not: TaskStatus.DONE },
        },
      }),
      this.prisma.note.count(),
      this.prisma.task.findMany({
        where: {
          status: { not: TaskStatus.DONE },
        },
        include: {
          project: {
            select: {
              id: true,
              name: true,
            },
          },
        },
        orderBy: [{ dueDate: 'asc' }, { createdAt: 'desc' }],
        take: 5,
      }),
    ]);

    return {
      tagCount,
      projectCount,
      taskCount,
      completedTaskCount,
      overdueTaskCount,
      noteCount,
      recentTasks,
    };
  }
}
