import { Controller, Get, Post, Patch, Body, Param, UseGuards, Request } from '@nestjs/common';
import { EnrollmentsService } from './enrollments.service';

@Controller('enrollments')
export class EnrollmentsController {
  constructor(private readonly enrollmentsService: EnrollmentsService) {}

  @Post('join')
  enroll(@Body() body: { userId: string; courseId: string }) {
    return this.enrollmentsService.enroll(body.userId, body.courseId);
  }

  @Get('user/:userId')
  findUserEnrollments(@Param('userId') userId: string) {
    return this.enrollmentsService.findUserEnrollments(userId);
  }

  @Get(':courseId/user/:userId')
  getEnrollment(@Param('courseId') courseId: string, @Param('userId') userId: string) {
    return this.enrollmentsService.getEnrollment(userId, courseId);
  }

  @Patch(':courseId/progress')
  updateProgress(
    @Param('courseId') courseId: string,
    @Body() body: { userId: string; progress: number }
  ) {
    return this.enrollmentsService.updateProgress(body.userId, courseId, body.progress);
  }
}
