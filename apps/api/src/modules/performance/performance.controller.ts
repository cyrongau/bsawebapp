import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { PerformanceService } from './performance.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('performance')
export class PerformanceController {
  constructor(private readonly performanceService: PerformanceService) {}

  @UseGuards(JwtAuthGuard)
  @Get('student/:userId')
  async getStudentReports(@Param('userId') userId: string) {
    return this.performanceService.getStudentReports(userId);
  }

  @UseGuards(JwtAuthGuard)
  @Get('student/:userId/commentaries')
  async getCommentaries(@Param('userId') userId: string) {
    return this.performanceService.getCommentaries(userId);
  }
}
