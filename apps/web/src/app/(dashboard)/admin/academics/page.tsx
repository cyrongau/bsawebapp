'use client';

import React from 'react';
import { 
  GraduationCap, 
  TrendingUp, 
  BarChart3, 
  Users, 
  ArrowUpRight, 
  BookOpen, 
  Target,
  Award,
  Download,
  Filter,
  ChevronRight
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  LineChart,
  Line,
  Legend,
  Cell
} from 'recharts';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { IconButton } from '@/components/ui/IconButton';

const subjectMastery = [
  { subject: 'Mathematics', performance: 88, fullMark: 100 },
  { subject: 'Sciences', performance: 82, fullMark: 100 },
  { subject: 'Humanities', performance: 76, fullMark: 100 },
  { subject: 'Business', performance: 90, fullMark: 100 },
  { subject: 'Arts', performance: 84, fullMark: 100 },
  { subject: 'Technology', performance: 92, fullMark: 100 },
];

const gradeDistribution = [
  { grade: 'A*', count: 450 },
  { grade: 'A', count: 1200 },
  { grade: 'B', count: 1800 },
  { grade: 'C', count: 900 },
  { grade: 'D', count: 350 },
  { grade: 'E/U', count: 122 },
];

const gpaTrend = [
  { year: '2022', gpa: 3.42 },
  { year: '2023', gpa: 3.51 },
  { year: '2024', gpa: 3.58 },
  { year: '2025', gpa: 3.64 },
  { year: '2026', gpa: 3.72 },
];

