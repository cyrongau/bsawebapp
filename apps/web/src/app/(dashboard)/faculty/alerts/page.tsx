'use client';

import { 
  AlertTriangle, 
  TrendingDown, 
  Users, 
  UserPlus, 
  Mail, 
  Search, 
  ShieldCheck,
  ChevronRight,
  MoreVertical,
  Activity
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import { Avatar } from '@/components/ui/Avatar';
import { ProgressBar } from '@/components/ui/ProgressBar';

export default function FacultyAlertsPage() {
  const atRiskStudents = [
    {
      id: 'stu-3',
      name: 'Khalid Yusuf',
      idNumber: 'STU-2026-003',
      gpa: 2.15,
      attendance: 68.4,
      trend: 'Declining',
      issue: 'Chronic Absences & Missing Submissions',
      lastContact: '1 week ago',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    },
    {
      id: 'stu-4',
      name: 'Abdullahi Warsame',
      idNumber: 'STU-2026-004',
      gpa: 2.45,
      attendance: 82.1,
      trend: 'Variable',
      issue: 'Low Mid-term Scores (Physics)',
      lastContact: '3 days ago',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    },
    {
      id: 'stu-5',
      name: 'Sahra Hassan',
      idNumber: 'STU-2026-005',
      gpa: 2.80,
      attendance: 74.5,
      trend: 'Declining',
      issue: 'Engagement Dropout (eLearning)',
      lastContact: '10 days ago',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
       <section className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight md:text-4xl text-red-600 dark:text-red-500">Early Warning Alerts</h1>
          <p className="text-[var(--text-secondary)] mt-1">Identify and support academic learners with declining engagement or academic risk.</p>
        </div>
        <div className="flex gap-2">
           <Button variant="outline" className="gap-2"><Activity size={18} /> View Trends</Button>
           <Button className="gap-2 shadow-lg bg-red-600 text-white hover:bg-red-700">
              <Mail size={18} /> Bulk Intervention
           </Button>
        </div>
      </section>

      {/* Stats Summary */}
      <div className="grid gap-4 sm:grid-cols-4">
         <Card variant="default" padding="lg" className="border-l-4 border-l-red-500">
            <p className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-widest mb-1">High Risk Students</p>
            <div className="flex justify-between items-end">
               <span className="text-3xl font-black text-red-600">08</span>
               <AlertTriangle size={24} className="text-red-500 opacity-20 mb-1" />
            </div>
         </Card>
         <Card variant="default" padding="lg" className="border-l-4 border-l-[var(--color-gold-400)]">
            <p className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-widest mb-1">Declining Engagement</p>
            <div className="flex justify-between items-end">
               <span className="text-3xl font-black text-[var(--color-navy-950)] dark:text-white">14</span>
               <TrendingDown size={24} className="text-[var(--color-gold-500)] opacity-20 mb-1" />
            </div>
         </Card>
         <Card variant="default" padding="lg">
            <p className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-widest mb-1">Average Attendance</p>
            <div className="flex justify-between items-end">
               <span className="text-3xl font-black text-emerald-600">82.4%</span>
               <Users size={24} className="text-emerald-500 opacity-20 mb-1" />
            </div>
         </Card>
         <Card variant="default" padding="lg" className="bg-[var(--color-navy-950)] text-white border-none">
            <p className="text-[10px] font-bold text-white opacity-60 uppercase tracking-widest mb-1">Resolved Last Week</p>
            <div className="flex justify-between items-end">
               <span className="text-3xl font-black text-[var(--color-gold-400)]">05</span>
               <ShieldCheck size={24} className="text-[var(--color-gold-400)] opacity-40 mb-1" />
            </div>
         </Card>
      </div>

      <div className="space-y-6 lg:col-span-12">
         <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="relative flex-1 w-full">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={18} />
               <Input placeholder="Filter by name, ID, or risk category..." className="pl-10 h-10 w-full" />
            </div>
            <Button variant="outline" className="h-10 px-4">Threshold: GPA &lt; 2.5</Button>
         </div>

         <div className="space-y-4">
           {atRiskStudents.map((student) => (
             <Card key={student.id} variant="default" padding="none" className="group border-l-4 border-l-red-500 hover:border-l-red-600 transition-all overflow-hidden">
                <div className="flex flex-col lg:flex-row items-center gap-8 p-5">
                   <div className="flex items-center gap-4 min-w-[240px]">
                      <Avatar src={student.avatar} initials={student.name[0]} size="lg" ring className="ring-red-200" />
                      <div>
                         <h3 className="font-heading font-bold text-lg">{student.name}</h3>
                         <p className="text-[10px] font-bold text-[var(--text-muted)] tracking-widest uppercase">{student.idNumber}</p>
                      </div>
                   </div>

                   <div className="flex-1 grid grid-cols-2 sm:grid-cols-4 gap-8 px-8 border-x border-[var(--border-subtle)] dark:border-[var(--color-navy-800)]/50 py-2">
                       <div className="space-y-2">
                          <p className="text-[9px] font-bold uppercase text-[var(--text-muted)]">Attendance</p>
                          <ProgressBar value={student.attendance} size="xs" color="red" />
                          <p className="text-xs font-bold text-red-600 mt-1">{student.attendance}%</p>
                       </div>
                       <div className="text-center">
                          <p className="text-[9px] font-bold uppercase text-[var(--text-muted)]">GPA</p>
                          <p className="text-lg font-bold text-red-500">{student.gpa}</p>
                       </div>
                       <div className="text-center">
                          <p className="text-[9px] font-bold uppercase text-[var(--text-muted)]">Trend</p>
                          <Badge variant="flat" className="text-red-600 bg-red-50 text-[9px]">{student.trend}</Badge>
                       </div>
                       <div className="space-y-1 text-center sm:text-left">
                          <p className="text-[9px] font-bold uppercase text-[var(--text-muted)]">Primary Issue</p>
                          <p className="text-[10px] font-medium leading-tight line-clamp-2">{student.issue}</p>
                       </div>
                   </div>

                   <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm" className="gap-2 text-[10px] font-bold uppercase">
                         <UserPlus size={14} /> Intervention
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-[var(--text-muted)]"><MoreVertical size={16} /></Button>
                   </div>
                </div>
             </Card>
           ))}
         </div>
      </div>
    </div>
  );
}
