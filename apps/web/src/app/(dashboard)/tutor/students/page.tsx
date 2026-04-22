'use client';

import { useState } from 'react';
import { 
  Users, 
  Search, 
  Filter, 
  Mail, 
  MessageSquare, 
  ChevronDown, 
  ChevronUp, 
  CheckCircle2, 
  Circle,
  BookOpen,
  Calendar,
  MoreVertical,
  X
} from 'lucide-react';
import { Heading, Body, Label, Caption } from '@/components/ui/Typography';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';

const enrollmentData = [
  { 
    id: 's1', 
    name: 'Sarah Ahmed', 
    email: 'sarah.a@gmail.com', 
    course: 'Quantum Physics Intro', 
    enrolledDate: 'Sept 12, 2026', 
    progress: 85,
    modules: [
      { title: 'Intro to Quantum Mechanics', completed: true },
      { title: 'Wave-Particle Duality', completed: true },
      { title: 'The Schrodinger Equation', completed: true },
      { title: 'Quantum Tunneling', completed: false },
      { title: 'Quantum Entanglement', completed: false },
    ]
  },
  { 
    id: 's2', 
    name: 'Abdi Hassan', 
    email: 'abdi.h77@outlook.com', 
    course: 'Advanced Calculus', 
    enrolledDate: 'Oct 01, 2026', 
    progress: 40,
    modules: [
      { title: 'Limits & Continuity', completed: true },
      { title: 'Derivatives Recap', completed: true },
      { title: 'Integration Techniques', completed: false },
      { title: 'Series expansion', completed: false },
    ]
  },
  { 
    id: 's3', 
    name: 'Layla Dualeh', 
    email: 'laylad@somnet.so', 
    course: 'Quantum Physics Intro', 
    enrolledDate: 'Oct 14, 2026', 
    progress: 20,
    modules: [
      { title: 'Intro to Quantum Mechanics', completed: true },
      { title: 'Wave-Particle Duality', completed: false },
      { title: 'The Schrodinger Equation', completed: false },
    ]
  },
];

