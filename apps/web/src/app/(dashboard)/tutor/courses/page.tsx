'use client';

import { 
  Plus, 
  Search, 
  Filter, 
  BookOpen, 
  Users, 
  TrendingUp, 
  MoreVertical,
  Edit3,
  BarChart3,
  Layers,
  Clock,
  ExternalLink,
  ShieldCheck,
  AlertCircle,
  LayoutGrid,
  List,
  Zap,
  Presentation
} from 'lucide-react';
import { useState } from 'react';
import { Heading, Body, Label, Caption } from '@/components/ui/Typography';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { SearchInput } from '@/components/ui/SearchInput';

const myCourses = [
  { 
    id: '1', 
    title: 'Advanced Quantum Physics: The Mathematical Foundation', 
    category: 'Sciences', 
    status: 'APPROVED', 
    students: 124, 
    revenue: '$4,960', 
    rating: 4.9, 
    level: 'A_LEVEL',
    lastUpdated: '2 days ago'
  },
  { 
    id: '2', 
    title: 'Introduction to Calculus & Complex Analysis', 
    category: 'Mathematics', 
    status: 'APPROVED', 
    students: 256, 
    revenue: '$7,680', 
    rating: 4.8, 
    level: 'A_LEVEL',
    lastUpdated: '1 week ago'
  },
  { 
    id: '3', 
    title: 'Modern Somali Literature & Poetry', 
    category: 'Humanities', 
    status: 'PENDING_REVIEW', 
    students: 0, 
    revenue: '$0', 
    rating: 0, 
    level: 'UPPER_PRIMARY',
    lastUpdated: 'Just now'
  },
  { 
    id: '4', 
    title: 'Web Development with Next.js 15', 
    category: 'Technology', 
    status: 'REJECTED', 
    students: 0, 
    revenue: '$0', 
    rating: 0, 
    level: 'JUNIOR_HIGH',
    lastUpdated: '4 days ago',
    feedback: 'Please include more detailed assessments at the end of Module 2.'
  },
];

