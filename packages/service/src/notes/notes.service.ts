import { Injectable, NotFoundException } from '@nestjs/common';
import { Note, Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateNoteDto } from './dto/create-note.dto';
import { ListNotesQueryDto } from './dto/list-notes-query.dto';
import { UpdateNoteDto } from './dto/update-note.dto';

@Injectable()
export class NotesService {
  constructor(private readonly prisma: PrismaService) {}

  findAll(query: ListNotesQueryDto): Promise<Note[]> {
    const where: Prisma.NoteWhereInput = {};

    if (query.from || query.to) {
      where.timestamp = {};
      if (query.from) {
        where.timestamp.gte = new Date(query.from);
      }
      if (query.to) {
        where.timestamp.lte = new Date(query.to);
      }
    }

    if (query.pinned !== undefined) {
      where.pinned = query.pinned;
    }

    return this.prisma.note.findMany({
      where,
      orderBy: [{ pinned: 'desc' }, { timestamp: 'desc' }],
      take: 500,
    });
  }

  async findOne(id: number): Promise<Note> {
    const note = await this.prisma.note.findUnique({ where: { id } });
    if (!note) {
      throw new NotFoundException(`Note ${id} not found`);
    }
    return note;
  }

  create(dto: CreateNoteDto): Promise<Note> {
    return this.prisma.note.create({
      data: {
        title: dto.title,
        text: dto.text,
        pinned: dto.pinned ?? false,
        timestamp: dto.timestamp ? new Date(dto.timestamp) : new Date(),
      },
    });
  }

  async update(id: number, dto: UpdateNoteDto): Promise<Note> {
    await this.findOne(id);
    return this.prisma.note.update({
      where: { id },
      data: {
        title: dto.title,
        text: dto.text,
        pinned: dto.pinned,
        timestamp: dto.timestamp ? new Date(dto.timestamp) : undefined,
      },
    });
  }

  async remove(id: number): Promise<void> {
    await this.findOne(id);
    await this.prisma.note.delete({ where: { id } });
  }
}
