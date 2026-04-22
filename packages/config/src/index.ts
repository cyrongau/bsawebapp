// ============================================
// Best Academy — Pinnacle Academic Design System
// Shared Configuration Constants
// ============================================

// ---- Color Palette (Strict Enforcement) ----
export const COLORS = {
  // Primary — Navy (MUST dominate the interface)
  primary: {
    DEFAULT: '#03244B',
    50: '#E8EDF3',
    100: '#C5D1E0',
    200: '#9FB3CC',
    300: '#7895B8',
    400: '#5B7FA8',
    500: '#3E6999',
    600: '#365E8C',
    700: '#2C4F7A',
    800: '#234169',
    900: '#13284A',
    950: '#03244B',
  },
  // Secondary — Gold (Use sparingly for emphasis)
  secondary: {
    DEFAULT: '#EDC54C',
    50: '#FDF8E8',
    100: '#FAECC6',
    200: '#F7E0A0',
    300: '#F3D47A',
    400: '#F0CB5D',
    500: '#EDC54C',
    600: '#E5B83C',
    700: '#D4A42E',
    800: '#B88B24',
    900: '#8C6A1B',
    950: '#604A13',
  },
  // Tertiary — Deep Brown (Accents and secondary highlights)
  tertiary: {
    DEFAULT: '#411900',
    50: '#F5EDEA',
    100: '#E6D2CA',
    200: '#D4B3A7',
    300: '#C19484',
    400: '#B37D69',
    500: '#A5664E',
    600: '#8F5240',
    700: '#743E31',
    800: '#5A2B22',
    900: '#411900',
  },
  // Neutral — Light backgrounds, cards, inputs
  neutral: {
    DEFAULT: '#F9F6F1',
    50: '#FFFFFF',
    100: '#FDFCFA',
    200: '#F9F6F1',
    300: '#F0EBE3',
    400: '#E3DDD3',
    500: '#D4CDC2',
    600: '#B8B0A4',
    700: '#9C9386',
    800: '#807668',
    900: '#5E564B',
    950: '#3D3630',
  },
  // Semantic colors
  success: '#22C55E',
  error: '#EF4444',
  warning: '#F59E0B',
  info: '#3B82F6',

  // Base colors
  white: '#FFFFFF',
  black: '#000000',
} as const;

// ---- Typography ----
export const TYPOGRAPHY = {
  fontFamily: {
    headline: "'Lexend', sans-serif",
    body: "'Inter', sans-serif",
    label: "'Inter', sans-serif",
  },
  fontSize: {
    xs: '0.75rem',     // 12px
    sm: '0.875rem',    // 14px
    base: '1rem',      // 16px
    lg: '1.125rem',    // 18px
    xl: '1.25rem',     // 20px
    '2xl': '1.5rem',   // 24px
    '3xl': '1.875rem', // 30px
    '4xl': '2.25rem',  // 36px
    '5xl': '3rem',     // 48px
    '6xl': '3.75rem',  // 60px
  },
  fontWeight: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
  },
  lineHeight: {
    tight: '1.2',
    normal: '1.5',
    relaxed: '1.625',
  },
} as const;

// ---- Spacing System (4px base unit) ----
export const SPACING = {
  0: '0px',
  0.5: '2px',
  1: '4px',
  2: '8px',
  3: '12px',
  4: '16px',
  5: '20px',
  6: '24px',
  8: '32px',
  10: '40px',
  12: '48px',
  16: '64px',
  20: '80px',
  24: '96px',
} as const;

// ---- Border Radius (4px ONLY — no deviations) ----
export const BORDER_RADIUS = {
  DEFAULT: '4px',
  none: '0px',
  full: '9999px',
} as const;

