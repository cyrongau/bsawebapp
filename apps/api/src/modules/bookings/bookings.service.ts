import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { BookingPurpose, BookingStatus } from '@prisma/client';

@Injectable()
export class BookingsService {
  private readonly logger = new Logger(BookingsService.name);

  constructor(private prisma: PrismaService) {}

  async createBooking(data: {
    studentId: string;
    tutorId: string;
    courseId?: string;
    purpose: BookingPurpose;
    sessionDate: Date;
    message?: string;
  }) {
    return this.prisma.bookingRequest.create({
      data,
      include: {
        tutor: { select: { firstName: true, lastName: true, avatar: true } },
        course: { select: { title: true } },
      },
    });
  }

  async getMyBookings(userId: string, role: string) {
    const where = role === 'STUDENT' ? { studentId: userId } : { tutorId: userId };
    return this.prisma.bookingRequest.findMany({
      where,
      include: {
        student: { select: { firstName: true, lastName: true, avatar: true } },
        tutor: { select: { firstName: true, lastName: true, avatar: true } },
        course: { select: { title: true } },
      },
      orderBy: { sessionDate: 'asc' },
    });
  }

  async updateBookingStatus(id: string, status: BookingStatus) {
    return this.prisma.bookingRequest.update({
      where: { id },
      data: { status },
    });
  }

  async getUnifiedCalendar(userId: string, role: string) {
    // This returns a combination of Class/Lessons (from Enrollments/Teaching) and Bookings
    const bookings = await this.getMyBookings(userId, role);
    
    // In a real implementation, we'd also fetch 'Live Sessions' from courses the user is part of.
    // For now, we'll return the bookings which are the core of this task.
    return {
      bookings,
      // Placeholder for future multi-source events (Lessons, etc.)
      events: [], 
    };
  }
}
