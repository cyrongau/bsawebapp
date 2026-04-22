import { forwardRef, type InputHTMLAttributes } from 'react';
import { Check } from 'lucide-react';

/* ============================================
   Best Academy — Checkbox Component
   Pinnacle Academic Design System
   ============================================ */

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: string;
  description?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, description, id, className = '', ...rest }, ref) => {
    const checkboxId = id || label?.toLowerCase().replace(/\s+/g, '-');

    return (
      <label
        htmlFor={checkboxId}
        className={`group inline-flex cursor-pointer items-start gap-3 select-none ${className}`}
      >
        <div className="relative mt-0.5 flex shrink-0">
          <input
            ref={ref}
            type="checkbox"
            id={checkboxId}
            className="peer sr-only"
            {...rest}
          />
          <div
            className={[
              'flex h-[18px] w-[18px] items-center justify-center',
              'rounded-[var(--radius-xs)] border transition-all duration-150',
              'border-[var(--border-default)] bg-[var(--bg-surface)]',
              // Checked state
              'peer-checked:border-[var(--color-navy-800)] peer-checked:bg-[var(--color-navy-800)]',
              // Focus
              'peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--color-navy-800)]/20 peer-focus-visible:ring-offset-1',
              // Hover
              'group-hover:border-[var(--color-navy-400)]',
              // Disabled
              'peer-disabled:cursor-not-allowed peer-disabled:opacity-50',
              // Dark mode
              'dark:bg-[var(--color-navy-900)] dark:border-[var(--color-navy-600)]',
              'dark:peer-checked:bg-[var(--color-gold-400)] dark:peer-checked:border-[var(--color-gold-400)]',
            ].join(' ')}
          >
            <Check
              size={12}
              strokeWidth={3}
              className="hidden text-white peer-checked:block dark:peer-checked:text-[var(--color-navy-950)]"
            />
          </div>
          {/* Re-render the check based on checked state using CSS sibling selector */}
          <Check
            size={12}
            strokeWidth={3}
            className="pointer-events-none absolute left-[3px] top-[3px] hidden text-white peer-checked:block dark:peer-checked:text-[var(--color-navy-950)]"
          />
        </div>

        {(label || description) && (
          <div className="flex flex-col">
            {label && (
              <span className="font-label text-sm text-[var(--text-primary)]">{label}</span>
            )}
            {description && (
              <span className="font-label text-xs text-[var(--text-muted)]">{description}</span>
            )}
          </div>
        )}
      </label>
    );
  },
);

Checkbox.displayName = 'Checkbox';
