'use client';

import { useState } from 'react';
import { 
  Trophy, 
  Clock, 
  BookOpen,
  ArrowRight,
  Play,
  FileText,
  Video,
  MessageSquare,
  Users,
  Bell,
  Star,
  Target,
  Medal,
  CalendarDays,
  ExternalLink,
  ChevronRight,
  Sparkles,
  Zap
} from 'lucide-react';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Avatar } from '@/components/ui/Avatar';
import { CalendarWidget } from '@/components/dashboard/CalendarWidget';
import { BookingModal } from '@/components/modals/BookingModal';
import { useGlobalFeed } from '@/hooks/useForum';
import { Label, Heading, Body, Caption, SectionLabel } from '@/components/ui/Typography';

/* ============================================
   Best Academy — Student Command Center
   Pinnacle Academic Design Overhaul
   ============================================ */

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<'in-progress' | 'saved' | 'completed'>('in-progress');
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const { data: feed, isLoading: isFeedLoading } = useGlobalFeed();

  const mockProfile = {
    name: 'Ahmed Al-Vanguard',
    streak: 12,
    hoursLearned: 142,
    gpa: 3.9,
    completed: 8,
    achievements: 14,
    level: 'Elite Scholar'
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      
      {/* 1. Dashboard Header */}
      <header className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
           <SectionLabel className="mb-2 !text-[var(--color-gold-600)] dark:text-[var(--color-gold-400)]">ACADEMIC OVERVIEW</SectionLabel>
           <Heading level={1} className="transition-colors">
              Welcome back, <span className="italic text-[var(--color-navy-950)] dark:text-white underline decoration-[var(--color-gold-400)] decoration-4 underline-offset-8">{mockProfile.name.split(' ')[0]}</span>!
           </Heading>
           <Body className="mt-4 text-[var(--text-secondary)]">Manage your research, track your progress, and pursue academic excellence.</Body>
        </div>
        <Card padding="md" variant="flat" className="flex items-center gap-4 bg-[var(--bg-surface-secondary)]/50 border-none shadow-sm">
           <div className="h-10 w-10 flex items-center justify-center rounded-full bg-[var(--color-gold-400)]/10 text-[var(--color-gold-600)]">
              <Zap size={20} fill="currentColor" />
           </div>
           <div>
              <Caption className="!font-black uppercase tracking-widest text-[var(--text-muted)]">Weekly Momentum</Caption>
              <Label className="!mb-0 text-lg">15.4 Hours <span className="text-xs font-normal opacity-50">this week</span></Label>
           </div>
        </Card>
      </header>

      <div className="grid gap-10 lg:grid-cols-12">
        
        {/* LEFT & CENTER COLUMN (8 COLS) */}
        <div className="lg:col-span-8 space-y-12">
          
          {/* A. Resume Learning Hero */}
          <section>
             <div className="flex items-center justify-between mb-4">
                <Label className="uppercase tracking-[0.2em] font-black text-[var(--text-muted)] text-[10px]">Pick up where you left off</Label>
                <Link href="/dashboard/learning" className="text-[10px] font-bold text-[var(--color-gold-600)] hover:underline">View Detailed Plan →</Link>
             </div>
             <Card padding="none" className="relative overflow-hidden group border-none shadow-[var(--shadow-xl)] bg-[var(--color-navy-950)] text-white">
                <div className="absolute right-0 top-0 h-full w-1/3 opacity-20 bg-cover bg-center grayscale" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1523240715630-991f2e81068c?auto=format&fit=crop&q=80&w=800")' }} />
                <div className="relative z-10 flex flex-col md:flex-row p-8 lg:p-10 gap-8">
                   <div className="flex-1">
                      <Badge variant="gold" className="mb-4">Module 3: Quantum Mechanics</Badge>
                      <Heading level={2} className="mb-4 !text-white leading-tight">Advanced Theoretical Physics: The Entanglement Paradox</Heading>
                      <div className="flex items-center gap-6 mb-8 mt-2">
                         <div className="flex items-center gap-2">
                            <Clock size={16} className="text-white/50" />
                            <Caption className="!text-white/70">Next Class: Today, 4:00 PM</Caption>
                         </div>
                         <div className="flex items-center gap-2">
                            <Users size={16} className="text-white/50" />
                            <Caption className="!text-white/70">Cohort: BH-2024</Caption>
                         </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <Button className="rounded-full px-8 py-6 h-14 text-lg gap-3 shadow-lg shadow-gold-500/20">
                          <Play size={20} fill="currentColor" /> Resume Session
                        </Button>
                        <Button variant="ghost" className="text-white hover:bg-white/10 px-6 rounded-full font-black text-xs uppercase tracking-widest">Mark Complete</Button>
                      </div>
                   </div>
                   <div className="w-full md:w-32 flex flex-col justify-center items-end text-right">
                      <div className="relative h-24 w-24 mb-3">
                         {/* Simple SVG Circular Progress */}
                         <svg className="h-full w-full" viewBox="0 0 36 36">
                            <path className="text-white/10" strokeDasharray="100, 100" strokeWidth="3" fill="none" stroke="currentColor" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                            <path className="text-[var(--color-gold-400)]" strokeDasharray="65, 100" strokeWidth="3" strokeLinecap="round" fill="none" stroke="currentColor" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                         </svg>
                         <div className="absolute inset-0 flex items-center justify-center font-heading font-black text-xl text-[var(--color-gold-400)]">65%</div>
                      </div>
                      <Caption className="!text-white/40 font-bold uppercase tracking-tighter">Overall Progress</Caption>
                   </div>
                </div>
             </Card>
          </section>

          {/* B. Tabbed Learning Athenaeum */}
          <section className="space-y-6">
             <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <Heading level={2} className="flex items-center gap-3">
                  <BookOpen size={24} className="text-[var(--color-gold-600)]" /> Academic Roadmap
                </Heading>
                <div className="flex p-1 bg-[var(--bg-surface-secondary)]/50 rounded-xl">
                   {['in-progress', 'saved', 'completed'].map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab as any)}
                        className={`px-6 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === tab ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm' : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]'}`}
                      >
                        {tab.replace('-', ' ')}
                      </button>
                   ))}
                </div>
             </div>

             <div className="grid gap-6 sm:grid-cols-2">
                {[
                  { title: 'Pure Mathematics III', instructor: 'Dr. James Smith', progress: 82, color: 'blue', lessons: '24/38' },
                  { title: 'Islamic Jurisprudence', instructor: 'Sheikh Ahmed', progress: 14, color: 'gold', lessons: '4/45' },
                ].map((course, idx) => (
                   <Card key={idx} padding="none" className="overflow-hidden hover:border-[var(--color-gold-400)] transition-all group">
                      <div className="aspect-video bg-[var(--bg-surface-secondary)] relative overflow-hidden">
                         <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                         <div className="absolute bottom-4 left-4 flex items-center gap-2">
                            <Badge variant="gold" className="rounded-full px-3">{course.progress}% Completed</Badge>
                         </div>
                      </div>
                      <div className="p-6">
                         <div className="flex justify-between items-start mb-4">
                            <div>
                               <Heading level={4} className="mb-1 leading-tight group-hover:text-[var(--color-gold-700)] dark:group-hover:text-[var(--color-gold-400)] transition-colors">{course.title}</Heading>
                               <Caption className="font-medium opacity-60">Instructor: {course.instructor}</Caption>
                            </div>
                            <Badge variant="outline" className="h-5 text-[8px]">{course.lessons} Lessons</Badge>
                         </div>
                         <ProgressBar value={course.progress} size="xs" color="gold" className="mb-6" />
                         <Button variant="secondary" fullWidth className="h-10 rounded-xl group-hover:bg-[var(--color-navy-950)] group-hover:text-white transition-all">Continue Journey</Button>
                      </div>
                   </Card>
                ))}
             </div>
          </section>

          {/* C. Unified Schedule & Calendar */}
          <section className="space-y-6">
             <Heading level={2} className="flex items-center gap-3">
                <CalendarDays size={24} className="text-[var(--color-navy-400)]" /> Academic Schedule
             </Heading>
             <CalendarWidget />
          </section>

          {/* D. Recommended for You */}
          <section className="space-y-6">
             <div className="flex items-center justify-between">
                <Heading level={2} className="flex items-center gap-3">
                  <Sparkles size={24} className="text-[var(--color-gold-500)]" /> Recommended for You
                </Heading>
                <Button variant="ghost" size="sm" className="text-xs uppercase font-black tracking-widest text-[var(--color-gold-600)]">Explore Library</Button>
             </div>
             <div className="grid gap-4 sm:grid-cols-3">
                {[
                  { title: 'Interaction Design Masterclass', category: 'Design', price: '$45', rating: 4.9 },
                  { title: 'Advanced React Patterns', category: 'Tech', price: 'Academy Free', rating: 5.0 },
                  { title: 'Global Macro-economics', category: 'Business', price: '$32', rating: 4.8 },
                ].map((item, idx) => (
                   <Card key={idx} padding="md" variant="flat" className="flex flex-col h-full bg-[var(--bg-surface-secondary)]/30 border-none transition-all hover:-translate-y-1 hover:bg-[var(--bg-surface-secondary)]/50">
                      <div className="aspect-[4/3] rounded-xl bg-white/50 mb-4 overflow-hidden relative grayscale-[0.5] hover:grayscale-0 transition-all">
                         <div className="absolute top-2 left-2">
                            <Badge variant="secondary" className="opacity-80 text-[8px] h-4">{item.category}</Badge>
                         </div>
                      </div>
                      <Label className="mb-2 block font-black leading-tight line-clamp-2">{item.title}</Label>
                      <div className="mt-auto flex items-center justify-between">
                         <span className="text-[10px] font-bold text-[var(--color-gold-600)] dark:text-[var(--color-gold-400)]">{item.price}</span>
                         <div className="flex items-center gap-1 text-[10px] opacity-50">
                            <Star size={10} fill="currentColor" /> {item.rating}
                         </div>
                      </div>
                   </Card>
                ))}
             </div>
          </section>
        </div>

        {/* RIGHT SIDEBAR (4 COLS) */}
        <div className="lg:col-span-4 space-y-10">
          
          {/* A. Prestigious Student Profile Sidebar */}
          <Card padding="lg" className="border-none shadow-2xl relative overflow-hidden bg-[var(--bg-surface)] dark:bg-[var(--color-navy-900)]">
             <div className="absolute top-0 right-0 h-24 w-24 bg-gold-400/5 blur-3xl rounded-full" />
             
             <div className="flex flex-col items-center text-center mb-8 pt-4">
                <div className="relative mb-4 group cursor-pointer">
                   <div className="absolute -inset-2 bg-gradient-to-tr from-[var(--color-gold-400)] to-transparent rounded-full opacity-20 group-hover:opacity-40 transition-opacity" />
                   <Avatar 
                     src={null} 
                     alt={mockProfile.name} 
                     size="xl" 
                     className="ring-4 ring-white dark:ring-[var(--color-navy-950)] shadow-2xl" 
                   />
                </div>
                <Heading level={3} className="mb-1">{mockProfile.name}</Heading>
                <div className="flex items-center gap-2">
                   <Medal size={14} className="text-[var(--color-gold-500)]" />
                   <Caption className="!font-black uppercase tracking-widest text-[var(--color-gold-600)] dark:text-[var(--color-gold-400)]">{mockProfile.level}</Caption>
                </div>
             </div>

             <div className="grid grid-cols-2 gap-px bg-[var(--border-subtle)] dark:bg-[var(--color-navy-800)] rounded-2xl overflow-hidden border border-[var(--border-subtle)] dark:border-[var(--color-navy-800)] mb-8">
                <div className="bg-[var(--bg-surface)] dark:bg-[var(--color-navy-900)] p-4 text-center">
                   <Heading level={2}>{mockProfile.streak}</Heading>
                   <Caption className="text-[9px] uppercase font-black opacity-50">Day Streak</Caption>
                </div>
                <div className="bg-[var(--bg-surface)] dark:bg-[var(--color-navy-900)] p-4 text-center">
                   <Heading level={2}>{mockProfile.achievements}</Heading>
                   <Caption className="text-[9px] uppercase font-black opacity-50">Achievements</Caption>
                </div>
                <div className="bg-[var(--bg-surface)] dark:bg-[var(--color-navy-900)] p-4 text-center">
                   <Heading level={2}>{mockProfile.hoursLearned}</Heading>
                   <Caption className="text-[9px] uppercase font-black opacity-50">Hours Taken</Caption>
                </div>
                <div className="bg-[var(--bg-surface)] dark:bg-[var(--color-navy-900)] p-4 text-center">
                   <Heading level={2}>{mockProfile.gpa}</Heading>
                   <Caption className="text-[9px] uppercase font-black opacity-50">Avg Grade</Caption>
                </div>
             </div>

             <div className="space-y-4">
                <Button 
                  fullWidth 
                  variant="primary" 
                  className="gap-2 rounded-xl group shadow-lg shadow-gold-500/10 h-14"
                  onClick={() => setIsBookingOpen(true)}
                >
                  Book a Mentor <ExternalLink size={16} />
                </Button>
                <Link href="/profile">
                   <Button fullWidth variant="ghost" className="text-xs uppercase font-black tracking-[0.2em] opacity-50 hover:opacity-100 italic transition-all">View Detailed Dossier</Button>
                </Link>
             </div>
          </Card>

          {/* B. Academic Alerts & Notifications */}
          <section className="space-y-4">
             <div className="flex items-center justify-between">
                <Label className="uppercase tracking-[0.2em] font-black text-[var(--text-muted)] text-[10px]">Recent Institutional Alerts</Label>
                <Button variant="ghost" size="sm" className="text-[10px] font-bold p-0">Clear All</Button>
             </div>
             <div className="space-y-3">
                {[
                  { title: 'Assignment feedback received from Dr. Smith', time: '12:34 AM, 10 June', icon: <FileText size={16} />, color: 'blue' },
                  { title: 'New Course: Advanced Theoretical Physics', time: '10:54 PM, 08 June', icon: <Badge variant="secondary" />, color: 'gold' },
                  { title: 'Reminder: Live session begins in 30 mins', time: 'Today', icon: <Video size={16} />, color: 'red' },
                ].map((alert, idx) => (
                   <Card key={idx} variant="flat" padding="md" className="border-none bg-[var(--bg-surface-secondary)]/50 cursor-pointer hover:bg-[var(--bg-surface-secondary)] transition-all group">
                      <div className="flex gap-4">
                         <div className={`h-10 w-10 shrink-0 rounded-xl flex items-center justify-center ${alert.color === 'blue' ? 'bg-blue-50 text-blue-600' : alert.color === 'gold' ? 'bg-gold-50 text-gold-600' : 'bg-red-50 text-red-500'}`}>
                            {typeof alert.icon === 'string' ? <Bell size={16} /> : alert.icon}
                         </div>
                         <div className="flex-1 overflow-hidden">
                            <p className="text-xs font-bold leading-snug mb-1 group-hover:text-[var(--color-gold-600)] transition-colors">{alert.title}</p>
                            <Caption className="text-[10px] opacity-40 font-medium">{alert.time}</Caption>
                         </div>
                         <ChevronRight size={14} className="self-center opacity-20" />
                      </div>
                   </Card>
                ))}
             </div>
             <Button variant="outline" fullWidth className="h-12 border-dashed rounded-xl text-[10px] font-black uppercase tracking-widest">History Log</Button>
          </section>

          {/* C. Campus Forum Snippet (Compact) */}
          <section className="space-y-4">
             <Label className="uppercase tracking-[0.2em] font-black text-[var(--text-muted)] text-[10px]">Campus Discourse</Label>
             <Card padding="lg" className="bg-[var(--color-navy-50)] dark:bg-[var(--color-navy-950)] border-none">
                {isFeedLoading ? (
                   <div className="animate-pulse space-y-4">
                      <div className="h-12 bg-white/10 rounded-xl" />
                      <div className="h-12 bg-white/10 rounded-xl" />
                   </div>
                ) : (
                   <div className="space-y-6">
                      {feed?.slice(0, 2).map(post => (
                         <div key={post.id} className="flex gap-3">
                            <Avatar src={post.author.avatar} size="xs" fallback={post.author.firstName[0]} />
                            <div>
                               <p className="text-xs font-bold mb-1 line-clamp-1">{post.author.firstName}: {post.content}</p>
                               <Caption className="text-[10px] opacity-40 italic">{post._count.comments} ongoing replies</Caption>
                            </div>
                         </div>
                      ))}
                      <Link href="/forum">
                         <Button variant="secondary" fullWidth size="sm" className="h-10 rounded-xl bg-white dark:bg-white/5 border-none font-bold">Join Conversation</Button>
                      </Link>
                   </div>
                )}
             </Card>
          </section>

        </div>
      </div>

      <BookingModal 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
      />
    </div>
  );
}
