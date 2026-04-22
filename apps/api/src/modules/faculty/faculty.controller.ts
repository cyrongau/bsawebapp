import { Controller, Get, Post, Body, Param, Query } from '@nestjs/common';
import { FacultyService } from './faculty.service';

@Controller('faculty')
export class FacultyController {
  constructor(private readonly facultyService: FacultyService) {}

  // Mock instructor ID for development until auth is fully dynamic
  private readonly MOCK_INSTRUCTOR_ID = '07d58117-646e-47f1-80d5-b04005aa3f3d'; // Dr. James Smith Example

  @Get('stats')
  async getStats(@Query('instructorId') instructorId: string) {
    return this.facultyService.getDashboardStats(instructorId || this.MOCK_INSTRUCTOR_ID);
  }

  @Get('grading-queue')
  async getGradingQueue(@Query('instructorId') instructorId: string) {
    return this.facultyService.getGradingQueue(instructorId || this.MOCK_INSTRUCTOR_ID);
  }

  @Get('at-risk')
  async getAtRiskStudents(@Query('instructorId') instructorId: string) {
    return this.facultyService.getAtRiskStudents(instructorId || this.MOCK_INSTRUCTOR_ID);
  }

  @Post('grade/:submissionId')
  async submitGrade(
    @Param('submissionId') submissionId: string,
    @Body() data: { score: number; commentary: string; instructorId?: string },
  ) {
    return this.facultyService.submitGrade(
      data.instructorId || this.MOCK_INSTRUCTOR_ID,
      submissionId,
      data,
    );
  }
}
