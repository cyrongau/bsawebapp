'use client';

import { 
  ClipboardCheck, 
  Clock, 
  Calendar as CalendarIcon,
  Search,
  Filter,
  ArrowRight,
  FileText,
  AlertCircle
} from 'lucide-react';
import { Heading, Body, Label, Caption, SectionLabel } from '@/components/ui/Typography';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/ProgressBar';

export default function AssignmentsPage() {
  const assignments = [
    { id: '1', title: 'Calculus II: Integral Methods', course: 'Advanced Mathematics', dueDate: 'Today, 11:59 PM', priority: 'CRITICAL', status: 'PENDING', progress: 0 },
    { id: '2', title: 'Macro-economic Policy Review', course: 'Global Economics', dueDate: 'Tomorrow', priority: 'HIGH', status: 'IN_PROGRESS', progress: 65 },
    { id: '3', title: 'Theoretical Physics Lab Report', course: 'Physics II', dueDate: 'Oct 20', priority: 'NORMAL', status: 'PENDING', progress: 0 },
  ];

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <SectionLabel className="mb-2">CURRICULUM CHALLENGES</SectionLabel>
          <Heading level={1} className="italic font-black">Assignments & Tasks</Heading>
          <Body muted className="mt-2">Track your institutional evaluations, submit your research, and manage pedagogical deadlines.</Body>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="h-12 px-6 rounded-xl border-dashed">Submission History</Button>
        </div>
      </header>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Main Assignments List */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex bg-[var(--bg-surface-secondary)]/50 p-1 rounded-xl">
               <button className="px-6 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest bg-white shadow-sm">Active</button>
               <button className="px-6 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)]">Graded</button>
               <button className="px-6 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)]">Late</button>
            </div>
            <div className="flex items-center gap-2">
               <div className="relative group">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] group-focus-within:text-[var(--color-gold-600)] transition-colors" />
                  <input type="text" placeholder="Search tasks..." className="h-10 bg-[var(--bg-surface-secondary)]/50 border-none rounded-xl pl-10 pr-4 text-xs outline-none focus:ring-2 focus:ring-[var(--color-gold-400)]" />
               </div>
            </div>
          </div>

          <div className="space-y-4">
            {assignments.map((item) => (
              <Card key={item.id} padding="none" className="overflow-hidden border-none shadow-sm hover:border-[var(--color-gold-400)] transition-all group bg-white dark:bg-[var(--color-navy-950)]">
                <div className="flex flex-col sm:flex-row sm:items-center gap-6 p-6">
                   <div className={`h-14 w-14 shrink-0 rounded-2xl flex items-center justify-center ${item.priority === 'CRITICAL' ? 'bg-red-50 text-red-600' : 'bg-[var(--color-gold-50)] text-[var(--color-gold-600)]'}`}>
                      <ClipboardCheck size={28} />
                   </div>
                   <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                         <Heading level={4} className="!text-sm font-black truncate">{item.title}</Heading>
                         <Badge variant={item.priority === 'CRITICAL' ? 'outline' : 'secondary'} className={`text-[8px] ${item.priority === 'CRITICAL' ? 'border-red-200 text-red-600' : ''}`}>
                            {item.priority}
                         </Badge>
                      </div>
                      <div className="flex items-center gap-4">
                         <Caption className="!font-bold text-[var(--color-navy-500)] text-[10px] uppercase tracking-widest">{item.course}</Caption>
                         <div className="flex items-center gap-1.5 text-[10px] text-[var(--text-muted)]">
                            <CalendarIcon size={12} /> {item.dueDate}
                         </div>
                      </div>
                      {item.progress > 0 && (
                        <div className="mt-4 w-full max-w-xs">
                           <div className="flex justify-between items-center mb-1">
                              <Caption className="!text-[8px] font-black">COORDINATION PROGRESS</Caption>
                              <Caption className="!text-[8px] font-black">{item.progress}%</Caption>
                           </div>
                           <ProgressBar value={item.progress} size="xs" color="gold" />
                        </div>
                      )}
                   </div>
                   <div className="flex gap-2">
                      <Button variant="secondary" size="sm" className="h-10 rounded-xl px-6">View Guide</Button>
                      <Button variant="primary" size="sm" className="h-10 rounded-xl px-6">Submit Path →</Button>
                   </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Sidebar Insights */}
        <div className="lg:col-span-4 space-y-10">
           <Card padding="lg" className="bg-[var(--color-navy-950)] text-white border-none shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 h-32 w-32 bg-gold-400/10 blur-3xl rounded-full" />
              <SectionLabel className="mb-4 !text-white/40">EVALUATION METRIC</SectionLabel>
              <Heading level={2} className="!text-3xl font-black text-[var(--color-gold-400)] mb-1">12</Heading>
              <Label className="text-white opacity-60 text-xs block mb-8 uppercase tracking-[0.2em] font-black">Tasks Remaining to Grad</Label>
              <Button fullWidth className="rounded-xl h-14 shadow-lg shadow-gold-500/10">Priority Grading Session</Button>
           </Card>

           <section className="space-y-4">
              <Label className="uppercase tracking-[0.2em] font-black text-[var(--text-muted)] text-[10px]">Academic Integrity Office</Label>
              <Card variant="flat" padding="md" className="bg-[var(--bg-surface-secondary)]/50 border-none flex gap-4">
                 <AlertCircle size={20} className="text-[var(--color-navy-400)] mt-1" />
                 <div>
                    <Label className="text-xs font-black block mb-1">Citations REQUIRED</Label>
                    <Caption className="text-[10px] leading-relaxed">Please ensure all Physics submissions follow the APA Roadmap citation standard.</Caption>
                 </div>
              </Card>
           </section>
        </div>
      </div>
    </div>
  );
}
