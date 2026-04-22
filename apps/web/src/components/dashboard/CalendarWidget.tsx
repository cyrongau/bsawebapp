'use client';

import { useState } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Calendar as CalendarIcon, 
  Clock, 
  Video, 
  FileText,
  Plus,
  MapPin,
  User as UserIcon
} from 'lucide-react';
import { Heading, Body, Label, Caption } from '@/components/ui/Typography';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

/* ============================================
   Best Academy — Unified Calendar Widget
   Pinnacle Academic Design System
   ============================================ */

interface CalendarEvent {
  id: string;
  title: string;
  time: string;
  type: 'live' | 'assignment' | 'booking' | 'exam';
  day: number;
  room?: string;
  instructor?: string;
}

const MOCK_EVENTS: CalendarEvent[] = [
  { id: '1', title: 'Calculus II Live Class', time: '09:00 AM', type: 'live', day: 10, room: 'Hall A', instructor: 'Dr. James Smith' },
  { id: '2', title: 'Physics Mid-term', time: '11:30 AM', type: 'exam', day: 15, room: 'Lab 4', instructor: 'Prof. Chen' },
  { id: '3', title: 'Tutoring: Sarah J.', time: '02:00 PM', type: 'booking', day: 10, room: 'Private Suite B', instructor: 'Ahmed L.' },
  { id: '4', title: 'History Assignment Due', time: '11:59 PM', type: 'assignment', day: 22 },
];

