'use client';

import Image from 'next/image';
import { ArrowRight, BookOpen, Star, FlaskConical, Users, Presentation, Search, Laptop, Globe, TrendingUp, MonitorPlay, Sparkles, Clock, Maximize2, Grid } from 'lucide-react';
import { Heading, Body, SectionLabel, Caption, Label } from '@/components/ui/Typography';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ContentSection, BentoGrid, SplitPanel } from '@/components/layout/layouts';
import { IconButton } from '@/components/ui/IconButton';

import { HeroSlider } from './_components/HeroSlider';

export default function LandingPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section (Dynamic Slider) */}
      <HeroSlider />

      {/* Features Section */}
      <section className="bg-[var(--bg-surface)] px-4 py-20">
        <ContentSection>
          <div className="grid gap-8 md:grid-cols-3">
            <Card padding="lg" className="border-none shadow-sm dark:shadow-none bg-transparent">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-navy-900)] text-[var(--color-gold-400)]">
                <BookOpen size={24} />
              </div>
              <Heading level={3} className="mb-4">British Curriculum Excellence</Heading>
              <Body size="sm" muted>
                Rigorous A-Level programs recognized by elite global universities, delivered with an uncompromising commitment to standards.
              </Body>
            </Card>
            <Card padding="lg" className="border-none shadow-sm dark:shadow-none bg-transparent">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-navy-900)] text-[var(--color-gold-400)]">
                <Star size={24} />
              </div>
              <Heading level={3} className="mb-4">Expert Faculty</Heading>
              <Body size="sm" muted>
                Learn from world-class educators and subject-matter experts dedicated to mentoring the next generation of global citizens.
              </Body>
            </Card>
            <Card padding="lg" className="border-none shadow-sm dark:shadow-none bg-transparent">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-navy-900)] text-[var(--color-gold-400)]">
                <Laptop size={24} />
              </div>
              <Heading level={3} className="mb-4">Modern Facilities</Heading>
              <Body size="sm" muted>
                State-of-the-art laboratories, digital hubs, and collaborative spaces designed to inspire creativity and deep focus.
              </Body>
            </Card>
          </div>
        </ContentSection>
      </section>

      {/* Academic Pathways */}
      <section className="bg-[var(--bg-primary)] px-4 py-24">
        <ContentSection>
          <div className="mb-12">
            <SectionLabel className="mb-3 block">THE CURRICULUM</SectionLabel>
            <Heading level={2} display>Academic Pathways</Heading>
          </div>

          <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-4">
            {/* Sciences */}
            <div className="group relative col-span-1 min-h-[320px] overflow-hidden rounded-[var(--radius-sm)] bg-[var(--color-navy-900)] p-8 md:col-span-2 lg:col-span-2">
              <div className="absolute inset-0 opacity-40 bg-gradient-to-t from-black/80 to-transparent z-10" />
              <div className="relative z-20 flex h-full flex-col justify-end">
                <Heading level={2} className="mb-3 !text-white group-hover:text-[var(--color-gold-400)] transition-colors">Sciences</Heading>
                <Body size="sm" className="mb-6 !text-white/80 max-w-sm">
                  Biology, Chemistry, Physics, and Mathematics for the innovators of tomorrow.
                </Body>
                <div>
                  <Badge variant="neutral" className="!bg-white/20 !text-white border-none backdrop-blur-sm">STEM FOCUS</Badge>
                </div>
              </div>
            </div>

            {/* Humanities */}
            <Card className="col-span-1 min-h-[320px] flex flex-col justify-center bg-[var(--bg-surface)] hover:shadow-[var(--shadow-md)] transition-shadow">
               <BookOpen size={32} className="mb-6 text-[var(--color-navy-800)] dark:text-[var(--color-gold-400)]" />
               <Heading level={3} className="mb-3">Humanities</Heading>
               <Body size="sm" muted className="mb-8">
                 English Literature, History, and Sociology exploring the human experience.
               </Body>
               <div className="mt-auto flex items-center text-sm font-semibold text-[var(--color-gold-600)] dark:text-[var(--color-gold-400)] hover:underline cursor-pointer">
                 View Subjects <ArrowRight size={16} className="ml-2" />
               </div>
            </Card>

            {/* Business */}
            <div className="col-span-1 min-h-[320px] flex flex-col rounded-[var(--radius-sm)] bg-[var(--color-gold-400)] p-8 text-[var(--color-navy-950)] hover:-translate-y-1 transition-transform cursor-pointer">
              <Heading level={3} className="mb-3 !text-[var(--color-navy-950)]">Business</Heading>
              <Body size="sm" className="mb-auto !text-[var(--color-navy-800)]">
                Economics and Business Studies for future global leaders and entrepreneurs.
              </Body>
              <div className="flex h-12 w-full mt-6 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--color-navy-950)]/20 hover:bg-[var(--color-navy-950)]/5 transition-colors">
                 <TrendingUp size={24} />
              </div>
            </div>

             {/* Global Perspectives */}
             <div className="col-span-1 md:col-span-2 lg:col-span-3 min-h-[200px] flex flex-col justify-center px-8">
               <Heading level={3} className="mb-3">Global Perspectives</Heading>
               <Body size="sm" muted className="max-w-xl mb-6">
                 Our signature program bridging academic rigor with real-world problem solving and ethical leadership.
               </Body>
               <div className="font-semibold underline underline-offset-4 text-[var(--text-primary)] cursor-pointer">
                 Download Prospectus
               </div>
             </div>
          </div>
        </ContentSection>
      </section>

      {/* Featured LMS Courses (Slider) */}
      <section className="bg-[var(--bg-surface)] px-4 py-24 border-t border-[var(--border-subtle)] dark:border-[var(--color-navy-800)]">
        <ContentSection>
          <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <SectionLabel className="mb-3 block">DIGITAL ATHENAEUM</SectionLabel>
              <Heading level={2} display>Featured Courses</Heading>
            </div>
            <Button variant="outlined" iconRight={<ArrowRight size={16} />}>
              Browse LMS Marketplace
            </Button>
          </div>

          {/* Grid container: 6 courses total (2 rows of 3 columns max) */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[ 
              { title: 'A-Level Mathematics', code: 'AL-MTH', category: 'Sciences', icon: <BookOpen size={24} /> },
              { title: 'A-Level Physics', code: 'AL-PHY', category: 'Sciences', icon: <FlaskConical size={24} /> },
              { title: 'Advanced Economics', code: 'AL-ECN', category: 'Business', icon: <TrendingUp size={24} /> },
              { title: 'Global Perspectives', code: 'AL-GLB', category: 'Humanities', icon: <Globe size={24} /> },
              { title: 'A-Level Chemistry', code: 'AL-CHM', category: 'Sciences', icon: <FlaskConical size={24} /> },
              { title: 'English Literature', code: 'AL-ENG', category: 'Humanities', icon: <BookOpen size={24} /> },
            ].map((course, i) => (
              <div key={i} className="col-span-1">
                <Card hoverable className="flex h-full flex-col">
                  <div className="mb-6 flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-navy-50)] text-[var(--color-navy-800)] dark:bg-[var(--color-navy-800)] dark:text-[var(--color-gold-400)]">
                      {course.icon}
                    </div>
                    <Badge variant={course.category === 'Sciences' ? 'navy' : course.category === 'Business' ? 'gold' : 'brown'}>
                      {course.code}
                    </Badge>
                  </div>
                  
                  <Heading level={3} className="mb-8 font-semibold leading-tight line-clamp-1">{course.title}</Heading>
                  
                  <div className="grid grid-cols-2 gap-4 border-t border-[var(--border-subtle)] pt-4 dark:border-[var(--color-navy-700)]">
                    <div className="flex items-center gap-2">
                      <Clock size={16} className="text-[var(--text-muted)] shrink-0" />
                      <Caption>24 Weeks</Caption>
                    </div>
                    <div className="flex items-center gap-2">
                      <Presentation size={16} className="text-[var(--text-muted)] shrink-0" />
                      <Caption>48 Sessions</Caption>
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </ContentSection>
      </section>

      {/* Admissions Timeline */}
      <section className="bg-[var(--color-navy-950)] px-4 py-24 text-white">
        <ContentSection>
          <div className="grid gap-16 lg:grid-cols-2">
            <div>
              <SectionLabel className="mb-4 block !text-[var(--color-gold-400)]">ADMISSIONS</SectionLabel>
              <Heading level={2} display className="mb-6 !text-white">
                Your Journey Starts Here
              </Heading>
              <Body size="lg" className="mb-10 max-w-md !text-white/80">
                We look for ambition, curiosity, and the drive to excel. Our selection process is holistic and rigorous.
              </Body>
              <Button size="lg" className="bg-[var(--color-gold-400)] text-[var(--color-navy-950)] hover:bg-[var(--color-gold-500)]">
                Start Online Application
              </Button>
            </div>
            
            <div className="space-y-12">
              <div className="flex gap-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-navy-800)] font-heading text-lg font-bold">01</div>
                <div>
                  <Heading level={4} className="mb-2 !text-white">Online Inquiry</Heading>
                  <Body size="sm" className="!text-white/70">Submit your initial details through our portal. Our admissions officers will reach out within 48 hours for a preliminary consultation.</Body>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-navy-800)] font-heading text-lg font-bold">02</div>
                <div>
                  <Heading level={4} className="mb-2 !text-white">Entrance Examination</Heading>
                  <Body size="sm" className="!text-white/70">Candidates sit for our assessment tests in Mathematics and English Proficiency to ensure academic readiness for the A-Level curriculum.</Body>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-navy-800)] font-heading text-lg font-bold">03</div>
                <div>
                  <Heading level={4} className="mb-2 !text-white">The Academic Interview</Heading>
                  <Body size="sm" className="!text-white/70">A face-to-face or digital interview with our Head of Studies to discuss your aspirations and academic goals.</Body>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-navy-800)] font-heading text-lg font-bold">04</div>
                <div>
                  <Heading level={4} className="mb-2 !text-white">Offer & Enrollment</Heading>
                  <Body size="sm" className="!text-white/70">Successful candidates receive a formal offer. Secure your place by completing the enrollment paperwork and deposit.</Body>
                </div>
              </div>
            </div>
          </div>
        </ContentSection>
      </section>

      {/* Institutional Gallery Quick View */}
      <section className="bg-[var(--bg-app)] px-4 py-24">
        <ContentSection>
          <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
               <SectionLabel className="mb-3 block">VISUAL CHRONICLES</SectionLabel>
               <Heading level={2} display>Life at Best Academy</Heading>
            </div>
            <Button variant="ghost" className="gap-2 font-black text-xs uppercase tracking-widest hover:text-[var(--color-gold-600)]" onClick={() => window.location.href = '/life'}>
               Explore Full Archive <Grid size={16} />
            </Button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
             {[
               { url: 'https://images.unsplash.com/photo-1541339907198-e08756ebafe3?auto=format&fit=crop&q=80', label: 'Infrastructure', span: 'lg:col-span-2 lg:row-span-2' },
               { url: 'https://images.unsplash.com/photo-1523050853064-8bf190e29202?auto=format&fit=crop&q=80', label: 'Student Life', span: '' },
               { url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80', label: 'Laboratories', span: '' },
               { url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80', label: 'Campus Culture', span: 'lg:col-span-2' },
             ].map((item, i) => (
                <div key={i} className={`relative group overflow-hidden rounded-3xl shadow-lg cursor-pointer ${item.span}`}>
                   <img src={item.url} className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700 aspect-square lg:aspect-auto" />
                   <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-[var(--color-navy-950)]/90 via-[var(--color-navy-950)]/40 to-transparent translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                      <Caption className="!text-[var(--color-gold-400)] font-black mb-1 uppercase tracking-widest">{item.label}</Caption>
                      <div className="flex items-center justify-between">
                         <Label className="!text-white text-xs font-black">BSA Institutional Archive</Label>
                         <Maximize2 size={16} className="text-white/60" />
                      </div>
                   </div>
                </div>
             ))}
          </div>
        </ContentSection>
      </section>
    </div>
  );
}
