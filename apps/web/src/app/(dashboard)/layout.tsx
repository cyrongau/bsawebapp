'use client';

import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  GraduationCap, 
  LineChart, 
  Settings,
  Search,
  Bell,
  User as UserIcon,
  Users,
  MessageCircle,
  AlertTriangle,
  ClipboardList,
  ShieldCheck,
  Banknote,
  BarChart3,
  Lock,
  ArrowUpRight,
  ClipboardCheck,
  CalendarDays,
  FolderOpen,
  StickyNote,
  Download,
  School,
  Megaphone,
  Briefcase
} from 'lucide-react';
import { Sidebar } from '@/components/navigation/Sidebar';
import { BottomNav } from '@/components/navigation/BottomNav';
import { IconButton } from '@/components/ui/IconButton';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [role, setRole] = useState<'STUDENT' | 'FACULTY' | 'PARENT' | 'ADMIN' | 'TUTOR'>('STUDENT');

  // Sync role with basic local storage for persistent dev switching
  useEffect(() => {
    const savedRole = localStorage.getItem('bsa-dev-role') as 'STUDENT' | 'FACULTY' | 'PARENT' | 'ADMIN' | 'TUTOR';
    if (savedRole) setRole(savedRole);
  }, []);

  const handleRoleToggle = () => {
    let newRole: 'STUDENT' | 'FACULTY' | 'PARENT' | 'ADMIN' | 'TUTOR';
    if (role === 'STUDENT') newRole = 'FACULTY';
    else if (role === 'FACULTY') newRole = 'PARENT';
    else if (role === 'PARENT') newRole = 'ADMIN';
    else if (role === 'ADMIN') newRole = 'TUTOR';
    else newRole = 'STUDENT';
    
    setRole(newRole);
    localStorage.setItem('bsa-dev-role', newRole);
    
    // Hard redirect to role-specific root
    if (newRole === 'FACULTY') router.push('/faculty');
    else if (newRole === 'PARENT') router.push('/parent');
    else if (newRole === 'ADMIN') router.push('/admin');
    else if (newRole === 'TUTOR') router.push('/tutor');
    else router.push('/dashboard');
  };

  const commonNav = [
    {
      title: 'Preferences',
      items: [
        { icon: <UserIcon />, label: 'My Profile', href: '/profile', active: pathname === '/profile' },
        { icon: <Settings />, label: 'Settings', href: '/settings', active: pathname === '/settings' },
      ],
    },
  ];

  const tutorNav = [
    {
      title: 'Marketplace',
      items: [
        { icon: <LayoutDashboard />, label: 'Tutor Hub', href: '/tutor', active: pathname === '/tutor' },
        { icon: <Banknote />, label: 'Revenue & Earnings', href: '/tutor/revenue', active: pathname.includes('/revenue') },
        { icon: <BookOpen />, label: 'My Courses', href: '/tutor/courses', active: pathname.includes('/courses') },
      ],
    },
    {
      title: 'Operations',
      items: [
        { icon: <Users />, label: 'Registered Students', href: '/tutor/students', active: pathname.includes('/students') },
        { icon: <CalendarDays />, label: 'Teaching Schedule', href: '/tutor/schedule', active: pathname.includes('/schedule') },
        { icon: <School />, label: 'Booking Requests', href: '/tutor/bookings', active: pathname.includes('/bookings') },
        { icon: <MessageCircle />, label: 'Q&A Interactions', href: '/tutor/qa', active: pathname.includes('/qa') },
      ],
    },
    ...commonNav
  ];

  const studentNav = [
    {
      title: 'Academic',
      items: [
        { icon: <LayoutDashboard />, label: 'Overview', href: '/dashboard', active: pathname === '/dashboard' },
        { icon: <BookOpen />, label: 'Course Catalog', href: '/dashboard/courses', active: pathname === '/dashboard/courses' },
        { icon: <GraduationCap />, label: 'My Learning', href: '/dashboard/learning', active: pathname.startsWith('/dashboard/learning') },
        { icon: <ClipboardCheck />, label: 'Assignments', href: '/dashboard/assignments', active: pathname.includes('/assignments') },
        { icon: <CalendarDays />, label: 'Schedule', href: '/dashboard/schedule', active: pathname.includes('/schedule') },
        { icon: <MessageCircle />, label: 'Campus Forum', href: '/forum', active: pathname === '/forum' },
      ],
    },
    {
      title: 'Resources',
      items: [
        { icon: <FolderOpen />, label: 'Library & Docs', href: '/dashboard/resources', active: pathname.includes('/resources') },
        { icon: <StickyNote />, label: 'Research Notes', href: '/dashboard/notes', active: pathname.includes('/notes') },
        { icon: <Download />, label: 'Downloads', href: '/dashboard/downloads', active: pathname.includes('/downloads') },
      ],
    },
    {
      title: 'Insights',
      items: [
        { icon: <LineChart />, label: 'Performance', href: '/dashboard/performance', active: pathname.includes('/performance') },
      ],
    },
    ...commonNav
  ];

  const facultyNav = [
    {
      title: 'Instruction',
      items: [
        { icon: <LayoutDashboard />, label: 'Faculty Hub', href: '/faculty', active: pathname === '/faculty' },
        { icon: <ClipboardList />, label: 'Grading Queue', href: '/faculty/grading', active: pathname.includes('/grading') },
        { icon: <Users />, label: 'Students Directory', href: '/faculty/students', active: pathname.includes('/students') },
        { icon: <Briefcase />, label: 'Resource Allocation', href: '/faculty/resources', active: pathname.includes('/resources') },
      ],
    },
    {
      title: 'Communication',
      items: [
        { icon: <MessageCircle />, label: 'Announcements', href: '/faculty/announcements', active: pathname.includes('/announcements') },
        { icon: <AlertTriangle />, label: 'At-Risk Alerts', href: '/faculty/alerts', active: pathname.includes('/alerts') },
      ],
    },
    ...commonNav
  ];

  const parentNav = [
    {
      title: 'Family',
      items: [
        { icon: <LayoutDashboard />, label: 'Parent Hub', href: '/parent', active: pathname === '/parent' },
        { icon: <Users />, label: 'My Children', href: '/parent/children', active: pathname.includes('/children') },
      ],
    },
    {
      title: 'Insights',
      items: [
        { icon: <LineChart />, label: 'Performance', href: '/dashboard/performance', active: pathname.includes('/performance') },
      ],
    },
    ...commonNav
  ];

  const adminNav = [
    {
      title: 'Command',
      items: [
        { icon: <LayoutDashboard />, label: 'Overview', href: '/admin', active: pathname === '/admin' || pathname === '/admin/' },
        { 
          icon: <Users />, 
          label: 'User Management', 
          href: '/admin/users', 
          active: pathname.includes('/admin/users'),
          subItems: [
            { label: 'Directory', href: '/admin/users', active: pathname === '/admin/users' },
            { label: 'Smart ID Cards', href: '/admin/academics/registration', active: pathname.includes('/admin/academics/registration') },
          ]
        },
      ],
    },
    {
      title: 'Institutional',
      items: [
        { 
          icon: <BarChart3 />, 
          label: 'Academics', 
          href: '/admin/academics', 
          active: pathname.includes('/admin/academics'),
          subItems: [
            { label: 'Progress Stats', href: '/admin/academics', active: pathname === '/admin/academics' },
            { label: 'Timetables', href: '/admin/academics/timetables', active: pathname.includes('/admin/academics/timetables') },
            { label: 'Grading System', href: '/admin/academics/grading', active: pathname.includes('/admin/academics/grading') },
          ]
        },
        { 
          icon: <Banknote />, 
          label: 'Financials', 
          href: '/admin/financials', 
          active: pathname.includes('/admin/financials'),
          subItems: [
            { label: 'Revenue Stats', href: '/admin/financials', active: pathname === '/admin/financials' },
            { label: 'Payment Ledger', href: '/admin/financials/ledger', active: pathname.includes('/admin/financials/ledger') },
            { label: 'Fee Settings', href: '/admin/financials/fees', active: pathname.includes('/admin/financials/fees') },
            { label: 'Expenses', href: '/admin/financials/expenses', active: pathname.includes('/admin/financials/expenses') },
          ]
        },
      ],
    },
    {
      title: 'System',
      items: [
        { 
          icon: <MessageCircle />, 
          label: 'Communications', 
          href: '/admin/communications', 
          active: pathname.includes('/admin/communications'),
          subItems: [
            { label: 'Messaging Hub', href: '/admin/communications', active: pathname === '/admin/communications' },
            { label: 'Announcements', href: '/admin/communications/announcements', active: pathname.includes('/admin/communications/announcements') },
          ]
        },
        { 
          icon: <ShieldCheck />, 
          label: 'Settings', 
          href: '/admin/settings', 
          active: pathname.includes('/admin/settings'),
          subItems: [
            { label: 'School Profile', href: '/admin/settings', active: pathname === '/admin/settings' },
            { label: 'Integrations Hub', href: '/admin/settings/integrations', active: pathname.includes('/admin/settings/integrations') },
          ]
        },
      ],
    },
    ...commonNav
  ];

  const navSections = 
    role === 'STUDENT' ? studentNav : 
    role === 'FACULTY' ? facultyNav : 
    role === 'PARENT' ? parentNav : 
    role === 'TUTOR' ? tutorNav :
    adminNav;
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const bottomNavItems = [
    { icon: <LayoutDashboard />, label: 'Home', href: '/dashboard', active: pathname === '/dashboard' },
    { icon: <BookOpen />, label: 'Courses', href: '/dashboard/courses', active: pathname.startsWith('/dashboard/courses') },
    { icon: <GraduationCap />, label: 'Learn', href: '/dashboard/learning', active: pathname.startsWith('/dashboard/learning') },
    { icon: <LineChart />, label: 'Grades', href: '/dashboard/performance', active: pathname.startsWith('/dashboard/performance') },
  ];

  return (
    <div className="flex min-h-screen bg-[var(--bg-app)] text-[var(--text-primary)] transition-colors duration-300">
      {/* Sidebar - Desktop Only */}
      <Sidebar 
        brand={
          role === 'ADMIN' ? (
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-[var(--color-navy-900)] flex items-center justify-center shadow-lg border border-[var(--color-navy-800)]">
                <ShieldCheck className="text-[var(--color-gold-400)]" size={20} />
              </div>
              <div>
                <span className="font-heading text-sm font-black tracking-tight text-[var(--text-primary)] block leading-tight">Best Academy Admin</span>
                <span className="text-[8px] font-black uppercase tracking-[0.2em] text-[var(--color-gold-600)] dark:text-[var(--color-gold-400)]">Administrative Portal</span>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-[var(--color-gold-400)] flex items-center justify-center font-bold text-[var(--color-navy-950)]">B</div>
              <span className="font-heading text-lg font-bold tracking-tight text-[var(--text-primary)]">Best Academy</span>
            </div>
          )
        }
        sections={navSections} 
        footer={
          <div className="space-y-4">
            {role === 'ADMIN' && (
              <Button className="w-full bg-[var(--color-navy-900)] text-white font-black text-[10px] uppercase tracking-widest h-11 shadow-xl hover:bg-black transition-all group">
                New Institutional Report <ArrowUpRight size={14} className="ml-2 opacity-50 group-hover:opacity-100 transition-opacity" />
              </Button>
            )}
            
            <Link href="/profile" className="flex items-center gap-3 hover:bg-[var(--bg-surface-hover)] p-2 rounded-lg transition-colors group">
              <Avatar 
                 size="sm" 
                 initials={role === 'STUDENT' ? "AA" : "JS"} 
                 src={role === 'STUDENT' ? "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop" : "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"} 
              />
              <div className="flex-1 overflow-hidden">
                <p className="truncate text-xs font-bold group-hover:text-[var(--color-gold-600)] dark:group-hover:text-[var(--color-gold-400)] transition-colors">
                  {role === 'STUDENT' ? 'Ahmed Ali' : role === 'ADMIN' ? 'Admin Controller' : 'Dr. James Smith'}
                </p>
                <p className="truncate text-[10px] text-[var(--text-muted)]">
                  {role === 'STUDENT' ? 'STU-2026-001' : role === 'ADMIN' ? 'SYS-ADM-001' : 'FAC-001'}
                </p>
              </div>
            </Link>

            {role === 'ADMIN' && (
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[var(--border-subtle)] dark:border-[var(--color-navy-800)]">
                 <Link href="/help" className="text-[10px] font-bold text-[var(--text-muted)] hover:text-[var(--color-gold-600)] transition-colors">Help Center</Link>
                 <Link href="/profile" className="text-[10px] font-bold text-[var(--text-muted)] hover:text-[var(--color-gold-600)] transition-colors text-right">Account Settings</Link>
              </div>
            )}
          </div>
        }
      />

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col pb-16 md:pb-0">
        {/* Top Header */}
        <header className="sticky top-0 z-[var(--z-sticky)] flex h-16 items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-app)]/80 px-4 backdrop-blur-md dark:border-[var(--color-navy-800)] md:px-8">
          <div className="flex items-center gap-4 flex-1">
             {/* Mobile Brand Title (Static for layout) */}
             <span className="font-heading text-lg font-bold md:hidden">Dashboard</span>
             
             {/* Search Bar - Desktop Only */}
             <div className="hidden lg:flex max-w-md flex-1 items-center gap-2 rounded-full bg-[var(--bg-surface-secondary)] px-4 py-2 border border-transparent focus-within:border-[var(--color-gold-400)] focus-within:bg-[var(--bg-app)] transition-all dark:bg-[var(--color-navy-900)]">
               <Search size={18} className="text-[var(--text-muted)]" />
               <input 
                 type="text" 
                 placeholder={role === 'STUDENT' ? "Search courses, lessons..." : "Search students, submissions..."}
                 className="flex-1 bg-transparent text-sm outline-none placeholder:text-[var(--text-muted)]"
               />
             </div>
          </div>

          <div className="flex items-center gap-2 md:gap-4">
            {/* Dev Role Toggle */}
            <div className="hidden lg:flex items-center gap-2 mr-4 bg-[var(--bg-surface-secondary)] px-3 py-1 rounded-full border border-[var(--color-gold-200)] transition-all">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)]">Dev Role:</span>
                <button 
                  onClick={handleRoleToggle}
                  className="text-[10px] font-extrabold uppercase bg-[var(--color-navy-950)] text-[var(--color-gold-400)] px-2 py-0.5 rounded transition-transform active:scale-95"
                >
                  {role}
                </button>
            </div>

            <IconButton icon={<Bell size={20} />} label="Notifications" variant="ghost" />
            <div className="h-8 w-[1px] bg-[var(--border-subtle)] mx-1 hidden md:block" />
            
            <div className="relative">
               <button 
                 onClick={() => setIsProfileOpen(!isProfileOpen)}
                 className="flex items-center gap-3 p-1 rounded-full hover:bg-[var(--bg-surface-secondary)] transition-colors"
               >
                  <div className="hidden md:block text-right">
                    <p className="text-xs font-bold leading-tight">
                        {role === 'STUDENT' ? 'Ahmed Ali' : role === 'FACULTY' ? 'Dr. James Smith' : role === 'ADMIN' ? 'System Administrator' : 'Mohammed Ali'}
                    </p>
                    <span className="text-[9px] text-[var(--color-gold-600)] dark:text-[var(--color-gold-400)] font-black uppercase tracking-widest">
                      {role === 'STUDENT' ? 'Internal Student' : role === 'FACULTY' ? 'Staff Faculty' : role === 'ADMIN' ? 'Institutional Command' : 'Parent / Guardian'}
                    </span>
                  </div>
                  <Avatar 
                    size="sm" 
                    initials={role === 'STUDENT' ? "AA" : role === 'FACULTY' ? "JS" : role === 'ADMIN' ? "SA" : "MA"} 
                    src={role === 'STUDENT' ? "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop" : role === 'FACULTY' ? "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" : role === 'ADMIN' ? "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop" : "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop"} 
                  />
               </button>

               {/* Profile Dropdown Menu */}
               {isProfileOpen && (
                 <>
                   <div className="fixed inset-0 z-40" onClick={() => setIsProfileOpen(false)} />
                   <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-[var(--color-navy-900)] rounded-xl border border-[var(--border-subtle)] shadow-2xl z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-100 origin-top-right">
                      <div className="p-4 bg-[var(--bg-surface-secondary)]/50 border-b border-[var(--border-subtle)]">
                         <p className="text-xs font-bold">{role === 'STUDENT' ? 'Ahmed Ali' : 'Dr. James Smith'}</p>
                         <p className="text-[10px] text-[var(--text-muted)] font-medium">{role === 'STUDENT' ? 'ahmed.ali@bestacademy.so' : 'j.smith@bestacademy.so'}</p>
                      </div>
                      <div className="py-2">
                         <Link href="/profile" className="flex items-center gap-3 px-4 py-2.5 text-xs font-semibold hover:bg-[var(--bg-surface-hover)] transition-colors" onClick={() => setIsProfileOpen(false)}>
                            <UserIcon size={16} className="text-[var(--color-gold-500)]" /> My Profile
                         </Link>
                         <Link href="/settings" className="flex items-center gap-3 px-4 py-2.5 text-xs font-semibold hover:bg-[var(--bg-surface-hover)] transition-colors" onClick={() => setIsProfileOpen(false)}>
                            <Settings size={16} /> Dashboard Settings
                         </Link>
                         <div className="h-px bg-[var(--border-subtle)] my-1" />
                         <button className="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-bold text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors">
                            <Lock size={16} /> Sign Out
                         </button>
                      </div>
                   </div>
                 </>
               )}
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 p-4 md:p-8 lg:p-10 container mx-auto">
          {children}
        </main>
      </div>

      {/* Bottom Navigation - Mobile Only */}
      <BottomNav items={bottomNavItems} />
    </div>
  );
}
