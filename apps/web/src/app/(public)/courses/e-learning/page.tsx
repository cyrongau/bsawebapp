'use client';

import { useState } from 'react';
import { 
  Search, 
  Filter, 
  BookOpen, 
  Presentation, 
  Orbit, 
  CheckCircle2, 
  Globe,
  Tag,
  Star,
  Zap,
  Flame,
  MessageCircle,
  Video,
  ShieldCheck,
  Heart,
  Bell,
  ListFilter,
  LayoutGrid,
  MonitorPlay,
  ClipboardCheck,
  ChevronRight,
  History,
  Clock
} from 'lucide-react';
import { Heading, Body, Label, Caption } from '@/components/ui/Typography';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { IconButton } from '@/components/ui/IconButton';
import { ContentSection } from '@/components/layout/layouts';
import { useCourses, useTests } from '@/hooks/useLms';

// Mock Live Tutors Data
const MOCK_LIVE_TUTORS = [
  { id: '1', name: 'John Doe', subject: 'Advanced Mathematics', avatar: 'https://i.pravatar.cc/150?u=john', isLive: true, viewers: 124 },
  { id: '2', name: 'Jessica William', subject: 'Digital Marketing', avatar: 'https://i.pravatar.cc/150?u=jess', isLive: true, viewers: 89 },
  { id: '3', name: 'Edututs+', subject: 'Fullstack Development', avatar: 'https://i.pravatar.cc/150?u=edu', isLive: true, viewers: 256 },
  { id: '4', name: 'Joginder Singh', subject: 'Creative Writing', avatar: 'https://i.pravatar.cc/150?u=jog', isLive: true, viewers: 45 },
  { id: '5', name: 'Zoena', subject: 'UI/UX Design', avatar: 'https://i.pravatar.cc/150?u=zoe', isLive: true, viewers: 112 },
  { id: '6', name: 'Albert Dua', subject: 'Data Science', avatar: 'https://i.pravatar.cc/150?u=alb', isLive: true, viewers: 77 },
];

