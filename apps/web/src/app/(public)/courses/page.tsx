'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  BookOpen, 
  Presentation, 
  GraduationCap, 
  CheckCircle2, 
  Star,
  Zap,
  Flame,
  ArrowRight,
  ShieldCheck,
  Video,
  FileText,
  Users,
  Award,
  Globe,
  ArrowUpRight,
  Clock,
  Play,
  Settings,
  Rocket,
  UserCheck,
  MessageSquare,
  Quote,
  Share2,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { Heading, Body, Label, Caption } from '@/components/ui/Typography';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ContentSection } from '@/components/layout/layouts';
import { useCourses, useTutors } from '@/hooks/useLms';
import { useRouter } from 'next/navigation';

export default function CoursesLandingPage() {
  const router = useRouter();
  const { data: coursesData, isLoading: coursesLoading } = useCourses({ take: 12 });
  const { data: tutorsData, isLoading: tutorsLoading } = useTutors();
  
  const [timeLeft, setTimeLeft] = useState({ days: 187, minutes: 49, hours: 22, seconds: 18 });
  const [activeTutorIndex, setActiveTutorIndex] = useState(0);
  const [isHoveringTutors, setIsHoveringTutors] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        return prev; // Static mock for now
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Automated Slider Implementation
  useEffect(() => {
    if (!tutorsData || isHoveringTutors) return;
    
    const interval = setInterval(() => {
      setActiveTutorIndex((prev) => (prev + 1) % tutorsData.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, [tutorsData, isHoveringTutors]);

  const nextTutor = () => {
    if (!tutorsData) return;
    setActiveTutorIndex((prev) => (prev + 1) % tutorsData.length);
  };
  
  const prevTutor = () => {
    if (!tutorsData) return;
    setActiveTutorIndex((prev) => (prev - 1 + tutorsData.length) % tutorsData.length);
  };

  const handleTutorClick = (e: React.MouseEvent, tutorId: string) => {
    e.preventDefault();
    const isLoggedIn = document.cookie.includes('bsa-session=true');
    if (!isLoggedIn) {
      router.push(`/login?callbackUrl=/tutors/${tutorId}`);
    } else {
      router.push(`/tutors/${tutorId}`);
    }
  };

  return (
    <div className="flex flex-col bg-[var(--bg-primary)]">
      {/* 1. HERO SECTION OVERHAUL */}
      <section className="relative min-h-[90vh] overflow-hidden bg-[var(--color-navy-950)] text-white">
        {/* Background Overlay & Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/assets/branding/hero-background.png" 
            alt="BSA LMS Environment" 
            className="h-full w-full object-cover opacity-40 mix-blend-overlay"
          />
          {/* Square Grid Overlay */}
          <div className="absolute inset-0 opacity-[0.07]" 
            style={{ 
              backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
              backgroundSize: '40px 40px'
            }} 
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-navy-950)] via-[var(--color-navy-950)]/80 to-transparent" />
        </div>

        {/* Decorative Glow */}
        <div className="absolute top-0 right-0 -tr-1/4 h-[600px] w-[600px] rounded-full bg-[var(--color-gold-400)]/5 blur-[150px]" />
        
        <ContentSection className="relative z-10 flex h-full min-h-[90vh] flex-col justify-center py-24">
          <div className="max-w-4xl animate-in fade-in slide-in-from-left-8 duration-1000">
            <Badge variant="gold" className="mb-8 p-0 px-6 py-2 text-xs font-black uppercase tracking-[0.3em] shadow-glow border-none bg-[var(--color-gold-400)] text-[var(--color-navy-950)]">
              Institutional Excellence 
            </Badge>
            <Heading level={1} className="mb-8 text-6xl font-black leading-[1.1] text-white lg:text-8xl">
               <span className="text-white">Begin studying and attend</span> <span className="text-[var(--color-gold-400)] italic">chosen courses</span> <span className="text-white">with the top instructors</span>
            </Heading>
            <Body size="lg" className="mb-12 max-w-2xl text-xl leading-relaxed text-white/70">
              Improve your skills for a better future and start focusing on learning new things from selected classes available at BSA LMS from the world's best mentors.
            </Body>
            <div className="flex flex-wrap gap-6">
              <Link href="/courses/e-learning">
                <Button size="lg" className="h-16 rounded-2xl px-10 text-lg font-black shadow-glow hover:scale-105 transition-transform">
                  Explore Courses <ArrowRight className="ml-3" size={22} />
                </Button>
              </Link>
              <Button variant="outlined" size="lg" className="h-16 rounded-2xl border-white/20 px-10 text-lg font-bold text-white hover:bg-white/10">
                How it works
              </Button>
            </div>
            
            {/* Stats Breakdown */}
            <div className="mt-20 grid grid-cols-2 gap-12 border-t border-white/10 pt-16 md:grid-cols-4">
              {[
                { label: 'Success Stories', value: '10K+' },
                { label: 'Expert Mentors', value: '168+' },
                { label: 'Total Courses', value: '24K+' },
                { label: 'Worldwide Students', value: '500+' }
              ].map((stat, i) => (
                <div key={i} className="group cursor-default">
                  <Heading level={3} className="text-4xl !text-white group-hover:!text-[var(--color-gold-400)] transition-colors">{stat.value}</Heading>
                  <Caption className="!text-white/50 uppercase tracking-[0.2em] font-black mt-3 block">{stat.label}</Caption>
                </div>
              ))}
            </div>
          </div>
        </ContentSection>
      </section>

      {/* 2. PROMO BANNER SECTION */}
      <ContentSection className="py-24">
         <div className="relative overflow-hidden rounded-[3rem] bg-[var(--color-navy-700)] shadow-2xl">
            <div className="absolute top-0 right-0 h-full w-1/2 overflow-hidden hidden lg:block">
               <img src="/assets/branding/deal-promo.png" alt="Promo Graphic" className="h-full w-full object-cover" />
            </div>
            
            <div className="relative z-10 grid gap-12 p-12 lg:grid-cols-2 lg:p-24">
               <div>
                  <Heading level={2} className="mb-8 text-5xl font-black !text-white leading-[1.2]">Deal Of The Year!<br/><span className="text-[var(--color-gold-400)]">50% Off Everything</span></Heading>
                  <Body className="mb-12 text-xl !text-white/80 leading-relaxed">Enjoy a hefty 50% discount on all courses for a limited time. This Opportunity comes once in a year.</Body>
                  
                  <div className="flex gap-8 mb-12">
                     {[
                        { val: timeLeft.days, label: 'Days' },
                        { val: timeLeft.hours, label: 'Hours' },
                        { val: timeLeft.minutes, label: 'Minutes' },
                        { val: timeLeft.seconds, label: 'Seconds' }
                     ].map((item, i) => (
                        <div key={i} className="text-center group">
                           <div className="text-5xl font-black !text-white group-hover:text-[var(--color-gold-400)] transition-colors">{item.val}</div>
                           <Caption className="!text-white/40 uppercase font-black text-[10px] tracking-[0.2em] mt-2 block">{item.label}</Caption>
                        </div>
                     ))}
                  </div>
                  
                  <Button 
                    size="lg" 
                    className="!bg-white !text-[var(--color-navy-950)] hover:!bg-[var(--color-gold-400)] px-16 h-16 font-black rounded-2xl shadow-xl transition-all hover:scale-105"
                  >
                     GRAB THE DEAL!
                  </Button>
               </div>
            </div>
         </div>
      </ContentSection>

      {/* 3. OUR PROCESS SECTION */}
      <ContentSection className="py-24">
         <div className="grid gap-16 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5">
               <Badge className="mb-6 bg-[var(--color-navy-100)] text-[var(--color-navy-700)] px-4 py-1.5 font-black uppercase tracking-widest text-[10px]">
                  <Settings size={14} className="mr-2" /> Our Process
               </Badge>
               <Heading level={2} className="mb-6 text-5xl font-black">Join The Largest eLearning Site</Heading>
               <Body muted className="text-lg">Our courses are built with keeping all levels of users in mind. Learn from industry experts and open up a whole new series of possibilities.</Body>
            </div>
            
            <div className="lg:col-span-7 grid gap-8 md:grid-cols-2">
               <Card padding="none" className="rounded-[3rem] border-none shadow-[var(--shadow-lg)] transition-all hover:-translate-y-2 group overflow-hidden !bg-[var(--bg-surface)] dark:ring-1 dark:ring-white/10">
                  <div className="p-10 md:p-14">
                    <div className="mb-8 h-20 w-20 rounded-3xl bg-[var(--color-navy-50)] text-[var(--color-navy-600)] flex items-center justify-center group-hover:bg-[var(--color-navy-600)] group-hover:text-white transition-all duration-500 dark:bg-white/5 dark:text-[var(--color-gold-400)]">
                       <Users size={36} />
                    </div>
                    <Heading level={3} className="mb-6 text-2xl font-black">Become a Trainer</Heading>
                    <Body muted className="mb-10 text-lg leading-relaxed dark:text-white/70">Teach what you're passionate about. Reach out to thousands of students worldwide with all the resources we offer here.</Body>
                    <Button variant="ghost" className="p-0 font-black text-[var(--color-navy-600)] flex items-center gap-3 text-lg hover:gap-5 transition-all dark:text-[var(--color-gold-400)]">Start Teaching <ChevronRight size={20} /></Button>
                  </div>
               </Card>
               
               <Card padding="none" className="rounded-[3rem] border-none !bg-[var(--bg-surface-secondary)] shadow-[var(--shadow-lg)] transition-all hover:-translate-y-2 group overflow-hidden dark:ring-1 dark:ring-white/10">
                  <div className="p-10 md:p-14">
                    <div className="mb-8 h-20 w-20 rounded-3xl bg-white text-[var(--color-gold-600)] flex items-center justify-center group-hover:bg-[var(--color-gold-400)] group-hover:text-[var(--color-navy-950)] transition-all duration-500 shadow-sm dark:bg-[var(--color-gold-400)] dark:text-[var(--color-navy-950)]">
                       <Rocket size={36} />
                    </div>
                    <Heading level={3} className="mb-6 text-2xl font-black">Team Training Session</Heading>
                    <Body muted className="mb-10 text-lg leading-relaxed dark:text-white/70">Join our team of 100,000+ teachers who regularly train new community trainers on how to become an expert teacher.</Body>
                    <Button className="font-black h-16 rounded-2xl px-10 text-lg bg-[var(--color-navy-900)] hover:bg-[var(--color-navy-950)] dark:bg-[var(--color-gold-400)] dark:text-[var(--color-navy-950)] dark:hover:bg-white">Start Training</Button>
                  </div>
               </Card>
            </div>
         </div>
      </ContentSection>

      {/* 4. COURSE INSTRUCTORS SLIDER */}
      <section className="bg-[var(--bg-secondary)] py-24 dark:bg-[var(--color-navy-950)]">
         <ContentSection>
            <div className="mb-16 flex flex-col items-center text-center">
               <Badge className="mb-4 bg-white dark:bg-white/5 px-4 py-1.5 font-black tracking-widest uppercase text-[10px] text-[var(--color-navy-600)] shadow-sm">
                  <UserCheck size={14} className="mr-2" /> Instructors
               </Badge>
               <Heading level={2} className="text-5xl font-black">Course Instructors</Heading>
            </div>
            
            <div 
               className="relative group/slider"
               onMouseEnter={() => setIsHoveringTutors(true)}
               onMouseLeave={() => setIsHoveringTutors(false)}
            >
               {/* Navigation Controls */}
               <div className="absolute top-1/2 -left-4 z-10 -translate-y-1/2 opacity-0 group-hover/slider:opacity-100 transition-opacity duration-300 md:-left-8">
                  <button 
                     onClick={prevTutor}
                     className="h-14 w-14 rounded-full bg-white shadow-2xl flex items-center justify-center text-[var(--color-navy-800)] hover:bg-[var(--color-gold-400)] transition-all"
                  >
                     <ChevronLeft size={24} />
                  </button>
               </div>
               <div className="absolute top-1/2 -right-4 z-10 -translate-y-1/2 opacity-0 group-hover/slider:opacity-100 transition-opacity duration-300 md:-right-8">
                  <button 
                     onClick={nextTutor}
                     className="h-14 w-14 rounded-full bg-white shadow-2xl flex items-center justify-center text-[var(--color-navy-800)] hover:bg-[var(--color-gold-400)] transition-all"
                  >
                     <ChevronRight size={24} />
                  </button>
               </div>

               <div className="overflow-hidden py-4">
                  <div 
                    className="flex gap-8 transition-transform duration-700 ease-out"
                    style={{ transform: `translateX(calc(-${activeTutorIndex * (300 + 32)}px))` }}
                  >
                     {tutorsLoading ? (
                        Array(4).fill(0).map((_, i) => <div key={i} className="min-w-[300px] h-[400px] animate-pulse rounded-3xl bg-[var(--bg-surface-secondary)]" />)
                     ) : tutorsData?.map((tutor) => (
                        <div key={tutor.id} onClick={(e) => handleTutorClick(e, tutor.id)} className="min-w-[300px] cursor-pointer group/tutor flex flex-col items-center">
                           <Card padding="none" className="overflow-hidden rounded-[2.5rem] mb-8 relative aspect-[3/4] w-full border-none shadow-xl transition-all hover:-translate-y-4 shadow-navy-900/10 dark:bg-[var(--color-navy-900)]">
                              <img src={tutor.avatar} alt={tutor.firstName} className="h-full w-full object-cover grayscale group-hover/tutor:grayscale-0 transition-all duration-1000 scale-100 group-hover/tutor:scale-110" />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover/tutor:opacity-100 transition-opacity duration-500" />
                              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-4 opacity-0 group-hover/tutor:opacity-100 transition-all duration-500 translate-y-6 group-hover/tutor:translate-y-0">
                                 <div className="h-10 w-10 rounded-xl bg-white/10 backdrop-blur-xl flex items-center justify-center text-white hover:bg-[var(--color-gold-400)] hover:text-navy-900 transition-all"><Share2 size={18} /></div>
                                 <div className="h-10 w-10 rounded-xl bg-white/10 backdrop-blur-xl flex items-center justify-center text-white hover:bg-[var(--color-gold-400)] hover:text-navy-900 transition-all"><Globe size={18} /></div>
                                 <div className="h-10 w-10 rounded-xl bg-white/10 backdrop-blur-xl flex items-center justify-center text-white hover:bg-[var(--color-gold-400)] hover:text-navy-900 transition-all"><MessageSquare size={18} /></div>
                              </div>
                           </Card>
                           <Heading level={4} className="mb-2 text-2xl font-black group-hover/tutor:text-[var(--color-navy-600)] transition-colors dark:group-hover/tutor:text-[var(--color-gold-400)]">{tutor.firstName} {tutor.lastName}</Heading>
                           <Caption className="font-black uppercase tracking-[0.2em] text-[10px] text-[var(--text-muted)]">{tutor.specialty}</Caption>
                        </div>
                     ))}
                  </div>
               </div>

               {/* Indicator Dots */}
               <div className="mt-12 flex justify-center gap-3">
                  {tutorsData?.map((_, i) => (
                     <button 
                        key={i}
                        onClick={() => setActiveTutorIndex(i)}
                        className={`h-2 rounded-full transition-all duration-300 ${activeTutorIndex === i ? 'w-12 bg-[var(--color-gold-400)] shadow-glow' : 'w-2 bg-[var(--border-subtle)] hover:bg-[var(--text-muted)]'}`}
                     />
                  ))}
               </div>
            </div>
         </ContentSection>
      </section>

      {/* 5. WHY CHOOSE SECTION (Refined Padding) */}
      <ContentSection className="py-24">
        <div className="mb-20 flex flex-col items-center text-center">
          <Heading level={2} className="mb-6 text-5xl font-black">Why should choose BSA Online?</Heading>
          <Body muted className="max-w-2xl text-lg">
            Explore selected class courses from our category that make it easier for you to learn new things with Edusmart to grow and develop for a better future.
          </Body>
        </div>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
           {[
              { icon: <Video />, title: 'Live Classes', color: 'indigo', desc: 'Real-time interactive sessions with tutors using high-fidelity video and collaborative tools.' },
              { icon: <Users />, title: 'Expert Mentors', color: 'gold', desc: 'Access a network of verified private tutors and Best Academy faculty for specialized guidance.' },
              { icon: <FileText />, title: 'Smart Assessments', color: 'orange', desc: 'Interactive assignments and automated tests to track and certify your academic progress.' },
              { icon: <Award />, title: 'Global Certification', color: 'green', desc: 'Receive industry-recognized certificates upon successful completion of your academic pathways.' },
              { icon: <Globe />, title: 'Hybrid Learning', color: 'purple', desc: 'Blend of self-paced digital modules and live mentorship available anywhere, anytime.' },
              { icon: <Zap />, title: 'Instant Feedback', color: 'blue', desc: 'Direct communication channels with tutors for quick resolution of queries and assignments.' },
           ].map((feature, i) => (
             <Card 
               key={i} 
               padding="xl" // Increased padding for visual breathing room
               className="group border-none !bg-[var(--bg-surface)] p-10 transition-all hover:-translate-y-2 hover:shadow-[var(--shadow-2xl)] rounded-[2.5rem]"
             >
                <div className={`mb-8 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--bg-secondary)] text-[var(--color-navy-600)] transition-all group-hover:scale-110`}>
                   {React.cloneElement(feature.icon as React.ReactElement, { size: 28 })}
                </div>
                <Heading level={3} className="mb-4 text-2xl font-black">{feature.title}</Heading>
                <Body muted className="text-base leading-relaxed dark:text-white/70">{feature.desc}</Body>
             </Card>
           ))}
        </div>
      </ContentSection>

      {/* 6. TESTIMONIALS SECTION */}
      <section className="bg-[var(--bg-secondary)] py-24 dark:bg-[var(--color-navy-950)]">
         <ContentSection>
            <div className="mb-16 flex flex-col items-center text-center">
               <Badge className="mb-4 px-4 py-1 font-black tracking-widest text-[var(--color-navy-600)] border-none bg-white shadow-sm">Testimonials</Badge>
               <Heading level={2} className="text-5xl font-black">What Clients Are Saying</Heading>
            </div>
            
             <div className="grid gap-8 md:grid-cols-3">
               {[1, 2, 3].map(i => (
                  <Card key={i} padding="none" className="rounded-[3rem] border-none shadow-sm relative group !bg-[var(--bg-surface)] overflow-hidden">
                     <div className="p-10 md:p-14 relative z-10">
                        <Quote size={64} className="absolute top-10 right-10 text-[var(--color-navy-50)] group-hover:text-[var(--color-gold-400)] group-hover:opacity-10 transition-all -z-0 dark:text-white/5" />
                        <div className="flex gap-1.5 mb-8">
                           {[1, 2, 3, 4, 5].map(star => <Star key={star} size={16} className="fill-[var(--color-gold-400)] text-[var(--color-gold-400)]" />)}
                        </div>
                        <Body className="mb-10 text-xl font-medium italic leading-relaxed text-[var(--color-navy-800)] dark:text-white/80">"Nam libero tempore, cum soluta nobis est eligio nihil quo minus id quod maxime facere est omnis dolor, autem et aut aut rerum ut et sint et non, consequatur aut perferendis doloribus asperiores repellat."</Body>
                        <div className="flex items-center gap-5 border-t border-[var(--border-subtle)] pt-8 dark:border-white/10">
                           <div className="h-14 w-14 rounded-2xl bg-[var(--bg-secondary)] overflow-hidden ring-4 ring-white dark:ring-[var(--color-navy-900)] shadow-md">
                              <img src={`https://i.pravatar.cc/100?u=${i}`} alt="User" />
                           </div>
                           <div>
                              <Label className="font-black text-base text-[var(--color-navy-950)] dark:text-white">Jane Cooper</Label>
                              <Caption muted className="font-bold uppercase tracking-widest text-[10px] dark:text-white/50">Digital Marketing Student</Caption>
                           </div>
                        </div>
                     </div>
                  </Card>
               ))}
            </div>
         </ContentSection>
      </section>

      {/* 7. FINAL CTA */}
      <section className="bg-[var(--color-navy-950)] py-24 text-white">
         <ContentSection className="text-center relative overflow-hidden rounded-[4rem] px-12 py-20 bg-[var(--color-navy-800)]">
            <div className="absolute top-0 right-0 h-40 w-40 bg-[var(--color-gold-400)]/10 blur-[100px]" />
            <Heading level={2} className="mb-8 text-5xl font-black text-white">Ready to master your future?</Heading>
            <Body className="mb-12 text-white/70 max-w-2xl mx-auto text-xl">
               Join thousands of students who have already transformed their academic journey with Best Academy's premier LMS center.
            </Body>
            <div className="flex flex-wrap justify-center gap-6">
               <Link href="/admissions">
                  <Button size="lg" className="bg-[var(--color-gold-400)] text-[var(--color-navy-950)] hover:bg-[var(--color-gold-500)] h-16 rounded-2xl px-12 text-lg font-black transition-all hover:scale-105">
                     REGISTER NOW
                  </Button>
               </Link>
               <Link href="/courses/e-learning">
                  <Button size="lg" variant="outlined" className="h-16 rounded-2xl border-white/30 text-white hover:bg-white/10 px-12 text-lg font-bold">
                     EXPLORE CURRICULUM
                  </Button>
               </Link>
            </div>
         </ContentSection>
      </section>
    </div>
  );
}
