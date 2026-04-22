import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';

/* ============================================
   Best Academy — Icon Button Component
   Pinnacle Academic Design System
   ============================================ */

type IconButtonVariant = 'default' | 'ghost' | 'navy' | 'outlined';
type IconButtonSize = 'sm' | 'md' | 'lg';

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: ReactNode;
  label: string;
  variant?: IconButtonVariant;
  size?: IconButtonSize;
  badge?: number | boolean;
}

const variantStyles: Record<IconButtonVariant, string> = {
  default: [
    'bg-[var(--bg-surface)] text-[var(--text-secondary)]',
    'border border-[var(--border-subtle)]',
    'hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]',
    'dark:bg-[var(--color-navy-800)] dark:border-[var(--color-navy-700)]',
    'dark:hover:bg-[var(--color-navy-700)]',
  ].join(' '),
  ghost: [
    'bg-transparent text-[var(--text-secondary)]',
    'hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]',
    'dark:hover:bg-[var(--color-navy-800)]',
  ].join(' '),
  navy: [
    'bg-[var(--color-navy-800)] text-white',
    'hover:bg-[var(--color-navy-700)]',
  ].join(' '),
  outlined: [
    'bg-transparent text-[var(--text-secondary)]',
    'border border-[var(--border-default)]',
    'hover:border-[var(--color-navy-800)] hover:text-[var(--color-navy-800)]',
    'dark:hover:border-[var(--color-gold-400)] dark:hover:text-[var(--color-gold-400)]',
  ].join(' '),
};

const sizeStyles: Record<IconButtonSize, string> = {
  sm: 'h-8 w-8',
  md: 'h-10 w-10',
  lg: 'h-12 w-12',
};

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    {
      icon,
      label,
      variant = 'ghost',
      size = 'md',
      badge,
      className = '',
      ...rest
    },
    ref,
  ) => {
    const showBadge = badge === true || (typeof badge === 'number' && badge > 0);

    return (
      <button
        ref={ref}
        type="button"
        aria-label={label}
        className={[
          'relative inline-flex items-center justify-center',
          'rounded-full transition-all duration-200',
          'cursor-pointer',
          'active:scale-95',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-focus)]',
          variantStyles[variant],
          sizeStyles[size],
          className,
        ].join(' ')}
        {...rest}
      >
        {icon}
        {showBadge && (
          <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--color-error)] px-1 text-[10px] font-bold text-white">
            {typeof badge === 'number' ? (badge > 99 ? '99+' : badge) : ''}
          </span>
        )}
      </button>
    );
  },
);

IconButton.displayName = 'IconButton';
