import { type ElementType, type ReactNode } from 'react';

/* ============================================
   Best Academy — Typography Components
   Pinnacle Academic Design System
   ============================================ */

// ============================================
// Heading Component
// ============================================
type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

interface HeadingProps {
  children: ReactNode;
  className?: string;
  muted?: boolean;
  level?: HeadingLevel;
  as?: ElementType;
  display?: boolean;
  id?: string;
}

const headingStyles: Record<HeadingLevel, string> = {
  1: 'text-4xl font-bold leading-[1.2] tracking-tight',
  2: 'text-[1.75rem] font-semibold leading-[1.25] tracking-tight',
  3: 'text-[1.375rem] font-semibold leading-[1.3]',
  4: 'text-lg font-semibold leading-[1.4]',
  5: 'text-base font-semibold leading-[1.4]',
  6: 'text-sm font-semibold leading-[1.4]',
};

export function Heading({
  level = 1,
  as,
  display = false,
  muted = false,
  className = '',
  children,
  ...rest
}: HeadingProps) {
  const Tag = as || (`h${level}` as ElementType);
  const baseStyle = display
    ? 'text-5xl font-bold leading-[1.1] tracking-tight'
    : headingStyles[level];
  const colorStyle = muted ? 'text-[var(--text-secondary)]' : 'text-[var(--text-primary)]';

  return (
    <Tag
      className={`font-heading ${baseStyle} ${colorStyle} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}

// ============================================
// SectionLabel Component (Uppercase labels above headings)
// ============================================
interface SectionLabelProps {
  children: ReactNode;
  className?: string;
  as?: ElementType;
}

export function SectionLabel({
  as: Tag = 'span',
  className = '',
  children,
}: SectionLabelProps) {
  return (
    <Tag
      className={`font-label text-xs font-semibold uppercase tracking-[0.15em] text-[var(--color-gold-400)] ${className}`}
    >
      {children}
    </Tag>
  );
}

// ============================================
// Body Component
// ============================================
type BodySize = 'lg' | 'base' | 'sm';

interface BodyProps {
  children: ReactNode;
  className?: string;
  muted?: boolean;
  size?: BodySize;
  as?: ElementType;
  strong?: boolean;
}

const bodySizes: Record<BodySize, string> = {
  lg: 'text-lg leading-[1.6]',
  base: 'text-base leading-[1.6]',
  sm: 'text-sm leading-[1.5]',
};

export function Body({
  size = 'base',
  as: Tag = 'p',
  strong = false,
  muted = false,
  className = '',
  children,
}: BodyProps) {
  const colorStyle = muted ? 'text-[var(--text-secondary)]' : 'text-[var(--text-primary)]';
  const weightStyle = strong ? 'font-medium' : 'font-normal';

  return (
    <Tag
      className={`font-body ${bodySizes[size]} ${colorStyle} ${weightStyle} ${className}`}
    >
      {children}
    </Tag>
  );
}

// ============================================
// Label Component (Form labels, metadata)
// ============================================
interface LabelProps {
  children: ReactNode;
  className?: string;
  muted?: boolean;
  as?: ElementType;
  htmlFor?: string;
  required?: boolean;
  uppercase?: boolean;
}

export function Label({
  as = 'label',
  htmlFor,
  required = false,
  uppercase = true,
  muted = false,
  className = '',
  children,
}: LabelProps) {
  const Tag = as;
  const colorStyle = muted ? 'text-[var(--text-muted)]' : 'text-[var(--text-primary)]';
  const caseStyle = uppercase ? 'uppercase tracking-[0.08em]' : '';

  return (
    <Tag
      className={`font-label text-[0.8125rem] font-medium leading-[1.4] ${colorStyle} ${caseStyle} ${className}`}
      htmlFor={Tag === 'label' ? htmlFor : undefined}
    >
      {children}
      {required && <span className="ml-1 text-[var(--color-error)]">*</span>}
    </Tag>
  );
}

// ============================================
// Caption Component (Timestamps, small metadata)
// ============================================
interface CaptionProps {
  children: ReactNode;
  className?: string;
  muted?: boolean;
  as?: ElementType;
}

export function Caption({
  as: Tag = 'span',
  muted = true,
  className = '',
  children,
}: CaptionProps) {
  const colorStyle = muted ? 'text-[var(--text-muted)]' : 'text-[var(--text-secondary)]';

  return (
    <Tag
      className={`font-label text-xs leading-[1.4] ${colorStyle} ${className}`}
    >
      {children}
    </Tag>
  );
}
