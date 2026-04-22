'use client';

import { useState } from 'react';
import { 
  BookOpen, 
  Play, 
  Clock, 
  Calendar, 
  ChevronRight,
  CheckCircle2,
  BookMarked,
  LayoutGrid,
  List
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/ProgressBar';

export default function MyLearningPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');

  const enrolledCourses = [
    {
      id: 'c1',
      title: 'Advanced A-Level Mathematics',
      instructor: 'Dr. James Smith',
      progress: 45,
      totalLessons: 24,
      completedLessons: 11,
      lastAccessed: '2 hours ago',
      nextLesson: '1.2: Integral Calculus II',
      thumbnail: 'https://images.unsplash.com/photo-1509228468518-180dd482205e?auto=format&fit=crop&q=80&w=400',
    },
    {
      id: 'c2',
      title: 'Theoretical Physics',
      instructor: 'Dr. James Smith',
      progress: 12,
      totalLessons: 18,
      completedLessons: 2,
      lastAccessed: 'Yesterday',
      nextLesson: '2.1: Quantum Entanglement',
      thumbnail: 'https://images.unsplash.com/photo-1532094349884-543bb117a56b?auto=format&fit=crop&q=80&w=400',
    },
    {
      id: 'c3',
      title: 'Global Economic Policy',
      instructor: 'Prof. Sarah Chen',
      progress: 100,
      totalLessons: 12,
      completedLessons: 12,
      lastAccessed: '3 days ago',
      nextLesson: 'Completed',
      thumbnail: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=400',
    },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <section className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight md:text-4xl">My Learning Hub</h1>
          <p className="text-[var(--text-secondary)] mt-1">Pick up where you left off and track your module milestones.</p>
        </div>
        <div className="flex items-center gap-2">
           <div className="flex bg-[var(--bg-surface-secondary)] rounded-lg p-1 border border-[var(--border-subtle)] mr-2">
              <button 
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-md transition-all ${viewMode === 'grid' ? 'bg-white shadow-sm text-[var(--color-navy-900)]' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'}`}
              >
                 <LayoutGrid size={18} />
              </button>
              <button 
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-md transition-all ${viewMode === 'list' ? 'bg-white shadow-sm text-[var(--color-navy-900)]' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'}`}
              >
                 <List size={18} />
              </button>
           </div>
           <Badge variant="navy" className="px-3 py-1.5 font-bold">{enrolledCourses.filter(c => c.progress < 100).length} In Progress</Badge>
           <Badge variant="gold" className="px-3 py-1.5 font-bold">{enrolledCourses.filter(c => c.progress === 100).length} Completed</Badge>
        </div>
      </section>

      <div className={viewMode === 'grid' ? 'grid gap-6 md:grid-cols-2 lg:grid-cols-3' : 'grid gap-6'}>
        {enrolledCourses.map((course) => (
          <Card key={course.id} variant="default" padding="none" className={`group overflow-hidden flex transition-all hover:border-[var(--color-gold-400)] ${viewMode === 'grid' ? 'flex-col' : 'flex-col md:flex-row'}`}>
            <div className={`shrink-0 relative ${viewMode === 'grid' ? 'h-48 w-full' : 'w-full md:w-72'}`}>
              <img src={course.thumbnail} alt={course.title} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
              {course.progress === 100 && (
                <div className="absolute inset-0 bg-emerald-500/20 backdrop-blur-[2px] flex items-center justify-center">
                   <div className="bg-white rounded-full p-2 shadow-xl">
                      <CheckCircle2 className="text-emerald-500" size={32} />
                   </div>
                </div>
              )}
            </div>
            
            <div className="flex-1 p-6 space-y-6">
              <div className={`flex justify-between gap-4 ${viewMode === 'grid' ? 'flex-col' : 'flex-col md:flex-row md:items-start'}`}>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h2 className="font-heading text-lg font-bold line-clamp-1">{course.title}</h2>
                    {course.progress === 100 && <Badge variant="gold" className="text-[8px]">Certified</Badge>}
                  </div>
                  <p className="text-[10px] text-[var(--text-muted)] flex items-center gap-1.5">
                    <BookMarked size={12} /> <span className="font-bold text-[var(--color-navy-600)] dark:text-[var(--color-gold-400)]">{course.instructor}</span>
                  </p>
                </div>
                <div className={viewMode === 'grid' ? 'flex items-center justify-between' : 'text-right'}>
                  <p className="text-xl font-black text-[var(--color-gold-600)] dark:text-[var(--color-gold-400)]">{course.progress}%</p>
                  <p className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-tighter">Completion</p>
                </div>
              </div>

              <div className="space-y-4">
                 <div>
                    <div className="flex justify-between text-[10px] font-bold uppercase mb-1.5 text-[var(--text-muted)]">
                       <span>{course.completedLessons}/{course.totalLessons} Lessons</span>
                       {viewMode === 'list' && <span>Top 10%</span>}
                    </div>
                    <ProgressBar value={course.progress} size="xs" color={course.progress === 100 ? 'gold' : 'navy'} />
                 </div>

                 <div className={`flex items-center justify-between gap-4 py-3 border-y border-[var(--border-subtle)] dark:border-[var(--color-navy-800)]/50 ${viewMode === 'grid' ? 'flex-col' : 'flex-col sm:flex-row'}`}>
                    <div className={`flex items-center gap-4 ${viewMode === 'grid' ? 'w-full justify-between' : ''}`}>
                       <div className="flex items-center gap-1.5 text-[10px] font-bold">
                          <Clock size={14} className="text-[var(--color-gold-500)]" />
                          {course.lastAccessed}
                       </div>
                       <div className="flex items-center gap-1.5 text-[10px] font-bold">
                          <Play size={14} className="text-[var(--color-gold-500)]" />
                          {viewMode === 'list' && <span className="text-[var(--text-muted)]">Next:</span>} {course.nextLesson}
                       </div>
                    </div>
                    
                    <div className="flex gap-2 w-full sm:w-auto">
                       {course.progress < 100 ? (
                         <Button size="sm" className="w-full sm:w-auto gap-2 shadow-lg h-8 text-[10px]">Resume <ChevronRight size={12} /></Button>
                       ) : (
                         <Button variant="gold" size="sm" className="w-full sm:w-auto gap-2 h-8 text-[10px]">
                            <BookOpen size={14} /> Certificate
                         </Button>
                       )}
                    </div>
                 </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
