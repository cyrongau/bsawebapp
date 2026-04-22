import { Injectable, ForbiddenException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ForumsService {
  constructor(private prisma: PrismaService) {}

  // ---------------------------------------------------------
  // Groups
  // ---------------------------------------------------------

  async createGroup(data: { name: string; slug: string; description?: string; icon?: string; moderatorId: string }) {
    // Only tutors and faculty can create groups (verified via controller/guard ideally, but logic here too)
    const user = await this.prisma.user.findUnique({ where: { id: data.moderatorId } });
    if (!user || (user.role !== 'FACULTY' && user.role !== 'TUTOR' && user.role !== 'ADMIN')) {
      throw new ForbiddenException('Only institutional faculty or verified tutors can initialize academic groups.');
    }

    return this.prisma.forumGroup.create({
      data: {
        ...data,
        members: { connect: { id: data.moderatorId } }
      }
    });
  }

  async joinGroup(groupId: string, userId: string) {
    return this.prisma.forumGroup.update({
      where: { id: groupId },
      data: { members: { connect: { id: userId } } }
    });
  }

  async getGroups(userId?: string) {
    return this.prisma.forumGroup.findMany({
      include: {
        _count: { select: { members: true, posts: true } },
        members: userId ? { where: { id: userId } } : false
      }
    });
  }

  // ---------------------------------------------------------
  // Posts & Feed
  // ---------------------------------------------------------

  async createPost(data: { content: string; authorId: string; groupId?: string }) {
    return this.prisma.forumPost.create({
      data,
      include: {
        author: { select: { firstName: true, lastName: true, avatar: true, role: true } },
        group: { select: { name: true, slug: true } }
      }
    });
  }

  async getGlobalFeed(skip = 0, take = 20) {
    return this.prisma.forumPost.findMany({
      where: { groupId: null }, // Global posts
      include: {
        author: { select: { firstName: true, lastName: true, avatar: true, role: true, institutionalId: true } },
        _count: { select: { comments: true } }
      },
      orderBy: { createdAt: 'desc' },
      skip,
      take
    });
  }

  async getGroupFeed(groupId: string, skip = 0, take = 20) {
    return this.prisma.forumPost.findMany({
      where: { groupId },
      include: {
        author: { select: { firstName: true, lastName: true, avatar: true, role: true } },
        _count: { select: { comments: true } }
      },
      orderBy: { createdAt: 'desc' },
      skip,
      take
    });
  }

  // ---------------------------------------------------------
  // Comments
  // ---------------------------------------------------------

  async createComment(data: { content: string; authorId: string; postId: string }) {
    return this.prisma.forumComment.create({
      data,
      include: {
        author: { select: { firstName: true, lastName: true, avatar: true } }
      }
    });
  }

  async getComments(postId: string) {
    return this.prisma.forumComment.findMany({
      where: { postId },
      include: {
        author: { select: { firstName: true, lastName: true, avatar: true, role: true } }
      },
      orderBy: { createdAt: 'asc' }
    });
  }
}
