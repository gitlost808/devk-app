import { Transform } from 'class-transformer';
import {
  ArrayMaxSize,
  ArrayMinSize,
  Equals,
  IsArray,
  IsBoolean,
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  ValidateIf,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

function trimString({ value }: { value: unknown }): unknown {
  return typeof value === 'string' ? value.trim() : value;
}

export enum ContactTimePreference {
  MORNING = 'MORNING',
  MIDDAY = 'MIDDAY',
  AFTERNOON = 'AFTERNOON',
  EVENING = 'EVENING',
  FLEXIBLE = 'FLEXIBLE',
}

export enum InsuranceCategory {
  CAR = 'CAR',
  HOME = 'HOME',
  LIABILITY = 'LIABILITY',
  HEALTH = 'HEALTH',
  LEGAL = 'LEGAL',
  LIFE = 'LIFE',
}

const phoneNumberPattern = /^[0-9+()\-/\s]{6,30}$/;

export class CreateCallbackRequestDto {
  @ApiProperty({ example: false })
  @IsBoolean()
  isExistingCustomer!: boolean;

  @ApiProperty({ example: '47110815', required: false })
  @ValidateIf((dto: CreateCallbackRequestDto) => dto.isExistingCustomer)
  @Transform(trimString)
  @IsString()
  @IsNotEmpty()
  @MaxLength(64)
  customerNumber?: string;

  @ApiProperty({ example: 'Anna', required: false })
  @ValidateIf((dto: CreateCallbackRequestDto) => !dto.isExistingCustomer)
  @Transform(trimString)
  @IsString()
  @IsNotEmpty()
  @MaxLength(80)
  firstName?: string;

  @ApiProperty({ example: 'Schmidt', required: false })
  @ValidateIf((dto: CreateCallbackRequestDto) => !dto.isExistingCustomer)
  @Transform(trimString)
  @IsString()
  @IsNotEmpty()
  @MaxLength(80)
  lastName?: string;

  @ApiProperty({ example: '50667', required: false })
  @ValidateIf((dto: CreateCallbackRequestDto) => !dto.isExistingCustomer)
  @Transform(trimString)
  @IsString()
  @Matches(/^\d{5}$/)
  postalCode?: string;

  @ApiProperty({ example: 'Cologne', required: false })
  @ValidateIf((dto: CreateCallbackRequestDto) => !dto.isExistingCustomer)
  @Transform(trimString)
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  city?: string;

  @ApiProperty({ example: 'Engineer', required: false })
  @ValidateIf((dto: CreateCallbackRequestDto) => !dto.isExistingCustomer)
  @Transform(trimString)
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  profession?: string;

  @ApiProperty({ example: 'DEVK Versicherungen', required: false })
  @ValidateIf((dto: CreateCallbackRequestDto) => !dto.isExistingCustomer)
  @Transform(trimString)
  @IsString()
  @IsNotEmpty()
  @MaxLength(160)
  employer?: string;

  @ApiProperty({ example: '+49 221 1234567' })
  @Transform(trimString)
  @IsString()
  @IsNotEmpty()
  @Matches(phoneNumberPattern)
  @MaxLength(30)
  phoneNumber!: string;

  @ApiProperty({ example: 'anna.schmidt@example.com' })
  @Transform(trimString)
  @IsString()
  @IsNotEmpty()
  @IsEmail()
  @MaxLength(160)
  email!: string;

  @ApiProperty({ enum: ContactTimePreference, example: ContactTimePreference.AFTERNOON })
  @IsEnum(ContactTimePreference)
  preferredContactTime!: ContactTimePreference;

  @ApiProperty({
    enum: InsuranceCategory,
    isArray: true,
    example: [InsuranceCategory.CAR, InsuranceCategory.LIABILITY],
  })
  @IsArray()
  @ArrayMinSize(1)
  @ArrayMaxSize(6)
  @IsEnum(InsuranceCategory, { each: true })
  insuranceCategories!: InsuranceCategory[];

  @ApiProperty({ example: 'Please call after 17:00.', required: false })
  @IsOptional()
  @Transform(trimString)
  @IsString()
  @MaxLength(2000)
  comment?: string;

  @ApiProperty({ example: true })
  @Equals(true)
  acceptPrivacyPolicy!: true;
}

export class CallbackRequestReceiptDto {
  @ApiProperty({ example: 'Callback request stored successfully.' })
  message!: string;

  @ApiProperty({
    example: 'callback-request-2026-03-29T11-10-33-120Z-ab12cd.html',
  })
  fileName!: string;

  @ApiProperty({ example: '2026-03-29T11:10:33.120Z' })
  storedAt!: string;
}
