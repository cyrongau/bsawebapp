'use client';

import { 
  Users, 
  TrendingUp, 
  Clock, 
  MapPin, 
  FileText,
  AlertCircle,
  CheckCircle2,
  Calendar,
  Download,
  Phone
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { ProgressBar } from '@/components/ui/ProgressBar';

export default function MyChildrenPage() {
  const children = [
    {
      id: 'stu-1',
      name: 'Ahmed Ali',
      grade: 'Year 12 / A-Level',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      idNumber: 'STU-2026-001',
      gpa: 3.85,
      attendance: 94.2,
      behavior: 'Excellent',
      lastUpdate: '2 hours ago',
      status: 'In Good Standing',
      nextExam: 'Mathematics Mid-term: April 25',
      courses: [
        { name: 'Applied Math', progress: 45, grade: 'A' },
        { name: 'Theoretical Physics', progress: 12, grade: 'A-' },
        { name: 'Economics', progress: 88, grade: 'B+' },
      ],
    },
    {
      id: 'stu-2',
      name: 'Leyla Ali',
      grade: 'Year 10 / IGCSE',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      idNumber: 'STU-2026-002',
      gpa: 3.92,
      attendance: 98.4,
      behavior: 'Honors',
      lastUpdate: '1 day ago',
      status: 'Academic Honors',
      nextExam: 'English Literature: May 02',
      courses: [
        { name: 'English Lit', progress: 75, grade: 'A+' },
        { name: 'Biology', progress: 92, grade: 'A' },
        { name: 'Computer Science', progress: 60, grade: 'B' },
      ],
    },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <section className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight md:text-4xl">Family Monitoring Hub</h1>
          <p className="text-[var(--text-secondary)] mt-1">Detailed academic and behavioral performance for your registered children.</p>
        </div>
        <Button variant="outline" className="gap-2 shadow-sm"><Download size={18} /> Consolidated Report</Button>
      </section>

      <div className="grid gap-8">
        {children.map((child) => (
          <div key={child.id} className="space-y-4">
            <div className="flex items-center justify-between px-4 py-2 bg-[var(--bg-surface-secondary)]/50 rounded-xl border border-[var(--border-subtle)]">
               <div className="flex items-center gap-3">
                  <Avatar src={child.avatar} initials={child.name[0]} size="sm" />
                  <span className="font-bold text-sm">{child.name} — {child.grade}</span>
               </div>
               <Badge variant="gold" className="text-[10px]">{child.status}</Badge>
            </div>

            <div className="grid gap-6 lg:grid-cols-12">
               {/* Primary Vitals Card */}
               <Card variant="default" padding="none" className="lg:col-span-8 overflow-hidden">
                  <div className="grid sm:grid-cols-3 divide-x divide-[var(--border-subtle)] dark:divide-[var(--color-navy-800)] border-b border-[var(--border-subtle)] dark:border-[var(--color-navy-800)]">
                     <div className="p-6 space-y-2 text-center">
                        <p className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-widest">Enrollment ID</p>
                        <p className="font-bold text-[16px]">{child.idNumber}</p>
                     </div>
                     <div className="p-6 space-y-2 text-center">
                        <p className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-widest">Overall Attendance</p>
                        <p className="font-bold text-[16px] text-emerald-600 font-heading">{child.attendance}%</p>
                     </div>
                     <div className="p-6 space-y-2 text-center">
                        <p className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-widest">Behavior Rating</p>
                        <p className="font-bold text-[16px] text-[var(--color-gold-600)] dark:text-[var(--color-gold-400)]">{child.behavior}</p>
                     </div>
                  </div>

                  <div className="p-6 space-y-6">
                     <div className="flex items-center justify-between">
                        <h3 className="font-heading font-bold flex items-center gap-2">
                           <TrendingUp size={18} className="text-emerald-500" />
                           Pathways Performance
                        </h3>
                        <span className="text-[10px] text-[var(--text-muted)] font-bold italic">Curriculum: Somalia MOE Standard</span>
                     </div>
                     
                     <div className="space-y-6">
                        {child.courses.map((course) => (
                          <div key={course.name} className="space-y-2">
                             <div className="flex justify-between items-center text-xs">
                                <span className="font-bold">{course.name}</span>
                                <div className="flex items-center gap-3">
                                   <Badge variant="navy" className="text-[10px]">{course.grade}</Badge>
                                   <span className="text-[10px] font-bold">{course.progress}% Completed</span>
                                </div>
                             </div>
                             <ProgressBar value={course.progress} size="xs" color="gold" />
                          </div>
                        ))}
                     </div>
                  </div>
               </Card>

               {/* Notifications & Events Sidebar */}
               <Card variant="flat" padding="lg" className="lg:col-span-4 bg-white dark:bg-[var(--color-navy-900)] border-[var(--border-subtle)] flex flex-col justify-between">
                  <div className="space-y-6">
                     <section className="space-y-3">
                        <h4 className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)] flex items-center gap-2">
                           <Calendar size={14} /> Upcoming Deadlines
                        </h4>
                        <div className="p-3 bg-[var(--bg-app)] rounded-lg border border-dashed border-[var(--border-subtle)]">
                           <p className="text-xs font-bold leading-tight">{child.nextExam}</p>
                           <p className="text-[10px] text-[var(--text-muted)] mt-1">Mandatory in-person seating</p>
                        </div>
                     </section>

                     <section className="space-y-3">
                        <h4 className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)] flex items-center gap-2">
                           <AlertCircle size={14} /> Recent Activities
                        </h4>
                        <div className="space-y-2">
                           <div className="flex items-center gap-2 text-[10px] font-medium">
                              <CheckCircle2 size={12} className="text-emerald-500" /> Lesson assessment submitted
                           </div>
                           <div className="flex items-center gap-2 text-[10px] font-medium">
                              <Clock size={12} className="text-[var(--color-navy-400)]" /> Daily attendance recorded: 08:30 AM
                           </div>
                        </div>
                     </section>
                  </div>

                  <div className="pt-6 mt-6 border-t border-[var(--border-subtle)] space-y-2">
                     <Button variant="outline" size="sm" className="w-full gap-2 text-xs">
                        <FileText size={14} /> Download Progress PDF
                     </Button>
                     <Button size="sm" className="w-full gap-2 text-xs shadow-md">
                        <Phone size={14} /> Contact Advisor
                     </Button>
                  </div>
               </Card>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
