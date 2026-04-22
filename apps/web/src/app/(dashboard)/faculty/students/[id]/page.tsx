'use client';

import React, { use } from 'react';
import { 
  ArrowLeft,
  Mail,
  Phone,
  FileText,
  AlertTriangle,
  ChevronRight,
  TrendingUp,
  Clock,
  BookOpen,
  Calendar,
  CheckCircle2,
  ShieldAlert
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { ProgressBar } from '@/components/ui/ProgressBar';

export default function StudentRecordPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  // Mock data for the specific student
  const student = {
    id: id,
    name: 'Ahmed Ali',
    idNumber: 'STU-2026-001',
    grade: 'Year 12',
    stream: 'Science A',
    gpa: 3.85,
    attendance: 94.2,
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    email: 'ahmed.ali@bestacademy.so',
    type: 'Internal',
    joinedDate: 'Sept 2024',
    performanceTrend: 'Increasing',
    behavior: 'Excellent',
    missingTasks: 0,
    modules: [
      { id: 'c1', title: 'Advanced A-Level Mathematics', progress: 45, grade: 'A' },
      { id: 'c2', title: 'Theoretical Physics', progress: 12, grade: 'A-' },
      { id: 'c3', title: 'Global Economic Policy', progress: 100, grade: 'A+' },
    ],
    timeline: [
      { date: '12 MAR', event: 'Submitted Physics Mid-Term', type: 'Academic' },
      { date: '10 MAR', event: 'Weekly Lab Attendance Confirmed', type: 'Attendance' },
      { date: '05 MAR', event: 'Awarded "Top Learner" for Economics', type: 'Achievement' },
    ]
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
         <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" asChild>
               <a href="/faculty/students"><ArrowLeft size={18} /></a>
            </Button>
            <div>
               <h1 className="font-heading text-2xl font-bold tracking-tight">Student Record View</h1>
               <p className="text-[var(--text-secondary)] text-sm font-medium">Detailed academic dossier for {student.name}</p>
            </div>
         </div>
         <div className="flex gap-2">
            <Button variant="outline" size="sm" className="gap-2"><FileText size={16} /> Export Dossier</Button>
            <Button size="sm" className="gap-2 bg-[var(--color-navy-950)] text-[var(--color-gold-400)]"><Mail size={16} /> Intervene</Button>
         </div>
      </section>

      <div className="grid gap-8 lg:grid-cols-12">
         {/* Left Column: Dossier Header */}
         <div className="lg:col-span-12">
            <Card variant="default" padding="none" className="overflow-hidden border-none shadow-2xl relative">
               <div className="absolute inset-0 h-24 bg-gradient-to-r from-[var(--color-navy-950)] to-[var(--color-navy-800)]" />
               <div className="relative pt-10 px-8 pb-8 flex flex-col md:flex-row items-end gap-6">
                  <Avatar src={student.avatar} initials={student.name[0]} size="2xl" ring className="ring-4 ring-white shadow-xl" />
                  <div className="flex-1 pb-1">
                     <div className="flex items-center gap-3">
                        <h2 className="text-3xl font-black">{student.name}</h2>
                        <Badge variant="gold" className="text-[10px] uppercase font-bold tracking-widest">{student.type}</Badge>
                        <Badge variant="flat" className="text-emerald-600 bg-emerald-50 text-[10px] font-bold uppercase">{student.status}</Badge>
                     </div>
                     <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-2">
                        <div className="flex items-center gap-1.5 text-xs text-[var(--text-muted)] font-medium">
                           <FileText size={14} className="text-[var(--color-navy-400)]" />
                           {student.idNumber}
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-[var(--text-muted)] font-medium">
                           <Calendar size={14} className="text-[var(--color-navy-400)]" />
                           {student.grade} • {student.stream}
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-[var(--text-muted)] font-medium">
                           <Mail size={14} className="text-[var(--color-navy-400)]" />
                           {student.email}
                        </div>
                     </div>
                  </div>
                  <div className="flex items-center gap-3">
                     <div className="text-center bg-[var(--bg-surface-secondary)]/50 p-3 rounded-xl border border-[var(--border-subtle)] min-w-[80px]">
                        <p className="text-[9px] font-bold uppercase text-[var(--text-muted)] mb-1">GPA</p>
                        <p className="text-xl font-black text-[var(--color-navy-950)] dark:text-white">{student.gpa}</p>
                     </div>
                     <div className="text-center bg-[var(--bg-surface-secondary)]/50 p-3 rounded-xl border border-[var(--border-subtle)] min-w-[80px]">
                        <p className="text-[9px] font-bold uppercase text-[var(--text-muted)] mb-1">Attendance</p>
                        <p className="text-xl font-black text-emerald-600">{student.attendance}%</p>
                     </div>
                  </div>
               </div>
            </Card>
         </div>

         {/* Grid Body */}
         <div className="lg:col-span-8 space-y-8">
            <section className="space-y-4">
               <h3 className="text-lg font-bold flex items-center gap-2">
                  <BookOpen size={20} className="text-[var(--color-gold-500)]" />
                  Enrolled Learning Modules
               </h3>
               <div className="grid gap-4 md:grid-cols-2">
                  {student.modules.map((mod) => (
                    <Card key={mod.id} variant="flat" padding="lg" className="border-[var(--border-subtle)] bg-white dark:bg-[var(--color-navy-900)]">
                       <div className="flex justify-between items-start mb-4">
                          <h4 className="text-sm font-bold leading-tight line-clamp-2">{mod.title}</h4>
                          <Badge variant={mod.grade === 'A' || mod.grade === 'A+' ? 'gold' : 'navy'}>{mod.grade}</Badge>
                       </div>
                       <div className="space-y-2">
                          <div className="flex justify-between text-[10px] font-bold text-[var(--text-muted)]">
                             <span>Progress</span>
                             <span>{mod.progress}%</span>
                          </div>
                          <ProgressBar value={mod.progress} size="xs" color="gold" />
                       </div>
                    </Card>
                  ))}
               </div>
            </section>

            <Card variant="default" padding="lg" className="border-[var(--border-subtle)] shadow-lg overflow-hidden relative">
               <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-6">
                  <div className="flex items-center gap-4">
                     <div className="h-12 w-12 rounded-full bg-emerald-100 dark:bg-emerald-500/10 flex items-center justify-center text-emerald-600">
                        <TrendingUp size={24} />
                     </div>
                     <div>
                        <h4 className="text-lg font-bold">Performance Analysis</h4>
                        <p className="text-xs text-[var(--text-muted)]">Current trend shows a 4% improvement since January.</p>
                     </div>
                  </div>
                  <Button variant="outline" className="gap-2">Growth Charts <ChevronRight size={14} /></Button>
               </div>
               <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-emerald-50/50 dark:from-emerald-500/5 to-transparent pointer-events-none" />
            </Card>
         </div>

         {/* Sidebar Stats */}
         <div className="lg:col-span-4 space-y-8">
            <Card variant="default" padding="lg" className="border-[var(--border-subtle)] bg-[var(--color-navy-950)] text-white">
               <h4 className="font-heading font-bold mb-4 flex items-center gap-2">
                  <ShieldAlert size={18} className="text-[var(--color-gold-400)]" />
                  Intervention Status
               </h4>
               <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10">
                     <span className="text-xs font-medium">Performance Risk</span>
                     <Badge variant="flat" className="bg-emerald-500/20 text-emerald-400 text-[10px]">Targeted</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10">
                     <span className="text-xs font-medium">Missing Submissions</span>
                     <span className="text-sm font-black text-[var(--color-gold-400)]">{student.missingTasks}</span>
                  </div>
                  <Button size="sm" variant="outline" className="w-full text-white border-white/20 hover:bg-white/10 gap-2">
                     <Mail size={14} /> Contact Parent
                  </Button>
               </div>
            </Card>

            <section className="space-y-4">
               <h4 className="text-sm font-bold uppercase tracking-widest text-[var(--text-muted)] flex items-center gap-2 px-2">
                  <Clock size={16} /> Latest Activity
               </h4>
               <div className="space-y-3">
                  {student.timeline.map((item, idx) => (
                    <div key={idx} className="flex gap-3 relative pl-4 after:absolute after:left-0 after:top-2 after:bottom-0 after:w-px after:bg-[var(--border-subtle)] last:after:hidden pb-4">
                       <div className="h-2 w-2 rounded-full bg-[var(--color-gold-400)] mt-1.5 relative z-10" />
                       <div className="flex-1">
                          <p className="text-[11px] font-black text-[var(--color-navy-600)] dark:text-[var(--color-gold-400)]">{item.date}</p>
                          <p className="text-xs font-medium">{item.event}</p>
                          <p className="text-[10px] text-[var(--text-muted)]">{item.type}</p>
                       </div>
                    </div>
                  ))}
               </div>
            </section>
         </div>
      </div>
    </div>
  );
}