export function CalendarWidget() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [hoveredDay, setHoveredDay] = useState<number | null>(null);
  
  const daysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const startDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();
  
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const monthName = currentDate.toLocaleString('default', { month: 'long' });
  
  const numDays = daysInMonth(year, month);
  const firstDay = startDayOfMonth(year, month);
  
  const days = Array.from({ length: numDays }, (_, i) => i + 1);
  const padding = Array.from({ length: firstDay }, (_, i) => null);
  
  const handlePrev = () => setCurrentDate(new Date(year, month - 1, 1));
  const handleNext = () => setCurrentDate(new Date(year, month + 1, 1));

  const getEventsForDay = (day: number) => MOCK_EVENTS.filter(e => e.day === day);

  return (
    <Card padding="none" className="overflow-hidden border-none shadow-xl bg-[var(--bg-surface)] dark:bg-[var(--color-navy-900)]">
       <div className="flex flex-col lg:flex-row">
          
          {/* Calendar Grid */}
          <div className="flex-1 p-6 border-r border-[var(--border-subtle)] dark:border-[var(--color-navy-800)]">
             <div className="mb-6 flex items-center justify-between">
                <div>
                   <Heading level={3} className="!text-lg">{monthName} {year}</Heading>
                   <Caption className="text-[var(--text-muted)] font-bold uppercase tracking-widest">Academic Schedule</Caption>
                </div>
                <div className="flex gap-2">
                   <Button variant="secondary" size="sm" onClick={handlePrev} className="h-8 w-8 p-0 rounded-lg">
                      <ChevronLeft size={16} />
                   </Button>
                   <Button variant="secondary" size="sm" onClick={handleNext} className="h-8 w-8 p-0 rounded-lg">
                      <ChevronRight size={16} />
                   </Button>
                </div>
             </div>

             <div className="grid grid-cols-7 gap-1 mb-2">
                {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map(d => (
                   <div key={d} className="text-center text-[9px] font-black text-[var(--text-muted)] py-2">{d}</div>
                ))}
             </div>

             <div className="grid grid-cols-7 gap-1">
                {padding.map((_, i) => <div key={`p-${i}`} className="h-10 sm:h-12" />)}
                {days.map(d => {
                   const dayEvents = getEventsForDay(d);
                   const hasEvents = dayEvents.length > 0;
                   const isToday = d === new Date().getDate() && month === new Date().getMonth();
                   
                   return (
                      <div 
                        key={d} 
                        className={`h-10 sm:h-12 relative flex items-center justify-center rounded-xl cursor-pointer transition-all hover:bg-[var(--bg-surface-secondary)] ${isToday ? 'bg-[var(--color-gold-400)] text-[var(--color-navy-950)] font-black shadow-lg shadow-gold-400/20' : ''}`}
                        onMouseEnter={() => hasEvents && setHoveredDay(d)}
                        onMouseLeave={() => setHoveredDay(null)}
                      >
                         <span className="text-sm">{d}</span>
                         {hasEvents && !isToday && (
                            <div className="absolute bottom-2 h-1 w-1 rounded-full bg-[var(--color-gold-600)] dark:bg-[var(--color-gold-400)]" />
                         )}

                         {/* Hover Popover */}
                         {hoveredDay === d && (
                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 z-50 w-64 animate-in fade-in zoom-in-95 duration-200">
                               <Card padding="md" variant="default" className="shadow-2xl border-[var(--color-gold-400)]/30 backdrop-blur-xl bg-white/95 dark:bg-[var(--color-navy-950)]/95">
                                  <div className="space-y-3">
                                     <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2 dark:border-white/10">
                                        <Label className="text-[10px] font-black uppercase tracking-widest text-[var(--color-gold-600)]">{d} {monthName}</Label>
                                        <Badge variant="outline" className="text-[8px] h-4">{dayEvents.length} Events</Badge>
                                     </div>
                                     <div className="space-y-3">
                                        {dayEvents.slice(0, 2).map(event => (
                                           <div key={event.id} className="space-y-1">
                                              <p className="text-[11px] font-bold leading-tight">{event.title}</p>
                                              <div className="flex items-center gap-3 opacity-60">
                                                 <div className="flex items-center gap-1 text-[9px]"><Clock size={10} /> {event.time}</div>
                                                 {event.room && <div className="flex items-center gap-1 text-[9px]"><MapPin size={10} /> {event.room}</div>}
                                              </div>
                                           </div>
                                        ))}
                                        {dayEvents.length > 2 && (
                                           <Caption className="italic opacity-40">+ {dayEvents.length - 2} more activities</Caption>
                                        )}
                                     </div>
                                  </div>
                                  {/* Arrow */}
                                  <div className="absolute top-full left-1/2 -translate-x-1/2 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-white dark:border-t-[var(--color-navy-950)]" />
                               </Card>
                            </div>
                         )}
                      </div>
                   );
                })}
             </div>
          </div>

          {/* Day Events Sidebar */}
          <div className="w-full lg:w-80 bg-[var(--bg-surface-secondary)]/30 p-6 flex flex-col">
             <div className="mb-6 flex items-center justify-between">
                <div>
                   <Heading level={4} className="!text-sm">Wednesday, {new Date().getDate()} {monthName}</Heading>
                   <Badge variant="outline" className="text-[8px] tracking-tighter">Status: 3 Pending</Badge>
                </div>
                <Button size="sm" className="h-8 w-8 p-0 rounded-lg">
                   <Plus size={16} />
                </Button>
             </div>

             <div className="space-y-3 flex-1">
                {getEventsForDay(10).map((event) => (
                   <Card key={event.id} variant="flat" padding="md" className="border-none bg-white dark:bg-[var(--color-navy-800)] shadow-sm hover:shadow-md transition-all cursor-pointer group">
                      <div className="flex items-center gap-3">
                         <div className={`h-10 w-10 flex items-center justify-center rounded-xl transition-colors ${
                            event.type === 'live' ? 'bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white' :
                            event.type === 'exam' ? 'bg-red-50 text-red-600 group-hover:bg-red-600 group-hover:text-white' :
                            'bg-gold-50 text-gold-600 group-hover:bg-gold-600 group-hover:text-white'
                         }`}>
                            {event.type === 'live' ? <Video size={18} /> : 
                             event.type === 'assignment' ? <FileText size={18} /> : 
                             <Clock size={18} />}
                         </div>
                         <div className="flex-1 overflow-hidden">
                            <Label className="text-xs font-bold truncate block">{event.title}</Label>
                            <Caption className="text-[10px] text-[var(--text-muted)]">{event.time}</Caption>
                         </div>
                      </div>
                   </Card>
                ))}
                
                {getEventsForDay(10).length === 0 && (
                   <div className="h-full flex flex-col items-center justify-center text-center py-10 opacity-30">
                      <CalendarIcon size={48} className="mb-2" />
                      <Caption>No activities scheduled</Caption>
                   </div>
                )}
             </div>

             <Button variant="ghost" className="mt-6 text-[10px] font-black uppercase tracking-widest text-[var(--color-navy-400)] hover:bg-transparent">
                View Full Year Schedule
             </Button>
          </div>
       </div>
    </Card>
  );
}
