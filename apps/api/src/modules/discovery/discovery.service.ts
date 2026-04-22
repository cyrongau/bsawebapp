import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DiscoveryService {
  private readonly logger = new Logger(DiscoveryService.name);

  constructor(private prisma: PrismaService) {}

  /**
   * Recalculates the performance scores for all active courses.
   * This is used to rank courses in the "Best Performing" and "Popular" sections.
   */
  async refreshDiscoveryScores() {
    this.logger.log('Starting discovery performance score recalculation...');
    
    const courses = await this.prisma.course.findMany({
      where: { status: 'APPROVED', isPublished: true },
      include: {
        enrollments: true,
        ratings: true,
        instructor: {
          include: {
            supportMessages: {
              where: { isInstructorReply: true },
              include: { thread: true }
            }
          }
        }
      }
    });

    for (const course of courses) {
      let score = 0;

      // 1. Enrollment Count (Base Popularity)
      score += course.enrollments.length * 2;

      // 2. Average Rating (Quality Factor)
      score += course.avgRating * 20;

      // 3. Engagement (Students with > 50% progress)
      const highEngagementCount = course.enrollments.filter(e => e.progress > 50).length;
      score += highEngagementCount * 5;

      // 4. Update Recency (Decay)
      const daysSinceUpdate = Math.floor((Date.now() - course.lastContentUpdate.getTime()) / (1000 * 60 * 60 * 24));
      score -= daysSinceUpdate * 0.5; // Small penalty for stale content

      // 5. Tutor Responsiveness (Penalty for slow replies)
      // This is a simplified mock of the response time logic
      const avgResponseTime = course.instructor.avgResponseTime || 1440; // Default 1 day in mins
      if (avgResponseTime > 120) { // Penalty if > 2 hours
        score -= (avgResponseTime / 60) * 0.2;
      }

      await this.prisma.course.update({
        where: { id: course.id },
        data: { performanceScore: Math.max(0, score) }
      });
    }

    this.logger.log(`Recalculated scores for ${courses.length} courses.`);
  }

  /**
   * Returns top performing courses for the homepage/library sections.
   */
  async getTopPerforming(limit = 6) {
    return this.prisma.course.findMany({
      where: { status: 'APPROVED', isPublished: true },
      orderBy: { performanceScore: 'desc' },
      take: limit,
      include: {
        instructor: {
          select: { firstName: true, lastName: true, avatar: true, avgTutorRating: true }
        }
      }
    });
  }
}
