import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './modules/prisma/prisma.module';
import { UsersModule } from './modules/users/users.module';
import { AuthModule } from './modules/auth/auth.module';
import { CoursesModule } from './modules/courses/courses.module';
import { EnrollmentsModule } from './modules/enrollments/enrollments.module';
import { PerformanceModule } from './modules/performance/performance.module';
import { ActivityModule } from './modules/activity/activity.module';
import { FacultyModule } from './modules/faculty/faculty.module';
import { ForumsModule } from './modules/forums/forums.module';
import { MarketingModule } from './modules/marketing/marketing.module';
import { BookingsModule } from './modules/bookings/bookings.module';

@Module({
  imports: [
    PrismaModule, 
    UsersModule, 
    AuthModule, 
    CoursesModule, 
    EnrollmentsModule,
    PerformanceModule,
    ActivityModule,
    FacultyModule,
    ForumsModule,
    MarketingModule,
    BookingsModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
