import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRatingDto } from './dto/create-rating.dto';

@Injectable()
export class RatingsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, createRatingDto: CreateRatingDto) {
    const { value, comment, courseId, tutorId } = createRatingDto;

    // Check for existing rating to prevent duplicates
    if (courseId) {
      const existing = await this.prisma.rating.findFirst({
        where: { authorId: userId, courseId },
      });
      if (existing) throw new ConflictException('You have already rated this course');
    }

    if (tutorId) {
      const existing = await this.prisma.rating.findFirst({
        where: { authorId: userId, tutorId },
      });
      if (existing) throw new ConflictException('You have already rated this tutor');
    }

    const rating = await this.prisma.rating.create({
      data: {
        value,
        comment,
        authorId: userId,
        courseId,
        tutorId,
      },
    });

    // Update Averages
    if (courseId) await this.updateCourseAverage(courseId);
    if (tutorId) await this.updateTutorAverage(tutorId);

    return rating;
  }

  private async updateCourseAverage(courseId: string) {
    const result = await this.prisma.rating.aggregate({
      where: { courseId },
      _avg: { value: true },
      _count: { value: true },
    });

    await this.prisma.course.update({
      where: { id: courseId },
      data: {
        avgRating: result._avg.value || 0,
        totalReviews: result._count.value,
      },
    });
  }

  private async updateTutorAverage(tutorId: string) {
    const result = await this.prisma.rating.aggregate({
      where: { tutorId },
      _avg: { value: true },
      _count: { value: true },
    });

    await this.prisma.user.update({
      where: { id: tutorId },
      data: {
        avgTutorRating: result._avg.value || 0,
        totalTutorReviews: result._count.value,
      },
    });
  }

  async getRecentCourseRatings(courseId: string) {
    return this.prisma.rating.findMany({
      where: { courseId },
      include: {
        author: {
          select: { firstName: true, lastName: true, avatar: true },
        },
      },
      orderBy: { createdAt: 'desc' },
      take: 10,
    });
  }
}
