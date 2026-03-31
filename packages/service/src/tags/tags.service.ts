import { Injectable, NotFoundException } from '@nestjs/common';
import { Project, Tag } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTagDto } from './dto/create-tag.dto';
import { UpdateTagDto } from './dto/update-tag.dto';

@Injectable()
export class TagsService {
  constructor(private readonly prisma: PrismaService) {}

  findAll(): Promise<Tag[]> {
    return this.prisma.tag.findMany({ orderBy: { name: 'asc' } });
  }

  async findOne(id: number): Promise<Tag> {
    const tag = await this.prisma.tag.findUnique({ where: { id } });
    if (!tag) {
      throw new NotFoundException(`Tag ${id} not found`);
    }

    return tag;
  }

  async findProjects(id: number): Promise<Project[]> {
    await this.findOne(id);
    return this.prisma.project.findMany({
      where: { tagId: id },
      orderBy: { name: 'asc' },
    });
  }

  create(dto: CreateTagDto): Promise<Tag> {
    return this.prisma.tag.create({ data: dto });
  }

  async update(id: number, dto: UpdateTagDto): Promise<Tag> {
    await this.findOne(id);
    return this.prisma.tag.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: number): Promise<void> {
    await this.findOne(id);
    await this.prisma.tag.delete({ where: { id } });
  }
}
