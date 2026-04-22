'use client';

import { useState } from 'react';
import { 
  MessageCircle, 
  Search, 
  Filter, 
  MessageSquare, 
  Clock, 
  Send, 
  CheckCircle, 
  BookOpen,
  User,
  ArrowRight
} from 'lucide-react';
import { Heading, Body, Label, Caption } from '@/components/ui/Typography';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';

const initialQuestions = [
  { 
    id: 'q1', 
    user: 'Sarah Ahmed', 
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop',
    course: 'Quantum Physics Intro', 
    question: 'In Module 2, the derivation of the Schrodinger equation seems to skip a few steps on the Hamiltonian operator. Can you clarify how we move from classical energy to the operator form?',
    time: '2 hours ago',
    status: 'unanswered',
    category: 'Physics'
  },
  { 
    id: 'q2', 
    user: 'Abdi Hassan', 
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    course: 'Advanced Calculus', 
    question: 'Is the final exam covering the last three lessons or the entire Module 4? The syllabus seems slightly ambiguous on the integration techniques requirements.',
    time: '5 hours ago',
    status: 'unanswered',
    category: 'Mathematics'
  },
  { 
    id: 'q3', 
    user: 'Mustafe Ismail', 
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop',
    course: 'Quantum Physics Intro', 
    question: 'Thank you for the explanation on quantum tunneling. It really helped!',
    time: 'Yesterday',
    status: 'resolved',
    category: 'Physics',
    reply: 'You are very welcome, Mustafe. Keep up the great work!'
  },
];

