'use client';

import { 
  Users, 
  GraduationCap, 
  Clock, 
  AlertTriangle, 
  ChevronRight,
  TrendingUp,
  FileText,
  CalendarDays,
  Target,
  Sparkles,
  Zap,
  BarChart3
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { CalendarWidget } from '@/components/dashboard/CalendarWidget';
import { Heading, Body, Label, Caption, SectionLabel } from '@/components/ui/Typography';

/* ============================================
   Best Academy — Faculty Command Center
   Pinnacle Academic Design Overhaul
   ============================================ */

export default function FacultyDashboardPage() {
  const stats = [
    { label: 'Active Students', value: '142', sub: '+5% this term', icon: <Users />, color: 'navy' },
    { label: 'Dept. Avg GPA', value: '3.42', sub: 'Institutional Target: 3.5', icon: <TrendingUp />, color: 'gold' },
    { label: 'Attendance Rate', value: '89.5%', sub: 'Target Met: Physics', icon: <Clock />, color: 'gold' },
    { label: 'Live Sessions', value: '24', sub: 'Scheduled Today', icon: <Zap />, color: 'navy' },
  ];

  const atRiskStudents = [
    {
      id: 's1',
      name: 'Mariam Osman',
      reason: 'Low Attendance (72%)',
      severity: 'HIGH',
      avatar: null,
    },
    {
      id: 's2',
      name: 'Khalid Yusuf',
      reason: 'GPA Drop (2.85)',
      severity: 'MEDIUM',
      avatar: null,
    },
  ];

  const departmentClasses = [
    {
      title: 'Advanced A-Level Mathematics',
      code: 'MATH-401',
      students: 32,
      avgGrade: 'A-',
      attendance: 94,
    },
    {
      title: 'Theoretical Physics',
      code: 'PHYS-402',
      students: 28,
      avgGrade: 'B+',
      attendance: 88,
    },
  ];

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      
      {/* 1. Welcome Section */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <SectionLabel className="mb-2 !text-[var(--color-gold-600)] dark:text-[var(--color-gold-400)]">ACADEMIC LEADERSHIP</SectionLabel>
          <Heading level={1} className="transition-colors italic font-black">Faculty Suite Command</Heading>
          <Body muted className="mt-2 leading-relaxed">
             Oversee departmental progress, manage resource allocation, and address academic intervention alerts.
          </Body>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" className="gap-2 rounded-xl h-12">
             <BarChart3 size={18} /> Performance Report
          </Button>
          <Button className="gap-2 shadow-xl bg-[var(--color-navy-950)] text-[var(--color-gold-400)] hover:bg-[var(--color-navy-900)] rounded-xl h-12">
             <FileText size={18} /> Grading Session
          </Button>
        </div>
      </header>

      {/* 2. KPI Stats Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <Card key={i} padding="lg" variant="default" className="border-none shadow-sm bg-white dark:bg-[var(--color-navy-900)] transition-all hover:shadow-md">
            <div className="flex items-start justify-between mb-4">
              <div className={`p-2.5 rounded-xl ${stat.color === 'gold' ? 'bg-[var(--color-gold-400)]/10 text-[var(--color-gold-600)]' : 'bg-[var(--color-navy-400)]/10 text-[var(--color-navy-500)]'}`}>
                {stat.icon}
              </div>
              <ArrowUpRight size={14} className="text-green-500" />
            </div>
            <Heading level={2} className="mb-1 leading-none !text-2xl">{stat.value}</Heading>
            <Label size="sm" muted className="font-bold opacity-50 uppercase tracking-widest text-[9px]">{stat.label}</Label>
            <div className="mt-4 pt-4 border-t border-[var(--border-subtle)] dark:border-[var(--color-navy-800)]">
               <Caption className="!font-bold text-[var(--text-secondary)]">{stat.sub}</Caption>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid gap-10 lg:grid-cols-12">
        {/* 3. Main Center Area (8 Cols) */}
        <div className="lg:col-span-8 space-y-12">
          
          {/* A. Global Campus Schedule */}
          <section className="space-y-6">
             <Heading level={2} className="flex items-center gap-3">
                <CalendarDays size={24} className="text-[var(--color-gold-600)]" /> Global Campus Schedule
             </Heading>
             <CalendarWidget />
          </section>

          {/* B. Department Classes Management */}
          <section className="space-y-6">
            <div className="flex items-center justify-between">
              <Heading level={2} className="flex items-center gap-3">
                 <GraduationCap size={24} className="text-[var(--color-navy-400)]" /> Departmental Classes
              </Heading>
              <Button variant="ghost" size="sm" className="text-[10px] font-black uppercase tracking-widest text-[var(--color-gold-600)]">Manage All Courses →</Button>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              {departmentClasses.map((cls) => (
                <Card key={cls.code} variant="default" padding="none" className="overflow-hidden flex flex-col group border-none shadow-sm bg-white dark:bg-[var(--color-navy-950)] hover:border-[var(--color-gold-400)] transition-all">
                  <div className="h-32 w-full relative bg-[var(--bg-surface-secondary)]">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <Badge variant="gold" className="absolute top-3 right-3 font-black">{cls.code}</Badge>
                    <div className="absolute bottom-4 left-4">
                       <Label className="text-white font-bold">{cls.title}</Label>
                    </div>
                  </div>
                  <div className="p-5 space-y-4">
                    <div className="flex items-center justify-between pb-4 border-b border-[var(--border-subtle)] dark:border-[var(--color-navy-800)]">
                       <div>
                          <Caption className="!text-[9px] font-black uppercase tracking-widest opacity-40">Enrolled Students</Caption>
                          <Label className="text-sm font-bold">{cls.students}</Label>
                       </div>
                       <ChevronRight size={14} className="opacity-20 group-hover:opacity-100 group-hover:text-[var(--color-gold-600)] transition-all" />
                    </div>
                    
                    <div className="flex items-center justify-between">
                       <div className="text-center">
                          <Caption className="!text-[8px] uppercase tracking-tighter opacity-40">Avg Grade</Caption>
                          <Label className="text-sm font-bold text-[var(--color-navy-600)] dark:text-[var(--color-gold-400)]">{cls.avgGrade}</Label>
                       </div>
                       <div className="text-center">
                          <Caption className="!text-[8px] uppercase tracking-tighter opacity-40">Attendance</Caption>
                          <Label className="text-sm font-bold">{cls.attendance}%</Label>
                       </div>
                       <Button size="xs" variant="secondary" className="px-4 rounded-lg">Suites</Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </section>
        </div>

        {/* 4. Right Sidebar Area (4 Cols) */}
        <div className="lg:col-span-4 space-y-10">
          
          {/* A. Institutional At-Risk Intelligence */}
          <section className="space-y-4">
             <div className="flex items-center justify-between">
                <Label className="uppercase tracking-[0.2em] font-black text-[var(--text-muted)] text-[10px]">Academic Intervention Alerts</Label>
                <Badge variant="outline" className="text-red-600 border-red-100 bg-red-50 text-[8px] h-4">CRITICAL</Badge>
             </div>
             
             <div className="space-y-3">
                {atRiskStudents.map((student) => (
                  <Card key={student.id} variant="default" padding="md" className="border-none bg-white dark:bg-[var(--color-navy-950)] shadow-sm hover:shadow-md transition-all group">
                     <div className="flex gap-4">
                        <Avatar initials={student.name[0]} size="md" />
                        <div className="flex-1 min-w-0">
                           <Label className="text-sm font-bold truncate block">{student.name}</Label>
                           <p className="text-[10px] text-red-600 font-bold uppercase tracking-tighter mt-1 bg-red-50 dark:bg-red-950/30 px-2 py-0.5 rounded-md inline-block">
                             {student.reason}
                           </p>
                           <div className="mt-4 flex gap-2">
                              <Button size="xs" className="flex-1 text-[9px] bg-red-600 hover:bg-red-700 border-none rounded-lg h-8">Intervene</Button>
                              <Button size="xs" variant="outline" className="flex-1 text-[9px] rounded-lg h-8">Research</Button>
                           </div>
                        </div>
                     </div>
                  </Card>
                ))}
             </div>
             <Button variant="ghost" fullWidth className="text-[10px] font-black uppercase tracking-[0.2em] opacity-50 hover:opacity-100 italic transition-all">View All Risk Nodes</Button>
          </section>

          {/* B. Academic Wellness Index */}
          <Card variant="navy" padding="lg" className="bg-gradient-to-br from-[var(--color-navy-950)] to-[var(--color-navy-800)] border-none shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 h-16 w-16 bg-gold-400/10 blur-2xl rounded-full" />
              <SectionLabel className="mb-4 !text-white/40">WELLNESS INDEX</SectionLabel>
              <Heading level={3} className="text-white mb-2 !text-lg">Institutional Performance</Heading>
              <Body size="xs" className="!text-white opacity-60 leading-relaxed mb-6">
                 Your department is performing <span className="text-[var(--color-gold-400)] font-bold">5.8% better</span> than the previous term benchmark. High-fidelity engagement in Physics is driving global rankings.
              </Body>
              <div className="space-y-2">
                 <div className="flex justify-between items-center mb-1">
                    <Caption className="!text-white/40 font-black">PROGRESSION</Caption>
                    <Caption className="!text-[var(--color-gold-400)] font-black">78.4%</Caption>
                 </div>
                 <ProgressBar value={78} size="xs" color="gold" className="bg-white/10" />
              </div>
          </Card>

          {/* C. Strategic Operations Snippets */}
          <section className="space-y-4">
             <Label className="uppercase tracking-[0.2em] font-black text-[var(--text-muted)] text-[10px]">Resource Allocation</Label>
             <Card padding="md" variant="flat" className="bg-[var(--bg-surface-secondary)]/50 border-none">
                <div className="space-y-4">
                   <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-lg bg-white dark:bg-white/5 flex items-center justify-center text-[var(--color-gold-600)]">
                         <Target size={16} />
                      </div>
                      <div className="flex-1">
                         <Label className="text-xs font-bold block">Physics Lab 2</Label>
                         <Caption className="text-[10px] opacity-50">Fully allocated for Q2 sessions</Caption>
                      </div>
                   </div>
                   <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-lg bg-white dark:bg-white/5 flex items-center justify-center text-[var(--color-navy-400)]">
                         <Sparkles size={16} />
                      </div>
                      <div className="flex-1">
                         <Label className="text-xs font-bold block">Math Suite A</Label>
                         <Caption className="text-[10px] opacity-50">Maintenance window: 14:00 - 16:00</Caption>
                      </div>
                   </div>
                </div>
             </Card>
          </section>

        </div>
      </div>
    </div>
  );
}

function ArrowUpRight({ size, className }: { size: number, className: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <line x1="7" y1="17" x2="17" y2="7"></line>
      <polyline points="7 7 17 7 17 17"></polyline>
    </svg>
  );
}
