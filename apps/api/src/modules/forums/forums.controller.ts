import { Controller, Get, Post, Body, Param, Query } from '@nestjs/common';
import { ForumsService } from './forums.service';

@Controller('forums')
export class ForumsController {
  constructor(private readonly forumsService: ForumsService) {}

  // ---------------------------------------------------------
  // Groups
  // ---------------------------------------------------------

  @Post('groups')
  async createGroup(@Body() data: { name: string; slug: string; description?: string; icon?: string; moderatorId: string }) {
    return this.forumsService.createGroup(data);
  }

  @Get('groups')
  async getGroups(@Query('userId') userId?: string) {
    return this.forumsService.getGroups(userId);
  }

  @Post('groups/:id/join')
  async joinGroup(@Param('id') id: string, @Body('userId') userId: string) {
    return this.forumsService.joinGroup(id, userId);
  }

  // ---------------------------------------------------------
  // Posts
  // ---------------------------------------------------------

  @Post('posts')
  async createPost(@Body() data: { content: string; authorId: string; groupId?: string }) {
    return this.forumsService.createPost(data);
  }

  @Get('feed/global')
  async getGlobalFeed(@Query('skip') skip?: number, @Query('take') take?: number) {
    return this.forumsService.getGlobalFeed(Number(skip) || 0, Number(take) || 20);
  }

  @Get('feed/group/:groupId')
  async getGroupFeed(@Param('groupId') groupId: string, @Query('skip') skip?: number, @Query('take') take?: number) {
    return this.forumsService.getGroupFeed(groupId, Number(skip) || 0, Number(take) || 20);
  }

  // ---------------------------------------------------------
  // Comments
  // ---------------------------------------------------------

  @Post('posts/:postId/comments')
  async createComment(@Param('postId') postId: string, @Body() data: { content: string; authorId: string }) {
    return this.forumsService.createComment({ ...data, postId });
  }

  @Get('posts/:postId/comments')
  async getComments(@Param('postId') postId: string) {
    return this.forumsService.getComments(postId);
  }
}
