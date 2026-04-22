import { type HTMLAttributes } from 'react';

/* ============================================
   Best Academy — Avatar Component
   Pinnacle Academic Design System
   ============================================ */

type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

interface AvatarProps extends HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  initials?: string;
  size?: AvatarSize;
  ring?: boolean;
}

const sizeStyles: Record<AvatarSize, { container: string; text: string; dimension: number }> = {
  xs: { container: 'h-6 w-6', text: 'text-[10px]', dimension: 24 },
  sm: { container: 'h-8 w-8', text: 'text-xs', dimension: 32 },
  md: { container: 'h-10 w-10', text: 'text-sm', dimension: 40 },
  lg: { container: 'h-12 w-12', text: 'text-base', dimension: 48 },
  xl: { container: 'h-16 w-16', text: 'text-lg', dimension: 64 },
  '2xl': { container: 'h-24 w-24', text: 'text-2xl', dimension: 96 },
};

export function Avatar({
  src,
  alt = '',
  initials,
  size = 'md',
  ring = false,
  className = '',
  ...rest
}: AvatarProps) {
  const styles = sizeStyles[size];
  const ringStyle = ring
    ? 'ring-2 ring-white dark:ring-[var(--color-navy-800)] ring-offset-1'
    : '';

  return (
    <div
      className={[
        'relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full',
        styles.container,
        ringStyle,
        className,
      ].join(' ')}
      {...rest}
    >
      {src ? (
        <img
          src={src}
          alt={alt}
          width={styles.dimension}
          height={styles.dimension}
          className="h-full w-full object-cover"
        />
      ) : (
        <div
          className={[
            'flex h-full w-full items-center justify-center',
            'bg-[var(--color-navy-800)] text-white font-label font-semibold',
            'dark:bg-[var(--color-gold-400)] dark:text-[var(--color-navy-950)]',
            styles.text,
          ].join(' ')}
        >
          {initials || '?'}
        </div>
      )}
    </div>
  );
}
