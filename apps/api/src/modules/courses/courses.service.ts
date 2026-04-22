import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { Prisma, CourseStatus, EducationalLevel } from '@prisma/client';

@Injectable()
export class CoursesService {
  constructor(private prisma: PrismaService) {}

  async create(createCourseDto: CreateCourseDto) {
    const { modules, ...courseData } = createCourseDto;
    
    return this.prisma.course.create({
      data: {
        ...courseData,
        modules: {
          create: modules?.map((mod) => ({
            ...mod,
            lessons: {
              create: mod.lessons,
            },
          })),
        },
      },
      include: {
        modules: {
          include: {
            lessons: true,
          },
        },
      },
    });
  }

  async findAll(params: {
    skip?: number;
    take?: number;
    search?: string;
    category?: string;
    level?: EducationalLevel;
    status?: CourseStatus;
    isInternal?: boolean;
    instructorId?: string;
  }) {
    const { skip, take, search, category, level, status, isInternal, instructorId } = params;

    const where: Prisma.CourseWhereInput = {
      // Default to APPROVED for public listing if no specific status requested
      status: status || CourseStatus.APPROVED,
      isPublished: true,
      ...(category && { category }),
      ...(level && { level }),
      ...(isInternal !== undefined && { isInternal }),
      ...(instructorId && { instructorId }),
      ...(search && {
        OR: [
          { title: { contains: search, mode: 'insensitive' } },
          { description: { contains: search, mode: 'insensitive' } },
        ],
      }),
    };

    const [items, total] = await Promise.all([
      this.prisma.course.findMany({
        skip,
        take,
        where,
        include: {
          instructor: {
            select: {
              firstName: true,
              lastName: true,
              avatar: true,
            },
          },
          _count: {
            select: { enrollments: true },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.course.count({ where }),
    ]);

    return {
      items,
      total,
      skip: skip || 0,
      take: take || items.length,
    };
  }

  async findOne(id: string) {
    const course = await this.prisma.course.findUnique({
      where: { id },
      include: {
        instructor: true,
        modules: {
          orderBy: { orderIndex: 'asc' },
          include: {
            lessons: {
              orderBy: { orderIndex: 'asc' },
            },
          },
        },
      },
    });

    if (!course) {
      throw new NotFoundException(`Course with ID ${id} not found`);
    }

    return course;
  }

  async update(id: string, updateCourseDto: UpdateCourseDto) {
    const { modules, ...courseData } = updateCourseDto;

    try {
      return await this.prisma.course.update({
        where: { id },
        data: courseData,
      });
    } catch (error) {
      throw new NotFoundException(`Course with ID ${id} not found or could not be updated`);
    }
  }

  // Marketplace Vetting Workflow
  async submitForReview(id: string) {
    return this.prisma.course.update({
      where: { id },
      data: { status: CourseStatus.PENDING_REVIEW },
    });
  }

  async approveCourse(id: string) {
    return this.prisma.course.update({
      where: { id },
      data: { 
        status: CourseStatus.APPROVED,
        isPublished: true 
      },
    });
  }

  async rejectCourse(id: string) {
    return this.prisma.course.update({
      where: { id },
      data: { status: CourseStatus.REJECTED },
    });
  }

  async remove(id: string) {
    try {
      return await this.prisma.course.delete({
        where: { id },
      });
    } catch (error) {
      throw new NotFoundException(`Course with ID ${id} not found or could not be deleted`);
    }
  }
}
