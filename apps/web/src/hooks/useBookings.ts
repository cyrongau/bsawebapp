import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../lib/api';

export interface BookingRequest {
  id: string;
  studentId: string;
  tutorId: string;
  courseId? : string;
  purpose: 'COACHING' | 'CLARIFICATION' | 'ASSIGNMENTS' | 'GUIDANCE';
  status: 'PENDING' | 'APPROVED' | 'COMPLETED' | 'CANCELLED';
  sessionDate: string;
  message?: string;
  student: {
    firstName: string;
    lastName: string;
    avatar?: string;
  };
  tutor: {
    firstName: string;
    lastName: string;
    avatar?: string;
  };
  course?: {
    title: string;
  };
}

export function useBookings() {
  return useQuery({
    queryKey: ['bookings', 'my'],
    queryFn: async () => {
      const { data } = await apiClient.get<BookingRequest[]>('/bookings/my');
      return data;
    },
  });
}

export function useCalendar() {
  return useQuery({
    queryKey: ['calendar', 'unified'],
    queryFn: async () => {
      const { data } = await apiClient.get<any>('/bookings/calendar');
      return data;
    },
  });
}

export function useCreateBooking() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: Partial<BookingRequest>) => {
      const { data: response } = await apiClient.post('/bookings', data);
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bookings'] });
      queryClient.invalidateQueries({ queryKey: ['calendar'] });
    },
  });
}

export function useUpdateBookingStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, status }: { id: string, status: string }) => {
      const { data } = await apiClient.patch(`/bookings/${id}/status`, { status });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bookings'] });
      queryClient.invalidateQueries({ queryKey: ['calendar'] });
    },
  });
}
