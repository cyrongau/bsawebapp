import { Controller, Get, Post, Patch, Body, Param, UseGuards, Request } from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { BookingStatus } from '@prisma/client';

@Controller('bookings')
@UseGuards(JwtAuthGuard)
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Post()
  createBooking(@Request() req, @Body() data: any) {
    return this.bookingsService.createBooking({
      ...data,
      studentId: req.user.id,
    });
  }

  @Get('my')
  getMyBookings(@Request() req) {
    return this.bookingsService.getMyBookings(req.user.id, req.user.role);
  }

  @Get('calendar')
  getUnifiedCalendar(@Request() req) {
    return this.bookingsService.getUnifiedCalendar(req.user.id, req.user.role);
  }

  @Patch(':id/status')
  updateStatus(@Param('id') id: string, @Body('status') status: BookingStatus) {
    return this.bookingsService.updateBookingStatus(id, status);
  }
}
