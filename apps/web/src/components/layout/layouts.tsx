import { type HTMLAttributes, type ReactNode } from 'react';

/* ============================================
   Best Academy — Layout Primitives
   Pinnacle Academic Design System
   ============================================ */

// ============================================
// ContentSection — Max-width container with padding
// ============================================
interface ContentSectionProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  padding?: boolean;
}

const maxWidthStyles = {
  sm: 'max-w-2xl',
  md: 'max-w-4xl',
  lg: 'max-w-5xl',
  xl: 'max-w-6xl',
  '2xl': 'max-w-7xl',
  full: 'max-w-full',
};

export function ContentSection({
  children,
  maxWidth = '2xl',
  padding = true,
  className = '',
  ...rest
}: ContentSectionProps) {
  return (
    <div
      className={[
        'mx-auto w-full',
        maxWidthStyles[maxWidth],
        padding ? 'px-4 lg:px-6' : '',
        className,
      ].join(' ')}
      {...rest}
    >
      {children}
    </div>
  );
}

// ============================================
// PublicLayout — TopNav + content + Footer
// ============================================
interface PublicLayoutProps {
  children: ReactNode;
  className?: string;
}

export function PublicLayout({ children, className = '' }: PublicLayoutProps) {
  return (
    <div className={`flex min-h-screen flex-col ${className}`}>
      {children}
    </div>
  );
}

// ============================================
// DashboardLayout — Sidebar + main + optional right sidebar
// ============================================
interface DashboardLayoutProps {
  sidebar: ReactNode;
  children: ReactNode;
  rightSidebar?: ReactNode;
  className?: string;
}

export function DashboardLayout({
  sidebar,
  children,
  rightSidebar,
  className = '',
}: DashboardLayoutProps) {
  return (
    <div className={`flex min-h-screen ${className}`}>
      {sidebar}
      <main className="flex flex-1 flex-col overflow-x-hidden">
        <div className="flex flex-1">
          <div className="flex-1 p-4 lg:p-6">{children}</div>
          {rightSidebar && (
            <aside className="hidden w-[320px] shrink-0 border-l border-[var(--border-subtle)] p-4 lg:block dark:border-[var(--color-navy-700)]">
              {rightSidebar}
            </aside>
          )}
        </div>
      </main>
    </div>
  );
}

// ============================================
// AuthLayout — Centered card on neutral background
// ============================================
interface AuthLayoutProps {
  children: ReactNode;
  className?: string;
}

export function AuthLayout({ children, className = '' }: AuthLayoutProps) {
  return (
    <div
      className={[
        'flex min-h-screen flex-col',
        'bg-[var(--bg-primary)]',
        className,
      ].join(' ')}
    >
      <main className="flex flex-1 items-center justify-center p-4">
        {children}
      </main>
    </div>
  );
}

// ============================================
// SplitPanel — Two columns (e.g., login card)
// ============================================
interface SplitPanelProps extends HTMLAttributes<HTMLDivElement> {
  left: ReactNode;
  right: ReactNode;
  leftWidth?: string;
}

export function SplitPanel({
  left,
  right,
  leftWidth = '45%',
  className = '',
  ...rest
}: SplitPanelProps) {
  return (
    <div
      className={[
        'flex overflow-hidden rounded-[var(--radius-sm)]',
        'bg-[var(--bg-surface)] shadow-[var(--shadow-lg)]',
        'dark:bg-[var(--color-navy-900)]',
        className,
      ].join(' ')}
      {...rest}
    >
      <div
        className="hidden md:flex flex-col justify-between"
        style={{ width: leftWidth, minWidth: leftWidth }}
      >
        {left}
      </div>
      <div className="flex flex-1 flex-col">{right}</div>
    </div>
  );
}

// ============================================
// BentoGrid — CSS Grid for academic pathways
// ============================================
interface BentoGridProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  columns?: 2 | 3 | 4;
}

export function BentoGrid({
  children,
  columns = 3,
  className = '',
  ...rest
}: BentoGridProps) {
  const colStyles = {
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
  };

  return (
    <div
      className={[
        'grid gap-4',
        colStyles[columns],
        className,
      ].join(' ')}
      {...rest}
    >
      {children}
    </div>
  );
}

// ============================================
// KPIRow — Horizontal row of 4 metric cards
// ============================================
interface KPIRowProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function KPIRow({ children, className = '', ...rest }: KPIRowProps) {
  return (
    <div
      className={[
        'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4',
        className,
      ].join(' ')}
      {...rest}
    >
      {children}
    </div>
  );
}

// ============================================
// PageHeader — Section header with optional action
// ============================================
interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  action,
  className = '',
}: PageHeaderProps) {
  return (
    <div className={`flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between ${className}`}>
      <div>
        {eyebrow && (
          <p className="mb-1 font-label text-xs font-semibold uppercase tracking-[0.15em] text-[var(--color-gold-400)]">
            {eyebrow}
          </p>
        )}
        <h1 className="font-heading text-[1.75rem] font-bold text-[var(--text-primary)] lg:text-4xl">
          {title}
        </h1>
        {description && (
          <p className="mt-2 max-w-2xl font-body text-base text-[var(--text-secondary)]">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
