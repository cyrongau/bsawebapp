'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, BookOpen, GraduationCap, Users, Globe } from 'lucide-react';
import { Heading, Body, Caption } from '@/components/ui/Typography';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

/* ============================================
   Best Academy — Hero Slider Component
   Pinnacle Academic Design System
   ============================================ */

const SLIDES = [
  {
    id: '01',
    eyebrow: 'A-LEVEL ADMISSIONS 2026 NOW OPEN',
    title: {
      primary: 'World-Class',
      secondary: 'Standards',
      highlight: 'Potential'
    },
    description: 'Unlock your global potential with the most prestigious British curriculum academy in the region. Pursue excellence in a secure, state-of-the-art environment.',
    image: '/images/hero/hero-inf.png',
    icon: <GraduationCap size={20} />,
    primaryCta: { label: 'Apply for Admissions', href: '/admissions' },
    secondaryCta: { label: 'Academic Pathways', href: '/academic-pathways' },
  },
  {
    id: '02',
    eyebrow: 'FACULTY OF EXCELLENCE',
    title: {
      primary: 'Expert',
      secondary: 'Mentorship',
      highlight: 'Scholars'
    },
    description: 'Learn from world-class subject-matter experts dedicated to nurturing deep academic focus and leadership in the next generation of global citizens.',
    image: '/images/hero/hero-learn.png',
    icon: <Users size={20} />,
    primaryCta: { label: 'Meet the Faculty', href: '/admissions' },
    secondaryCta: { label: 'Academic Pathways', href: '/academic-pathways' },
  },
  {
    id: '03',
    eyebrow: 'VIBRANT STUDENT LIFE',
    title: {
      primary: 'Social',
      secondary: 'Leadership',
      highlight: 'Community'
    },
    description: 'Join a community of scholars where collaboration, social awareness, and personal growth are as vital as academic performance.',
    image: '/images/hero/hero-social.png',
    icon: <Users size={20} />,
    primaryCta: { label: 'Join the Community', href: '/register' },
    secondaryCta: { label: 'Student Portals', href: '/dashboard' },
  },
  {
    id: '04',
    eyebrow: 'DIGITAL ATHENAEUM',
    title: {
      primary: 'Online',
      secondary: 'Learning',
      highlight: 'LMSHub'
    },
    description: 'Access premium A-Level courses and interactive marketplace modules from anywhere in the world. Learning without borders.',
    image: '/images/hero/hero-lms.png',
    icon: <Globe size={20} />,
    primaryCta: { label: 'Browse Courses', href: '/courses' },
    secondaryCta: { label: 'Marketplace Login', href: '/login' },
  }
];

export function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const nextSlide = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
      setIsTransitioning(false);
    }, 500);
  }, [isTransitioning]);

  const prevSlide = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
      setIsTransitioning(false);
    }, 500);
  }, [isTransitioning]);

  useEffect(() => {
    const timer = setInterval(nextSlide, 8000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const slide = SLIDES[current];

  return (
    <section className="relative flex min-h-[650px] w-full flex-col justify-center overflow-hidden bg-[var(--color-navy-950)] px-4 py-20 lg:min-h-[750px] lg:px-6">
      {/* Background Layer */}
      {SLIDES.map((s, idx) => (
        <div
          key={s.id}
          className={`absolute inset-0 z-0 transition-opacity duration-1000 ease-in-out ${
            idx === current ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {/* Overlay System */}
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-navy-950)]/90 via-[var(--color-navy-900)]/60 to-transparent z-10" />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[var(--color-navy-950)] to-transparent z-10" />
          
          <div 
            className="h-full w-full bg-cover bg-center bg-no-repeat transition-transform duration-[12000ms] ease-linear"
            style={{ 
              backgroundImage: `url("${s.image}")`,
              transform: idx === current ? 'scale(1.15)' : 'scale(1)'
            }} 
          />
        </div>
      ))}

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 z-10 opacity-[0.03]" style={{ backgroundSize: '40px 40px', backgroundImage: 'linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)' }} />

      {/* Content Container */}
      <div className="relative z-20 mx-auto w-full max-w-7xl">
        <div className={`transition-all duration-700 ease-out translate-y-0 opacity-100 ${isTransitioning ? 'opacity-0 translate-y-4' : ''}`}>
          <Badge variant="gold" className="mb-6 border border-[var(--color-gold-400)]/50 !bg-[var(--color-gold-400)]/10 !text-[var(--color-gold-400)] backdrop-blur-sm animate-pulse-slow">
            <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[var(--color-gold-400)]" />
            {slide.eyebrow}
          </Badge>
          
          <Heading level={1} display className="mb-6 max-w-3xl !text-white leading-[1.05] md:text-6xl lg:text-7xl">
            {slide.title.primary}<br />
            {slide.title.secondary} <span className="text-[var(--color-gold-400)] italic">{slide.title.highlight}</span>
          </Heading>
          
          <Body size="lg" className="mb-12 max-w-xl !text-white/90 leading-relaxed">
            {slide.description}
          </Body>
          
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link href={slide.primaryCta.href}>
              <Button size="lg" className="min-w-[220px] justify-between border-transparent bg-[var(--color-gold-400)] text-[var(--color-navy-950)] hover:bg-[var(--color-gold-500)] shadow-xl shadow-gold-500/10" iconRight={<ArrowRight size={18} />}>
                {slide.primaryCta.label}
              </Button>
            </Link>
            <Link href={slide.secondaryCta.href}>
              <Button size="lg" className="min-w-[180px] justify-center border border-white/20 bg-white/5 text-white backdrop-blur-md hover:bg-white/10">
                {slide.secondaryCta.label}
              </Button>
            </Link>
          </div>
        </div>

        {/* Slider Navigation & Progress */}
        <div className="mt-20 flex items-center gap-8">
          <div className="flex items-baseline gap-2">
            <span className="font-heading text-4xl font-black text-white italic">{slide.id}</span>
            <span className="text-sm font-black tracking-widest text-white/30 truncate uppercase">/ {SLIDES.length.toString().padStart(2, '0')}</span>
          </div>

          <div className="flex gap-3">
            <button 
              onClick={prevSlide}
              disabled={isTransitioning}
              aria-label="Previous Slide" 
              className="group flex h-12 w-12 items-center justify-center rounded-full border border-white/10 text-white transition-all hover:bg-white hover:text-[var(--color-navy-950)] disabled:opacity-50"
            >
              <ArrowLeft size={20} className="transition-transform group-hover:-translate-x-1" />
            </button>
            <button 
              onClick={nextSlide}
              disabled={isTransitioning}
              aria-label="Next Slide" 
              className="group flex h-12 w-12 items-center justify-center rounded-full border border-white/10 text-white transition-all hover:bg-white hover:text-[var(--color-navy-950)] disabled:opacity-50"
            >
              <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          <div className="hidden h-px flex-1 bg-white/10 md:block">
            <div 
              className="h-full bg-[var(--color-gold-400)] transition-all duration-300 ease-linear shadow-[0_0_10px_rgba(234,179,8,0.5)]"
              style={{ width: `${((current + 1) / SLIDES.length) * 100}%` }}
            />
          </div>

          <div className="hidden md:flex flex-col gap-1 pr-4">
             <Caption className="!text-[var(--color-gold-400)] uppercase font-black tracking-widest">Next Up</Caption>
             <Caption size="xs" className="!text-white/40 truncate w-32 italic">
               {SLIDES[(current + 1) % SLIDES.length].eyebrow}
             </Caption>
          </div>
        </div>
      </div>
    </section>
  );
}
