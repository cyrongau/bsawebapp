// ============================================
// Best Academy — Shared Utilities
// ============================================

// ---- Validators ----

/**
 * Validates institutional email format.
 * Expected pattern: name@bestacademy.edu or similar institutional domain.
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validates password strength.
 * Requirements: 12+ chars, 1 uppercase, 1 special character.
 */
export function validatePasswordStrength(password: string): {
  isValid: boolean;
  score: number;
  feedback: string[];
} {
  const feedback: string[] = [];
  let score = 0;

  if (password.length >= 12) score++;
  else feedback.push('Password must be at least 12 characters');

  if (/[A-Z]/.test(password)) score++;
  else feedback.push('Must contain at least one uppercase letter');

  if (/[a-z]/.test(password)) score++;
  else feedback.push('Must contain at least one lowercase letter');

  if (/[0-9]/.test(password)) score++;
  else feedback.push('Must contain at least one number');

  if (/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password)) score++;
  else feedback.push('Must contain at least one special character');

  return {
    isValid: score >= 4 && password.length >= 12,
    score,
    feedback,
  };
}

/**
 * Validates institutional ID format.
 * Expected: BA-YYYY-NNNN or ADM-NNN-X
 */
export function isValidInstitutionalId(id: string): boolean {
  const studentPattern = /^BA-\d{4}-\d{4}$/;
  const adminPattern = /^ADM-\d{3}-[A-Z]$/;
  return studentPattern.test(id) || adminPattern.test(id);
}

// ---- Formatters ----

/**
 * Format currency value with symbol.
 */
export function formatCurrency(
  amount: number,
  currency: string = 'USD',
  locale: string = 'en-US',
): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Format GPA to 2 decimal places.
 */
export function formatGPA(gpa: number): string {
  return gpa.toFixed(2);
}

/**
 * Format percentage with % symbol.
 */
export function formatPercentage(value: number, decimals: number = 1): string {
  return `${value.toFixed(decimals)}%`;
}

/**
 * Format relative time (e.g., "2h ago", "5 minutes ago").
 */
export function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffSeconds = Math.floor(diffMs / 1000);
  const diffMinutes = Math.floor(diffSeconds / 60);
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffSeconds < 60) return 'Just now';
  if (diffMinutes < 60) return `${diffMinutes}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;

  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
  });
}

/**
 * Format a date for display.
 */
export function formatDate(
  dateString: string,
  format: 'short' | 'long' | 'full' = 'short',
): string {
  const date = new Date(dateString);

  const options: Intl.DateTimeFormatOptions =
    format === 'full'
      ? { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }
      : format === 'long'
        ? { year: 'numeric', month: 'long', day: 'numeric' }
        : { year: 'numeric', month: 'short', day: 'numeric' };

  return date.toLocaleDateString('en-US', options);
}

// ---- Helpers ----

/**
 * Get user initials from name (for avatar fallback).
 */
export function getInitials(firstName: string, lastName: string): string {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
}

/**
 * Truncate text with ellipsis.
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return `${text.substring(0, maxLength).trim()}...`;
}

/**
 * Generate a deterministic color from a string (for avatar backgrounds).
 */
export function stringToColor(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  const hue = Math.abs(hash % 360);
  return `hsl(${hue}, 45%, 35%)`;
}

/**
 * Convert file size in bytes to human-readable format.
 */
export function formatFileSize(bytes: number): string {
  const units = ['B', 'KB', 'MB', 'GB'];
  let unitIndex = 0;
  let size = bytes;

  while (size >= 1024 && unitIndex < units.length - 1) {
    size /= 1024;
    unitIndex++;
  }

  return `${size.toFixed(unitIndex === 0 ? 0 : 1)} ${units[unitIndex]}`;
}
