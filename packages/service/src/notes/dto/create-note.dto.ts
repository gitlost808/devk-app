import { ApiProperty } from '@nestjs/swagger';
import {
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateNoteDto {
  @ApiProperty({ example: 'Launch retrospective', required: false })
  @IsOptional()
  @IsString()
  @MaxLength(160)
  title?: string;

  @ApiProperty({ example: 'Capture lessons learned and the next rollout checklist.' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(2000)
  text!: string;

  @ApiProperty({ example: '2026-03-05T12:00:00.000Z', required: false })
  @IsOptional()
  @IsDateString()
  timestamp?: string;

  @ApiProperty({ example: false, required: false })
  @IsOptional()
  @IsBoolean()
  pinned?: boolean;
}