export default function MyCoursesPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Heading level={1} className="italic">My Academic Catalog</Heading>
          <Body muted>Construct and manage your specialized curriculum on the global marketplace.</Body>
        </div>
        <Button variant="primary" iconLeft={<Plus size={18} />}>Create New Course</Button>
      </div>

      {/* Top Bar: Search & Filter */}
      <Card padding="md" className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-none shadow-[var(--shadow-sm)]">
        <div className="relative w-full sm:max-w-md">
           <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
           <input 
              type="text" 
              placeholder="Search your library..." 
              className="w-full pl-10 pr-4 py-2 text-sm bg-[var(--bg-secondary)] border-none rounded-lg outline-none focus:ring-1 ring-[var(--color-navy-200)] dark:bg-[var(--color-navy-800)]"
           />
        </div>
        <div className="flex items-center gap-3">
           <div className="flex items-center gap-1 rounded-lg bg-[var(--bg-secondary)] p-1 dark:bg-[var(--color-navy-800)] mr-2">
              <button 
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-md transition-all ${viewMode === 'grid' ? 'bg-white shadow-sm text-[var(--color-navy-800)] dark:bg-[var(--color-navy-700)] dark:text-white' : 'text-[var(--text-muted)]'}`}
              >
                <LayoutGrid size={16} />
              </button>
              <button 
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-md transition-all ${viewMode === 'list' ? 'bg-white shadow-sm text-[var(--color-navy-800)] dark:bg-[var(--color-navy-700)] dark:text-white' : 'text-[var(--text-muted)]'}`}
              >
                <List size={16} />
              </button>
           </div>
           <Button variant="ghost" size="sm" iconLeft={<Filter size={14} />}>Filters</Button>
           <Badge variant="navy">Total: {myCourses.length} Courses</Badge>
        </div>
      </Card>

      {/* Course Display */}
      <div className={viewMode === 'grid' ? "grid gap-8 md:grid-cols-2" : "flex flex-col gap-4"}>
        {myCourses.map((course) => (
          <Card key={course.id} className={`relative overflow-hidden group border-none shadow-[var(--shadow-md)] bg-white dark:bg-[var(--color-navy-900)] ${viewMode === 'list' ? 'p-2' : ''}`}>
             {/* Left accent border based on status */}
             <div className={`absolute top-0 bottom-0 left-0 w-1 ${
                course.status === 'APPROVED' ? 'bg-green-500' : 
                course.status === 'PENDING_REVIEW' ? 'bg-[var(--color-gold-400)]' : 
                'bg-red-500'
             }`} />
             
             {viewMode === 'grid' ? (
               <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                     <div className="flex items-center gap-2">
                        <Badge variant="navy" className="text-[10px] uppercase tracking-tighter">{course.category}</Badge>
                        <Badge variant="outline" className="text-[10px] uppercase tracking-tighter">{course.level.replace('_', ' ')}</Badge>
                        <Badge variant="gold" className="text-[9px] font-black tracking-widest flex items-center gap-1">
                           <Zap size={10} className="fill-current" /> RANK #{(Number(course.id) * 3) + 2}
                        </Badge>
                     </div>
                     <div className="relative">
                        <button className="p-1 hover:bg-[var(--bg-secondary)] rounded-md transition-colors text-[var(--text-muted)] hover:text-[var(--text-primary)]">
                           <MoreVertical size={18} />
                        </button>
                     </div>
                  </div>

                  <Heading level={3} className="mb-4 leading-tight group-hover:text-[var(--color-navy-600)] dark:group-hover:text-[var(--color-gold-400)] transition-colors">{course.title}</Heading>
                  
                  <div className="grid grid-cols-3 gap-4 mb-8 p-3 rounded-lg bg-[var(--bg-secondary)] dark:bg-[var(--color-navy-800)]/40 border border-[var(--border-subtle)] dark:border-transparent">
                     <div className="text-center border-r border-[var(--border-subtle)] dark:border-[var(--color-navy-700)]">
                        <Label size="sm" className="block font-black">{course.students}</Label>
                        <Caption muted size="xs">Students</Caption>
                     </div>
                     <div className="text-center border-r border-[var(--border-subtle)] dark:border-[var(--color-navy-700)]">
                        <Label size="sm" className="block font-black">{course.revenue}</Label>
                        <Caption muted size="xs">Revenue</Caption>
                     </div>
                     <div className="text-center">
                        <Label size="sm" className="block font-black">{course.rating === 0 ? 'N/A' : course.rating}</Label>
                        <Caption muted size="xs">Rating</Caption>
                     </div>
                  </div>

                  {/* Upcoming Live Session Indicator */}
                  {course.status === 'APPROVED' && Math.random() > 0.4 && (
                     <div className="mb-6 flex items-center justify-between p-3 rounded-lg border border-[var(--color-gold-200)] bg-[var(--color-gold-50)]/50 dark:bg-[var(--color-gold-950)]/20 dark:border-[var(--color-gold-900)]/30 animate-pulse">
                        <div className="flex items-center gap-2">
                           <Presentation size={14} className="text-[var(--color-gold-600)]" />
                           <div>
                              <Label size="xs" className="font-bold block italic uppercase tracking-tighter">Live Session: Momentum & Forces</Label>
                              <Caption className="text-[10px]">Tomorrow at 14:00 • Compulsory</Caption>
                           </div>
                        </div>
                        <Button variant="ghost" size="xs" className="h-7 text-[9px] uppercase font-bold tracking-widest border border-[var(--color-gold-300)] dark:border-[var(--color-gold-800)]">Manage</Button>
                     </div>
                  )}

                  <div className="flex items-center justify-between">
                     <div className="flex items-center gap-4">
                        {course.status === 'APPROVED' ? (
                           <div className="flex items-center gap-1.5 text-green-600">
                              <ShieldCheck size={16} />
                              <Label size="sm" className="font-bold uppercase tracking-widest text-[10px]">Active</Label>
                           </div>
                        ) : course.status === 'PENDING_REVIEW' ? (
                           <div className="flex items-center gap-1.5 text-[var(--color-gold-600)]">
                              <Clock size={16} />
                              <Label size="sm" className="font-bold uppercase tracking-widest text-[10px]">Vetting</Label>
                           </div>
                        ) : (
                           <div className="flex items-center gap-1.5 text-red-600">
                              <AlertCircle size={16} />
                              <Label size="sm" className="font-bold uppercase tracking-widest text-[10px]">Rejected</Label>
                           </div>
                        )}
                        <Caption muted size="xs" className="flex items-center gap-1">Updated {course.lastUpdated}</Caption>
                     </div>

                     <div className="flex items-center gap-2">
                        <IconButton icon={<Edit3 size={16} />} label="Edit" variant="ghost" className="hover:text-[var(--color-navy-600)]" />
                        <IconButton icon={<BarChart3 size={16} />} label="Stats" variant="ghost" className="hover:text-[var(--color-navy-600)]" />
                        <Button variant="secondary" size="sm">Go to Course</Button>
                     </div>
                  </div>

                  {course.status === 'REJECTED' && course.feedback && (
                     <div className="mt-4 p-3 rounded bg-red-50 border border-red-100 dark:bg-red-500/10 dark:border-red-500/20">
                        <Label size="sm" className="text-red-800 dark:text-red-400 font-bold block mb-1">Feedback:</Label>
                        <Caption className="text-red-700 dark:text-red-300 italic">"{course.feedback}"</Caption>
                     </div>
                  )}
               </div>
             ) : (
               /* List View Layout */
               <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4 flex-1">
                     <div className={`p-3 rounded-lg ${course.status === 'APPROVED' ? 'bg-green-50 text-green-600' : course.status === 'PENDING_REVIEW' ? 'bg-gold-50 text-gold-600' : 'bg-red-50 text-red-600'} dark:bg-[var(--color-navy-800)]`}>
                        <BookOpen size={20} />
                     </div>
                     <div className="flex-1 overflow-hidden">
                        <div className="flex items-center gap-2 mb-0.5">
                           <Badge variant="navy" className="px-1.5 py-0 text-[9px]">{course.category}</Badge>
                           <Caption size="xs" muted>Updated {course.lastUpdated}</Caption>
                        </div>
                        <Label className="block font-bold truncate pr-4">{course.title}</Label>
                     </div>
                  </div>

                  <div className="flex items-center gap-8 px-4 border-l border-[var(--border-subtle)] dark:border-[var(--color-navy-800)]">
                      <div className="text-center">
                        <Label size="sm" className="block font-black tracking-tighter">{course.students}</Label>
                        <Caption muted size="xs" className="uppercase text-[9px]">Students</Caption>
                      </div>
                      <div className="text-center">
                        <Label size="sm" className="block font-black tracking-tighter">{course.revenue}</Label>
                        <Caption muted size="xs" className="uppercase text-[9px]">Earnings</Caption>
                      </div>
                      <div className="text-center">
                        <Label size="sm" className="block font-black tracking-tighter">{course.rating || 'N/A'}</Label>
                        <Caption muted size="xs" className="uppercase text-[9px]">Rating</Caption>
                      </div>
                  </div>

                  <div className="flex items-center gap-2 sm:pl-4 border-l border-[var(--border-subtle)] dark:border-[var(--color-navy-800)]">
                      <IconButton icon={<Edit3 size={14} />} label="Edit" className="p-1.5" />
                      <Button variant="secondary" size="sm" className="h-8 text-xs">Manage</Button>
                  </div>
               </div>
             )}
          </Card>
        ))}
      </div>
    </div>
  );
}

function IconButton({ icon, label, variant = 'ghost', className = '' }: { icon: any, label: string, variant?: any, className?: string }) {
   return (
      <button title={label} className={`p-2 rounded-lg transition-colors bg-[var(--bg-secondary)] dark:bg-[var(--color-navy-800)] ${className}`}>
         {icon}
      </button>
   );
}
