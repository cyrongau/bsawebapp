'use client';

import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  Plus, 
  Search, 
  Filter, 
  Users, 
  BookOpen, 
  MapPin, 
  AlertCircle,
  CheckCircle2,
  Download,
  Printer,
  ChevronRight,
  MoreVertical,
  Layers,
  Zap,
  LayoutGrid
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { IconButton } from '@/components/ui/IconButton';

export default function TimetableManagementPage() {
  const [scheduleType, setScheduleType] = useState<'CLASS' | 'EXAM'>('CLASS');
  const [selectedDay, setSelectedDay] = useState('Monday');

  const timeSlots = ['08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM'];
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

  const mockSchedules = [
    { time: '08:00 AM', subject: 'A-Level Mathematics', room: 'Lab 204', faculty: 'Dr. Ahmed Hassan', stream: 'Year 12 Science A' },
    { time: '09:00 AM', subject: 'Physics (Pure)', room: 'Studio 1', faculty: 'Ms. Zahra Ali', stream: 'Year 12 Science A' },
    { time: '10:00 AM', subject: 'Break', room: 'Dining Hall', faculty: '-', stream: 'All Science' },
    { time: '11:00 AM', subject: 'Further Pure Maths', room: 'Lab 204', faculty: 'Dr. Ahmed Hassan', stream: 'Year 12 Science A' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <section className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight">Institutional <span className="text-[var(--color-navy-700)]">Schedules</span></h1>
          <p className="text-[var(--text-secondary)] mt-1 font-medium">Orchestrate class and exam timetables across the entire campus.</p>
        </div>
        <div className="flex bg-[var(--bg-surface-secondary)]/50 p-1 rounded-xl border border-[var(--border-subtle)]">
           <button 
              onClick={() => setScheduleType('CLASS')}
              className={['px-4 py-2 rounded-lg text-xs font-bold transition-all', scheduleType === 'CLASS' ? 'bg-white shadow-sm text-[var(--color-navy-900)]' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'].join(' ')}
           >
              Class Schedules
           </button>
           <button 
              onClick={() => setScheduleType('EXAM')}
              className={['px-4 py-2 rounded-lg text-xs font-bold transition-all', scheduleType === 'EXAM' ? 'bg-white shadow-sm text-[var(--color-navy-900)]' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'].join(' ')}
           >
              Exam Timetables
           </button>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
         {/* Filters & Controls */}
         <div className="lg:col-span-3 space-y-6">
            <h3 className="text-sm font-black uppercase tracking-widest text-[var(--text-secondary)]">Schedule Filter</h3>
            <Card variant="flat" padding="lg" className="bg-white dark:bg-[var(--color-navy-900)] space-y-6">
               <div className="space-y-4">
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">Academic Year</label>
                    <select className="w-full bg-[var(--bg-app)] border border-[var(--border-subtle)] rounded-xl px-3 py-2.5 text-sm font-bold outline-none">
                       <option>2026/2027</option>
                       <option>2025/2026</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">Stream/Class</label>
                    <select className="w-full bg-[var(--bg-app)] border border-[var(--border-subtle)] rounded-xl px-3 py-2.5 text-sm font-bold outline-none">
                       <option>Year 12 Science A</option>
                       <option>Year 13 Science B</option>
                       <option>Year 11 Arts</option>
                    </select>
                  </div>
               </div>
               
               <div className="pt-4 border-t border-[var(--border-subtle)] space-y-3">
                  <p className="text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)]">Optimization</p>
                  <Button variant="outline" className="w-full justify-between group" size="sm">
                     <span className="flex items-center gap-2"><Layers size={14} /> Detect Conflicts</span>
                     <Badge variant="navy" className="text-[8px] opacity-0 group-hover:opacity-100 transition-opacity">AI SCAN</Badge>
                  </Button>
                  <Button variant="outline" className="w-full justify-start gap-2" size="sm">
                     <MapPin size={14} /> Room Occupancy
                  </Button>
               </div>
            </Card>

            <Card variant="gold" padding="lg" className="bg-[var(--color-navy-950)] text-white space-y-4 border-none shadow-xl">
               <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center text-[var(--color-gold-400)]">
                     <Zap size={20} />
                  </div>
                  <div>
                     <h4 className="font-bold text-sm">Smart Auto-fill</h4>
                     <p className="text-[10px] opacity-60">Generate optimized schedules.</p>
                  </div>
               </div>
               <Button variant="white" className="w-full text-xs gap-2 font-black py-5" icon={<Plus size={16} />}>RE-GENERATE</Button>
            </Card>
         </div>

         {/* Timetable Grid */}
         <div className="lg:col-span-9 space-y-6">
            <div className="flex items-center justify-between">
               <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
                  {days.map((day) => (
                     <button
                        key={day}
                        onClick={() => setSelectedDay(day)}
                        className={['px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap', 
                           selectedDay === day ? 'bg-[var(--color-navy-900)] text-white' : 'bg-white hover:bg-[var(--bg-surface-hover)] border border-[var(--border-subtle)] text-[var(--text-muted)]'
                        ].join(' ')}
                     >
                        {day}
                     </button>
                  ))}
               </div>
               <div className="flex gap-2">
                  <IconButton icon={<Download size={18} />} label="Export" variant="outline" size="sm" />
                  <IconButton icon={<Printer size={18} />} label="Print" variant="outline" size="sm" />
               </div>
            </div>

            <Card variant="flat" className="bg-white dark:bg-[var(--color-navy-900)] border-[var(--border-subtle)] overflow-hidden">
               <div className="grid grid-cols-1 divide-y divide-[var(--border-subtle)]">
                  {timeSlots.map((time, idx) => {
                    const session = mockSchedules.find(s => s.time === time);
                    return (
                      <div key={idx} className="flex group hover:bg-[var(--bg-app)]/30 transition-colors">
                        <div className="w-28 px-6 py-6 border-r border-[var(--border-subtle)] bg-[var(--bg-app)]/20 flex flex-col items-center justify-center">
                           <span className="text-xs font-black text-[var(--color-navy-950)]">{time}</span>
                           <span className="text-[10px] font-bold text-[var(--text-muted)] mt-1">60 Mins</span>
                        </div>
                        <div className="flex-1 p-4 flex items-center justify-between">
                           {session ? (
                             <div className="flex gap-4 items-center">
                                <div className={['h-12 w-12 rounded-2xl flex items-center justify-center', 
                                   session.subject === 'Break' ? 'bg-orange-50 text-orange-600' : 'bg-blue-50 text-blue-600'
                                ].join(' ')}>
                                   <BookOpen size={20} />
                                </div>
                                <div>
                                   <h4 className="font-bold text-sm">{session.subject}</h4>
                                   <div className="flex items-center gap-3 mt-1">
                                      <span className="flex items-center gap-1 text-[10px] font-bold text-[var(--text-muted)]">
                                         <MapPin size={10} /> {session.room}
                                      </span>
                                      <span className="flex items-center gap-1 text-[10px] font-bold text-[var(--text-muted)]">
                                         <Users size={10} /> {session.faculty}
                                      </span>
                                   </div>
                                </div>
                             </div>
                           ) : (
                             <div className="flex items-center gap-2 text-[var(--text-muted)] italic text-xs opacity-40">
                                <LayoutGrid size={14} /> Empty Slot
                             </div>
                           )}
                           
                           <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                              <IconButton icon={<Plus size={14} />} label="Add" variant="ghost" size="sm" />
                              <IconButton icon={<MoreVertical size={14} />} label="Menu" variant="ghost" size="sm" />
                           </div>
                        </div>
                      </div>
                    );
                  })}
               </div>
            </Card>
            
            <div className="flex items-center gap-6 p-6 rounded-2xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-app)]/50">
               <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="h-8 w-8 rounded-full border-2 border-[var(--bg-app)] bg-[var(--color-navy-200)] flex items-center justify-center text-[8px] font-black">ST</div>
                  ))}
               </div>
               <p className="text-[11px] font-medium text-[var(--text-muted)]">
                 <span className="font-bold text-[var(--color-navy-950)]">Sofia Warsame</span> and 24 others are scheduled for <span className="font-bold text-[var(--color-navy-950)]">A-Level Mathematics</span> at this time.
               </p>
            </div>
         </div>
      </div>
    </div>
  );
}
