import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../lib/api';

export interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  level: 'ELEMENTARY' | 'UPPER_PRIMARY' | 'JUNIOR_HIGH' | 'A_LEVEL';
  status: 'DRAFT' | 'PENDING_REVIEW' | 'APPROVED' | 'REJECTED';
  isInternal: boolean;
  thumbnailUrl?: string;
  tuitionType: string;
  price: number;
  currency: string;
  instructor: {
    firstName: string;
    lastName: string;
    avatar?: string;
  };
  _count: {
    enrollments: number;
  };
}

export interface Tutor {
  id: string;
  firstName: string;
  lastName: string;
  specialty: string;
  bio: string;
  avatar?: string;
  rating: number;
  totalStudents: number;
  totalCourses: number;
  totalReviews: number;
  isLive?: boolean;
}

export interface AcademicTest {
  id: string;
  title: string;
  instructorName: string;
  durationMinutes: number;
  totalQuestions: number;
  category: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  passingScore: number;
}

export interface Module {
  id: string;
  title: string;
  description?: string;
  orderIndex: number;
  lessons: Lesson[];
}

export interface Lesson {
  id: string;
  title: string;
  content?: string;
  type: string;
  duration?: string;
  orderIndex: number;
  completed?: boolean; // We'll map this later or get from backend
}

export interface DetailedCourse extends Course {
  modules: Module[];
  instructor: {
    id: string;
    firstName: string;
    lastName: string;
    avatar?: string;
  };
}

// -----------------------------
// Courses Hooks
// -----------------------------
export function useCourses({ category, level, isInternal, search, skip, take }: { 
  category?: string, 
  level?: string,
  isInternal?: boolean,
  search?: string, 
  skip?: number, 
  take?: number 
} = {}) {
  return useQuery({
    queryKey: ['courses', { category, level, isInternal, search, skip, take }],
    queryFn: async () => {
      const { data } = await apiClient.get<{ items: Course[], total: number }>('/courses', {
        params: { category, level, isInternal, search, skip, take },
      });
      return data;
    },
  });
}

export function useCourse(id: string) {
  return useQuery({
    queryKey: ['courses', id],
    queryFn: async () => {
      const { data } = await apiClient.get<DetailedCourse>(`/courses/${id}`);
      return data;
    },
    enabled: !!id,
  });
}

// -----------------------------
// Enrollments Hooks
// -----------------------------
export function useEnrollment(courseId: string, userId: string) {
  return useQuery({
    queryKey: ['enrollment', courseId, userId],
    queryFn: async () => {
      const { data } = await apiClient.get<any>(`/enrollments/${courseId}/user/${userId}`);
      return data;
    },
    enabled: !!courseId && !!userId,
  });
}

export function useEnroll() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ userId, courseId }: { userId: string, courseId: string }) => {
      const { data } = await apiClient.post('/enrollments/join', { userId, courseId });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['courses'] });
      queryClient.invalidateQueries({ queryKey: ['enrollment'] });
    },
  });
}

export function useUpdateProgress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ userId, courseId, progress }: { userId: string, courseId: string, progress: number }) => {
      const { data } = await apiClient.patch(`/enrollments/${courseId}/progress`, { userId, progress });
      return data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['enrollment', variables.courseId, variables.userId] });
    },
  });
}

// -----------------------------
// Tutors Hooks (Mocked for Demo)
// -----------------------------

