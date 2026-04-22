import { forwardRef, type SelectHTMLAttributes, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';

/* ============================================
   Best Academy — Select Component
   Pinnacle Academic Design System
   ============================================ */

interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  label?: string;
  error?: string;
  hint?: string;
  icon?: ReactNode;
  options: SelectOption[];
  placeholder?: string;
  selectSize?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

const sizeStyles = {
  sm: 'h-9 pl-3 pr-9 text-sm',
  md: 'h-11 pl-4 pr-10 text-sm',
  lg: 'h-12 pl-4 pr-10 text-base',
};

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      label,
      error,
      hint,
      icon,
      options,
      placeholder,
      selectSize = 'md',
      fullWidth = true,
      required,
      id,
      className = '',
      ...rest
    },
    ref,
  ) => {
    const selectId = id || label?.toLowerCase().replace(/\s+/g, '-');
    const hasError = !!error;

    return (
      <div className={`flex flex-col gap-1.5 ${fullWidth ? 'w-full' : ''}`}>
        {label && (
          <label
            htmlFor={selectId}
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

          <select
            ref={ref}
            id={selectId}
            required={required}
            className={[
              // Base
              'w-full appearance-none font-label',
              'bg-[var(--bg-input)] text-[var(--text-primary)]',
              'rounded-[var(--radius-sm)]',
              'border cursor-pointer transition-all duration-200',
              // Size
              sizeStyles[selectSize],
              // Icon padding
              icon ? 'pl-10' : '',
              // Border
              hasError
                ? 'border-[var(--color-error)]'
                : 'border-[var(--border-subtle)] hover:border-[var(--border-default)] focus:border-[var(--border-focus)]',
              // Focus
              'focus:outline-none focus:shadow-[0_0_0_3px_rgba(3,36,75,0.08)]',
              // Disabled
              'disabled:cursor-not-allowed disabled:opacity-50',
              // Dark mode
              'dark:focus:border-[var(--color-gold-400)]',
              className,
            ].join(' ')}
            {...rest}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options.map((option) => (
              <option key={option.value} value={option.value} disabled={option.disabled}>
                {option.label}
              </option>
            ))}
          </select>

          <ChevronDown
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
            size={16}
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

Select.displayName = 'Select';
