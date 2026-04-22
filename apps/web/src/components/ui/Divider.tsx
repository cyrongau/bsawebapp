import { type HTMLAttributes } from 'react';

/* ============================================
   Best Academy — Divider Component
   Pinnacle Academic Design System
   ============================================ */

interface DividerProps extends HTMLAttributes<HTMLDivElement> {
  orientation?: 'horizontal' | 'vertical';
  spacing?: 'sm' | 'md' | 'lg';
}

const spacingStyles = {
  sm: { horizontal: 'my-2', vertical: 'mx-2' },
  md: { horizontal: 'my-4', vertical: 'mx-4' },
  lg: { horizontal: 'my-6', vertical: 'mx-6' },
};

export function Divider({
  orientation = 'horizontal',
  spacing = 'md',
  className = '',
  ...rest
}: DividerProps) {
  const isHorizontal = orientation === 'horizontal';

  return (
    <div
      role="separator"
      aria-orientation={orientation}
      className={[
        isHorizontal
          ? `h-px w-full bg-[var(--border-subtle)] ${spacingStyles[spacing].horizontal}`
          : `w-px self-stretch bg-[var(--border-subtle)] ${spacingStyles[spacing].vertical}`,
        'dark:bg-[var(--color-navy-700)]',
        className,
      ].join(' ')}
      {...rest}
    />
  );
}
