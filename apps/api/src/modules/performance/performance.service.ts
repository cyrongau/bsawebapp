import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PerformanceService {
  constructor(private prisma: PrismaService) {}

  async getStudentReports(userId: string) {
    return this.prisma.performanceReport.findMany({
      where: { userId },
      include: {
        commentaries: {
          include: {
            instructor: {
              select: {
                firstName: true,
                lastName: true,
              },
            },
          },
          orderBy: { createdAt: 'desc' },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getCommentaries(userId: string) {
    return this.prisma.facultyCommentary.findMany({
      where: { studentId: userId },
      include: {
        instructor: {
          select: {
            firstName: true,
            lastName: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }
}
