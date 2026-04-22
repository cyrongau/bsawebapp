import { type HTMLAttributes } from 'react';

/* ============================================
   Best Academy — Progress Bar Component
   Pinnacle Academic Design System
   ============================================ */

interface ProgressBarProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  value: number;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  color?: 'gold' | 'navy' | 'green' | 'red';
  showLabel?: boolean;
  animated?: boolean;
}

const sizeStyles = {
  sm: 'h-1',
  md: 'h-1.5',
  lg: 'h-2.5',
};

const colorStyles = {
  gold: 'bg-[var(--color-gold-400)]',
  navy: 'bg-[var(--color-navy-800)] dark:bg-[var(--color-navy-400)]',
  green: 'bg-[var(--color-success)]',
  red: 'bg-[var(--color-error)]',
};

export function ProgressBar({
  value,
  max = 100,
  size = 'sm',
  color = 'gold',
  showLabel = false,
  animated = true,
  className = '',
  ...rest
}: ProgressBarProps) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  return (
    <div className={`flex flex-col gap-1 ${className}`} {...rest}>
      {showLabel && (
        <div className="flex items-center justify-between">
          <span className="font-label text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            {Math.round(percentage)}% Complete
          </span>
        </div>
      )}
      <div
        className={`w-full overflow-hidden rounded-full bg-[var(--color-neutral-200)] dark:bg-[var(--color-navy-700)] ${sizeStyles[size]}`}
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
      >
        <div
          className={`h-full rounded-full transition-all duration-500 ${colorStyles[color]} ${animated ? 'animate-progress' : ''}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