const MOCK_TUTORS: Tutor[] = [
  { 
    id: 't1', firstName: 'John', lastName: 'Doe', specialty: 'Advanced Mathematics', 
    bio: 'Award-winning instructor with 15 years experience in teaching high-level calculus and algebraic structures.',
    avatar: '/assets/branding/tutors/avatar-2.png', rating: 4.9, totalStudents: 1240, totalCourses: 12, totalReviews: 532, isLive: true 
  },
  { 
    id: 't2', firstName: 'Jessica', lastName: 'William', specialty: 'Digital Marketing & AI', 
    bio: 'Former CMO of a Fortune 500 company, now dedicated to teaching modern marketing strategies powered by AI. Experience the future of growth.',
    avatar: '/assets/branding/tutors/avatar-1.png', rating: 4.8, totalStudents: 2850, totalCourses: 8, totalReviews: 890, isLive: true 
  },
  { 
    id: 't3', firstName: 'Sophia', lastName: 'Rodriguez', specialty: 'Fullstack Development', 
    bio: 'Senior software architect passionate about building scalable web applications. Focuses on React, Node.js, and cloud infrastructure.',
    avatar: '/assets/branding/tutors/avatar-5.png', rating: 4.9, totalStudents: 3100, totalCourses: 15, totalReviews: 1205, isLive: false 
  },
  { 
    id: 't4', firstName: 'David', lastName: 'Chen', specialty: 'Physics & Astrophysics', 
    bio: 'Explorer of the cosmos and master of classical mechanics. Join my classes for a deep dive into the laws governing our universe.',
    avatar: '/assets/branding/tutors/avatar-4.png', rating: 5.0, totalStudents: 980, totalCourses: 5, totalReviews: 420, isLive: false 
  },
  { 
    id: 't5', firstName: 'Aisha', lastName: 'Hassan', specialty: 'Creative Writing', 
    bio: 'Published novelist helping students find their voice. Specializes in narrative structure and character development.',
    avatar: '/assets/branding/tutors/avatar-3.png', rating: 4.7, totalStudents: 1540, totalCourses: 6, totalReviews: 310, isLive: true 
  },
  { 
    id: 't6', firstName: 'Omar', lastName: 'Khalid', specialty: 'UX/UI Design Systems', 
    bio: 'Design lead with a focus on human-centered interaction. Learn how to build pixel-perfect interfaces that solve real-world problems.',
    avatar: '/assets/branding/tutors/avatar-6.png', rating: 4.9, totalStudents: 2100, totalCourses: 10, totalReviews: 780, isLive: false 
  },
];

export function useTutors() {
  return useQuery({
    queryKey: ['tutors', 'featured'],
    queryFn: async () => {
      // Return mocked data for demo
      return MOCK_TUTORS;
    },
  });
}

export function useTutorDetails(id: string) {
  return useQuery({
    queryKey: ['tutors', id],
    queryFn: async () => {
      const tutor = MOCK_TUTORS.find(t => t.id === id);
      if (!tutor) throw new Error('Tutor not found');
      return tutor;
    },
    enabled: !!id,
  });
}

export function useCoursesByTutor(tutorId: string) {
  return useQuery({
    queryKey: ['courses', { instructorId: tutorId }],
    queryFn: async () => {
       const { data } = await apiClient.get<{ items: Course[], total: number }>('/courses', {
         params: { take: 4 }, // Mocked selection
       });
       return data;
    },
    enabled: !!tutorId,
  });
}

const MOCK_TESTS: AcademicTest[] = [
  { id: 'test1', title: 'Calculus I: Midterm Evaluation', instructorName: 'John Doe', durationMinutes: 60, totalQuestions: 30, category: 'Mathematics', difficulty: 'Intermediate', passingScore: 70 },
  { id: 'test2', title: 'Digital Marketing Fundamentals', instructorName: 'Jessica William', durationMinutes: 45, totalQuestions: 25, category: 'Business', difficulty: 'Beginner', passingScore: 65 },
  { id: 'test3', title: 'React Performance Audit', instructorName: 'Sophia Rodriguez', durationMinutes: 30, totalQuestions: 20, category: 'Technology', difficulty: 'Advanced', passingScore: 80 },
  { id: 'test4', title: 'Physics: Newton\'s Laws', instructorName: 'David Chen', durationMinutes: 50, totalQuestions: 15, category: 'Science', difficulty: 'Beginner', passingScore: 60 },
];

export function useTests(tutorId?: string) {
  return useQuery({
    queryKey: ['tests', { tutorId }],
    queryFn: async () => {
      if (tutorId) return MOCK_TESTS.filter(t => t.instructorName.includes(tutorId)); // Hacky filter for mock
      return MOCK_TESTS;
    },
  });
}
