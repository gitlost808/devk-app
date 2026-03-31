import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma, Task, TaskStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { ListTasksQueryDto } from './dto/list-tasks-query.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

function toTaskWriteData(dto: CreateTaskDto | UpdateTaskDto): Prisma.TaskUncheckedCreateInput | Prisma.TaskUncheckedUpdateInput {
  const status = dto.status;
  const completedAt =
    dto.completedAt !== undefined
      ? (dto.completedAt ? new Date(dto.completedAt) : null)
      : status === TaskStatus.DONE
        ? new Date()
        : status
          ? null
          : undefined;

  return {
    title: dto.title,
    description: dto.description,
    status,
    priority: dto.priority,
    dueDate: dto.dueDate ? new Date(dto.dueDate) : dto.dueDate === null ? null : undefined,
    completedAt,
    projectId: dto.projectId,
  };
}

@Injectable()
export class TasksService {
  constructor(private readonly prisma: PrismaService) {}

  findAll(query: ListTasksQueryDto): Promise<Task[]> {
    const where: Prisma.TaskWhereInput = {};

    if (query.projectId !== undefined) {
      where.projectId = query.projectId;
    }

    if (query.status) {
      where.status = query.status;
    }

    if (query.priority) {
      where.priority = query.priority;
    }

    if (query.search) {
      where.OR = [
        { title: { contains: query.search, mode: 'insensitive' } },
        { description: { contains: query.search, mode: 'insensitive' } },
      ];
    }

    if (query.overdue) {
      where.dueDate = { lt: new Date() };
      where.status = { not: TaskStatus.DONE };
    }

    return this.prisma.task.findMany({
      where,
      orderBy: [{ status: 'asc' }, { dueDate: 'asc' }, { createdAt: 'desc' }],
    });
  }

  async findOne(id: number): Promise<Task> {
    const task = await this.prisma.task.findUnique({ where: { id } });
    if (!task) {
      throw new NotFoundException(`Task ${id} not found`);
    }

    return task;
  }

  create(dto: CreateTaskDto): Promise<Task> {
    return this.prisma.task.create({
      data: toTaskWriteData(dto) as Prisma.TaskUncheckedCreateInput,
    });
  }

  async update(id: number, dto: UpdateTaskDto): Promise<Task> {
    await this.findOne(id);
    return this.prisma.task.update({
      where: { id },
      data: toTaskWriteData(dto) as Prisma.TaskUncheckedUpdateInput,
    });
  }

  async remove(id: number): Promise<void> {
    await this.findOne(id);
    await this.prisma.task.delete({ where: { id } });
  }
}
