import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { SubmissionStatus, FeedItemType, Role } from '@prisma/client';

@Injectable()
export class FacultyService {
  constructor(private prisma: PrismaService) {}

  async getDashboardStats(instructorId: string) {
    const courses = await this.prisma.course.findMany({
      where: { instructorId },
      include: {
        enrollments: {
          include: {
            user: {
              include: {
                reports: {
                  orderBy: { createdAt: 'desc' },
                  take: 1,
                },
              },
            },
          },
        },
        _count: {
          select: { enrollments: true },
        },
      },
    });

    const studentIds = new Set<string>();
    let totalGPA = 0;
    let reportCount = 0;
    let totalAttendance = 0;

    courses.forEach((course) => {
      course.enrollments.forEach((enr) => {
        studentIds.add(enr.userId);
        const latestReport = enr.user.reports[0];
        if (latestReport) {
          totalGPA += latestReport.gpa;
          totalAttendance += latestReport.attendance;
          reportCount++;
        }
      });
    });

    const pendingGrades = await this.prisma.submission.count({
      where: {
        status: SubmissionStatus.PENDING,
        lesson: {
          module: {
            course: {
              instructorId,
            },
          },
        },
      },
    });

    return {
      activeStudents: studentIds.size,
      avgGpa: reportCount > 0 ? Number((totalGPA / reportCount).toFixed(2)) : 0,
      avgAttendance: reportCount > 0 ? Number((totalAttendance / reportCount).toFixed(1)) : 0,
      pendingGrades,
    };
  }

  async getGradingQueue(instructorId: string) {
    return this.prisma.submission.findMany({
      where: {
        status: SubmissionStatus.PENDING,
        lesson: {
          module: {
            course: {
              instructorId,
            },
          },
        },
      },
      include: {
        user: true,
        lesson: {
          include: {
            module: {
              include: {
                course: true,
              },
            },
          },
        },
      },
      orderBy: { submittedAt: 'desc' },
    });
  }

  async submitGrade(instructorId: string, submissionId: string, data: { score: number; commentary: string }) {
    const submission = await this.prisma.submission.findUnique({
      where: { id: submissionId },
      include: { lesson: { include: { module: { include: { course: true } } } } },
    });

    if (!submission) throw new NotFoundException('Submission not found');

    const updatedSubmission = await this.prisma.submission.update({
      where: { id: submissionId },
      data: {
        score: data.score,
        status: SubmissionStatus.GRADED,
        gradedAt: new Date(),
        feedback: data.commentary,
      },
    });

    // Create Faculty Commentary for the running feed
    await this.prisma.facultyCommentary.create({
      data: {
        content: data.commentary,
        instructorId,
        studentId: submission.userId,
      },
    });

    // Create Activity Feed Item for the student
    await this.prisma.feedItem.create({
      data: {
        type: FeedItemType.FEEDBACK,
        title: 'New Grade & Feedback',
        content: `You received a score of ${data.score}% for ${submission.lesson.title}.`,
        targetUserId: submission.userId,
        metadata: {
          courseName: submission.lesson.module.course.title,
          score: data.score,
        },
      },
    });

    return updatedSubmission;
  }

  async getAtRiskStudents(instructorId: string) {
    // Current threshold: GPA < 3.0 or Attendance < 85%
    return this.prisma.user.findMany({
      where: {
        role: Role.STUDENT,
        enrollments: {
          some: {
            course: { instructorId },
          },
        },
        reports: {
          some: {
             AND: [
                { userId: { not: '' } }, // placeholder just to satisfy query structure
             ],
             OR: [
               { gpa: { lt: 3.0 } },
               { attendance: { lt: 85.0 } },
             ],
          },
        },
      },
      include: {
        reports: {
          orderBy: { createdAt: 'desc' },
          take: 1,
        },
      },
    });
  }
}
