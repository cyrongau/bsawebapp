import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Cron, CronExpression } from '@nestjs/schedule';

@Injectable()
export class LiveSessionsService {
  private readonly logger = new Logger(LiveSessionsService.name);

  constructor(private prisma: PrismaService) {}

  /**
   * Mock implementation of Zoom Meeting creation.
   * In production, this would use the Zoom OAuth token from LinkedAccount.
   */
  async createZoomMeeting(tutorId: string, topic: string, startTime: Date) {
    this.logger.log(`Creating Zoom meeting for Tutor ${tutorId}: ${topic}`);
    
    // In a real scenario, fetch OAuth tokens:
    // const account = await this.prisma.linkedAccount.findFirst({ where: { userId: tutorId, platform: 'ZOOM' } });
    
    return {
      id: `zoom-${Math.random().toString(36).substr(2, 9)}`,
      joinUrl: `https://zoom.us/j/${Math.random().toString(36).substr(2, 9)}`,
    };
  }

  /**
   * Records student attendance for a live session.
   */
  async recordAttendance(userId: string, lessonId: string, status: 'PRESENT' | 'ABSENT' | 'LATE') {
    return this.prisma.attendance.upsert({
      where: {
        userId_lessonId: { userId, lessonId },
      },
      update: { status, joinedAt: status === 'PRESENT' ? new Date() : null },
      create: { userId, lessonId, status, joinedAt: status === 'PRESENT' ? new Date() : null },
    });
  }

  /**
   * Automated Task: Check for missed compulsory sessions and trigger At Risk alerts.
   * Runs every hour to check recently concluded sessions.
   */
  @Cron(CronExpression.EVERY_HOUR)
  async checkCompulsoryAttendance() {
    this.logger.log('Running automated attendance enforcement check...');
    
    // Find live lessons that finished in the last hour
    const oneHourAgo = new Date(Date.now() - 3600000);
    const completedSessions = await this.prisma.lesson.findMany({
      where: {
        type: 'LIVE_SESSION',
        isCompulsory: true,
        scheduledAt: { lte: new Date(), gte: oneHourAgo },
      },
      include: {
        module: {
          include: {
            course: {
              include: { enrollments: { include: { user: true } } }
            }
          }
        }
      }
    });

    for (const session of completedSessions) {
      const enrollments = session.module.course.enrollments;
      
      for (const enrollment of enrollments) {
        if (!enrollment.user.isAcademyStudent) continue;

        const attendance = await this.prisma.attendance.findUnique({
          where: { userId_lessonId: { userId: enrollment.userId, lessonId: session.id } }
        });

        if (!attendance || attendance.status === 'ABSENT') {
          // Trigger At Risk Alert
          await this.prisma.atRiskAlert.create({
            data: {
              studentId: enrollment.userId,
              reason: 'MISSED_COMPULSORY_SESSION',
              severity: 'HIGH',
              status: 'PENDING',
            }
          });
          this.logger.warn(`AtRiskAlert created for student ${enrollment.userId} - Missed session ${session.id}`);
        }
      }
    }
  }
}
