// ============================================
// Best Academy — Shared Type Definitions
// ============================================

// ---- User & Auth Types ----
export type UserRole = 'admin' | 'faculty' | 'student' | 'parent';

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
  institutionalId: string;
  avatarUrl?: string;
  isActive: boolean;
  is2FAEnabled: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface LoginCredentials {
  institutionalId: string;
  password: string;
}

export interface RegisterPayload {
  firstName: string;
  lastName: string;
  studentId: string;
  email: string;
  password: string;
}

export interface TwoFactorPayload {
  code: string;
  sessionToken: string;
}

// ---- Course & LMS Types ----
export type CourseCategory = 'science' | 'humanities' | 'business';
export type TuitionType = 'free' | 'paid';
export type EnrollmentStatus = 'active' | 'completed' | 'withdrawn' | 'pending';
export type SubmissionStatus = 'PENDING' | 'GRADED' | 'REJECTED';

export interface Course {
  id: string;
  title: string;
  description: string;
  category: CourseCategory;
  level: string;
  duration: string;
  price: number;
  currency: string;
  tuitionType: TuitionType;
  instructorId: string;
  instructor?: Instructor;
  thumbnailUrl?: string;
  rating?: number;
  enrolledCount: number;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CourseModule {
  id: string;
  courseId: string;
  title: string;
  description: string;
  orderIndex: number;
  lessons: Lesson[];
}

export interface Lesson {
  id: string;
  moduleId: string;
  title: string;
  content: string;
  duration: string;
  orderIndex: number;
  materials: StudyMaterial[];
}

export interface StudyMaterial {
  id: string;
  lessonId: string;
  title: string;
  fileType: 'pdf' | 'video' | 'notes' | 'zip';
  fileUrl: string;
  fileSizeBytes: number;
  createdAt: string;
}

  enrolledAt: string;
  completedAt?: string;
}

export interface Submission {
  id: string;
  status: SubmissionStatus;
  userId: string;
  lessonId: string;
  contentUrl?: string;
  contentText?: string;
  score?: number;
  feedback?: string;
  submittedAt: string;
  gradedAt?: string;
  user?: User;
  lesson?: Lesson;
}

export interface Instructor {
  id: string;
  userId: string;
  title: string;
  department: string;
  bio: string;
  credentials: string[];
  avatarUrl?: string;
}

// ---- Performance & Reporting Types ----
  commentaries: FacultyCommentary[];
  createdAt: string;
}

export interface AtRiskAlert {
  id: string;
  studentId: string;
  reason: 'LOW_GPA' | 'LOW_ATTENDANCE';
  severity: 'MEDIUM' | 'HIGH';
  status: 'PENDING' | 'RESOLVED';
  createdAt: string;
  student?: User;
}

export interface GPADataPoint {
  period: string;
  gpa: number;
}

export interface SubjectMastery {
  subjectId: string;
  subjectName: string;
  instructorName: string;
  grade: string;
  percentage: number;
  iconName: string;
}

export interface FacultyCommentary {
  id: string;
  instructorId: string;
  instructorName: string;
  instructorTitle?: string;
  content: string;
  createdAt: string;
  instructorAvatarUrl?: string;
}

// ---- Dashboard Types ----
export interface StudentDashboard {
  user: User;
  gpa: number;
  gpaChange: number;
  attendance: number;
  attendanceTarget: number;
  upcomingDeadlines: number;
  creditsEarned: number;
  enrolledCourses: EnrolledCourseCard[];
  todaySchedule: ScheduleItem[];
  campusActivity: ActivityItem[];
}

export interface EnrolledCourseCard {
  courseId: string;
  title: string;
  subtitle: string;
  progress: number;
  badge: string;
  iconName: string;
}

export interface ScheduleItem {
  id: string;
  time: string;
  title: string;
  location: string;
  instructor: string;
  status: 'ongoing' | 'upcoming' | 'completed';
}

export interface ActivityItem {
  id: string;
  type: 'announcement' | 'faculty_feedback' | 'community_discussion' | 'discussion_snippet';
  title?: string;
  content: string;
  authorName: string;
  authorDepartment?: string;
  authorAvatarUrl?: string;
  courseName?: string;
  timestamp: string;
  relatedId?: string;
  repliesCount?: number;
}

// ---- Admin Dashboard Types ----
export interface AdminDashboard {
  activeStudents: MetricCard;
  revenueHealth: MetricCard;
  systemUptime: MetricCard;
  admissions: MetricCard;
  topCourses: TopCourseCard[];
  recentActions: AdminAction[];
  systemHealth: SystemHealth;
  admissionsPipeline: PipelineStage[];
}

export interface MetricCard {
  value: string;
  label: string;
  change?: string;
  subtitle?: string;
}

export interface TopCourseCard {
  id: string;
  title: string;
  category: string;
  enrolledCount: number;
  avgGrade: string;
  thumbnailUrl?: string;
}

export interface AdminAction {
  id: string;
  description: string;
  timestamp: string;
  module: string;
  iconName: string;
}

export interface SystemHealth {
  serverLoad: number;
  apiResponseTime: number;
  allClustersOperational: boolean;
}

export interface PipelineStage {
  name: string;
  count: number;
  status: string;
}

// ---- Payment Types ----
export type PaymentProvider = 'edahab' | 'waafi' | 'premier_wallet' | 'premier_bank_card';
export type PaymentStatus = 'pending' | 'processing' | 'completed' | 'failed' | 'refunded';

export interface PaymentRequest {
  amount: number;
  currency: string;
  provider: PaymentProvider;
  enrollmentId?: string;
  description: string;
  phoneNumber?: string;
  cardDetails?: CardDetails;
}

export interface CardDetails {
  cardNumber: string;
  expiryMonth: string;
  expiryYear: string;
  cvv: string;
  cardholderName: string;
}

export interface PaymentResult {
  transactionId: string;
  status: PaymentStatus;
  amount: number;
  currency: string;
  provider: PaymentProvider;
  timestamp: string;
  reference?: string;
}

// ---- API Response Wrapper ----
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  timestamp: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  meta: {
    total: number;
    page: number;
    perPage: number;
    totalPages: number;
  };
  timestamp: string;
}

export interface ApiError {
  success: false;
  message: string;
  statusCode: number;
  error?: string;
  timestamp: string;
}
