import { IsString, IsOptional, IsEnum, IsNumber, IsBoolean, ValidateNested, IsArray, IsUrl } from 'class-validator';
import { Type } from 'class-transformer';
import { TuitionType, LessonType, CourseStatus, EducationalLevel } from '@prisma/client';

export class CreateLessonDto {
  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  content?: string;

  @IsEnum(LessonType)
  type: LessonType;

  @IsOptional()
  @IsString()
  duration?: string;

  @IsNumber()
  orderIndex: number;

  @IsOptional()
  @IsUrl()
  videoUrl?: string;

  @IsOptional()
  @IsUrl()
  audioUrl?: string;

  @IsOptional()
  @IsUrl()
  pdfUrl?: string;

  // Scheduled Live Sessions
  @IsOptional()
  @IsString()
  scheduledAt?: Date;

  @IsOptional()
  @IsBoolean()
  isCompulsory?: boolean;

  @IsOptional()
  @IsString()
  meetingId?: string;

  @IsOptional()
  @IsString()
  meetingLink?: string;

  @IsOptional()
  @IsString()
  platform?: string;
}

export class CreateModuleDto {
  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsNumber()
  orderIndex: number;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateLessonDto)
  lessons?: CreateLessonDto[];
}

export class CreateCourseDto {
  @IsString()
  title: string;

  @IsString()
  description: string;

  @IsString()
  category: string;

  @IsEnum(EducationalLevel)
  @IsOptional()
  level?: EducationalLevel;

  @IsEnum(CourseStatus)
  @IsOptional()
  status?: CourseStatus;

  @IsBoolean()
  @IsOptional()
  isInternal?: boolean;

  @IsOptional()
  @IsUrl()
  thumbnailUrl?: string;

  @IsEnum(TuitionType)
  tuitionType: TuitionType;

  @IsNumber()
  price: number;

  @IsOptional()
  @IsString()
  currency?: string;

  @IsString()
  instructorId: string;

  @IsOptional()
  @IsBoolean()
  isPublished?: boolean;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateModuleDto)
  modules?: CreateModuleDto[];
}
