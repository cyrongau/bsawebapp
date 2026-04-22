'use client';

import { useState, useEffect } from 'react';
import { 
  LayoutGrid, 
  List, 
  Filter,
  Search,
  ChevronRight,
  User,
  Star,
  Users,
  Target,
  Layers,
  ShieldCheck,
  TrendingUp,
  AlertCircle,
  BookOpen
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { IconButton } from '@/components/ui/IconButton';
import { Heading, Label, Body, Caption, SectionLabel } from '@/components/ui/Typography';
import { useCourses } from '@/hooks/useLms';
import { ProgressBar } from '@/components/ui/ProgressBar';

type ViewMode = 'grid' | 'roadmap';

export default function CourseCatalogPage() {
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [userRole, setUserRole] = useState<'student' | 'external'>('student');

  useEffect(() => {
    const role = localStorage.getItem('bsa-dev-role');
    if (role === 'EXTERNAL_STUDENT') setUserRole('external');
  }, []);

  const { data: coursesData, isLoading } = useCourses({ category: undefined, search: searchQuery });
  const courses = coursesData?.items || [];

  // Mock institutional roadmap data
  const internalRoadmap = {
    currentSubjects: [
      { name: 'Advanced Mathematics', code: 'MATH-A1', status: 'IN_PROGRESS', modules: 12, completed: 8, gpa: 4.8 },
      { name: 'Theoretical Physics', code: 'PHYS-A2', status: 'IN_PROGRESS', modules: 10, completed: 2, gpa: 4.2 },
    ],
    expectedGpa: 4.65,
    prerequisitesMet: 14,
    totalCredits: 120
  };

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      {/* Institutional Header */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <SectionLabel className="mb-2">PEDAGOGICAL PORTFOLIO</SectionLabel>
          <Heading level={1} className="italic font-black">Academic Roadmap</Heading>
          <Body muted className="mt-2 text-balance max-w-2xl">
            {userRole === 'student' 
              ? 'Navigate your institutional pathways, track your GPA trajectory, and master your current subjects.'
              : 'Discover certified curricular paths, explore modular breakdowns, and enroll in world-class evaluations.'}
          </Body>
        </div>
        <div className="flex items-center gap-3 h-fit">
           <div className="flex bg-[var(--bg-surface-secondary)]/50 p-1 rounded-xl">
              <IconButton 
                icon={<LayoutGrid size={18} />} 
                label="Grid" 
                variant={viewMode === 'grid' ? 'default' : 'ghost'} 
                size="sm"
                onClick={() => setViewMode('grid')}
                className={viewMode === 'grid' ? 'bg-white shadow-sm' : 'text-[var(--text-muted)]'}
              />
              <IconButton 
                icon={<TrendingUp size={18} />} 
                label="Roadmap" 
                variant={viewMode === 'roadmap' ? 'default' : 'ghost'} 
                size="sm"
                onClick={() => setViewMode('roadmap')}
                className={viewMode === 'roadmap' ? 'bg-white shadow-sm' : 'text-[var(--text-muted)]'}
              />
           </div>
           <Button variant="secondary" className="h-10 rounded-xl gap-2 font-black text-[10px] uppercase tracking-widest">
              <Filter size={14} /> Refine Path
           </Button>
        </div>
      </header>

      {viewMode === 'roadmap' && userRole === 'student' ? (
        /* INTERNAL STUDENT ROADMAP VIEW */
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-8">
             <section className="space-y-4">
                <div className="flex items-center justify-between">
                   <Heading level={3} className="!text-lg">Current Subjects Undertaken</Heading>
                   <Badge variant="gold" className="animate-pulse">Active Term</Badge>
                </div>
                <div className="grid gap-4">
                   {internalRoadmap.currentSubjects.map((sub, i) => (
                      <Card key={i} padding="lg" className="border-none shadow-sm bg-white dark:bg-[var(--color-navy-950)] group hover:translate-x-1 transition-all">
                         <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                            <div className="flex items-center gap-4">
                               <div className="h-12 w-12 rounded-xl bg-[var(--color-gold-50)] text-[var(--color-gold-600)] flex items-center justify-center font-black">
                                  {sub.code.split('-')[1]}
                               </div>
                               <div>
                                  <Label className="text-sm font-black block group-hover:text-[var(--color-gold-600)] transition-colors">{sub.name}</Label>
                                  <Caption className="!text-[9px] font-black uppercase tracking-widest opacity-40">{sub.code} • {sub.modules} Modules</Caption>
                               </div>
                            </div>
                            <div className="w-full md:w-64 space-y-2">
                               <div className="flex justify-between items-center text-[8px] font-black">
                                  <span className="opacity-40 uppercase">Module Completion</span>
                                  <span className="text-[var(--color-gold-600)]">{sub.completed}/{sub.modules}</span>
                               </div>
                               <ProgressBar value={(sub.completed/sub.modules)*100} size="xs" color="gold" />
                            </div>
                            <div className="text-right">
                               <div className="text-xl font-black text-[var(--color-navy-950)] dark:text-white">{sub.gpa.toFixed(1)}</div>
                               <Caption className="!text-[8px] uppercase font-black opacity-30">Weighted GPA</Caption>
                            </div>
                         </div>
                      </Card>
                   ))}
                </div>
             </section>

             <section className="space-y-6">
                <Heading level={3} className="!text-lg">Discovery Infrastructure</Heading>
                <div className="grid gap-6 sm:grid-cols-2">
                   {courses.slice(0, 4).map((course) => (
                      <Card key={course.id} variant="flat" padding="none" className="overflow-hidden border-none bg-[var(--bg-surface-secondary)]/30 group">
                         <div className="aspect-video relative overflow-hidden">
                            <img src={course.thumbnailUrl || 'https://images.unsplash.com/photo-1509228468518-180dd482205e?auto=format&fit=crop&q=80'} className="object-cover h-full w-full group-hover:scale-105 transition-transform duration-500" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                            <Badge variant="gold" className="absolute top-4 right-4 text-[8px]">New Module</Badge>
                            <div className="absolute bottom-4 left-4 right-4">
                               <Label className="text-white text-xs font-black block truncate">{course.title}</Label>
                            </div>
                         </div>
                         <div className="p-4 flex items-center justify-between">
                            <Caption className="!text-[8px] font-black uppercase tracking-widest text-[var(--text-muted)]">{course.category}</Caption>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-lg hover:bg-white dark:hover:bg-[var(--color-navy-900)]">
                               <ChevronRight size={16} />
                            </Button>
                         </div>
                      </Card>
                   ))}
                </div>
             </section>
          </div>

          <div className="lg:col-span-4 space-y-10">
             <Card padding="lg" variant="navy" className="border-none shadow-2xl bg-gradient-to-br from-[var(--color-navy-950)] to-[var(--color-navy-800)] text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 h-32 w-32 bg-gold-400/5 blur-3xl rounded-full" />
                <SectionLabel className="mb-6 !text-white/40">ANNUAL TRAJECTORY</SectionLabel>
                <div className="flex items-center gap-6 mb-8">
                   <div className="h-20 w-20 rounded-full border-4 border-[var(--color-gold-400)] flex flex-col items-center justify-center bg-white/5">
                      <Heading level={2} className="!text-2xl text-white !mb-0">{internalRoadmap.expectedGpa.toFixed(2)}</Heading>
                      <Caption className="!text-[8px] !text-white opacity-40 uppercase font-black">Target</Caption>
                   </div>
                   <div>
                      <Heading level={3} className="!text-lg text-white mb-1">Expected GPA</Heading>
                      <Caption className="!text-white opacity-60">Calculated based on current module performance.</Caption>
                   </div>
                </div>
                <Button fullWidth className="rounded-xl h-14 bg-[var(--color-gold-400)] text-[var(--color-navy-950)] font-black hover:bg-[var(--color-gold-500)] shadow-xl shadow-gold-500/10 transition-all">Download Progress Dossier</Button>
             </Card>

             <Card padding="lg" variant="default" className="bg-white dark:bg-[var(--color-navy-950)] border-none shadow-sm">
                <SectionLabel className="mb-4">PREREQUISITE STATUS</SectionLabel>
                <div className="space-y-4">
                   <div className="flex items-center justify-between">
                      <Label className="text-xs">Academic Credits</Label>
                      <Label className="text-xs font-black">{internalRoadmap.totalCredits} / 180</Label>
                   </div>
                   <ProgressBar value={(internalRoadmap.totalCredits/180)*100} size="xs" color="navy" />
                   <div className="flex items-center gap-3 mt-6 p-4 rounded-xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/30">
                      <ShieldCheck size={20} className="text-blue-500 shrink-0" />
                      <Caption className="!font-bold text-blue-700 dark:text-blue-400 italic">"14 foundational prerequisites satisfied for Year 2 entry."</Caption>
                   </div>
                </div>
             </Card>
          </div>
        </div>
      ) : (
        /* STANDARD CATALOG GRID VIEW (or External View) */
        <div className="space-y-10">
          <div className="relative group max-w-2xl">
              <Search size={20} className="absolute left-6 top-1/2 -translate-y-1/2 text-[var(--text-muted)] group-focus-within:text-[var(--color-gold-600)] transition-colors" />
              <input 
                type="text" 
                placeholder="Query the academic course grid..." 
                className="w-full h-16 bg-white dark:bg-[var(--color-navy-950)] border-none rounded-3xl pl-16 pr-6 text-sm font-medium shadow-sm outline-none focus:ring-2 focus:ring-[var(--color-gold-400)] transition-all" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
             {courses.map((course) => (
                <Card key={course.id} padding="none" className="group flex flex-col h-full bg-white border-none shadow-sm dark:bg-[var(--color-navy-950)] transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 overflow-hidden">
                  <div className="aspect-video relative overflow-hidden">
                     <img src={course.thumbnailUrl || 'https://images.unsplash.com/photo-1509228468518-180dd482205e?auto=format&fit=crop&q=80'} className="object-cover h-full w-full group-hover:scale-110 transition-transform duration-700" />
                     <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                     <div className="absolute top-4 left-4">
                        <Badge variant="gold" className="shadow-2xl font-black text-[9px] px-3 h-5">
                           {course.tuitionType === 'FREE' ? 'Free' : course.tuitionType === 'ACADEMY_ONLY_FREE' ? 'Academy Free' : `$${course.price}`}
                        </Badge>
                     </div>
                  </div>
                  <Card.Body className="p-8 flex flex-1 flex-col">
                    <div className="flex-1">
                      <SectionLabel className="mb-2 !text-[9px] group-hover:text-[var(--color-gold-600)] transition-colors">
                        {course.category}
                      </SectionLabel>
                      <Heading level={3} className="mb-4 !text-base font-black leading-tight">
                        {course.title}
                      </Heading>
                      <Body muted className="mb-6 text-[11px] leading-relaxed line-clamp-3 italic opacity-60">
                        {course.description}
                      </Body>
                    </div>
                    
                    <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-6 dark:border-white/5">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-[var(--bg-surface-secondary)] dark:bg-[var(--color-navy-900)] flex items-center justify-center shadow-inner">
                           <User size={16} className="text-[var(--color-navy-400)]" />
                        </div>
                        <span className="text-[10px] font-black tracking-widest text-[var(--text-secondary)] uppercase">
                           {course.instructor.firstName} {course.instructor.lastName}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs font-black">
                        <Star size={14} className="fill-[var(--color-gold-500)] text-[var(--color-gold-500)] animate-pulse" />
                        4.8
                      </div>
                    </div>
                    
                    <Button fullWidth variant="primary" className="mt-8 rounded-xl h-12 gap-2 group-hover:bg-[var(--color-navy-900)] dark:group-hover:bg-[var(--color-gold-500)] dark:group-hover:text-[var(--color-navy-950)] transition-all">
                       Examine Pathway <ChevronRight size={16} />
                    </Button>
                  </Card.Body>
                </Card>
             ))}
          </div>
        </div>
      )}

      {/* Institutional Call-to-Action */}
      {!courses.length && !isLoading && (
         <div className="h-96 flex flex-col items-center justify-center text-center py-20 bg-[var(--bg-surface-secondary)]/30 rounded-[3rem] border-2 border-dashed border-[var(--border-subtle)] dark:border-white/5 animate-in fade-in zoom-in-95">
            <AlertCircle size={64} className="text-[var(--color-navy-200)] mb-6" />
            <Heading level={2} className="opacity-40 mb-2">Academic Pathways Not Found</Heading>
            <Body muted>No academic pathways matched your current query criteria.</Body>
         </div>
      )}
    </div>
  );
}
