'use client';

import { 
  BarChart, 
  TrendingUp, 
  Target, 
  Award,
  Download,
  Calendar,
  ChevronRight,
  Backpack
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { IconButton } from '@/components/ui/IconButton';
import { MessageSquare, Quote } from 'lucide-react';

export default function PerformancePage() {
  const reports = [
    { period: 'Term 1 2026', gpa: 3.85, attendance: 94.2, credits: 12, status: 'Released' },
    { period: 'Annual 2025', gpa: 3.72, attendance: 92.5, credits: 40, status: 'Archived' },
  ];

  const courseGrades = [
    { name: 'Advanced Mathematics', grade: 'A', score: 92, progress: 100 },
    { name: 'Theoretical Physics', grade: 'A-', score: 88, progress: 100 },
    { name: 'Global Economics', grade: 'B+', score: 84, progress: 100 },
    { name: 'Bio-Organic Chemistry', grade: 'B', score: 81, progress: 65 },
  ];

  const commentaries = [
    {
      id: '1',
      instructorName: 'Dr. James Smith',
      instructorTitle: 'Head of Mathematics',
      content: 'Ahmed has shown exceptional growth in Integral Calculus. His problem-solving approach is becoming more structured and rigorous.',
      date: 'April 10, 2026',
      avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100',
    },
    {
      id: '2',
      instructorName: 'Prof. Sarah Chen',
      instructorTitle: 'Physics Faculty',
      content: 'Consistent performance in lab sessions. Needs to focus slightly more on the theoretical derivations for the upcoming mock exams.',
      date: 'March 28, 2026',
      avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100',
    },
    {
      id: '3',
      instructorName: 'Dr. James Smith',
      instructorTitle: 'Head of Mathematics',
      content: 'Mid-term results were strong. I recommend participating in the upcoming Math Olympiad training sessions.',
      date: 'March 15, 2026',
      avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100',
    },
  ];

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <section className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold tracking-tight md:text-3xl">Academic Performance</h1>
          <p className="text-sm text-[var(--text-muted)]">Detailed breakdown of your scholastic progress and certificates.</p>
        </div>
        <Button className="gap-2">
           <Download size={16} /> Export Transcript
        </Button>
      </section>

      {/* Stats Summary */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
         <Card variant="highlight" padding="lg">
            <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)] mb-1">Overall GPA</p>
            <div className="flex items-end gap-2">
               <span className="text-3xl font-extrabold">3.85</span>
               <span className="text-xs font-bold text-emerald-500 flex items-center gap-0.5 mb-1"><TrendingUp size={12} /> +0.13</span>
            </div>
         </Card>
         <Card variant="default" padding="lg">
            <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)] mb-1">Attendance</p>
            <div className="flex items-end gap-2">
               <span className="text-3xl font-extrabold">94.2%</span>
               <span className="text-xs font-bold text-[var(--color-navy-400)] mb-1">Term 1</span>
            </div>
         </Card>
         <Card variant="default" padding="lg">
            <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)] mb-1">Credits</p>
            <div className="flex items-end gap-2">
               <span className="text-3xl font-extrabold">42</span>
               <span className="text-xs font-bold text-[var(--text-muted)] mb-1">/ 120 Total</span>
            </div>
         </Card>
         <Card variant="gold" padding="lg">
            <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--color-navy-950)] opacity-70 mb-1">Rank</p>
            <div className="flex items-end gap-2">
               <span className="text-3xl font-extrabold text-[var(--color-navy-950)]">Top 5%</span>
               <Award size={20} className="mb-1 text-[var(--color-navy-950)]" />
            </div>
         </Card>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Grading details */}
        <div className="lg:col-span-2 space-y-8">
           <Card variant="default" padding="none">
             <Card.Header className="p-6 border-b border-[var(--border-subtle)]">
                <h3 className="font-heading font-bold">Course Insights</h3>
             </Card.Header>
             <Card.Body className="p-0">
               {courseGrades.map((item, idx) => (
                 <div key={idx} className="flex items-center gap-6 p-6 border-b last:border-none border-[var(--border-subtle)] dark:border-[var(--color-navy-800)]">
                    <div className="h-12 w-12 rounded-xl bg-[var(--bg-app)] flex items-center justify-center font-bold text-xl text-[var(--color-navy-800)]">
                       {item.grade}
                    </div>
                    <div className="flex-1 space-y-2">
                       <div className="flex justify-between items-center">
                          <span className="font-bold text-sm">{item.name}</span>
                          <span className="text-xs font-bold">{item.score}%</span>
                       </div>
                       <ProgressBar value={item.progress} size="md" color={item.score > 90 ? 'gold' : 'navy'} />
                    </div>
                 </div>
               ))}
             </Card.Body>
           </Card>

           {/* Faculty Guidance Feed */}
           <div className="space-y-4 pt-4">
              <h3 className="font-heading text-xl font-bold flex items-center gap-2">
                 <Quote size={20} className="text-[var(--color-gold-500)]" />
                 Faculty Guidance
              </h3>
              <div className="space-y-4">
                 {commentaries.map((comment) => (
                   <Card key={comment.id} variant="default" padding="md" className="hover:border-[var(--color-gold-300)] transition-all">
                      <div className="flex gap-4">
                         <Avatar src={comment.avatarUrl} initials={comment.instructorName[0]} size="md" />
                         <div className="flex-1 space-y-2">
                            <div className="flex items-center justify-between">
                               <div>
                                  <p className="text-sm font-bold">{comment.instructorName}</p>
                                  <p className="text-[10px] text-[var(--text-muted)] font-medium uppercase tracking-tight">{comment.instructorTitle}</p>
                               </div>
                               <span className="text-[10px] text-[var(--text-muted)]">{comment.date}</span>
                            </div>
                            <p className="text-sm text-[var(--text-secondary)] leading-relaxed italic">
                               "{comment.content}"
                            </p>
                         </div>
                      </div>
                   </Card>
                 ))}
              </div>
           </div>
        </div>

        {/* Action sidebar */}
        <div className="space-y-6">
           <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-[var(--text-muted)]">Official Reports</h4>
                <Badge variant="navy" className="text-[8px]">New</Badge>
              </div>
              
              {reports.map((report, idx) => (
                <Card key={idx} variant="flat" className="group cursor-pointer hover:bg-[var(--bg-surface-hover)] transition-all border-l-2 border-transparent hover:border-l-[var(--color-gold-400)]">
                   <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                         <Calendar size={18} className="text-[var(--color-navy-400)] transition-transform group-hover:scale-110" />
                         <div>
                            <p className="font-bold text-sm">{report.period}</p>
                            <p className="text-[10px] text-[var(--text-muted)] font-medium">Official Transcript Available</p>
                         </div>
                      </div>
                      <IconButton icon={<Download size={16} />} label="Download" variant="ghost" size="sm" />
                   </div>
                </Card>
              ))}
           </section>

           <Card variant="default" padding="lg" className="border-[var(--color-navy-100)] dark:border-[var(--color-navy-800)]">
              <h4 className="font-heading font-bold text-sm mb-4">Progression Tracking</h4>
              <div className="space-y-6">
                 <div className="space-y-2">
                    <div className="flex justify-between text-[10px] font-bold uppercase">
                       <span className="text-[var(--text-muted)]">Core Subjects</span>
                       <span>85%</span>
                    </div>
                    <ProgressBar value={85} size="sm" color="gold" />
                 </div>
                 <div className="space-y-2">
                    <div className="flex justify-between text-[10px] font-bold uppercase">
                       <span className="text-[var(--text-muted)]">Electives</span>
                       <span>60%</span>
                    </div>
                    <ProgressBar value={60} size="sm" color="navy" />
                 </div>
                 <div className="space-y-2">
                    <div className="flex justify-between text-[10px] font-bold uppercase">
                       <span className="text-[var(--text-muted)]">Practical/Lab</span>
                       <span>92%</span>
                    </div>
                    <ProgressBar value={92} size="sm" color="gold" />
                 </div>
              </div>
              <Button variant="outline" size="sm" className="w-full mt-6 gap-2">
                 <Target size={14} /> Full Degree Audit
              </Button>
           </Card>

           <Card variant="navy" className="bg-gradient-to-br from-[var(--color-navy-950)] to-[var(--color-navy-800)] border-none">
             <div className="p-6 space-y-4">
                <div className="flex items-center gap-3">
                   <Target className="text-[var(--color-gold-400)]" />
                   <h4 className="font-bold text-lg">Goal Setting</h4>
                </div>
                <p className="text-xs text-navy-200">Current target: Achieve cummulative 3.9 GPA by end of Term 2.</p>
                <ProgressBar value={85} size="md" color="gold" />
             </div>
             <div className="bg-white/5 p-4 flex justify-between items-center">
                <span className="text-[10px] font-bold uppercase">85% Achieved</span>
                <Button size="xs" variant="ghost" className="text-white">Edit Goal</Button>
             </div>
           </Card>
        </div>
      </div>
    </div>
  );
}
