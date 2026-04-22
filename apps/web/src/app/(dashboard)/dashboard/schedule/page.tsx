'use client';

import { 
  CalendarDays, 
  Clock, 
  MapPin, 
  User as UserIcon,
  Filter,
  Download,
  Plus
} from 'lucide-react';
import { Heading, Body, Label, Caption, SectionLabel } from '@/components/ui/Typography';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { CalendarWidget } from '@/components/dashboard/CalendarWidget';

export default function SchedulePage() {
  const dailySlots = [
    { time: '08:30', room: 'Lab 4', subject: 'Numerical Methods', instructor: 'Dr. Smith', type: 'LAB' },
    { time: '11:00', room: 'Hall B', subject: 'Modern Physics', instructor: 'Prof. Chen', type: 'LECTURE' },
    { time: '14:00', room: 'Room 102', subject: 'Strategic Policy', instructor: 'Dr. Smith', type: 'SEMINAR' },
  ];

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <SectionLabel className="mb-2">INSTITUTIONAL TIMETABLE</SectionLabel>
          <Heading level={1} className="italic font-black">Academic Schedule</Heading>
          <Body muted className="mt-2">The authoritative source for your departmental lectures, lab sessions, and coordination windows.</Body>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="h-12 px-6 rounded-xl border-dashed gap-2">
             <Download size={18} /> Export PDF
          </Button>
          <Button className="h-12 px-6 rounded-xl gap-2 shadow-lg shadow-gold-500/10">
             <Plus size={18} /> Personal Sync
          </Button>
        </div>
      </header>

      <div className="grid gap-10 xl:grid-cols-12">
        {/* Main Calendar Area */}
        <div className="xl:col-span-8 space-y-8">
           <Card padding="lg" className="border-none shadow-2xl bg-white dark:bg-[var(--color-navy-950)]">
              <div className="flex items-center justify-between mb-8">
                 <div className="flex items-center gap-3">
                    <CalendarDays className="text-[var(--color-gold-600)]" />
                    <Heading level={3} className="!text-lg">Institutional Planner</Heading>
                 </div>
                 <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" className="font-bold text-[10px] uppercase">Month</Button>
                    <Button variant="ghost" size="sm" className="font-bold text-[10px] uppercase opacity-40">Week</Button>
                    <Button variant="ghost" size="sm" className="font-bold text-[10px] uppercase opacity-40">Day</Button>
                 </div>
              </div>
              <CalendarWidget />
           </Card>
        </div>

        {/* Dynamic Timeline Area */}
        <div className="xl:col-span-4 space-y-10">
           <section className="space-y-6">
              <div className="flex items-center justify-between">
                 <Label className="uppercase tracking-[0.2em] font-black text-[var(--text-muted)] text-[10px]">Today's Trajectory</Label>
                 <Badge variant="gold" className="text-[8px] animate-pulse">ACTIVE NOW</Badge>
              </div>
              <div className="space-y-4 relative">
                 <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-[var(--color-gold-400)] via-[var(--border-subtle)] to-transparent" />
                 
                 {dailySlots.map((slot, idx) => (
                    <Card key={idx} padding="none" className="ml-4 overflow-hidden border-none shadow-sm bg-[var(--bg-surface-secondary)]/30 group hover:bg-[var(--bg-surface-secondary)] transition-all">
                       <div className="flex items-center gap-4 p-4">
                          <div className="h-12 w-12 shrink-0 rounded-xl bg-white dark:bg-[var(--color-navy-900)] flex flex-col items-center justify-center border border-[var(--border-subtle)] shadow-sm">
                             <Label className="text-[10px] block leading-none">{slot.time.split(':')[0]}</Label>
                             <Caption className="!text-[8px] opacity-40">{slot.time.split(':')[1]}</Caption>
                          </div>
                          <div className="flex-1 min-w-0">
                             <Label className="text-xs font-black block group-hover:text-[var(--color-gold-700)] dark:group-hover:text-[var(--color-gold-400)] transition-colors">{slot.subject}</Label>
                             <div className="flex items-center gap-4 mt-1">
                                <Caption className="!text-[9px] flex items-center gap-1"><MapPin size={10} /> {slot.room}</Caption>
                                <Caption className="!text-[9px] flex items-center gap-1 italic"><UserIcon size={10} /> {slot.instructor}</Caption>
                             </div>
                          </div>
                          <Badge variant="outline" className="text-[7px]">{slot.type}</Badge>
                       </div>
                    </Card>
                 ))}
              </div>
           </section>

           <Card variant="navy" padding="lg" className="border-none shadow-xl bg-gradient-to-br from-[var(--color-navy-950)] to-[var(--color-navy-800)] text-white overflow-hidden relative">
              <div className="absolute -right-4 -bottom-4 h-24 w-24 bg-gold-400/5 blur-3xl rounded-full" />
              <div className="relative z-10">
                 <SectionLabel className="mb-4 !text-white/40">NEXT ACADEMIC NODE</SectionLabel>
                 <Heading level={3} className="!text-lg text-white mb-2">Seminar: Strategic Global Policy</Heading>
                 <div className="flex items-center gap-3 text-white/50 mb-6">
                    <Clock size={16} />
                    <Caption className="!text-white">Starts in 42 minutes</Caption>
                 </div>
                 <Button fullWidth className="rounded-xl h-12 gap-2 shadow-2xl">
                    Prepare Materials <ArrowRight size={16} />
                 </Button>
              </div>
           </Card>
        </div>
      </div>
    </div>
  );
}

function ArrowRight({ size, className }: { size: number, className?: string }) {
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
      <line x1="5" y1="12" x2="19" y2="12"></line>
      <polyline points="12 5 19 12 12 19"></polyline>
    </svg>
  );
}
