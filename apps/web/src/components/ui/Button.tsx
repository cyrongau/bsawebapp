import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Loader2 } from 'lucide-react';

/* ============================================
   Best Academy — Button Component
   Pinnacle Academic Design System
   ============================================ */

type ButtonVariant = 'primary' | 'secondary' | 'inverted' | 'outlined' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  loading?: boolean;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  children: ReactNode;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: [
    'bg-[var(--color-navy-800)] text-white',
    'hover:bg-[var(--color-navy-700)]',
    'hover:shadow-[var(--shadow-glow)]',
    'disabled:bg-[var(--color-navy-300)]',
  ].join(' '),
  secondary: [
    'bg-[var(--bg-surface-secondary)] text-[var(--text-primary)]',
    'border border-[var(--border-default)]',
    'hover:bg-[var(--bg-surface-hover)] hover:border-[var(--border-subtle)]',
    'disabled:bg-[var(--bg-surface-secondary)] disabled:text-[var(--text-muted)]',
  ].join(' '),
  inverted: [
    'bg-[var(--color-navy-950)] text-white',
    'hover:bg-[var(--color-navy-800)]',
    'disabled:bg-[var(--color-neutral-700)]',
  ].join(' '),
  outlined: [
    'bg-transparent text-[var(--color-navy-800)]',
    'border border-[var(--color-navy-800)]',
    'hover:bg-[var(--color-navy-800)] hover:text-white',
    'disabled:border-[var(--color-neutral-300)] disabled:text-[var(--text-muted)]',
  ].join(' '),
  ghost: [
    'bg-transparent text-[var(--text-primary)]',
    'hover:bg-[var(--bg-surface-hover)]',
    'disabled:text-[var(--text-muted)]',
  ].join(' '),
};

const darkVariantOverrides: Record<ButtonVariant, string> = {
  primary: 'dark:bg-[var(--color-gold-400)] dark:text-[var(--color-navy-950)] dark:hover:bg-[var(--color-gold-300)]',
  secondary: 'dark:border-[var(--color-navy-700)]',
  inverted: 'dark:bg-white dark:text-[var(--color-navy-950)] dark:hover:bg-[var(--color-neutral-200)]',
  outlined: 'dark:text-[var(--color-gold-400)] dark:border-[var(--color-gold-400)] dark:hover:bg-[var(--color-gold-400)] dark:hover:text-[var(--color-navy-950)]',
  ghost: '',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-xs gap-1.5',
  md: 'h-10 px-4 text-sm gap-2',
  lg: 'h-12 px-6 text-base gap-2.5',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      fullWidth = false,
      loading = false,
      iconLeft,
      iconRight,
      disabled,
      className = '',
      children,
      ...rest
    },
    ref,
  ) => {
    const isDisabled = disabled || loading;

    return (
      <button
        ref={ref}
        disabled={isDisabled}
        className={[
          // Base styles
          'inline-flex items-center justify-center',
          'font-label font-medium',
          'rounded-[var(--radius-sm)]',
          'transition-all duration-200 ease-out',
          'cursor-pointer select-none',
          // Press effect
          'active:scale-[0.98]',
          // Disabled
          'disabled:pointer-events-none disabled:opacity-50',
          // Focus
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-focus)]',
          // Variant
          variantStyles[variant],
          darkVariantOverrides[variant],
          // Size
          sizeStyles[size],
          // Width
          fullWidth ? 'w-full' : '',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        {...rest}
      >
        {loading ? (
          <Loader2 className="animate-spin" size={size === 'sm' ? 14 : size === 'md' ? 16 : 18} />
        ) : iconLeft ? (
          <span className="shrink-0">{iconLeft}</span>
        ) : null}
        <span>{children}</span>
        {!loading && iconRight && <span className="shrink-0">{iconRight}</span>}
      </button>
    );
  },
);

Button.displayName = 'Button';