export default function AdministrativeAcademicsPage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-700">
      {/* Header */}
      <section className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--color-gold-600)] dark:text-[var(--color-gold-400)] mb-1">General Overview</p>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight">Academic <span className="text-[var(--color-navy-700)]">Progress</span></h1>
          <p className="text-[var(--text-secondary)] mt-1 font-medium">Monitoring school-wide performance and grades.</p>
        </div>
        <div className="flex items-center gap-3">
           <Button variant="outline" className="gap-2 text-xs font-bold">Filter Year</Button>
           <Button className="gap-2 bg-[var(--color-navy-950)] text-white shadow-xl shadow-navy-900/10 text-xs font-bold"><Download size={16} /> Export Progress Report</Button>
        </div>
      </section>

      {/* KPI Row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
         <Card variant="default" padding="lg" className="border-l-4 border-l-[var(--color-navy-900)]">
            <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)] mb-1">Average GPA</p>
            <div className="flex items-end justify-between">
               <h3 className="text-3xl font-black">3.72</h3>
               <div className="flex items-center gap-1 text-emerald-500 font-bold text-xs">
                  <TrendingUp size={14} /> +0.14
               </div>
            </div>
         </Card>
         <Card variant="default" padding="lg" className="border-l-4 border-l-[var(--color-gold-500)]">
            <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)] mb-1">Credit Completion</p>
            <div className="flex items-end justify-between">
               <h3 className="text-3xl font-black">88.4%</h3>
               <div className="text-[var(--text-muted)] font-bold text-xs italic">Target 90%</div>
            </div>
         </Card>
         <Card variant="default" padding="lg" className="border-l-4 border-l-blue-500">
            <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)] mb-1">Pass Rate</p>
            <div className="flex items-end justify-between">
               <h3 className="text-3xl font-black">94.2%</h3>
               <Award size={24} className="text-blue-500 opacity-20" />
            </div>
         </Card>
         <Card variant="default" padding="lg" className="border-l-4 border-l-red-500">
            <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)] mb-1">Academic At-Risk</p>
            <div className="flex items-end justify-between">
               <h3 className="text-3xl font-black">42</h3>
               <span className="text-[10px] font-black text-red-500 px-2 py-0.5 bg-red-50 rounded italic">-3 this mo</span>
            </div>
         </Card>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
         {/* Subject Mastery Radar */}
         <Card variant="default" padding="lg" className="lg:col-span-5 relative overflow-hidden">
            <div className="mb-6">
               <h3 className="font-heading font-bold text-lg tracking-tight">Grade Ranking</h3>
               <p className="text-xs text-[var(--text-muted)] mt-0.5">How students are performing across different subjects.</p>
            </div>
            <div className="h-[320px] w-full">
               <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={subjectMastery}>
                    <PolarGrid stroke="#e2e8f0" />
                    <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fontWeight: 700, fill: '#64748b' }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} axisLine={false} tick={false} />
                    <Radar
                      name="Avergae Performance"
                      dataKey="performance"
                      stroke="#03244B"
                      fill="#03244B"
                      fillOpacity={0.1}
                    />
                    <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', fontSize: '11px' }} />
                  </RadarChart>
               </ResponsiveContainer>
            </div>
            <div className="mt-4 p-4 rounded-xl bg-[var(--bg-surface-secondary)]/50 border border-[var(--border-subtle)]">
               <div className="flex justify-between items-center mb-2">
                  <span className="text-[10px] font-black uppercase tracking-widest">Global Proficiency</span>
                  <span className="text-xs font-bold text-[var(--color-navy-700)]">84%</span>
               </div>
               <ProgressBar value={84} size="sm" color="navy" />
            </div>
         </Card>

         {/* Grade Distribution & Trend */}
         <div className="lg:col-span-7 space-y-8">
            <Card variant="default" padding="lg" className="shadow-sm">
               <div className="flex items-center justify-between mb-8">
                  <div>
                     <h3 className="font-heading font-bold text-lg tracking-tight">Grade Distribution</h3>
                     <p className="text-xs text-[var(--text-muted)] mt-0.5">Total student counts by achieved letter grade.</p>
                  </div>
               </div>
               <div className="h-[240px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                     <BarChart data={gradeDistribution}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis 
                          dataKey="grade" 
                          axisLine={false} 
                          tickLine={false} 
                          tick={{ fontSize: 11, fontWeight: 700, fill: '#1e293b' }} 
                          dy={10}
                        />
                        <YAxis hide />
                        <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', fontSize: '11px' }} />
                        <Bar dataKey="count" radius={[4, 4, 0, 0]} barSize={40}>
                           {gradeDistribution.map((entry, index) => (
                             <Cell key={`cell-${index}`} fill={index < 3 ? '#03244B' : '#EDC54C'} />
                           ))}
                        </Bar>
                     </BarChart>
                  </ResponsiveContainer>
               </div>
            </Card>

            <Card variant="flat" padding="lg" className="bg-[var(--color-navy-950)] text-white border-none relative overflow-hidden">
               <div className="absolute top-0 right-0 p-8 opacity-5">
                  <TrendingUp size={160} />
               </div>
               <div className="flex items-center justify-between mb-8 relative z-10">
                  <div>
                     <h3 className="font-heading font-bold text-lg tracking-tight">Institutional Growth</h3>
                     <p className="text-xs text-navy-400 mt-0.5">Average GPA trajectory across the last 5 academic years.</p>
                  </div>
                  <div className="h-10 w-10 rounded-xl bg-white/5 flex items-center justify-center text-[var(--color-gold-400)]">
                     <Target size={20} />
                  </div>
               </div>
               <div className="h-[180px] w-full relative z-10">
                  <ResponsiveContainer width="100%" height="100%">
                     <LineChart data={gpaTrend}>
                        <XAxis 
                          dataKey="year" 
                          axisLine={false} 
                          tickLine={false} 
                          tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }} 
                        />
                        <YAxis hide domain={[3, 4]} />
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#03244B', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', color: 'white', fontSize: '11px' }} 
                        />
                        <Line type="monotone" dataKey="gpa" stroke="#EDC54C" strokeWidth={3} dot={{ fill: '#EDC54C', strokeWidth: 2, r: 4 }} activeDot={{ r: 6, strokeWidth: 0 }} />
                     </LineChart>
                  </ResponsiveContainer>
               </div>
            </Card>
         </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
         {/* Departmental Performance */}
         <Card variant="default" padding="none" className="overflow-hidden">
            <div className="p-6 border-b border-[var(--border-subtle)] flex items-center justify-between">
               <h3 className="font-heading font-bold text-sm uppercase tracking-widest text-[var(--text-muted)]">Department Rankings</h3>
               <IconButton icon={<ArrowUpRight size={16} />} label="View Details" variant="ghost" size="sm" />
            </div>
            <div className="p-0">
               {[
                 { name: 'Faculty of Natural Sciences', gpa: 3.84, students: 1420, head: 'Dr. James Smith' },
                 { name: 'Business Administration', gpa: 3.75, students: 950, head: 'Prof. Maryam Omar' },
                 { name: 'Engineering & Technology', gpa: 3.68, students: 820, head: 'Dr. Khalid Warsame' },
                 { name: 'Social Sciences & Humanities', gpa: 3.52, students: 1100, head: 'Dr. Sarah J.' },
               ].map((dept, idx) => (
                 <div key={idx} className="p-5 flex items-center justify-between border-b last:border-none border-[var(--border-subtle)] hover:bg-[var(--bg-surface-secondary)]/30 transition-colors group cursor-pointer">
                    <div className="flex items-center gap-4">
                       <div className="h-10 w-10 rounded-lg bg-[var(--bg-app)] flex items-center justify-center font-black text-xs text-[var(--color-navy-800)] border border-[var(--border-subtle)] group-hover:border-[var(--color-gold-400)]">
                          {idx + 1}
                       </div>
                       <div>
                          <p className="text-sm font-bold tracking-tight">{dept.name}</p>
                          <p className="text-[10px] text-[var(--text-muted)] font-medium underline decoration-dotted">{dept.head}</p>
                       </div>
                    </div>
                    <div className="text-right">
                       <p className="text-sm font-black text-[var(--color-navy-900)] dark:text-[var(--color-gold-400)]">{dept.gpa}</p>
                       <p className="text-[9px] font-bold text-[var(--text-muted)] uppercase tracking-tighter">{dept.students} Students</p>
                    </div>
                 </div>
               ))}
            </div>
         </Card>

         {/* Academic Milestones */}
         <Card variant="flat" padding="lg" className="bg-[var(--bg-surface-secondary)]/30 border-none flex flex-col justify-between">
            <div>
               <h3 className="font-heading font-bold text-sm uppercase tracking-widest text-[var(--text-muted)] mb-8">Critical Academic Milestones</h3>
               <div className="space-y-6">
                  {[
                    { label: 'Term 1 Grading Period', date: 'April 25 - May 01', progress: 100, status: 'Completed' },
                    { label: 'External Mock Audit', date: 'May 15, 2026', progress: 42, status: 'In Progress' },
                    { label: 'Degree Conferral Ceremony', date: 'July 10, 2026', progress: 12, status: 'Preparation' },
                  ].map((item, idx) => (
                    <div key={idx} className="space-y-3 p-4 rounded-xl bg-white dark:bg-[var(--color-navy-900)] border border-[var(--border-subtle)] shadow-sm">
                       <div className="flex justify-between items-start">
                          <div>
                             <p className="text-xs font-bold tracking-tight">{item.label}</p>
                             <p className="text-[10px] text-[var(--text-muted)] font-medium mt-0.5 flex items-center gap-1"><BookOpen size={10} /> {item.date}</p>
                          </div>
                          <Badge variant={item.status === 'Completed' ? 'navy' : 'gold'} className="text-[8px] font-black uppercase tracking-widest">{item.status}</Badge>
                       </div>
                       <ProgressBar value={item.progress} size="xs" color={item.status === 'Completed' ? 'navy' : 'gold'} />
                    </div>
                  ))}
               </div>
            </div>
            <div className="mt-8">
               <Button variant="outline" className="w-full text-[10px] font-black uppercase tracking-widest gap-2">
                  View Full Academic Roadmap <ChevronRight size={14} />
               </Button>
            </div>
         </Card>
      </div>
    </div>
  );
}