export default function RegisteredStudentsPage() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  const filteredStudents = enrollmentData.filter(student => 
    student.name.toLowerCase().includes(search.toLowerCase()) || 
    student.course.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Heading level={1} className="italic">Registered Students</Heading>
          <Body muted>Performance tracking and direct engagement with your learners.</Body>
        </div>
        <div className="flex items-center gap-2">
           <Badge variant="navy">{filteredStudents.length} Active Students</Badge>
        </div>
      </div>

      <Card padding="md" className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-none shadow-[var(--shadow-sm)]">
        <div className="relative w-full sm:max-w-md">
           <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
           <input 
              type="text" 
              placeholder="Search by student name or course..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm bg-[var(--bg-secondary)] border-none rounded-lg outline-none focus:ring-1 ring-[var(--color-navy-200)] dark:bg-[var(--color-navy-800)]"
           />
        </div>
        <Button variant="outlined" size="sm" iconLeft={<Filter size={14} />}>Advanced Filters</Button>
      </Card>

      <Card padding="lg" className="border-none shadow-[var(--shadow-md)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-[var(--border-subtle)] text-xs font-bold uppercase tracking-widest text-[var(--text-muted)] dark:border-[var(--color-navy-800)]">
                <th className="pb-4 pl-4 font-bold">Student Identity</th>
                <th className="pb-4 font-bold">Primary Enrollment</th>
                <th className="pb-4 font-bold">Progress State</th>
                <th className="pb-4 font-bold">Enrolled On</th>
                <th className="pb-4 pr-4 text-right font-bold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)] dark:divide-[var(--color-navy-800)]">
              {filteredStudents.map((student) => (
                <>
                  <tr key={student.id} className="group hover:bg-[var(--bg-secondary)] transition-colors">
                    <td className="py-5 pl-4">
                      <div className="flex items-center gap-3">
                        <Avatar initials={student.name.split(' ').map(n => n[0]).join('')} size="md" />
                        <div>
                          <Label className="block font-bold">{student.name}</Label>
                          <Caption muted size="xs">{student.email}</Caption>
                        </div>
                      </div>
                    </td>
                    <td className="py-5">
                      <div className="flex items-center gap-2">
                         <BookOpen size={14} className="text-[var(--color-gold-500)]" />
                         <Label size="sm" className="font-semibold">{student.course}</Label>
                      </div>
                    </td>
                    <td className="py-5">
                      <div className="flex flex-col gap-1.5 min-w-[120px]">
                        <div className="flex items-center justify-between">
                           <Caption size="xs" className="font-bold">{student.progress}%</Caption>
                           <button 
                             onClick={() => setExpandedId(expandedId === student.id ? null : student.id)}
                             className="text-[10px] uppercase font-black text-[var(--color-navy-600)] hover:underline dark:text-[var(--color-gold-400)]"
                           >
                             Details
                           </button>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-[var(--bg-secondary)] dark:bg-[var(--color-navy-800)]">
                          <div 
                            className="h-full rounded-full bg-[var(--color-gold-400)] transition-all duration-500" 
                            style={{ width: `${student.progress}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="py-5">
                       <Caption muted className="flex items-center gap-1">
                          <Calendar size={12} /> {student.enrolledDate}
                       </Caption>
                    </td>
                    <td className="py-5 pr-4 text-right">
                       <div className="flex items-center justify-end gap-1">
                          <button className="p-2 hover:bg-[var(--bg-surface)] rounded-md transition-colors text-[var(--text-muted)] hover:text-[var(--color-navy-800)]">
                             <MessageSquare size={16} />
                          </button>
                          <button className="p-2 hover:bg-[var(--bg-surface)] rounded-md transition-colors text-[var(--text-muted)] hover:text-[var(--color-navy-800)]">
                             <MoreVertical size={16} />
                          </button>
                       </div>
                    </td>
                  </tr>

                  {/* Expandable Module Checklist */}
                  {expandedId === student.id && (
                    <tr className="bg-[var(--bg-secondary)]/30 dark:bg-[var(--color-navy-800)]/10">
                      <td colSpan={5} className="px-6 py-6 border-b border-[var(--border-subtle)] dark:border-[var(--color-navy-800)]">
                        <div className="animate-in slide-in-from-top-2 duration-300">
                           <div className="mb-4 flex items-center justify-between">
                              <Label className="font-bold uppercase tracking-widest text-xs flex items-center gap-2">
                                 <CheckCircle2 size={14} className="text-[var(--color-gold-600)]" />
                                 Detailed Course Mastery - {student.name}
                              </Label>
                              <button onClick={() => setExpandedId(null)} className="hover:text-red-500">
                                 <X size={14} />
                              </button>
                           </div>
                           
                           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                              {student.modules.map((m, idx) => (
                                <div key={idx} className="flex items-center gap-3 p-3 rounded-lg bg-white shadow-sm dark:bg-[var(--color-navy-900)] border-l-2 border-[var(--color-gold-300)]">
                                   {m.completed ? (
                                      <CheckCircle2 size={16} className="text-green-500 shrink-0" />
                                   ) : (
                                      <Circle size={16} className="text-[var(--text-muted)] shrink-0" />
                                   )}
                                   <Label size="sm" className={m.completed ? 'text-[var(--text-primary)]' : 'text-[var(--text-muted)]'}>
                                      {m.title}
                                   </Label>
                                </div>
                              ))}
                           </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="mt-8 text-center bg-[var(--color-gold-50)]/30 p-8 rounded-[var(--radius-sm)] border border-dashed border-[var(--color-gold-200)] dark:bg-[var(--color-navy-800)]/20 dark:border-[var(--color-navy-700)]">
         <Body muted className="max-w-xl mx-auto italic">
            "Education is the movement from darkness to light." - Consistently monitoring student checklists ensures that no scholar is left behind in their academic pursuit.
         </Body>
      </div>
    </div>
  );
}