export default function ELearningMarketplacePage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string | undefined>(undefined);
  const [level, setLevel] = useState<string | undefined>(undefined);
  const [instructorType, setInstructorType] = useState<'all' | 'internal' | 'tutor'>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const { data, isLoading } = useCourses({
    search,
    category,
    level,
    isInternal: instructorType === 'internal' ? true : instructorType === 'tutor' ? false : undefined,
  });

  const { data: testsData } = useTests();

  const categories = ['Sciences', 'Humanities', 'Business', 'Technology', 'Languages'];
  const levels = [
    { id: 'ELEMENTARY', label: 'Elementary' },
    { id: 'UPPER_PRIMARY', label: 'Upper Primary' },
    { id: 'JUNIOR_HIGH', label: 'Junior High' },
    { id: 'A_LEVEL', label: 'A-Level' },
  ];

  return (
    <div className="flex flex-col bg-[var(--bg-primary)]">
      {/* Top Marketplace Bar */}
      <div className="sticky top-20 z-20 border-b border-[var(--border-subtle)] bg-white/80 backdrop-blur-md dark:bg-[var(--color-navy-950)]/80">
        <ContentSection className="py-4">
           <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                 <Heading level={3} className="text-xl font-black italic tracking-tight">E-Learning center</Heading>
                 <div className="h-4 w-px bg-[var(--border-subtle)]" />
                 <nav className="hidden gap-6 md:flex">
                    <button className="text-sm font-bold text-[var(--color-navy-600)] dark:text-[var(--color-gold-400)]">Explore</button>
                    <button className="text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)]">Trending</button>
                    <button className="text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)]">Newest</button>
                 </nav>
              </div>

              <div className="flex flex-1 items-center gap-2 max-w-xl">
                 <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={16} />
                    <input 
                      type="text" 
                      placeholder="Search for Tuts Videos, Tutors, Tests and more..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="w-full rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-2 pl-10 pr-4 text-sm outline-none focus:border-[var(--color-navy-500)] dark:bg-[var(--color-navy-900)]"
                    />
                 </div>
              </div>

              <div className="flex items-center gap-3">
                 <IconButton icon={<Bell size={18} />} label="Notifications" badge={9} variant="ghost" />
                 <IconButton icon={<Heart size={18} />} label="Favorites" variant="ghost" />
                 <Button variant="secondary" size="sm" className="hidden lg:flex">Create New Course</Button>
              </div>
           </div>
        </ContentSection>
      </div>

      <div className="flex gap-0">
        {/* --- LEFT SIDEBAR --- */}
        <aside className="hidden h-[calc(100vh-140px)] w-60 overflow-y-auto border-r border-[var(--border-subtle)] bg-white p-4 lg:block dark:bg-[var(--color-navy-950)]">
           <div className="mb-6 space-y-1">
              <button className="flex w-full items-center gap-3 rounded-lg bg-[var(--bg-secondary)] px-4 py-2 text-sm font-bold text-[var(--color-navy-600)] dark:text-[var(--color-gold-400)]">
                 <Flame size={18} /> Home
              </button>
              <button className="flex w-full items-center gap-3 rounded-lg px-4 py-2 text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)]">
                 <MonitorPlay size={18} /> Live Streams
              </button>
              <button className="flex w-full items-center gap-3 rounded-lg px-4 py-2 text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)]">
                 <Zap size={18} /> Explore
              </button>
              <button className="flex w-full items-center gap-3 rounded-lg px-4 py-2 text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)]">
                 <ListFilter size={18} /> Categories
              </button>
              <button className="flex w-full items-center gap-3 rounded-lg px-4 py-2 text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)]">
                 <ClipboardCheck size={18} /> Tests
              </button>
              <button className="flex w-full items-center gap-3 rounded-lg px-4 py-2 text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)]">
                 <Heart size={18} /> Saved Courses
              </button>
           </div>

           <div className="mb-6 border-t border-[var(--border-subtle)] pt-6">
              <Label className="mb-4 block text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)]">Subscriptions</Label>
              <div className="space-y-4">
                 {MOCK_LIVE_TUTORS.slice(0, 3).map(tutor => (
                    <div key={tutor.id} className="flex items-center gap-3">
                       <div className="relative">
                          <img src={tutor.avatar} alt={tutor.name} className="h-8 w-8 rounded-full object-cover" />
                          <div className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full border-2 border-white bg-[var(--color-gold-400)] shadow-sm" />
                       </div>
                       <span className="text-xs font-semibold">{tutor.name}</span>
                       <div className="ml-auto h-1 w-1 rounded-full bg-[var(--color-gold-400)]" />
                    </div>
                 ))}
                 <button className="flex items-center gap-2 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)]">
                    <ChevronRight size={14} /> Browse Tutors
                 </button>
              </div>
           </div>
        </aside>

        {/* --- MAIN CONTENT AREA --- */}
        <main className="flex-1 overflow-y-auto px-4 py-8 lg:px-8">
           {/* LIVE STREAMS SECTION */}
           <section className="mb-12">
              <div className="mb-6 flex items-center justify-between">
                 <div className="flex items-center gap-2">
                    <div className="h-2 w-2 animate-pulse rounded-full bg-[var(--color-gold-400)]" />
                    <Heading level={3} className="text-lg">Live Streams</Heading>
                 </div>
                 <button className="text-sm font-medium text-[var(--text-muted)] hover:underline">See all</button>
              </div>
              
              <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
                 {MOCK_LIVE_TUTORS.map(tutor => (
                    <div key={tutor.id} className="flex min-w-[120px] flex-col items-center">
                       <div className="group relative mb-3 cursor-pointer">
                          <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-[var(--color-gold-400)] to-[var(--color-gold-600)] opacity-75 group-hover:opacity-100" />
                          <div className="relative overflow-hidden rounded-full border-4 border-white dark:border-[var(--color-navy-950)]">
                             <img src={tutor.avatar} alt={tutor.name} className="h-20 w-20 object-cover" />
                          </div>
                          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 rounded-full bg-[var(--color-gold-400)] px-2 py-0.5 text-[8px] font-black text-[var(--color-navy-950)] shadow-lg">LIVE</div>
                       </div>
                       <span className="text-xs font-bold text-center line-clamp-1">{tutor.name}</span>
                       <span className="text-[10px] text-[var(--text-muted)]">{tutor.viewers} watching</span>
                    </div>
                 ))}
              </div>
           </section>

           {/* FEATURED COURSES SECTION */}
           <section className="mb-12">
              <div className="mb-6 flex items-center justify-between">
                 <Heading level={3} className="text-lg">Featured Courses</Heading>
                 <button className="text-sm font-medium text-[var(--text-muted)] hover:underline">See all</button>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                 {data?.items.slice(0, 3).map(course => (
                    <Card key={`featured-${course.id}`} className="group relative overflow-hidden border-none bg-white shadow-[var(--shadow-md)] transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-lg)] dark:bg-[var(--color-navy-900)]">
                       <div className="relative aspect-video w-full overflow-hidden">
                          <img src={course.thumbnailUrl || '/assets/branding/hero-marketing.png'} alt={course.title} className="h-full w-full object-cover" />
                          <div className="absolute top-3 left-3 flex gap-1.5">
                             <Badge variant="gold" className="text-[9px] font-black"><Star size={8} className="mr-1 fill-current" /> 4.9</Badge>
                             <Badge variant="navy" className="text-[9px] font-black bg-navy-900/80 backdrop-blur-sm">BESTSELLER</Badge>
                          </div>
                          <div className="absolute bottom-3 right-3 text-[10px] font-black text-white drop-shadow-md">25 hours content</div>
                       </div>
                       <div className="p-4">
                          <Heading level={4} className="mb-2 line-clamp-2 text-sm">{course.title}</Heading>
                          <Caption muted className="mb-4">By {course.instructor.firstName} {course.instructor.lastName}</Caption>
                          <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 dark:border-[var(--color-navy-800)]">
                             <div className="text-sm font-black">${course.price || '10'}</div>
                             <button className="text-xs font-bold text-[var(--color-navy-600)] hover:underline dark:text-[var(--color-gold-400)]">Enroll Now</button>
                          </div>
                       </div>
                    </Card>
                 ))}
              </div>
           </section>

            {/* ACADEMIC TESTS SECTION */}
            <section className="mb-16">
               <div className="mb-8 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                     <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-navy-100)] text-[var(--color-navy-700)] dark:bg-white/5 dark:text-[var(--color-gold-400)]">
                        <ClipboardCheck size={24} />
                     </div>
                     <div>
                        <Heading level={3} className="text-xl font-black">Recent Academic Tests</Heading>
                        <Caption muted>Evaluations prepared by tutors after live sessions.</Caption>
                     </div>
                  </div>
                  <button className="flex items-center gap-2 text-sm font-black text-[var(--color-navy-600)] hover:underline dark:text-[var(--color-gold-400)]">
                     View Assessment History <History size={14} />
                  </button>
               </div>

               <div className="grid gap-6 md:grid-cols-2">
                  {testsData?.map(test => (
                     <Card key={test.id} padding="none" className="group flex flex-col overflow-hidden border-none bg-white shadow-lg transition-all hover:scale-[1.01] dark:bg-[var(--color-navy-900)] sm:flex-row">
                        <div className="flex w-full items-center justify-center bg-[var(--bg-secondary)] p-8 sm:w-32 dark:bg-white/5">
                           <ClipboardCheck size={40} className="text-[var(--color-navy-400)] group-hover:text-[var(--color-gold-500)] transition-colors" />
                        </div>
                        <div className="flex flex-1 flex-col p-6">
                           <div className="mb-2 flex items-center justify-between">
                              <Badge className="bg-transparent border-[var(--border-subtle)] px-0 uppercase tracking-widest text-[8px] font-black text-[var(--text-muted)]">{test.category}</Badge>
                              <div className="flex items-center gap-1.5 text-[var(--text-muted)]">
                                 <Clock size={12} />
                                 <span className="text-[10px] font-bold">{test.durationMinutes}m</span>
                              </div>
                           </div>
                           <Heading level={4} className="mb-2 text-md font-black">{test.title}</Heading>
                           <Caption muted className="mb-6">Instructor: <span className="font-bold text-[var(--text-primary)]">{test.instructorName}</span></Caption>
                           
                           <div className="mt-auto flex items-center justify-between">
                              <div className="flex gap-4">
                                 <div>
                                    <Label className="block text-[8px] uppercase tracking-tighter text-[var(--text-muted)]">Questions</Label>
                                    <span className="text-xs font-black">{test.totalQuestions}</span>
                                 </div>
                                 <div>
                                    <Label className="block text-[8px] uppercase tracking-tighter text-[var(--text-muted)]">Difficulty</Label>
                                    <span className="text-xs font-black text-[var(--color-gold-600)]">{test.difficulty}</span>
                                 </div>
                              </div>
                              <Button size="sm" className="h-9 rounded-xl px-6 text-[10px] font-black uppercase tracking-widest">Take Test</Button>
                           </div>
                        </div>
                     </Card>
                  ))}
               </div>
            </section>

           {/* BROWSE ALL SECTION */}
           <section className="mb-12">
              <div className="mb-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                 <div>
                    <Heading level={3} className="text-lg">Newest Courses</Heading>
                    <Caption muted>Explore the latest curriculum shared by our expert faculty.</Caption>
                 </div>
                 
                 <div className="flex items-center gap-2">
                    <div className="flex items-center rounded-lg border border-[var(--border-subtle)] bg-white p-1 dark:bg-[var(--color-navy-900)]">
                       <button 
                          onClick={() => setViewMode('grid')}
                          className={`rounded p-1.5 ${viewMode === 'grid' ? 'bg-[var(--bg-secondary)] text-[var(--text-primary)]' : 'text-[var(--text-muted)]'}`}
                       >
                          <LayoutGrid size={16} />
                       </button>
                       <button 
                          onClick={() => setViewMode('list')}
                          className={`rounded p-1.5 ${viewMode === 'list' ? 'bg-[var(--bg-secondary)] text-[var(--text-primary)]' : 'text-[var(--text-muted)]'}`}
                       >
                          <ListFilter size={16} />
                       </button>
                    </div>
                    
                    <select className="rounded-lg border border-[var(--border-subtle)] bg-white px-3 py-2 text-sm outline-none dark:bg-[var(--color-navy-900)]">
                       <option>Featured</option>
                       <option>Newest</option>
                       <option>Price: Low to High</option>
                    </select>
                 </div>
              </div>

              {isLoading ? (
                 <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {Array(8).fill(0).map((_, i) => <div key={i} className="h-64 animate-pulse rounded-xl bg-[var(--bg-surface)]" />)}
                 </div>
              ) : (
                 <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {data?.items.map(course => (
                       <Card key={course.id} className="group border-none bg-white shadow-[var(--shadow-sm)] transition-all hover:shadow-[var(--shadow-md)] dark:bg-[var(--color-navy-900)]">
                          <div className="relative aspect-video overflow-hidden rounded-t-xl">
                             <img src={course.thumbnailUrl || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=400&h=225&auto=format&fit=crop'} alt={course.title} className="h-full w-full object-cover" />
                             <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors" />
                          </div>
                          <div className="p-4">
                             <div className="mb-2 flex items-center justify-between text-[10px] text-[var(--text-muted)]">
                                <span>15 views • 10 min ago</span>
                                <Star size={10} className="fill-[var(--color-gold-500)] text-[var(--color-gold-500)]" />
                             </div>
                             <Heading level={4} className="mb-2 line-clamp-2 text-xs font-bold leading-tight group-hover:text-[var(--color-navy-600)] dark:group-hover:text-[var(--color-gold-400)]">
                                {course.title}
                             </Heading>
                             <div className="flex items-center justify-between">
                                <Caption muted className="text-[10px]">{course.category} | {course.instructor.lastName}</Caption>
                                <span className="text-xs font-black italic underline decoration-[var(--color-gold-400)] underline-offset-4">${course.price || '4'}</span>
                             </div>
                          </div>
                       </Card>
                    ))}
                 </div>
              )}
              
              <div className="mt-12 flex justify-center">
                 <Button variant="outlined" className="px-12">Load More Courses</Button>
              </div>
           </section>
        </main>
      </div>
    </div>
  );
}
