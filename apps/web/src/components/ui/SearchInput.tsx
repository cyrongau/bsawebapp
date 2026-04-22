import { forwardRef, type InputHTMLAttributes } from 'react';
import { Search } from 'lucide-react';

/* ============================================
   Best Academy — Search Input Component
   Pinnacle Academic Design System
   ============================================ */

interface SearchInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  inputSize?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'pill';
  fullWidth?: boolean;
}

const sizeStyles = {
  sm: 'h-9 pl-9 pr-3 text-sm',
  md: 'h-11 pl-10 pr-4 text-sm',
  lg: 'h-12 pl-11 pr-5 text-base',
};

const iconSizes = {
  sm: 14,
  md: 16,
  lg: 18,
};

export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
  (
    {
      inputSize = 'md',
      variant = 'default',
      fullWidth = true,
      placeholder = 'Search...',
      className = '',
      ...rest
    },
    ref,
  ) => {
    const radiusStyle = variant === 'pill' ? 'rounded-full' : 'rounded-[var(--radius-sm)]';

    return (
      <div className={`relative ${fullWidth ? 'w-full' : ''}`}>
        <Search
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
          size={iconSizes[inputSize]}
        />
        <input
          ref={ref}
          type="search"
          placeholder={placeholder}
          className={[
            'w-full font-label',
            'bg-[var(--bg-input)] text-[var(--text-primary)]',
            radiusStyle,
            'border border-[var(--border-subtle)]',
            'transition-all duration-200',
            'placeholder:text-[var(--text-muted)]',
            'hover:border-[var(--border-default)]',
            'focus:border-[var(--border-focus)] focus:shadow-[0_0_0_3px_rgba(3,36,75,0.08)] focus:outline-none',
            // Dark mode
            'dark:bg-[var(--color-navy-900)] dark:border-[var(--color-navy-700)]',
            'dark:focus:border-[var(--color-gold-400)] dark:focus:shadow-[0_0_0_3px_rgba(237,197,76,0.1)]',
            // Size
            sizeStyles[inputSize],
            // Remove default search styling
            '[&::-webkit-search-cancel-button]:hidden',
            '[&::-webkit-search-decoration]:hidden',
            className,
          ].join(' ')}
          {...rest}
        />
      </div>
    );
  },
);

SearchInput.displayName = 'SearchInput';