// ---- Shadows ----
export const SHADOWS = {
  sm: '0 1px 2px rgba(3, 36, 75, 0.05)',
  DEFAULT: '0 1px 3px rgba(3, 36, 75, 0.1), 0 1px 2px rgba(3, 36, 75, 0.06)',
  md: '0 4px 6px rgba(3, 36, 75, 0.07), 0 2px 4px rgba(3, 36, 75, 0.06)',
  lg: '0 10px 15px rgba(3, 36, 75, 0.1), 0 4px 6px rgba(3, 36, 75, 0.05)',
  xl: '0 20px 25px rgba(3, 36, 75, 0.1), 0 10px 10px rgba(3, 36, 75, 0.04)',
  card: '0 1px 3px rgba(3, 36, 75, 0.08)',
  cardHover: '0 8px 25px rgba(3, 36, 75, 0.12)',
} as const;

// ---- Animation Tokens ----
export const ANIMATION = {
  // Timing
  fast: '150ms',
  normal: '200ms',
  slow: '300ms',
  gradientCycle: '10s',

  // Easing
  easeOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
  easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
  easeInOut: 'cubic-bezier(0, 0, 0.2, 1)',

  // Card hover
  cardLift: 'translateY(-2px)',

  // Popup scale
  popupFrom: 'scale(0.98)',
  popupTo: 'scale(1)',
} as const;

// ---- Breakpoints ----
export const BREAKPOINTS = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1440px',
} as const;

// ---- Roles ----
export const ROLES = {
  ADMIN: 'admin',
  FACULTY: 'faculty',
  STUDENT: 'student',
  PARENT: 'parent',
} as const;

// ---- API Routes ----
export const API_ROUTES = {
  AUTH: {
    LOGIN: '/auth/login',
    ADMIN_LOGIN: '/auth/admin-login',
    REGISTER: '/auth/register',
    REFRESH: '/auth/refresh',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
    VERIFY_2FA: '/auth/verify-2fa',
    LOGOUT: '/auth/logout',
  },
  USERS: {
    PROFILE: '/users/profile',
    LIST: '/users',
    BY_ID: (id: string) => `/users/${id}`,
  },
  COURSES: {
    LIST: '/courses',
    BY_ID: (id: string) => `/courses/${id}`,
    ENROLL: (id: string) => `/courses/${id}/enroll`,
    MATERIALS: (id: string) => `/courses/${id}/materials`,
    CATALOG: '/courses/catalog',
    LIBRARY: '/courses/library',
  },
  DASHBOARD: {
    STUDENT: '/dashboard/student',
    ADMIN: '/dashboard/admin',
    FACULTY: '/dashboard/faculty',
  },
  PERFORMANCE: {
    REPORT: (studentId: string) => `/performance/${studentId}`,
    GPA_HISTORY: (studentId: string) => `/performance/${studentId}/gpa-history`,
  },
  ADMISSIONS: {
    APPLY: '/admissions/apply',
    STATUS: (id: string) => `/admissions/status/${id}`,
  },
  PAYMENTS: {
    INITIATE: '/payments/initiate',
    VERIFY: (id: string) => `/payments/${id}/verify`,
    HISTORY: '/payments/history',
  },
  AI: {
    GENERATE: '/ai/generate',
    CHAT: '/ai/chat',
    MODELS: '/ai/models',
    CONFIG: '/ai/config',
    USAGE: '/ai/usage',
  },
} as const;

// ---- Feature Flags ----
export const FEATURE_FLAGS = {
  LMS_ASSISTANT: 'LMS_ASSISTANT',
  ADMIN_REPORTING: 'ADMIN_REPORTING',
  CHAT_SUPPORT: 'CHAT_SUPPORT',
  CONTENT_GENERATION: 'CONTENT_GENERATION',
  PAYMENT_LIVE: 'PAYMENT_LIVE',
} as const;

// Re-export everything
export default {
  COLORS,
  TYPOGRAPHY,
  SPACING,
  BORDER_RADIUS,
  SHADOWS,
  ANIMATION,
  BREAKPOINTS,
  ROLES,
  API_ROUTES,
  FEATURE_FLAGS,
};
