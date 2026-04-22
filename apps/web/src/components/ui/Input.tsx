import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';

/* ============================================
   Best Academy — Input Component
   Pinnacle Academic Design System
   ============================================ */

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  error?: string;
  hint?: string;
  icon?: ReactNode;
  inputSize?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

const sizeStyles = {
  sm: 'h-9 px-3 text-sm',
  md: 'h-11 px-4 text-sm',
  lg: 'h-12 px-4 text-base',
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      hint,
      icon,
      inputSize = 'md',
      fullWidth = true,
      required,
      id,
      className = '',
      ...rest
    },
    ref,
  ) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
    const hasError = !!error;

    return (
      <div className={`flex flex-col gap-1.5 ${fullWidth ? 'w-full' : ''}`}>
        {label && (
          <label
            htmlFor={inputId}
            className="font-label text-[0.8125rem] font-medium uppercase tracking-[0.08em] text-[var(--text-primary)]"
          >
            {label}
            {required && <span className="ml-1 text-[var(--color-error)]">*</span>}
          </label>
        )}

        <div className="relative">
          {icon && (
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]">
              {icon}
            </span>
          )}

          <input
            ref={ref}
            id={inputId}
            required={required}
            className={[
              // Base
              'w-full font-label',
              'bg-[var(--bg-input)] text-[var(--text-primary)]',
              'rounded-[var(--radius-sm)]',
              'border transition-all duration-200',
              'placeholder:text-[var(--text-muted)]',
              // Size
              sizeStyles[inputSize],
              // Icon padding
              icon ? 'pl-10' : '',
              // Border
              hasError
                ? 'border-[var(--color-error)] focus:border-[var(--color-error)] focus:ring-1 focus:ring-[var(--color-error)]/20'
                : 'border-[var(--border-subtle)] hover:border-[var(--border-default)] focus:border-[var(--border-focus)] focus:shadow-[0_0_0_3px_rgba(3,36,75,0.08)]',
              // Focus
              'focus:outline-none',
              // Disabled
              'disabled:cursor-not-allowed disabled:opacity-50',
              // Dark mode
              'dark:focus:border-[var(--color-gold-400)] dark:focus:shadow-[0_0_0_3px_rgba(237,197,76,0.1)]',
              className,
            ].join(' ')}
            {...rest}
          />
        </div>

        {error && (
          <p className="font-label text-xs text-[var(--color-error)]">{error}</p>
        )}
        {hint && !error && (
          <p className="font-label text-xs text-[var(--text-muted)]">{hint}</p>
        )}
      </div>
    );
  },
);

Input.displayName = 'Input';