export default function TutorQAPage() {
  const [filter, setFilter] = useState<'all' | 'unanswered' | 'resolved'>('unanswered');
  const [activeQuestion, setActiveQuestion] = useState<string | null>(null);

  const filteredQuestions = initialQuestions.filter(q => 
    filter === 'all' ? true : q.status === filter
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Heading level={1} className="italic">Q&A Interactions</Heading>
          <Body muted>Direct academic support and student engagement hub.</Body>
        </div>
        <div className="flex items-center gap-2 rounded-lg bg-[var(--bg-secondary)] p-1 dark:bg-[var(--color-navy-800)]">
           {['unanswered', 'resolved', 'all'].map((f) => (
             <button
               key={f}
               onClick={() => setFilter(f as any)}
               className={`px-4 py-2 text-xs font-bold rounded-md uppercase tracking-widest transition-all ${
                 filter === f 
                 ? 'bg-white text-[var(--color-navy-950)] shadow-sm dark:bg-[var(--color-navy-700)] dark:text-white' 
                 : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
               }`}
             >
               {f}
             </button>
           ))}
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Question List */}
        <div className="lg:col-span-5 space-y-4 max-h-[70vh] overflow-y-auto pr-2 custom-scrollbar">
          {filteredQuestions.map((q) => (
            <Card 
              key={q.id} 
              padding="md" 
              onClick={() => setActiveQuestion(q.id)}
              className={`cursor-pointer border-none transition-all hover:translate-x-1 ${
                activeQuestion === q.id 
                ? 'bg-[var(--color-navy-50)] shadow-[var(--shadow-md)] ring-1 ring-[var(--color-navy-200)] dark:bg-[var(--color-navy-800)]/40 dark:ring-[var(--color-navy-700)]' 
                : 'bg-white shadow-[var(--shadow-sm)] dark:bg-[var(--color-navy-900)]'
              }`}
            >
              <div className="flex items-start gap-4">
                 <Avatar src={q.avatar} initials={q.user[0]} size="sm" />
                 <div className="flex-1 overflow-hidden">
                    <div className="flex items-center justify-between mb-1">
                       <Label size="sm" className="font-bold truncate">{q.user}</Label>
                       <Caption muted size="xs" className="flex items-center gap-1 shrink-0">
                          <Clock size={10} /> {q.time}
                       </Caption>
                    </div>
                    <Label size="xs" className="text-[var(--color-gold-600)] dark:text-[var(--color-gold-400)] font-bold mb-2 flex items-center gap-1">
                       <BookOpen size={10} /> {q.course}
                    </Label>
                    <Body size="sm" className="line-clamp-2 italic text-[var(--text-secondary)]">"{q.question}"</Body>
                 </div>
              </div>
            </Card>
          ))}
          {filteredQuestions.length === 0 && (
             <div className="flex flex-col items-center justify-center py-20 text-center opacity-50">
                <MessageSquare size={48} className="mb-4 text-[var(--border-subtle)]" />
                <Label>No discussions found in this category.</Label>
             </div>
          )}
        </div>

        {/* Interaction Panel */}
        <div className="lg:col-span-7">
           {activeQuestion ? (
              <Card padding="lg" className="h-full min-h-[500px] border-none shadow-[var(--shadow-lg)] flex flex-col bg-white dark:bg-[var(--color-navy-900)]">
                 <div className="flex items-center justify-between mb-8 pb-4 border-b border-[var(--border-subtle)] dark:border-[var(--color-navy-800)]">
                    <div className="flex items-center gap-3">
                       <Avatar src={initialQuestions.find(q => q.id === activeQuestion)?.avatar} size="md" />
                       <div>
                          <Label className="font-bold">{initialQuestions.find(q => q.id === activeQuestion)?.user}</Label>
                          <Caption muted>Student Support Thread</Caption>
                       </div>
                    </div>
                    <Badge variant={initialQuestions.find(q => q.id === activeQuestion)?.status === 'resolved' ? 'navy' : 'gold'}>
                       {initialQuestions.find(q => q.id === activeQuestion)?.status.toUpperCase()}
                    </Badge>
                 </div>

                 <div className="flex-1 space-y-8 overflow-y-auto pr-2">
                    {/* Student Question */}
                    <div className="flex flex-col gap-3 max-w-[90%]">
                       <div className="p-4 rounded-2xl bg-[var(--bg-secondary)] dark:bg-[var(--color-navy-800)] relative">
                          <Body className="leading-relaxed">{initialQuestions.find(q => q.id === activeQuestion)?.question}</Body>
                          <div className="absolute -left-2 top-4 w-4 h-4 bg-[var(--bg-secondary)] dark:bg-[var(--color-navy-800)] rotate-45" />
                       </div>
                       <Caption muted className="ml-2 font-bold uppercase tracking-widest text-[10px]">Student Question</Caption>
                    </div>

                    {/* Existing Reply if any */}
                    {initialQuestions.find(q => q.id === activeQuestion)?.reply && (
                       <div className="flex flex-col items-end gap-3 ml-auto max-w-[90%] text-right">
                          <div className="p-4 rounded-2xl bg-[var(--color-navy-900)] text-white dark:bg-[var(--color-gold-500)] dark:text-[var(--color-navy-950)] relative">
                             <Body className="leading-relaxed font-medium">{initialQuestions.find(q => q.id === activeQuestion)?.reply}</Body>
                             <div className="absolute -right-2 top-4 w-4 h-4 bg-[var(--color-navy-900)] dark:bg-[var(--color-gold-500)] rotate-45" />
                          </div>
                          <Caption muted className="mr-2 font-bold uppercase tracking-widest text-[10px]">Your Response</Caption>
                       </div>
                    )}
                 </div>

                 <div className="mt-8 pt-6 border-t border-[var(--border-subtle)] dark:border-[var(--color-navy-800)]">
                    <div className="relative group">
                       <textarea 
                          placeholder="Provide academic guidance or a direct answer..." 
                          className="w-full h-32 p-4 rounded-xl bg-[var(--bg-secondary)] border-transparent focus:border-[var(--color-gold-400)] outline-none resize-none transition-all dark:bg-[var(--color-navy-800)]"
                       />
                       <Button variant="primary" className="absolute bottom-4 right-4 shadow-lg group-focus-within:scale-105 active:scale-95" iconRight={<Send size={16} />}>
                          Send Response
                       </Button>
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                       <Caption muted size="xs" className="italic max-w-[70%]">Responses are visible to all students enrolled in this course to foster collaborative learning.</Caption>
                       <button className="text-[10px] font-bold uppercase text-[var(--color-navy-600)] hover:underline dark:text-[var(--color-gold-400)]">Mark as FAQ</button>
                    </div>
                 </div>
              </Card>
           ) : (
              <div className="h-full flex flex-col items-center justify-center p-20 text-center opacity-30 border-2 border-dashed border-[var(--border-subtle)] rounded-2xl dark:border-[var(--color-navy-800)]">
                 <MessageCircle size={80} className="mb-4" />
                 <Heading level={2} className="italic">Select a Student Hub</Heading>
                 <Body>Choose a question from the sidebar to begin the academic consultation.</Body>
                 <div className="mt-6 animate-bounce">
                    <ArrowRight size={24} className="-rotate-180" />
                 </div>
              </div>
           )}
        </div>
      </div>
    </div>
  );
}
