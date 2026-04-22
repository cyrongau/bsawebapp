import { type HTMLAttributes, type ReactNode } from 'react';

/* ============================================
   Best Academy — Card Component
   Pinnacle Academic Design System
   ============================================ */

type CardVariant = 'default' | 'navy' | 'highlight' | 'flat' | 'gold';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  hoverable?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  border?: boolean;
  children: ReactNode;
}

const variantStyles: Record<CardVariant, string> = {
  default: [
    'bg-[var(--bg-surface)] border border-[var(--border-subtle)]',
    'text-[var(--text-primary)] shadow-[var(--shadow-sm)]',
  ].join(' '),
  navy: [
    'bg-[var(--color-navy-800)] text-white border border-[var(--color-navy-700)]',
    'shadow-[var(--shadow-sm)] dark:bg-[var(--color-navy-950)]',
  ].join(' '),
  highlight: [
    'bg-[var(--bg-surface)] border border-[var(--border-subtle)]',
    'border-l-[3px] border-l-[var(--color-gold-400)]',
    'text-[var(--text-primary)] shadow-[var(--shadow-sm)]',
  ].join(' '),
  flat: ['bg-[var(--bg-secondary)] border border-transparent', 'text-[var(--text-primary)]'].join(
    ' ',
  ),
  gold: [
    'bg-[var(--color-gold-400)] text-[var(--color-navy-950)]',
    'border border-[var(--color-gold-500)]',
  ].join(' '),
};

const paddingStyles = {
  none: '',
  sm: 'p-3',
  md: 'p-4',
  lg: 'p-6',
};

export function Card({
  variant = 'default',
  hoverable = false,
  padding = 'md',
  border = false,
  className = '',
  children,
  ...rest
}: CardProps) {
  return (
    <div
      className={[
        'rounded-[var(--radius-sm)] overflow-hidden',
        variantStyles[variant],
        paddingStyles[padding],
        border ? 'border border-[var(--border-subtle)]' : '',
        hoverable ? 'card-hover cursor-pointer' : '',
        className,
      ].join(' ')}
      {...rest}
    >
      {children}
    </div>
  );
}

// ---- Card.Header ----
interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  action?: ReactNode;
}

function CardHeader({ children, action, className = '', ...rest }: CardHeaderProps) {
  return (
    <div className={`flex items-center justify-between ${className}`} {...rest}>
      <div>{children}</div>
      {action && <div>{action}</div>}
    </div>
  );
}

// ---- Card.Body ----
function CardBody({ children, className = '', ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`${className}`} {...rest}>
      {children}
    </div>
  );
}

// ---- Card.Footer ----
function CardFooter({ children, className = '', ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`flex items-center justify-between pt-3 border-t border-[var(--border-subtle)] dark:border-[var(--color-navy-700)] ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}

// ---- Card.Image ----
interface CardImageProps extends HTMLAttributes<HTMLDivElement> {
  src: string;
  alt: string;
  badge?: ReactNode;
  aspectRatio?: 'video' | 'square' | 'wide';
}

function CardImage({
  src,
  alt,
  badge,
  aspectRatio = 'video',
  className = '',
  ...rest
}: CardImageProps) {
  const aspectStyles = {
    video: 'aspect-video',
    square: 'aspect-square',
    wide: 'aspect-[21/9]',
  };

  return (
    <div
      className={`relative overflow-hidden rounded-[var(--radius-sm)] ${aspectStyles[aspectRatio]} ${className}`}
      {...rest}
    >
      <img src={src} alt={alt} className="h-full w-full object-cover" />
      {badge && <div className="absolute left-3 top-3 flex gap-1.5">{badge}</div>}
    </div>
  );
}

// Attach sub-components
Card.Header = CardHeader;
Card.Body = CardBody;
Card.Footer = CardFooter;
Card.Image = CardImage;
