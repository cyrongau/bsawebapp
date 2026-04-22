'use client';

import { useState } from 'react';
import { 
  ClipboardList, 
  Search, 
  Filter, 
  CheckCircle2, 
  Clock, 
  FileText,
  User,
  ArrowRight,
  MessageSquare,
  Star,
  ChevronRight
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { Input } from '@/components/ui/Input';

export default function GradingQueuePage() {
  const [selectedSubmission, setSelectedSubmission] = useState<string | null>(null);

  const pendingSubmissions = [
    {
      id: 'sub-1',
      studentName: 'Ahmed Ali',
      studentId: 'STU-2026-001',
      lesson: '1.4: Complex Integrals Assignment',
      course: 'Advanced Mathematics',
      submittedAt: '2 hours ago',
      type: 'PDF Document',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    },
    {
      id: 'sub-2',
      studentName: 'Mariam Osman',
      studentId: 'STU-2026-002',
      lesson: '2.1: Quantum Entanglement Essay',
      course: 'Theoretical Physics',
      submittedAt: '5 hours ago',
      type: 'Text Submission',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    },
    {
      id: 'sub-3',
      studentName: 'Khalid Yusuf',
      studentId: 'STU-2026-003',
      lesson: '1.2: Economic Policy Analysis',
      course: 'Global Economic Policy',
      submittedAt: 'Yesterday',
      type: 'PDF Document',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <section className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight">Grading Queue</h1>
          <p className="text-[var(--text-secondary)] mt-1">Review and provide feedback on student submissions.</p>
        </div>
        <div className="flex items-center gap-2">
           <Badge variant="navy" className="px-3 py-1.5 text-xs font-bold">{pendingSubmissions.length} Pending</Badge>
           <Button variant="outline" size="sm" className="gap-2"><Filter size={14} /> Filter</Button>
        </div>
      </section>

      <div className="grid gap-8 lg:grid-cols-12 items-start">
        {/* Queue List */}
        <div className="lg:col-span-7 space-y-4">
           {pendingSubmissions.map((sub) => (
             <Card 
               key={sub.id} 
               variant={selectedSubmission === sub.id ? 'default' : 'flat'} 
               padding="none"
               className={[
                 'overflow-hidden transition-all border-l-4 cursor-pointer hover:border-l-[var(--color-gold-400)]',
                 selectedSubmission === sub.id ? 'border-l-[var(--color-gold-500)] ring-1 ring-[var(--color-gold-200)]' : 'border-l-transparent'
               ].join(' ')}
               onClick={() => setSelectedSubmission(sub.id)}
             >
               <div className="p-5 flex items-start gap-4">
                  <Avatar src={sub.avatar} initials={sub.studentName[0]} size="lg" />
                  <div className="flex-1 min-w-0 space-y-1">
                     <div className="flex items-center justify-between">
                        <p className="font-bold text-sm">{sub.studentName}</p>
                        <span className="text-[10px] text-[var(--text-muted)] font-bold uppercase tracking-widest">{sub.submittedAt}</span>
                     </div>
                     <p className="text-xs font-heading font-semibold text-[var(--color-navy-700)] dark:text-[var(--color-gold-400)]">{sub.lesson}</p>
                     <div className="flex items-center gap-3 pt-2">
                        <div className="flex items-center gap-1 text-[10px] text-[var(--text-muted)]">
                           <FileText size={12} />
                           {sub.type}
                        </div>
                        <div className="flex items-center gap-1 text-[10px] text-[var(--text-muted)]">
                           <ClipboardList size={12} />
                           {sub.course}
                        </div>
                     </div>
                  </div>
                  <div className="self-center">
                     <ChevronRight size={20} className="text-[var(--text-muted)]" />
                  </div>
               </div>
             </Card>
           ))}
        </div>

        {/* Grading Sidebar/Detail */}
        <div className="lg:col-span-5 sticky top-24">
           {selectedSubmission ? (
             <Card variant="default" padding="lg" className="space-y-6 shadow-2xl border-[var(--color-gold-200)] relative overflow-hidden">
                <div className="absolute top-0 right-0 p-3 opacity-10">
                   <Clock size={80} />
                </div>

                <div className="space-y-4 relative z-10">
                   <div>
                      <Badge variant="gold" className="mb-2">Reviewing Submission</Badge>
                      <h3 className="font-heading text-xl font-bold">Grading Assessment</h3>
                      <p className="text-xs text-[var(--text-secondary)]">Lesson: {pendingSubmissions.find(s => s.id === selectedSubmission)?.lesson}</p>
                   </div>

                   <hr className="border-[var(--border-subtle)]" />

                   {/* Grade Input */}
                   <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)]">Assign Score (0-100)</label>
                      <div className="flex items-center gap-4">
                         <div className="flex-1 relative">
                            <Star className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-gold-500)]" size={16} />
                            <input 
                              type="number" 
                              placeholder="95" 
                              className="w-full bg-[var(--bg-app)] border border-[var(--border-subtle)] rounded-xl py-3 pl-10 pr-4 text-sm font-bold focus:border-[var(--color-gold-400)] outline-none transition-all"
                            />
                         </div>
                         <div className="h-12 w-12 rounded-xl bg-[var(--color-gold-100)] flex items-center justify-center font-bold text-[var(--color-gold-700)]">
                            %
                         </div>
                      </div>
                   </div>

                   {/* Feedback Feed Integration */}
                   <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)]">Faculty Commentary (Running Feed)</label>
                      <textarea 
                        placeholder="Excellent progress Ahmed. Your understanding of complex integration continues to improve. Focus more on..."
                        className="w-full bg-[var(--bg-app)] border border-[var(--border-subtle)] rounded-xl p-4 text-sm min-h-[120px] focus:border-[var(--color-gold-400)] outline-none transition-all resize-none"
                      />
                      <p className="text-[9px] text-[var(--text-muted)] italic">This comment will be added to the student's Academic Guidance feed.</p>
                   </div>

                   <div className="flex gap-3 pt-4">
                      <Button className="flex-1 gap-2 shadow-lg" size="lg">
                         <CheckCircle2 size={18} /> Submit Grade
                      </Button>
                      <Button variant="outline" size="lg">Reject</Button>
                   </div>
                </div>
             </Card>
           ) : (
             <Card variant="flat" padding="lg" className="h-[400px] flex flex-col items-center justify-center text-center opacity-60">
                <div className="h-20 w-20 bg-[var(--bg-surface-secondary)] rounded-full flex items-center justify-center text-[var(--text-muted)] mb-4">
                   <ClipboardList size={32} />
                </div>
                <h3 className="font-heading font-bold">No Submission Selected</h3>
                <p className="text-sm max-w-[200px] mt-2">Select a student from the queue to begin grading and direct feedback.</p>
             </Card>
           )}
        </div>
      </div>
    </div>
  );
}
