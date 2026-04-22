import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ActivityService {
  constructor(private prisma: PrismaService) {}

  async getFeed(userId: string) {
    return this.prisma.feedItem.findMany({
      where: {
        OR: [
          { targetUserId: userId },
          { targetRole: 'STUDENT' }, 
        ],
      },
      orderBy: { createdAt: 'desc' },
      take: 20,
    });
  }
}
