import { type HTMLAttributes, type ReactNode } from 'react';

/* ============================================
   Best Academy — Badge Component
   Pinnacle Academic Design System
   ============================================ */

type BadgeVariant = 'navy' | 'gold' | 'green' | 'red' | 'neutral' | 'brown';
type BadgeSize = 'sm' | 'md';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  dot?: boolean;
  children: ReactNode;
}

const variantStyles: Record<BadgeVariant, string> = {
  navy: 'bg-[var(--accent-primary)] text-[var(--bg-surface)]',
  gold: 'bg-[var(--color-gold-400)] text-[var(--color-navy-950)]',
  green: 'bg-[var(--color-success)]/10 text-[var(--color-success)] border border-[var(--color-success)]/20',
  red: 'bg-[var(--color-error)]/10 text-[var(--color-error)] border border-[var(--color-error)]/20',
  neutral: 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] border border-[var(--border-subtle)]',
  brown: 'bg-[var(--color-brown-50)] text-[var(--color-brown-500)] dark:bg-[var(--color-brown-400)]/20 dark:text-[var(--color-brown-200)]',
};

const sizeStyles: Record<BadgeSize, string> = {
  sm: 'px-1.5 py-0.5 text-[10px]',
  md: 'px-2.5 py-1 text-xs',
};

export function Badge({
  variant = 'navy',
  size = 'md',
  dot = false,
  className = '',
  children,
  ...rest
}: BadgeProps) {
  return (
    <span
      className={[
        'inline-flex items-center gap-1',
        'font-label font-semibold uppercase tracking-wider',
        'rounded-[var(--radius-sm)]',
        'whitespace-nowrap',
        variantStyles[variant],
        sizeStyles[size],
        className,
      ].join(' ')}
      {...rest}
    >
      {dot && (
        <span
          className={`inline-block h-1.5 w-1.5 rounded-full ${
            variant === 'green'
              ? 'bg-emerald-600 dark:bg-emerald-400'
              : variant === 'red'
                ? 'bg-red-600 dark:bg-red-400'
                : 'bg-current'
          }`}
        />
      )}
      {children}
    </span>
  );
}
