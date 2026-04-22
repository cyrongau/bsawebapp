import { useState, useEffect, type ReactNode } from 'react';
import Link from 'next/link';
import { X, PanelLeftClose, PanelLeftOpen, ChevronDown } from 'lucide-react';
import { IconButton } from '@/components/ui/IconButton';

/* ============================================
   Best Academy — Sidebar Component
   Pinnacle Academic Design System
   ============================================ */

interface SidebarNavItem {
  icon: ReactNode;
  label: string;
  href: string;
  active?: boolean;
  badge?: string | number;
  subItems?: SidebarNavItem[];
}

interface SidebarSection {
  title?: string;
  items: SidebarNavItem[];
}

interface SidebarProps {
  brand?: ReactNode;
  sections: SidebarSection[];
  footer?: ReactNode;
  collapsible?: boolean;
  className?: string;
}

/**
 * Internal component for rendering a single Sidebar Nav Item and its children
 */
function NavItem({
  item,
  collapsed,
  onNavigate,
}: {
  item: SidebarNavItem;
  collapsed: boolean;
  onNavigate?: () => void;
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const hasSubItems = !!item.subItems?.length;

  useEffect(() => {
    if (item.active || item.subItems?.some((s) => s.active)) {
      setIsExpanded(true);
    }
  }, [item.active, item.subItems]);

  const handleClick = (e: React.MouseEvent) => {
    if (hasSubItems && !collapsed) {
      e.preventDefault();
      setIsExpanded(!isExpanded);
    } else if (onNavigate) {
      onNavigate();
    }
  };

  const content = (
    <div
      className={[
        'group flex items-center gap-3 rounded-[var(--radius-sm)] px-3 py-2.5 font-label text-sm font-medium transition-all duration-150 cursor-pointer',
        collapsed ? 'justify-center' : '',
        item.active
          ? [
              'bg-[var(--color-navy-50)] text-[var(--color-navy-800)]',
              'border-l-[3px] border-l-[var(--color-gold-400)] -ml-px',
              'dark:bg-[var(--color-navy-800)] dark:text-[var(--color-gold-400)]',
            ].join(' ')
          : [
              'text-[var(--text-secondary)]',
              'hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]',
              'dark:hover:bg-[var(--color-navy-800)]',
            ].join(' '),
      ].join(' ')}
      onClick={handleClick}
      title={collapsed ? item.label : undefined}
    >
      <span className="shrink-0 text-current [&>svg]:h-[18px] [&>svg]:w-[18px]">{item.icon}</span>
      {!collapsed && (
        <>
          <span className="flex-1">{item.label}</span>
          {item.badge !== undefined && (
            <span className="rounded-full bg-[var(--color-gold-400)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--color-navy-950)]">
              {item.badge}
            </span>
          )}
          {hasSubItems && (
            <ChevronDown
              size={14}
              className={['transition-transform duration-200', isExpanded ? 'rotate-180' : ''].join(
                ' ',
              )}
            />
          )}
        </>
      )}
    </div>
  );

  return (
    <li className="list-none">
      {hasSubItems && !collapsed ? (
        <>
          {content}
          <div
            className={[
              'overflow-hidden transition-all duration-300',
              isExpanded ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0',
            ].join(' ')}
          >
            <ul className="mt-1 flex flex-col gap-0.5 border-l border-[var(--border-subtle)] dark:border-[var(--color-navy-800)] ml-5 pl-2">
              {item.subItems?.map((sub) => (
                <li key={sub.href}>
                  <Link
                    href={sub.href}
                    onClick={onNavigate}
                    className={[
                      'flex items-center gap-3 rounded-[var(--radius-sm)] px-3 py-2 font-label text-[13px] font-medium transition-all duration-150 relative group/sub',
                      sub.active
                        ? 'bg-[var(--color-navy-50)] text-[var(--color-navy-800)] dark:bg-[var(--color-navy-800)] dark:text-[var(--color-gold-400)]'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)] dark:hover:bg-[var(--color-navy-800)]',
                    ].join(' ')}
                  >
                    {sub.active && (
                      <div className="absolute left-[-9px] h-1.5 w-1.5 rounded-full bg-[var(--color-gold-400)] shadow-[0_0_8px_var(--color-gold-400)]" />
                    )}
                    {sub.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </>
      ) : (
        <Link href={item.href} onClick={onNavigate}>
          {content}
        </Link>
      )}
    </li>
  );
}

export function Sidebar({
  brand,
  sections,
  footer,
  collapsible = true,
  className = '',
}: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const width = collapsed ? 'w-[var(--sidebar-collapsed)]' : 'w-[var(--sidebar-width)]';

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={[
          'hidden md:flex flex-col shrink-0',
          'h-screen sticky top-0',
          'bg-[var(--bg-sidebar)] border-r border-[var(--border-subtle)]',
          'dark:bg-[var(--color-navy-950)] dark:border-[var(--color-navy-800)]',
          'transition-[width] duration-300 ease-out',
          width,
          className,
        ].join(' ')}
      >
        {/* Brand */}
        {brand && (
          <Link href="/" className="flex h-16 shrink-0 items-center border-b border-[var(--border-subtle)] px-4 dark:border-[var(--color-navy-800)] hover:opacity-80 transition-opacity">
            {!collapsed && brand}
          </Link>
        )}

        {/* Nav Sections */}
        <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Sidebar navigation">
          {sections.map((section, sIdx) => (
            <div key={sIdx} className="mb-6">
              {section.title && !collapsed && (
                <p className="mb-2 px-3 font-label text-[10px] font-semibold uppercase tracking-[0.15em] text-[var(--text-muted)]">
                  {section.title}
                </p>
              )}
              <ul className="flex flex-col gap-0.5">
                {section.items.map((item) => (
                  <NavItem key={item.href} item={item} collapsed={collapsed} />
                ))}
              </ul>
            </div>
          ))}
        </nav>

        {/* Floating Toggle Button */}
        {collapsible && (
          <button
            onClick={() => setCollapsed(!collapsed)}
            className={[
              'absolute top-1/2 -right-3 z-50 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-white text-[var(--color-navy-900)] shadow-md transition-all duration-300 hover:scale-110 dark:bg-[var(--color-navy-900)] dark:text-[var(--color-gold-400)] dark:border-[var(--color-navy-800)]',
              collapsed ? 'rotate-180' : '',
            ].join(' ')}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            <ChevronDown size={14} className="-rotate-90" />
          </button>
        )}

        {/* Footer */}
        {footer && !collapsed && (
          <div className="border-t border-[var(--border-subtle)] p-4 dark:border-[var(--color-navy-800)]">
            {footer}
          </div>
        )}
      </aside>

      {/* Mobile Sidebar Toggle (rendered by parent) */}
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        className="fixed bottom-20 left-4 z-[var(--z-overlay)] flex md:hidden items-center justify-center h-12 w-12 rounded-full bg-[var(--color-navy-800)] text-white shadow-[var(--shadow-lg)]"
        aria-label="Open sidebar"
      >
        <PanelLeftOpen size={20} />
      </button>

      {/* Mobile Sidebar Overlay */}
      {mobileOpen && (
        <>
          <div
            className="fixed inset-0 z-[var(--z-overlay)] bg-black/50 md:hidden"
            onClick={() => setMobileOpen(false)}
            aria-hidden
          />
          <aside className="fixed left-0 top-0 bottom-0 z-[calc(var(--z-overlay)+1)] w-[280px] bg-[var(--bg-sidebar)] shadow-[var(--shadow-xl)] animate-slide-up md:hidden dark:bg-[var(--color-navy-950)]">
            {/* Close */}
            <div className="flex h-16 items-center justify-between border-b border-[var(--border-subtle)] px-4 dark:border-[var(--color-navy-800)]">
              <Link href="/" className="hover:opacity-80 transition-opacity">
                {brand}
              </Link>
              <IconButton
                icon={<X size={18} />}
                label="Close sidebar"
                variant="ghost"
                size="sm"
                onClick={() => setMobileOpen(false)}
              />
            </div>

            <nav className="flex-1 overflow-y-auto px-3 py-4">
              {sections.map((section, sIdx) => (
                <div key={sIdx} className="mb-6">
                  {section.title && (
                    <p className="mb-2 px-3 font-label text-[10px] font-semibold uppercase tracking-[0.15em] text-[var(--text-muted)]">
                      {section.title}
                    </p>
                  )}
                  <ul className="flex flex-col gap-0.5">
                    {section.items.map((item) => (
                      <NavItem
                        key={item.href}
                        item={item}
                        collapsed={false}
                        onNavigate={() => setMobileOpen(false)}
                      />
                    ))}
                  </ul>
                </div>
              ))}
            </nav>

            {footer && (
              <div className="border-t border-[var(--border-subtle)] p-4 dark:border-[var(--color-navy-800)]">
                {footer}
              </div>
            )}
          </aside>
        </>
      )}
    </>
  );
}
