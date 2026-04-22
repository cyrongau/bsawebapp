'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Bell, Menu, User, X, LogIn, UserPlus, LogOut, ChevronDown, UserCircle, Settings, LogOut as LogOutIcon } from 'lucide-react';
import { useTheme } from '@/components/providers/ThemeProvider';
import { Heading, Body, Label, Caption } from '@/components/ui/Typography';
import { Button } from '@/components/ui/Button';
import { SearchInput } from '@/components/ui/SearchInput';
import { IconButton } from '@/components/ui/IconButton';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { Avatar } from '@/components/ui/Avatar';
import { useRouter } from 'next/navigation';

/* ============================================
   Best Academy — Top Navigation Component
   Pinnacle Academic Design System
   ============================================ */

interface NavLink {
  label: string;
  href: string;
  active?: boolean;
  children?: NavLink[];
}

interface TopNavProps {
  variant?: 'public' | 'auth' | 'dashboard';
  links?: NavLink[];
  showSearch?: boolean;
  showNotifications?: boolean;
  notificationCount?: number;
  showUser?: boolean;
  userAvatar?: string;
  userName?: string;
  userSubtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
  className?: string;
}

export function TopNav({
  variant = 'public',
  links = [],
  showSearch = false,
  showNotifications = false,
  notificationCount = 0,
  showUser = false,
  userAvatar,
  userName,
  userSubtitle,
  ctaLabel,
  ctaHref = '#',
  className = '',
}: TopNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedLinks, setExpandedLinks] = useState<string[]>([]);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<{ name: string; role: string; avatar: string } | null>(null);
  const { resolvedTheme } = useTheme();
  const router = useRouter();

  useEffect(() => {
    const session = document.cookie.includes('bsa-session=true');
    setIsLoggedIn(session);

    if (session) {
      const role = localStorage.getItem('bsa-dev-role') || 'STUDENT';
      setCurrentUser({
        name: role === 'ADMIN' ? 'System Admin' : 'John Student',
        role: role,
        avatar: role === 'ADMIN' ? '/assets/branding/tutors/avatar-6.png' : '/assets/branding/tutors/avatar-2.png'
      });
    }
  }, []);

  const handleLogout = () => {
    document.cookie = 'bsa-session=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;';
    localStorage.removeItem('bsa-dev-role');
    setIsLoggedIn(false);
    setCurrentUser(null);
    router.push('/');
  };

  const logoSrc =
    resolvedTheme === 'dark'
      ? '/logo/site-logo-dark.png'
      : '/logo/site-logo-light.png';

  const toggleMobileLink = (label: string) => {
    setExpandedLinks(prev => 
      prev.includes(label) ? prev.filter(l => l !== label) : [...prev, label]
    );
  };

  return (
    <>
      <header
        className={[
          'sticky top-0 z-[var(--z-sticky)]',
          'bg-[var(--bg-nav)]/95 backdrop-blur-sm',
          'border-b border-[var(--border-subtle)]',
          'dark:border-[var(--color-navy-700)]',
          className,
        ].join(' ')}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 lg:px-6">
          {/* Left: Logo */}
          <Link href="/" className="flex shrink-0 items-center gap-2.5">
            <Image
              src={logoSrc}
              alt="Best Academy"
              width={160}
              height={48}
              className="h-12 w-auto"
              priority
            />
          </Link>

          {/* Center: Navigation Links (Desktop) */}
          {links.length > 0 && (
            <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
              {links.map((link) => (
                <div 
                  key={link.href} 
                  className="relative group"
                  onMouseEnter={() => setActiveDropdown(link.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    href={link.href}
                    className={[
                      'flex items-center gap-1 px-3 py-2 font-label text-sm font-medium transition-colors',
                      link.active
                        ? 'text-[var(--text-primary)] after:absolute after:bottom-0 after:left-3 after:right-3 after:h-0.5 after:bg-[var(--color-gold-400)] after:content-[""]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                    ].join(' ')}
                  >
                    {link.label}
                    {link.children && (
                      <ChevronDown ize={14} className={`transition-transform duration-200 ${activeDropdown === link.label ? 'rotate-180' : ''}`} />
                    )}
                  </Link>
                  
                  {link.children && activeDropdown === link.label && (
                    <div className="absolute left-0 top-full pt-2 w-48 animate-in fade-in slide-in-from-top-2 duration-200">
                      <div className="rounded-lg bg-white p-2 shadow-[var(--shadow-lg)] ring-1 ring-black/5 dark:bg-[var(--color-navy-900)] dark:ring-white/10 overflow-hidden">
                        {link.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="block rounded-md px-3 py-2 text-sm text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)] dark:hover:bg-[var(--color-navy-800)] transition-colors"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>
          )}

          {/* Right: Actions */}
          <div className="flex items-center gap-2">
            {/* Search (Desktop) */}
            {showSearch && variant === 'dashboard' && (
              <div className="hidden w-64 lg:block xl:w-80">
                <SearchInput
                  inputSize="sm"
                  placeholder="Search courses, grades, or faculty..."
                />
              </div>
            )}

            <ThemeToggle size="sm" />

            {showNotifications && (
              <IconButton
                icon={<Bell size={18} />}
                label="Notifications"
                badge={notificationCount || true}
              />
            )}

            {showUser && (
              <div className="hidden items-center gap-3 md:flex">
                {userName && (
                  <div className="text-right">
                    <p className="font-label text-sm font-medium text-[var(--text-primary)]">{userName}</p>
                    {userSubtitle && (
                      <p className="font-label text-xs text-[var(--text-muted)]">{userSubtitle}</p>
                    )}
                  </div>
                )}
                <Avatar src={userAvatar} initials={userName?.charAt(0)} size="md" ring />
              </div>
            )}

             {isLoggedIn ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className={[
                    'flex items-center gap-3 rounded-full hover:bg-[var(--bg-secondary)] dark:hover:bg-[var(--color-navy-800)] p-1.5 transition-all outline-none',
                    userDropdownOpen ? 'bg-[var(--bg-secondary)] dark:bg-[var(--color-navy-800)]' : ''
                  ].join(' ')}
                >
                  <Avatar src={currentUser?.avatar} initials={currentUser?.name.charAt(0)} size="sm" ring />
                  <div className="hidden text-left lg:block">
                     <p className="font-label text-xs font-bold text-[var(--text-primary)]">{currentUser?.name}</p>
                     <p className="text-[9px] font-black uppercase tracking-widest text-[var(--color-gold-600)]">{currentUser?.role}</p>
                  </div>
                  <ChevronDown size={14} className={`text-[var(--text-muted)] transition-transform duration-200 ${userDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Authenticated Dropdown */}
                {userDropdownOpen && (
                  <div className="absolute right-0 mt-3 w-64 animate-in fade-in zoom-in-95 slide-in-from-top-2 duration-200 origin-top-right rounded-2xl bg-white p-2 shadow-2xl ring-1 ring-black/5 dark:bg-[var(--color-navy-900)] dark:ring-white/10 z-[var(--z-dropdown)]">
                    <div className="border-b border-[var(--border-subtle)] dark:border-white/5 px-4 py-4 mb-2">
                       <Label className="font-black text-xs uppercase tracking-widest text-[var(--text-muted)] pb-2 block">Institutional Account</Label>
                       <p className="font-heading text-base font-bold text-[var(--text-primary)]">{currentUser?.name}</p>
                       <Caption muted>{currentUser?.role} Protocol Access</Caption>
                    </div>
                    
                    <div className="space-y-1">
                      <Link 
                        href="/profile" 
                        className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)] dark:hover:bg-white/5 transition-colors"
                        onClick={() => setUserDropdownOpen(false)}
                      >
                        <UserCircle size={18} className="text-[var(--color-gold-500)]" />
                        <span>View Academic Profile</span>
                      </Link>
                      <Link 
                        href="/settings" 
                        className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)] dark:hover:bg-white/5 transition-colors"
                        onClick={() => setUserDropdownOpen(false)}
                      >
                        <Settings size={18} className="text-[var(--color-gold-500)]" />
                        <span>Account Settings</span>
                      </Link>
                    </div>

                    <div className="mt-2 border-t border-[var(--border-subtle)] dark:border-white/5 pt-2">
                      <button 
                        onClick={handleLogout}
                        className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
                      >
                        <LogOutIcon size={18} />
                        <span>Secure Logout</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className={[
                    'flex items-center gap-1 rounded-full p-1 transition-all',
                    'hover:bg-[var(--bg-secondary)] dark:hover:bg-[var(--color-navy-800)]',
                    userDropdownOpen ? 'bg-[var(--bg-secondary)] dark:bg-[var(--color-navy-800)] ring-2 ring-[var(--color-gold-400)]/30' : ''
                  ].join(' ')}
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-navy-50)] text-[var(--color-navy-600)] dark:bg-[var(--color-navy-900)] dark:text-[var(--color-gold-400)]">
                    <User size={18} />
                  </div>
                  <ChevronDown size={14} className={`text-[var(--text-muted)] transition-transform duration-200 ${userDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Guest Dropdown */}
                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 animate-in fade-in zoom-in-95 slide-in-from-top-2 duration-200 origin-top-right rounded-xl bg-white p-2 shadow-[var(--shadow-lg)] ring-1 ring-black/5 dark:bg-[var(--color-navy-900)] dark:ring-white/10 z-[var(--z-dropdown)]">
                    <div className="mb-1 px-3 py-2">
                       <p className="text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)]">Guest Account</p>
                    </div>
                    <Link 
                      href="/login" 
                      className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)] dark:hover:bg-[var(--color-navy-800)] transition-colors"
                      onClick={() => setUserDropdownOpen(false)}
                    >
                      <LogIn size={16} />
                      <span className="font-medium">Sign In</span>
                    </Link>
                    <Link 
                      href="/register" 
                      className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)] dark:hover:bg-[var(--color-navy-800)] transition-colors"
                      onClick={() => setUserDropdownOpen(false)}
                    >
                      <UserPlus size={16} />
                      <span className="font-medium">Create Account</span>
                    </Link>
                  </div>
                )}
              </div>
            )}

            {ctaLabel && (!isLoggedIn || currentUser?.role !== 'STUDENT') && (
              <Link href={ctaHref} className="hidden md:block">
                <Button size="sm">{ctaLabel}</Button>
              </Link>
            )}

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-[var(--radius-sm)] p-2 text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-surface-hover)] md:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Off-Canvas Drawer Overlay */}
      <div 
        className={`fixed inset-0 z-[var(--z-modal)] md:hidden transition-opacity duration-300 ease-in-out ${
          mobileOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
          aria-hidden
        />
        
        {/* Drawer Panel */}
        <div 
          className={`absolute top-0 right-0 h-full w-4/5 max-w-sm bg-[var(--color-navy-950)] shadow-2xl flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
            <Image
              src="/logo/site-logo-dark.png"
              alt="Best Academy"
              width={140}
              height={36}
              className="h-8 w-auto"
            />
            <button
              type="button"
              className="rounded-full p-2 text-white/70 hover:bg-white/10 hover:text-white transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              <X size={20} />
            </button>
          </div>

          {/* Drawer Content / Nav */}
          <div className="flex-1 overflow-y-auto px-6 py-8">
            <nav className="flex flex-col gap-2">
              {links.map((link) => (
                <div key={link.href} className="flex flex-col">
                  <div className="flex items-center justify-between">
                    <Link
                      href={link.href}
                      className={[
                        'flex-1 rounded-[var(--radius-sm)] px-4 py-3 font-heading text-lg font-semibold transition-colors',
                        link.active
                          ? 'bg-[var(--color-gold-400)] text-[var(--color-navy-950)]'
                          : 'text-white/90 hover:bg-white/10 hover:text-white',
                      ].join(' ')}
                      onClick={() => !link.children && setMobileOpen(false)}
                    >
                      {link.label}
                    </Link>
                    {link.children && (
                      <button
                        onClick={() => toggleMobileLink(link.label)}
                        className="p-3 text-white/50 hover:text-white transition-colors"
                      >
                        <ChevronDown size={20} className={`transition-transform duration-200 ${expandedLinks.includes(link.label) ? 'rotate-180' : ''}`} />
                      </button>
                    )}
                  </div>
                  
                  {link.children && expandedLinks.includes(link.label) && (
                    <div className="ml-4 mt-1 flex flex-col gap-1 border-l border-white/10 pl-4 py-2 animate-in slide-in-from-top-1 duration-200">
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="rounded-[var(--radius-sm)] px-4 py-2 text-base font-medium text-white/70 hover:bg-white/5 hover:text-white transition-colors"
                          onClick={() => setMobileOpen(false)}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {!showUser && (
                <div className="mt-4 flex flex-col gap-2 border-t border-white/10 pt-4">
                  <Link 
                    href="/login" 
                    className="flex items-center gap-3 rounded-[var(--radius-sm)] px-4 py-3 text-lg font-semibold text-white/90 hover:bg-white/10 hover:text-white transition-colors"
                    onClick={() => setMobileOpen(false)}
                  >
                    <LogIn size={20} />
                    <span>Sign In</span>
                  </Link>
                  <Link 
                    href="/register" 
                    className="flex items-center gap-3 rounded-[var(--radius-sm)] px-4 py-3 text-lg font-semibold text-white/90 hover:bg-white/10 hover:text-white transition-colors"
                    onClick={() => setMobileOpen(false)}
                  >
                    <UserPlus size={20} />
                    <span>Create Account</span>
                  </Link>
                </div>
              )}
            </nav>

            {/* Extra Drawer Information */}
            <div className="mt-8 border-t border-white/10 pt-8">
              <p className="mb-4 font-label text-xs font-semibold uppercase tracking-wider text-white/50">
                Student Resources
              </p>
              <div className="flex flex-col gap-4">
                <Link href="/library" className="text-sm font-medium text-white/70 hover:text-white transition-colors" onClick={() => setMobileOpen(false)}>Digital Library</Link>
                <Link href="/support" className="text-sm font-medium text-white/70 hover:text-white transition-colors" onClick={() => setMobileOpen(false)}>IT Support Desk</Link>
                <Link href="/contact" className="text-sm font-medium text-white/70 hover:text-white transition-colors" onClick={() => setMobileOpen(false)}>Contact Admissions</Link>
              </div>
            </div>
          </div>

          {/* Drawer Footer CTA */}
          {ctaLabel && (
            <div className="border-t border-white/10 p-6">
              <Link href={ctaHref} onClick={() => setMobileOpen(false)}>
                <Button fullWidth size="lg" className="bg-[var(--color-gold-400)] text-[var(--color-navy-950)] hover:bg-[var(--color-gold-500)] border-none">
                  {ctaLabel}
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
