'use client';

import { useState } from 'react';
import { 
  ChevronLeft, 
  PlayCircle, 
  FileText, 
  CheckCircle2, 
  Video, 
  HelpCircle,
  FileDown,
  MessageSquare,
  Users,
  Star,
  Clock,
  ChevronRight,
  ChevronDown,
  Menu
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { IconButton } from '@/components/ui/IconButton';
import { useCourse, useEnrollment, useEnroll, useUpdateProgress } from '@/hooks/useLms';

// Mock student ID for Ahmed Ali from seed
const MOCK_USER_ID = 'STU-2026-001';

export default function CourseLearningPage({ params: paramsPromise }: { params: Promise<{ id: string }> }) {
  const params = use(paramsPromise);
  const [activeModule, setActiveModule] = useState(0);
  const [activeLesson, setActiveLesson] = useState(0);
  const [activeTab, setActiveTab] = useState('Overview');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const { data: course, isLoading: courseLoading } = useCourse(params.id);
  const { data: enrollment, isLoading: enrollmentLoading } = useEnrollment(params.id, MOCK_USER_ID);
  
  const enrollMutation = useEnroll();
  const progressMutation = useUpdateProgress();

  if (courseLoading || enrollmentLoading) {
    return (
      <div className="h-full flex items-center justify-center p-20">
        <div className="flex flex-col items-center gap-4 text-center">
           <div className="h-12 w-12 animate-spin rounded-full border-4 border-[var(--color-navy-200)] border-t-[var(--color-gold-400)]" />
           <p className="font-medium text-[var(--text-secondary)]">Loading your classroom...</p>
        </div>
      </div>
    );
  }

  if (!course) {
    return <div className="p-8 text-center text-[var(--color-error)] border border-[var(--border-error)] rounded-xl bg-[var(--color-error)]/10">Failed to load course details.</div>;
  }

  // Not Enrolled View
  if (!enrollment) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center min-h-[70vh]">
        <div className="max-w-md space-y-6">
          <div className="mx-auto h-16 w-16 bg-[var(--color-gold-100)] rounded-full flex items-center justify-center text-[var(--color-gold-600)]">
             <Video size={32} />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-bold font-heading">Not Enrolled Yet</h2>
            <p className="text-[var(--text-secondary)]">Join this course today to access all modules, live sessions, and study materials.</p>
          </div>
          <Button 
            size="lg" 
            className="w-full"
            loading={enrollMutation.isPending}
            onClick={() => enrollMutation.mutate({ userId: MOCK_USER_ID, courseId: course.id })}
          >
            Enroll in Course
          </Button>
          <div className="flex items-center gap-4 justify-center pt-4 text-sm text-[var(--text-muted)]">
             <span className="flex items-center gap-1"><Users size={14} /> 1.2k Students</span>
             <span className="flex items-center gap-1"><Star size={14} className="text-gold-500 fill-current" /> 4.9 Rating</span>
          </div>
        </div>
      </div>
    );
  }

  const currentLesson = course.modules?.[activeModule]?.lessons?.[activeLesson];

  const handleCompleteLesson = () => {
    if (!course.modules) return;
    
    // Simple progress logic for mockup: increment based on total lessons
    const totalLessons = course.modules.reduce((acc, mod) => acc + (mod.lessons?.length || 0), 0);
    const progressPerLesson = 100 / (totalLessons || 1);
    const newProgress = Math.min(100, (enrollment.progress || 0) + progressPerLesson);
    
    progressMutation.mutate({ 
      userId: MOCK_USER_ID, 
      courseId: course.id, 
      progress: Math.round(newProgress) 
    });

    // Move to next lesson if available
    const moduleLessons = course.modules[activeModule].lessons || [];
    if (activeLesson < moduleLessons.length - 1) {
      setActiveLesson(activeLesson + 1);
    } else if (activeModule < course.modules.length - 1) {
      setActiveModule(activeModule + 1);
      setActiveLesson(0);
    }
  };

  return (
    <div className="flex h-[calc(100vh-8rem)] flex-col lg:flex-row gap-6 overflow-hidden">
      
      {/* Sidebar - Curriculum */}
      <aside 
        className={[
          'flex flex-col bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl overflow-hidden transition-all duration-300',
          sidebarOpen ? 'w-full lg:w-[350px]' : 'w-0 lg:w-0 border-none'
        ].join(' ')}
      >
        <div className="p-4 border-b border-[var(--border-subtle)] bg-[var(--bg-surface-secondary)] dark:bg-[var(--color-navy-900)]">
          <h3 className="font-heading font-bold flex items-center justify-between">
            Course Content
            <Button variant="ghost" size="sm" onClick={() => setSidebarOpen(false)} className="lg:hidden">
              <ChevronLeft size={16} />
            </Button>
          </h3>
          <div className="mt-3">
             <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] mb-1">
               <span>Course Progress</span>
               <span>{enrollment.progress || 0}%</span>
             </div>
             <ProgressBar value={enrollment.progress || 0} size="sm" color="gold" />
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-2 space-y-2">
          {course.modules?.map((module, mIdx) => (
            <div key={mIdx} className="space-y-1">
              <button 
                className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-[var(--bg-surface-hover)] transition-colors text-left"
                onClick={() => setActiveModule(mIdx)}
              >
                <div className="space-y-0.5 overflow-hidden">
                  <p className="text-[10px] uppercase tracking-wider text-[var(--color-gold-600)] font-bold">Module {mIdx + 1}</p>
                  <p className="font-bold text-sm truncate">{module.title}</p>
                </div>
                <ChevronDown size={14} className={activeModule === mIdx ? 'rotate-180' : ''} />
              </button>
              
              {activeModule === mIdx && (
                <div className="ml-2 space-y-1 border-l-2 border-[var(--border-subtle)] pl-2">
                  {module.lessons?.map((lesson, lIdx) => (
                    <button
                      key={lIdx}
                      onClick={() => setActiveLesson(lIdx)}
                      className={[
                        'w-full flex items-center gap-3 p-2.5 rounded-md text-left text-xs transition-all',
                        activeLesson === lIdx 
                          ? 'bg-[var(--color-navy-50)] text-[var(--color-navy-800)] dark:bg-[var(--color-navy-800)] dark:text-[var(--color-gold-400)]' 
                          : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)]'
                      ].join(' ')}
                    >
                      {/* Simple visual check: if enrollment.progress is high enough, mark as done (rough estimate for mockup) */}
                      {(enrollment.progress || 0) > ((mIdx * 3 + lIdx) * (100 / 6)) ? (
                        <CheckCircle2 size={14} className="text-emerald-500" />
                      ) : (
                        <div className="h-3.5 w-3.5 rounded-full border border-[var(--border-subtle)]" />
                      )}
                      <span className="flex-1 truncate">{lesson.title}</span>
                      <span className="text-[10px] opacity-60">{lesson.duration}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col space-y-4 overflow-hidden">
        {/* Breadcrumbs & Actions */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-hidden px-1">
            <IconButton icon={<Menu size={18} />} label="Toggle curriculum" variant="outline" size="sm" onClick={() => setSidebarOpen(!sidebarOpen)} />
            <div className="flex flex-col truncate">
               <span className="text-[10px] font-bold uppercase text-[var(--text-muted)] tracking-wider">{course.title}</span>
               <h2 className="font-heading font-bold truncate">{currentLesson?.title || 'Loading...'}</h2>
            </div>
          </div>
          <div className="flex gap-2">
             <Button 
               variant="outline" 
               size="sm" 
               className="hidden sm:flex"
               disabled={activeModule === 0 && activeLesson === 0}
               onClick={() => {
                 if (activeLesson > 0) setActiveLesson(activeLesson - 1);
                 else if (activeModule > 0) {
                    setActiveModule(activeModule - 1);
                    setActiveLesson(course.modules?.[activeModule-1]?.lessons?.length ? course.modules?.[activeModule-1].lessons.length - 1 : 0);
                 }
               }}
              >
                Previous
              </Button>
             <Button 
                size="sm" 
                className="gap-1 px-6" 
                loading={progressMutation.isPending}
                onClick={handleCompleteLesson}
              >
               Complete & Next <ChevronRight size={14} />
             </Button>
          </div>
        </div>

        {/* Media Player / Content Area */}
        <div className="flex-1 bg-black rounded-2xl overflow-hidden relative group">
           {currentLesson?.type === 'VIDEO' ? (
             <div className="h-full w-full flex items-center justify-center relative">
               <img 
                 src={course.thumbnailUrl || "https://images.unsplash.com/photo-1509228468518-180dd482205e?auto=format&fit=crop&q=80"} 
                 className="absolute inset-0 w-full h-full object-cover opacity-40 blur-sm" 
               />
               <div className="relative z-10 text-center text-white p-8">
                 <div className="mx-auto h-20 w-20 rounded-full bg-[var(--color-gold-400)] flex items-center justify-center text-[var(--color-navy-950)] shadow-2xl mb-4 cursor-pointer hover:scale-110 transition-transform">
                   <PlayCircle size={48} className="fill-current" />
                 </div>
                 <h3 className="text-xl font-bold mb-2">Ready to Watch?</h3>
                 <p className="text-sm opacity-80">{currentLesson.title}</p>
               </div>
               
               {/* Video Overlay Stubs */}
               <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/80 to-transparent flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                 <div className="flex gap-4">
                    <PlayCircle size={24} className="text-white cursor-pointer" />
                    <div className="h-1 w-64 bg-white/20 rounded-full mt-3 overflow-hidden">
                       <div className="h-full w-1/3 bg-[var(--color-gold-400)]" />
                    </div>
                 </div>
                 <div className="text-white text-xs font-mono">15:42 / {currentLesson.duration || '45:00'}</div>
               </div>
             </div>
           ) : (
             <div className="h-full w-full bg-slate-50 dark:bg-slate-900 flex items-center justify-center p-12 overflow-y-auto font-inter">
               <div className="max-w-2xl text-center space-y-6">
                 <div className="h-20 w-20 mx-auto rounded-2xl bg-[var(--color-gold-100)] dark:bg-[var(--color-gold-900)] flex items-center justify-center text-[var(--color-gold-600)] dark:text-[var(--color-gold-400)]">
                    <FileText size={40} />
                 </div>
                 <h3 className="text-2xl font-bold">{currentLesson?.title}</h3>
                 <p className="text-[var(--text-secondary)]">{currentLesson?.content || 'Please download the support materials to follow along with this lesson.'}</p>
                 {currentLesson?.pdfUrl && (
                   <Button className="gap-2">
                     <FileDown size={18} /> Download Supporting Docs
                   </Button>
                 )}
               </div>
             </div>
           )}
        </div>

        {/* Tabbed Info area */}
        <div className="flex-1 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl overflow-hidden flex flex-col min-h-[400px]">
          <div className="flex border-b border-[var(--border-subtle)] px-4 bg-[var(--bg-surface-secondary)]/50">
             {['Overview', 'Questions', 'Announcements'].map((tab) => (
               <button 
                 key={tab} 
                 onClick={() => setActiveTab(tab)}
                 className={[
                   'px-4 py-4 text-xs font-bold border-b-2 transition-all',
                   activeTab === tab 
                     ? 'text-[var(--color-navy-800)] dark:text-[var(--color-gold-400)] border-[var(--color-gold-400)]' 
                     : 'text-[var(--text-muted)] border-transparent hover:text-[var(--text-secondary)]'
                 ].join(' ')}
               >
                 {tab}
               </button>
             ))}
          </div>
          <div className="p-6 overflow-y-auto flex-1 bg-[var(--bg-surface)]">
             {activeTab === 'Overview' && (
               <div className="flex flex-col md:flex-row gap-8 animate-in fade-in duration-300">
                 <div className="flex-1 space-y-4">
                   <h4 className="font-heading font-bold text-lg">About this lesson</h4>
                   <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                     {currentLesson?.content || course.description}
                   </p>
                   <div className="pt-4 grid sm:grid-cols-2 gap-4">
                      <Card variant="flat" padding="md" className="flex items-center gap-3">
                         <div className="h-10 w-10 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center"><CheckCircle2 size={20} /></div>
                         <div className="text-xs font-bold">Learning Objectives Achieved</div>
                      </Card>
                      <Card variant="flat" padding="md" className="flex items-center gap-3">
                         <div className="h-10 w-10 bg-gold-100 text-gold-600 rounded-lg flex items-center justify-center"><Star size={20} /></div>
                         <div className="text-xs font-bold">Certificate Eligible Lesson</div>
                      </Card>
                   </div>
                 </div>
                 <div className="w-full md:w-64 space-y-4">
                   <h4 className="font-heading font-bold text-sm">Your Instructor</h4>
                   <div className="flex items-center gap-3">
                     <Avatar src={course.instructor.avatar} size="md" fallback={course.instructor.firstName[0]} />
                     <div>
                       <p className="text-sm font-bold">{course.instructor.firstName} {course.instructor.lastName}</p>
                       <p className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider">Verified Instructor</p>
                     </div>
                   </div>
                   <Button variant="outline" size="sm" className="w-full gap-2">
                      <MessageSquare size={14} /> Send a Message
                   </Button>
                 </div>
               </div>
             )}

             {activeTab === 'Questions' && (
               <div className="space-y-6 animate-in fade-in slide-in-from-top-2 duration-300">
                  <div className="flex items-center justify-between">
                     <h4 className="font-heading font-bold">Community Discussions</h4>
                     <Button size="sm">Ask a Question</Button>
                  </div>
                  <div className="space-y-4">
                     {[1, 2].map((q) => (
                       <Card key={q} variant="flat" padding="md" className="space-y-3">
                          <div className="flex items-center justify-between">
                             <div className="flex items-center gap-2">
                                <Avatar size="xs" fallback="S" />
                                <span className="text-xs font-bold">Student Name</span>
                                <Badge variant="outline" className="text-[8px]">Question</Badge>
                             </div>
                             <span className="text-[10px] text-[var(--text-muted)]">2 days ago</span>
                          </div>
                          <p className="text-xs text-[var(--text-secondary)]">How do we calculate the partial derivatives in the third step of the derivation?</p>
                          <div className="flex items-center gap-4 text-[10px] font-bold text-[var(--color-navy-400)]">
                             <button className="hover:underline">Reply</button>
                             <button className="hover:underline">12 Likes</button>
                          </div>
                       </Card>
                     ))}
                  </div>
               </div>
             )}

             {activeTab === 'Announcements' && (
               <div className="space-y-6 animate-in fade-in slide-in-from-top-2 duration-300">
                  <div className="space-y-4">
                     <div className="border-l-4 border-[var(--color-gold-400)] bg-[var(--color-gold-50)] dark:bg-[var(--color-gold-900)]/20 p-4 rounded-r-lg">
                        <div className="flex items-center gap-2 mb-2">
                           <Badge variant="gold">Important</Badge>
                           <span className="text-xs font-bold">Academic Office • Today</span>
                        </div>
                        <h5 className="text-sm font-bold mb-1">New Study Guide Uploaded</h5>
                        <p className="text-xs text-[var(--text-secondary)] mb-3">The comprehensive calculus cheat sheet is now available in the resources folder below the video.</p>
                        <Button size="xs" variant="outline" className="gap-1"><FileDown size={12} /> Download PDF</Button>
                     </div>

                     <div className="p-4 bg-[var(--bg-app)] rounded-lg border border-[var(--border-subtle)]">
                        <span className="text-[10px] font-bold text-[var(--text-muted)]">March 28, 2026</span>
                        <h5 className="text-sm font-bold mt-1">Live Q&A Session Recording Available</h5>
                        <p className="text-xs text-[var(--text-secondary)] mt-1">The recording from last Saturday's exam prep session has been added to Module 1.</p>
                     </div>
                  </div>
               </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
}
