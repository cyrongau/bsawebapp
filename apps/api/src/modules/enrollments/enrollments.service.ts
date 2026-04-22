import { Injectable, BadRequestException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { EnrollmentStatus } from '@prisma/client';

@Injectable()
export class EnrollmentsService {
  constructor(private prisma: PrismaService) {}

  async enroll(userId: string, courseId: string) {
    // 1. Check if already enrolled
    const existing = await this.prisma.enrollment.findUnique({
      where: { userId_courseId: { userId, courseId } },
    });

    if (existing) {
      throw new BadRequestException('Already enrolled in this course');
    }

    // 2. Access control logic (simplified for mockup)
    // Academy students get everything for free. External pay for non-free.
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    const course = await this.prisma.course.findUnique({ where: { id: courseId } });

    if (!user || !course) {
      throw new BadRequestException('User or Course not found');
    }

    // In a real system, we'd check payment here.
    // For now, if it's PAID and user is NOT Academy, we assume payment success in the mockup.

    return this.prisma.enrollment.create({
      data: {
        userId,
        courseId,
        status: EnrollmentStatus.ACTIVE,
        progress: 0,
      },
    });
  }

  async findUserEnrollments(userId: string) {
    return this.prisma.enrollment.findMany({
      where: { userId },
      include: {
        course: {
          include: {
            instructor: {
              select: { firstName: true, lastName: true },
            },
          },
        },
      },
    });
  }

  async getEnrollment(userId: string, courseId: string) {
    const enrollment = await this.prisma.enrollment.findUnique({
      where: { userId_courseId: { userId, courseId } },
      include: {
        course: {
          include: {
            modules: {
              include: {
                lessons: true
              }
            }
          }
        }
      }
    });

    if (!enrollment) {
      throw new BadRequestException('Enrollment not found');
    }

    return enrollment;
  }

  async updateProgress(userId: string, courseId: string, progress: number) {
    return this.prisma.enrollment.update({
      where: { userId_courseId: { userId, courseId } },
      data: { progress },
    });
  }
}
