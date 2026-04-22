'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Globe, Accessibility, Mail } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { IconButton } from '@/components/ui/IconButton';
import { useTheme } from '@/components/providers/ThemeProvider';

/* ============================================
   Best Academy — Footer Component
   Pinnacle Academic Design System
   ============================================ */

// ---- Simple Footer (Login, Dashboard pages) ----
interface SimpleFooterProps {
  className?: string;
}

export function SimpleFooter({ className = '' }: SimpleFooterProps) {
  const { resolvedTheme } = useTheme();
  const logoSrc = resolvedTheme === 'dark' ? '/logo/site-logo-dark.png' : '/logo/site-logo-light.png';

  return (
    <footer
      className={[
        'border-t border-[var(--border-subtle)]',
        'bg-[var(--bg-surface)] dark:bg-[var(--color-navy-950)] dark:border-[var(--color-navy-800)]',
        className,
      ].join(' ')}
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row lg:px-6">
        <Link href="/" className="shrink-0">
          <Image src={logoSrc} alt="Best Academy" width={140} height={36} className="h-8 w-auto" />
        </Link>
        <nav className="flex flex-wrap items-center gap-4 sm:gap-6" aria-label="Footer links">
          {['Privacy Policy', 'Terms of Service', 'Campus Map', 'Staff Portal', 'Careers'].map(
            (label) => (
              <Link
                key={label}
                href="#"
                className="font-label text-xs font-medium uppercase tracking-wider text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
              >
                {label}
              </Link>
            ),
          )}
        </nav>
      </div>
      <div className="mx-auto max-w-7xl border-t border-[var(--border-subtle)] px-4 py-4 dark:border-[var(--color-navy-800)] lg:px-6">
        <p className="font-label text-xs text-[var(--text-muted)]">
          © {new Date().getFullYear()} Best Academy. Accredited British Curriculum Excellence.
        </p>
      </div>
    </footer>
  );
}

// ---- Full Footer (Landing, Course Library pages) ----
interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

interface FullFooterProps {
  columns?: FooterColumn[];
  showNewsletter?: boolean;
  className?: string;
}

const defaultColumns: FooterColumn[] = [
  {
    title: 'Academic',
    links: [
      { label: 'Course Catalog', href: '/courses' },
      { label: 'Certifications', href: '/certifications' },
      { label: 'Scholarships', href: '/scholarships' },
      { label: 'Faculty', href: '/faculty' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Help Center', href: '/help' },
      { label: 'Community', href: '/community' },
      { label: 'Library Access', href: '/library' },
      { label: 'Events', href: '/events' },
    ],
  },
];

export function FullFooter({
  columns = defaultColumns,
  showNewsletter = true,
  className = '',
}: FullFooterProps) {
  const { resolvedTheme } = useTheme();
  const logoSrc = resolvedTheme === 'dark' ? '/logo/site-logo-dark.png' : '/logo/site-logo-light.png';

  return (
    <footer
      className={[
        'border-t border-[var(--border-subtle)]',
        'bg-[var(--bg-surface)] dark:bg-[var(--color-navy-950)] dark:border-[var(--color-navy-800)]',
        className,
      ].join(' ')}
    >
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:px-6">
        {/* Brand Column */}
        <div className="flex flex-col gap-4">
          <Link href="/" className="mb-2 shrink-0">
             <Image src={logoSrc} alt="Best Academy" width={160} height={40} className="h-10 w-auto" />
          </Link>
          <p className="max-w-xs font-body text-sm text-[var(--text-secondary)]">
            Pioneering the future of digital education through authoritative content and premium
            learning experiences for the modern scholar.
          </p>
          <div className="flex items-center gap-2">
            <IconButton icon={<Globe size={16} />} label="Website" variant="ghost" size="sm" />
            <IconButton icon={<Accessibility size={16} />} label="Accessibility" variant="ghost" size="sm" />
            <IconButton icon={<Mail size={16} />} label="Contact" variant="ghost" size="sm" />
          </div>
        </div>

        {/* Dynamic Columns */}
        {columns.map((col) => (
          <div key={col.title} className="flex flex-col gap-3">
            <p className="font-label text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-primary)]">
              {col.title}
            </p>
            <ul className="flex flex-col gap-2">
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="font-body text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Newsletter Column */}
        {showNewsletter && (
          <div className="flex flex-col gap-3">
            <p className="font-label text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-primary)]">
              Newsletter
            </p>
            <p className="font-body text-sm text-[var(--text-secondary)]">
              Get the latest academic insights delivered weekly.
            </p>
            <div className="flex gap-2">
              <Input placeholder="Email" inputSize="sm" />
              <Button size="sm" className="shrink-0">
                Subscribe
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[var(--border-subtle)] dark:border-[var(--color-navy-800)]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-4 sm:flex-row lg:px-6">
          <p className="font-label text-xs text-[var(--text-muted)]">
            © {new Date().getFullYear()} Best Academy Global Institutions. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link
              href="#"
              className="font-label text-xs font-medium uppercase tracking-wider text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              className="font-label text-xs font-medium uppercase tracking-wider text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
            >
              Terms of Admission
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
