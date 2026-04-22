'use client';

import Link from 'next/link';
import { type ReactNode } from 'react';

/* ============================================
   Best Academy — Bottom Navigation Component
   Pinnacle Academic Design System (Mobile Only)
   ============================================ */

interface BottomNavItem {
  icon: ReactNode;
  label: string;
  href: string;
  active?: boolean;
}

interface BottomNavProps {
  items: BottomNavItem[];
  className?: string;
}

export function BottomNav({ items, className = '' }: BottomNavProps) {
  return (
    <nav
      className={[
        'fixed bottom-0 left-0 right-0 z-[var(--z-sticky)]',
        'flex md:hidden',
        'bg-[var(--bg-nav)]/95 backdrop-blur-sm',
        'border-t border-[var(--border-subtle)]',
        'dark:bg-[var(--color-navy-950)]/95 dark:border-[var(--color-navy-800)]',
        'pb-[env(safe-area-inset-bottom)]',
        className,
      ].join(' ')}
      aria-label="Mobile navigation"
    >
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={[
            'flex flex-1 flex-col items-center justify-center gap-1 py-2 transition-colors',
            item.active
              ? 'text-[var(--color-navy-800)] dark:text-[var(--color-gold-400)]'
              : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]',
          ].join(' ')}
        >
          <span className="relative">
            <span className="[&>svg]:h-5 [&>svg]:w-5">{item.icon}</span>
            {item.active && (
              <span className="absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[var(--color-gold-400)]" />
            )}
          </span>
          <span className="font-label text-[10px] font-medium">{item.label}</span>
        </Link>
      ))}
    </nav>
  );
}
