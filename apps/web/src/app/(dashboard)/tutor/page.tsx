'use client';

import { useState } from 'react';
import { 
  Users, 
  BookOpen, 
  TrendingUp, 
  Banknote, 
  ArrowUpRight, 
  ExternalLink, 
  Plus,
  MessageSquare,
  Clock,
  Star,
  Zap,
  Award,
  ShieldCheck,
  CalendarDays,
  CheckCircle2,
  XCircle,
  MoreVertical,
  ChevronRight
} from 'lucide-react';
import { Heading, Body, Label, Caption, SectionLabel } from '@/components/ui/Typography';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { CalendarWidget } from '@/components/dashboard/CalendarWidget';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const data = [
  { name: 'Jan', earnings: 400, students: 24 },
  { name: 'Feb', earnings: 1200, students: 45 },
  { name: 'Mar', earnings: 900, students: 38 },
  { name: 'Apr', earnings: 1800, students: 82 },
  { name: 'May', earnings: 2400, students: 105 },
  { name: 'Jun', earnings: 2100, students: 95 },
];

export default function TutorDashboard() {
  const [activeView, setActiveView] = useState<'analytics' | 'schedule'>('analytics');

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      
      {/* 1. Header with quick actions */}
      <header className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <SectionLabel className="mb-2 !text-[var(--color-gold-600)] dark:text-[var(--color-gold-400)]">TUTORIAL ARCHITECTURE</SectionLabel>
          <Heading level={1} className="transition-colors italic font-black">Tutor Hub Command</Heading>
          <Body muted className="mt-2 leading-relaxed max-w-xl">
             Manage your pedagogical reach, respond to student tutorship requests, and track your global marketplace revenue.
          </Body>
        </div>
        <div className="flex bg-[var(--bg-surface-secondary)]/50 p-1 rounded-xl h-fit">
           <button 
             onClick={() => setActiveView('analytics')}
             className={`px-6 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${activeView === 'analytics' ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm' : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]'}`}
           >
              Performance
           </button>
           <button 
             onClick={() => setActiveView('schedule')}
             className={`px-6 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${activeView === 'schedule' ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm' : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]'}`}
           >
              Schedule
           </button>
        </div>
      </header>

      {/* 2. Unified Schedule View (Conditional) */}
      {activeView === 'schedule' && (
         <section className="animate-in fade-in zoom-in-95 duration-500">
            <div className="flex items-center justify-between mb-6">
               <Heading level={2} className="flex items-center gap-3">
                  <CalendarDays size={24} className="text-[var(--color-gold-600)]" /> Teaching Schedule
               </Heading>
               <Button size="sm" className="gap-2 rounded-full font-black">
                  <Plus size={16} /> Block Time
               </Button>
            </div>
            <CalendarWidget />
         </section>
      )}

      {activeView === 'analytics' && (
         <div className="space-y-10 animate-in fade-in zoom-in-95 duration-500">
            {/* Stats Grid */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: 'Fiscal Revenue', value: '$8,240', sub: '+12.5% Growth', icon: <Banknote />, color: 'gold' },
                { label: 'Academic Reach', value: '412', sub: 'Active Students', icon: <Users />, color: 'navy' },
                { label: 'Discovery Rank', value: '#08', sub: 'Top 2% in Physics', icon: <Award />, color: 'gold' },
                { label: 'Impact Rating', value: '4.95', sub: 'Elite Instructor', icon: <Star className="fill-current" />, color: 'navy' },
              ].map((stat, i) => (
                <Card key={i} padding="lg" className="border-none shadow-[var(--shadow-md)] bg-white dark:bg-[var(--color-navy-900)]">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-2.5 rounded-xl ${stat.color === 'gold' ? 'bg-[var(--color-gold-400)]/10 text-[var(--color-gold-600)]' : 'bg-[var(--color-navy-400)]/10 text-[var(--color-navy-500)]'}`}>
                      {stat.icon}
                    </div>
                    <Badge variant="outline" className="text-[10px] text-green-600 border-green-100 bg-green-50/50">Live</Badge>
                  </div>
                  <Heading level={2} className="mb-1 leading-none !text-2xl">{stat.value}</Heading>
                  <Label size="sm" muted className="font-bold opacity-50 uppercase tracking-widest text-[9px]">{stat.label}</Label>
                  <div className="mt-5 pt-5 border-t border-[var(--border-subtle)] dark:border-[var(--color-navy-800)] flex items-center justify-between">
                    <Caption className="!font-bold text-[var(--text-secondary)]">{stat.sub}</Caption>
                    <ArrowUpRight size={14} className="text-green-500" />
                  </div>
                </Card>
              ))}
            </div>

            <div className="grid gap-10 lg:grid-cols-12">
               {/* 3. High-Fidelity Booking Management (Main Area) */}
               <div className="lg:col-span-12 xl:col-span-8 space-y-10">
                  
                  {/* Tutorship Request Management */}
                  <section>
                     <div className="flex items-center justify-between mb-6">
                        <Heading level={2} className="flex items-center gap-3">
                           <ShieldCheck size={24} className="text-[var(--color-navy-400)]" /> Tutorship Requests
                        </Heading>
                        <Link href="/tutor/bookings" className="text-[10px] font-black uppercase tracking-widest text-[var(--color-gold-600)] hover:underline">View All Requests →</Link>
                     </div>
                     <div className="space-y-4">
                        {[
                          { student: 'Sarah Ahmed', purpose: 'GUIDANCE (Career Path)', date: 'Today, 4:00 PM', msg: 'Need help choosing between Civil & Aerospace engineering.', avatar: null },
                          { student: 'Abdi Hassan', purpose: 'CLARIFICATION (Physics II)', date: 'Tomorrow, 10:00 AM', msg: 'The quantum entanglement derivation is still unclear in Module 4.', avatar: null },
                          { student: 'Layla Dualeh', purpose: 'COACHING (Calculus)', date: 'Oct 18, 11:00 AM', msg: 'Extra tutoring for the upcoming mid-terms.', avatar: null },
                        ].map((request, idx) => (
                           <Card key={idx} padding="none" className="overflow-hidden hover:border-[var(--color-gold-400)] transition-all bg-white dark:bg-[var(--color-navy-950)] border-none shadow-sm">
                              <div className="flex flex-col md:flex-row md:items-center gap-6 p-6">
                                 <Avatar initials={request.student.split(' ').map(n=>n[0]).join('')} size="md" />
                                 <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-1">
                                       <Label className="font-black text-sm">{request.student}</Label>
                                       <Badge variant="navy" className="text-[8px] px-2 h-4">{request.purpose}</Badge>
                                    </div>
                                    <div className="flex items-center gap-4 text-[10px] text-[var(--text-muted)] font-medium mb-3">
                                       <div className="flex items-center gap-1"><Clock size={12} /> {request.date}</div>
                                       <div className="flex items-center gap-1 uppercase tracking-widest"><Users size={12} /> Institutional Student</div>
                                    </div>
                                    <p className="text-xs text-[var(--text-secondary)] italic line-clamp-1 border-l-2 border-[var(--color-gold-400)] pl-3 bg-[var(--bg-surface-secondary)]/30 py-1 rounded-r-md">
                                       "{request.msg}"
                                    </p>
                                 </div>
                                 <div className="flex gap-2">
                                    <Button variant="primary" size="sm" className="h-10 rounded-xl px-4 gap-2">
                                       <CheckCircle2 size={16} /> Approve
                                    </Button>
                                    <Button variant="secondary" size="sm" className="h-10 rounded-xl px-4 gap-2">
                                       <XCircle size={16} /> Decline
                                    </Button>
                                    <Button variant="ghost" size="sm" className="h-10 w-10 p-0 rounded-xl">
                                       <MoreVertical size={16} />
                                    </Button>
                                 </div>
                              </div>
                           </Card>
                        ))}
                     </div>
                  </section>

                  {/* Analytics Chart */}
                  <Card padding="lg" className="border-none shadow-xl bg-white dark:bg-[var(--color-navy-900)] overflow-hidden">
                     <div className="flex items-center justify-between mb-8">
                        <div>
                           <SectionLabel className="mb-1">INSTITUTIONAL REVENUE</SectionLabel>
                           <Heading level={3} className="!text-lg font-black">Marketplace Performance</Heading>
                        </div>
                        <Badge variant="outline" className="text-[10px] uppercase font-black">L-6 Months</Badge>
                     </div>
                     <div className="h-[320px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                           <AreaChart data={data}>
                              <defs>
                                 <linearGradient id="colorEarnings" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="var(--color-gold-400)" stopOpacity={0.3}/>
                                    <stop offset="95%" stopColor="var(--color-gold-400)" stopOpacity={0}/>
                                 </linearGradient>
                              </defs>
                              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-subtle)" />
                              <XAxis 
                                 dataKey="name" 
                                 axisLine={false} 
                                 tickLine={false} 
                                 tick={{fontSize: 10, fill: 'var(--text-muted)', fontWeight: 700}} 
                                 dy={10}
                              />
                              <YAxis 
                                 axisLine={false} 
                                 tickLine={false} 
                                 tick={{fontSize: 10, fill: 'var(--text-muted)', fontWeight: 700}}
                                 tickFormatter={(value) => `$${value}`}
                              />
                              <Tooltip 
                                 contentStyle={{
                                    backgroundColor: 'var(--bg-surface)',
                                    borderColor: 'var(--border-subtle)',
                                    borderRadius: '12px',
                                    fontSize: '12px',
                                    boxShadow: 'var(--shadow-xl)'
                                 }}
                              />
                              <Area 
                                 type="monotone" 
                                 dataKey="earnings" 
                                 stroke="var(--color-gold-500)" 
                                 strokeWidth={3}
                                 fillOpacity={1} 
                                 fill="url(#colorEarnings)" 
                              />
                           </AreaChart>
                        </ResponsiveContainer>
                     </div>
                  </Card>
               </div>

               {/* RIGHT SIDEBAR (Operations) */}
               <div className="lg:col-span-12 xl:col-span-4 space-y-10">
                  
                  {/* Payout & Funds */}
                  <Card padding="lg" className="border-none shadow-2xl relative overflow-hidden bg-[var(--color-navy-950)] text-white">
                     <div className="absolute -top-4 -right-4 h-24 w-24 bg-gold-400/10 blur-3xl rounded-full" />
                     <SectionLabel className="mb-4 !text-white/40">AVAILABLE FUNDS</SectionLabel>
                     <Heading level={2} className="!text-3xl font-black text-[var(--color-gold-400)] mb-1">$2,240.50</Heading>
                     <Caption className="!text-white/40 italic block mb-8">Payouts occur every Friday via Somtel/EVC.</Caption>
                     
                     <div className="space-y-4 mb-8">
                        <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
                           <div className="flex items-center gap-3">
                              <div className="h-8 w-8 rounded bg-[var(--color-gold-400)] flex items-center justify-center text-[var(--color-navy-950)] font-black text-[10px]">
                                 EVC
                              </div>
                              <Label className="text-white text-xs font-bold">Primary: EVC Plus</Label>
                           </div>
                           <Badge variant="gold" className="text-[8px] h-4">ACTIVE</Badge>
                        </div>
                     </div>
                     
                     <Button variant="primary" fullWidth size="lg" className="h-14 rounded-xl shadow-xl shadow-gold-500/10 h-14">Initiate Payout</Button>
                  </Card>

                  {/* Reputation Engine */}
                  <section className="space-y-4">
                     <Label className="uppercase tracking-[0.2em] font-black text-[var(--text-muted)] text-[10px]">Educational Impact Engine</Label>
                     <Card padding="lg" variant="flat" className="border-none bg-[var(--bg-surface-secondary)]/50">
                        <div className="space-y-6">
                           <div className="flex items-center justify-between">
                              <div>
                                 <Label className="text-xs font-black block">Content Freshness</Label>
                                 <Caption className="text-[10px] opacity-50 italic">Excellent (Updated Weekly)</Caption>
                              </div>
                              <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                           </div>
                           <div className="flex items-center justify-between">
                              <div>
                                 <Label className="text-xs font-black block">Avg Response Time</Label>
                                 <Caption className="text-[10px] opacity-50 italic">14 Minutes (System Targeted)</Caption>
                              </div>
                              <Badge variant="navy" className="text-[8px]">TOP 1%</Badge>
                           </div>
                           <div className="pt-4 border-t border-[var(--border-subtle)] dark:border-[var(--color-navy-800)] flex items-center gap-2">
                              <Zap size={14} className="text-[var(--color-gold-600)]" />
                              <Caption className="!font-black uppercase tracking-widest text-[var(--color-navy-400)]">Rank Boost Active</Caption>
                           </div>
                        </div>
                     </Card>
                  </section>

                  {/* Recent Activity */}
                  <section className="space-y-4">
                     <Label className="uppercase tracking-[0.2em] font-black text-[var(--text-muted)] text-[10px]">Institutional Discourse</Label>
                     <div className="space-y-3">
                        {[
                          { user: 'Mustafe Ismail', msg: 'Joined "Theoretical Physics"', time: '2h ago' },
                          { user: 'Dr. James Smith', msg: 'Shared a new research node', time: '5h ago' },
                        ].map((act, i) => (
                           <Card key={i} variant="flat" padding="md" className="border-none bg-white dark:bg-[var(--color-navy-900)] shadow-sm">
                              <div className="flex items-center gap-3">
                                 <Avatar initials={act.user[0]} size="xs" />
                                 <div className="flex-1 overflow-hidden">
                                    <Label className="text-xs font-bold block truncate">{act.user}</Label>
                                    <Caption className="text-[10px] opacity-40">{act.msg} • {act.time}</Caption>
                                 </div>
                              </div>
                           </Card>
                        ))}
                     </div>
                  </section>
               </div>
            </div>
         </div>
      )}
    </div>
  );
}
