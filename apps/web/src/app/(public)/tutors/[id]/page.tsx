/* eslint-disable @next/next/no-img-element */
'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import { 
  Users, 
  Star, 
  MapPin, 
  Briefcase, 
  BookOpen, 
  Video, 
  MessageSquare, 
  Globe,
  Clock,
  ClipboardCheck,
  Award,
  ArrowRight
} from 'lucide-react';
import { useTutorDetails, useCoursesByTutor, useTests } from '@/hooks/useLms';
import { Card } from '@/components/ui/Card';
import { Heading, Body, Label, Caption } from '@/components/ui/Typography';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ContentSection } from '@/components/layout/layouts';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';

export default function TutorProfilePage() {
  const { id } = useParams();
  
  // 1. Data Fetching using standardized hooks
  const { data: tutor, isLoading: tutorLoading } = useTutorDetails(id as string);
  const { data: coursesData, isLoading: coursesLoading } = useCoursesByTutor(id as string);
  const { data: testsData } = useTests(id as string);

  const [isMessageModalOpen, setIsMessageModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  if (tutorLoading) return (
    <div className="min-h-screen bg-[var(--bg-primary)] flex items-center justify-center">
       <div className="animate-pulse text-[var(--color-navy-600)] font-black tracking-widest uppercase text-xs">Loading Academic Dossier...</div>
    </div>
  );

  if (!tutor) return (
     <div className="min-h-screen bg-[var(--bg-primary)] flex items-center justify-center">
        <Heading level={3}>Tutor profile not found in our database.</Heading>
     </div>
  );

  const tutorCourses = coursesData?.items || [];
  const tests = testsData || [];

  return (
    <div className="min-h-screen bg-[var(--bg-primary)]">
      {/* 1. Header Section */}
      <section className="relative overflow-hidden bg-[var(--color-navy-900)] pb-32 pt-40">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('/assets/branding/hero-marketing.png')] bg-cover bg-center mix-blend-overlay" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--color-navy-900)] to-[var(--color-navy-900)]" />
        </div>

        <ContentSection className="relative z-10">
          <div className="flex flex-col gap-12 lg:flex-row lg:items-center">
             {/* Avatar with Status */}
             <div className="relative shrink-0">
               <div className="h-48 w-48 overflow-hidden rounded-[4rem] border-8 border-white/10 shadow-2xl md:h-64 md:w-64">
                 <img src={tutor.avatar || '/assets/branding/tutors/avatar-placeholder.png'} alt={tutor.firstName} className="h-full w-full object-cover" />
               </div>
               {tutor.isLive && (
                 <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 rounded-full border-4 border-[var(--color-navy-900)] bg-[var(--color-gold-500)] px-6 py-2 shadow-glow">
                   <span className="flex items-center gap-2 text-sm font-black text-[var(--color-navy-900)]">
                     <span className="h-2 w-2 animate-ping rounded-full bg-white" /> LIVE
                   </span>
                 </div>
               )}
             </div>

             {/* Personal Details */}
             <div className="flex-1 space-y-8">
               <div className="space-y-4">
                 <div className="flex flex-wrap items-center gap-4">
                    <Badge variant="brand" className="bg-[var(--color-gold-400)] text-[var(--color-navy-950)] font-black uppercase tracking-widest text-[10px] border-none">PREMIUM TUTOR</Badge>
                    <div className="flex items-center gap-1.5 text-[var(--color-gold-400)] font-black text-lg">
                       <Star size={20} className="fill-[var(--color-gold-400)]" /> {tutor.rating}
                       <span className="text-white/40 font-medium ml-1">({tutor.totalStudents} Students)</span>
                    </div>
                 </div>
                 <Heading level={1} className="text-5xl font-black !text-white md:text-7xl">
                   {tutor.firstName} {tutor.lastName}
                 </Heading>
                 <Body size="lg" className="font-medium !text-white/70 max-w-2xl text-2xl">
                   {tutor.specialty} at BSA Online
                 </Body>
               </div>

               <div className="flex flex-wrap gap-8 text-white/60">
                 <div className="flex items-center gap-3 font-medium text-lg">
                   <MapPin size={22} className="text-[var(--color-gold-500)]" /> Academic Center
                 </div>
                 <div className="flex items-center gap-3 font-medium text-lg">
                   <Briefcase size={22} className="text-[var(--color-gold-500)]" /> {tutor.totalCourses} Active Courses
                 </div>
               </div>

               <div className="flex flex-wrap gap-6 pt-6">
                <Button 
                  size="lg" 
                  className="h-16 rounded-2xl bg-[var(--color-gold-500)] px-12 font-black text-[var(--color-navy-900)] shadow-glow hover:bg-white border-none"
                  onClick={() => setIsMessageModalOpen(true)}
                >
                  <MessageSquare className="mr-3" size={20} /> Send Message
                </Button>
                <Button variant="outlined" size="lg" className="h-16 rounded-2xl border-white/20 px-12 text-white hover:bg-white/10 font-bold">
                  Follow Profile
                </Button>
             </div>
           </div>
          </div>
        </ContentSection>
      </section>

      {/* 2. Main Content Layout */}
      <ContentSection className="py-24 relative z-20">
        <div className="grid gap-12 lg:grid-cols-12">
           {/* Left Column: Bio & Experience */}
           <div className="lg:col-span-8 space-y-12">
              <Card padding="none" className="rounded-[3rem] border-none shadow-xl !bg-[var(--bg-surface)] overflow-hidden">
                 <div className="p-10 md:p-16">
                    <Heading level={3} className="mb-10 flex items-center gap-4 text-2xl font-black">
                       <Users size={32} className="text-[var(--color-gold-500)]" /> Instructor Biography
                    </Heading>
                    <Body size="lg" className="text-xl leading-relaxed text-[var(--text-secondary)] mb-12">
                      {tutor.bio}
                      <br /><br />
                      I believe in a student-centered approach to learning, focusing on practical applications and deep conceptual understanding. My curriculum is designed to challenge students while providing the support needed to achieve academic excellence.
                    </Body>
                    
                    <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-10 border-t border-[var(--border-subtle)] pt-12 dark:border-[var(--color-navy-800)]">
                       <div className="flex gap-5 items-center">
                          <div className="h-14 w-14 rounded-2xl bg-[var(--bg-secondary)] flex items-center justify-center text-[var(--color-navy-600)] shrink-0">
                             <Globe size={24} />
                          </div>
                          <div>
                             <Label className="font-black text-base block mb-1">Languages</Label>
                             <Caption muted className="text-sm dark:text-white/60">English, Arabic, French</Caption>
                          </div>
                       </div>
                       <div className="flex gap-5 items-center">
                          <div className="h-14 w-14 rounded-2xl bg-[var(--bg-secondary)] flex items-center justify-center text-[var(--color-gold-600)] shrink-0">
                             <Award size={24} />
                          </div>
                          <div>
                             <Label className="font-black text-base block mb-1">Certifications</Label>
                             <Caption muted className="text-sm dark:text-white/60">PhD in Advanced Systems, HEA Fellow</Caption>
                          </div>
                       </div>
                    </div>
                 </div>
              </Card>

              {/* Courses Grid */}
              <section className="space-y-8">
                 <div className="flex items-center justify-between">
                    <Heading level={3} className="flex items-center gap-4 text-2xl font-black">
                       <BookOpen size={28} className="text-[var(--color-navy-400)]" /> Courses by {tutor.lastName}
                    </Heading>
                    <Badge className="font-black uppercase tracking-widest text-[10px] text-[var(--color-navy-600)] bg-transparent border-none">View all courses →</Badge>
                 </div>
                 
                 <div className="grid gap-8 sm:grid-cols-2">
                    {coursesLoading ? (
                       [1, 2].map(i => <div key={i} className="h-80 rounded-[2.5rem] bg-[var(--bg-secondary)] animate-pulse" />)
                    ) : (
                       tutorCourses.map((course) => (
                          <Card key={course.id} padding="none" className="rounded-[2.5rem] border-none shadow-lg !bg-[var(--bg-surface)] overflow-hidden transition-all hover:scale-[1.02] hover:shadow-2xl">
                             <div className="h-48 overflow-hidden bg-[var(--bg-secondary)]">
                                <img src={course.thumbnailUrl || '/assets/branding/hero-marketing.png'} alt={course.title} className="h-full w-full object-cover" />
                             </div>
                             <div className="p-8">
                                <Badge className="mb-4 bg-[var(--color-navy-50)] text-[var(--color-navy-600)] font-black uppercase tracking-widest text-[9px] border-none px-3 py-1">{course.category}</Badge>
                                <Heading level={4} className="mb-4 text-xl font-black line-clamp-2">{course.title}</Heading>
                                <div className="flex items-center justify-between mt-6">
                                   <div className="font-black text-[var(--color-gold-600)] text-xl">
                                      {course.currency} {course.price}
                                   </div>
                                   <Button variant="ghost" size="sm" className="font-black !text-[var(--color-navy-600)] p-0">Detail <ArrowRight className="ml-1" size={14} /></Button>
                                </div>
                             </div>
                          </Card>
                       ))
                    )}
                 </div>
              </section>

              {/* Assessments Section */}
              <section className="space-y-12">
                 <div className="flex items-center justify-between">
                    <Heading level={3} className="flex items-center gap-4 text-2xl font-black">
                       <ClipboardCheck size={28} className="text-[var(--color-gold-500)]" /> Available Assessments
                    </Heading>
                    <Badge className="bg-[var(--color-navy-50)] text-[var(--color-navy-900)] font-black uppercase tracking-widest text-[10px] px-4 py-2 border-none">Proctor Enabled</Badge>
                 </div>
                 
                 <div className="grid gap-8">
                    {tests.length === 0 ? (
                       <Caption muted className="p-16 border-2 border-dashed border-[var(--border-subtle)] rounded-[3rem] text-center block text-lg font-medium">No public tests available for this instructor yet.</Caption>
                    ) : tests.map(test => (
                        <Card key={test.id} padding="none" className="group border-none shadow-xl overflow-hidden rounded-[3rem] !bg-[var(--bg-surface)] transition-all hover:scale-[1.01]">
                          <div className="flex flex-col sm:flex-row">
                             <div className="p-10 flex-1 md:p-14">
                                <div className="mb-6 flex items-center gap-4">
                                   <Badge className="px-0 font-black uppercase tracking-[0.2em] text-[10px] text-[var(--color-gold-600)] bg-transparent border-none">{test.category}</Badge>
                                   <div className="flex items-center gap-2 text-sm font-medium text-[var(--text-muted)]">
                                      <Clock size={16} /> {test.durationMinutes} mins
                                   </div>
                                </div>
                                <Heading level={4} className="mb-4 text-2xl font-black group-hover:text-[var(--color-gold-600)] transition-colors">{test.title}</Heading>
                                <Body size="md" muted className="leading-relaxed dark:text-white/60">Evaluation includes {test.totalQuestions} questions with automated scoring.</Body>
                             </div>
                             <div className="p-10 bg-[var(--bg-secondary)] dark:bg-white/5 flex flex-col justify-center items-center sm:items-end sm:border-l border-[var(--border-subtle)] dark:border-[var(--color-navy-800)] min-w-[240px]">
                                <Button size="lg" className="h-14 rounded-2xl px-12 font-black tracking-widest text-[10px] uppercase shadow-lg shadow-[var(--color-navy-900)]/10 border-none">START TEST</Button>
                                <Caption className="mt-4 text-[10px] font-black uppercase tracking-[0.2em] text-[var(--color-gold-700)]">Passing Score: {test.passingScore}%</Caption>
                             </div>
                          </div>
                       </Card>
                    ))}
                 </div>
              </section>
           </div>

           {/* Right Column: Sidebar */}
           <div className="lg:col-span-4 space-y-12">
              {/* Upcoming Live Stream Sidebar */}
              <Card padding="none" className="rounded-[3rem] border-none shadow-xl bg-[var(--color-navy-900)] text-white relative overflow-hidden">
                 <div className="p-10 md:p-14 relative z-10">
                    <div className="absolute top-0 right-0 h-32 w-32 bg-[var(--color-gold-400)]/5 blur-3xl rounded-full" />
                    <Heading level={3} className="mb-10 flex items-center gap-4 !text-white text-2xl font-black">
                       <Video size={32} className="text-[var(--color-gold-400)]" /> Upcoming Streams
                    </Heading>
                    
                    <div className="space-y-10">
                       {[
                         { title: 'Foundations of Modern Design', date: 'Oct 24, 2024', time: '14:00 GMT' },
                         { title: 'Interactive Sessions: Q&A', date: 'Oct 28, 2024', time: '10:00 GMT' }
                       ].map((session, i) => (
                         <div key={i} className="p-8 rounded-3xl bg-white/5 border border-white/5 group cursor-pointer hover:bg-white/10 transition-all hover:scale-[1.02]">
                            <Caption className="!text-[var(--color-gold-400)] font-black uppercase tracking-[0.2em] mb-3 block text-[10px]">{session.date} • {session.time}</Caption>
                            <Heading level={4} className="text-lg font-bold !text-white group-hover:underline mb-6 leading-tight">{session.title}</Heading>
                            <Button size="md" className="h-12 rounded-2xl font-black bg-white/10 border-none !text-white hover:!bg-white hover:!text-[var(--color-navy-900)] text-[10px] tracking-widest uppercase shadow-sm">Notify Me</Button>
                         </div>
                       ))}
                    </div>
                 </div>
              </Card>

              {/* Achievements/Social Reviews */}
              <Card padding="none" className="rounded-[3rem] border-none shadow-xl !bg-[var(--bg-surface)] overflow-hidden">
                 <div className="p-10 md:p-16">
                    <Heading level={3} className="mb-10 text-2xl font-black">Top Reviews</Heading>
                    <div className="space-y-10">
                       {[1, 2].map(i => (
                          <div key={i} className="pb-10 border-b border-[var(--border-subtle)] last:border-0 last:pb-0 dark:border-[var(--color-navy-800)] group">
                             <div className="flex gap-2 mb-4 group-hover:scale-105 transition-transform origin-left">
                                {[1, 2, 3, 4, 5].map(s => <Star key={s} size={16} className="fill-[var(--color-gold-400)] text-[var(--color-gold-400)] border-none" />)}
                             </div>
                             <Body size="base" className="italic mb-6 text-[var(--color-navy-800)] dark:text-[var(--color-neutral-100)] leading-relaxed">"Absolutely transformed my understanding of the subject. Best instructor on the platform by far."</Body>
                             <div className="flex items-center gap-2">
                                <div className="w-6 h-0.5 bg-[var(--color-gold-400)]" />
                                <Label className="text-sm font-black tracking-widest text-[var(--color-navy-950)] dark:text-white uppercase">{tutor.lastName} Student</Label>
                             </div>
                          </div>
                       ))}
                    </div>
                 </div>
              </Card>
           </div>
        </div>
      </ContentSection>

      {/* 3. Messaging Modal */}
      <Modal 
        isOpen={isMessageModalOpen} 
        onClose={() => setIsMessageModalOpen(false)}
        title={`Message ${tutor.firstName}`}
        size="md"
      >
        <div className="space-y-8 p-4">
           <div className="p-6 rounded-2xl bg-[var(--bg-secondary)] flex gap-4 items-center">
              <img src={tutor.avatar || '/assets/branding/tutors/avatar-placeholder.png'} alt="Tutor" className="h-16 w-16 rounded-2xl object-cover" />
              <div>
                 <Label className="font-black">{tutor.firstName} {tutor.lastName}</Label>
                 <Caption muted>Usually responds within 2 hours</Caption>
              </div>
           </div>
           
           <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                 <Label className="font-black text-xs uppercase tracking-widest text-muted">Full Name</Label>
                 <Input 
                   placeholder="Enter your name" 
                   value={formData.name} 
                   onChange={(e) => setFormData({...formData, name: e.target.value})}
                   className="h-14 rounded-xl border-none bg-[var(--bg-secondary)]"
                 />
              </div>
              <div className="space-y-2">
                 <Label className="font-black text-xs uppercase tracking-widest text-muted">Email Address</Label>
                 <Input 
                   placeholder="your@email.com" 
                   value={formData.email} 
                   onChange={(e) => setFormData({...formData, email: e.target.value})}
                   className="h-14 rounded-xl border-none bg-[var(--bg-secondary)]"
                 />
              </div>
           </div>
           
           <div className="space-y-2">
              <Label className="font-black text-xs uppercase tracking-widest text-muted">Subject</Label>
              <Input 
                placeholder="What is this regarding?" 
                value={formData.subject} 
                onChange={(e) => setFormData({...formData, subject: e.target.value})}
                className="h-14 rounded-xl border-none bg-[var(--bg-secondary)]"
              />
           </div>
           
           <div className="space-y-2">
              <Label className="font-black text-xs uppercase tracking-widest text-muted">Message Content</Label>
              <textarea 
                placeholder="Write your message here..."
                rows={6}
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full rounded-2xl border-none bg-[var(--bg-secondary)] p-6 text-sm outline-none focus:ring-2 focus:ring-[var(--color-gold-400)]"
              />
           </div>
           
           <Button 
            fullWidth 
            size="lg" 
            className="h-16 rounded-2xl font-black text-lg shadow-glow border-none"
            onClick={() => setIsMessageModalOpen(false)} // Mock success
           >
              Send Secure Message
           </Button>
        </div>
      </Modal>
    </div>
  );
}
