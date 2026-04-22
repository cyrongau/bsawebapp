'use client';

import { 
  Atom, 
  Dna, 
  TrendingUp, 
  Heart, 
  ArrowRight, 
  Globe, 
  Compass, 
  Scale, 
  BookOpen, 
  Library,
  Star,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { Heading, Body, Label, SectionLabel, Caption } from '@/components/ui/Typography';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ContentSection, BentoGrid } from '@/components/layout/layouts';
import Link from 'next/link';

/* ============================================
   Best Academy — Academic Pathways Portal
   Pinnacle Academic Design System
   ============================================ */

const PATHWAYS = [
  {
    id: 'eng',
    title: 'Engineering Pathway',
    icon: <Atom className="text-blue-500" size={32} />,
    color: 'blue',
    description: 'For students passionate about innovation, technology, and design, this pathway opens doors to careers in civil, mechanical, electrical, and aerospace engineering.',
    subjects: ['Pure Mathematics', 'Further Mathematics', 'Physics', 'Mechanics'],
    features: ['Laboratory Research', 'CAD Design Modules', 'Structural Theory'],
    bg: 'bg-blue-50/50 dark:bg-blue-950/20'
  },
  {
    id: 'med',
    title: 'Medicine Pathway',
    icon: <Dna className="text-emerald-500" size={32} />,
    color: 'emerald',
    description: 'Designed for aspiring doctors, pharmacists, dentists, and healthcare professionals. Students develop a strong foundation in the sciences, preparing them for medical school and health sciences programs worldwide.',
    subjects: ['Biology', 'Chemistry', 'Physics', 'Psychology'],
    features: ['Biochemical Analysis', 'Anatomical Foundations', 'Health Ethics'],
    bg: 'bg-emerald-50/50 dark:bg-emerald-950/20'
  },
  {
    id: 'bus',
    title: 'Business & Economics',
    icon: <TrendingUp className="text-amber-500" size={32} />,
    color: 'amber',
    description: 'Tailored for future entrepreneurs, corporate leaders, and finance experts, this pathway offers a global perspective on business strategy, markets, and economic systems.',
    subjects: ['Business Studies', 'Accounting', 'Economics', 'Statistics'],
    features: ['Market Analysis', 'Financial Modeling', 'Global Strategy'],
    bg: 'bg-amber-50/50 dark:bg-amber-950/20'
  },
  {
    id: 'isl',
    title: 'Islamic & Character Education',
    icon: <ShieldCheck className="text-[var(--color-gold-600)]" size={32} />,
    color: 'gold',
    description: 'Focusing on moral integrity, spiritual growth, and the foundational values of Islamic scholarship. This pathway bridges academic excellence with character development.',
    subjects: ['Islamic Jurisprudence', 'Character Development', 'Quranic Studies'],
    features: ['Ethical Leadership', 'Scriptural Analysis', 'Community Values'],
    bg: 'bg-[var(--color-gold-50)]/30 dark:bg-[var(--color-gold-950)]/10'
  }
];

import { InTakePromotionBanner } from '@/components/marketing/InTakePromotionBanner';

export default function AcademicPathwaysPage() {
  return (
    <div className="flex flex-col bg-[var(--bg-primary)] pb-24">
      {/* Header Section */}
      <header className="relative overflow-hidden bg-[var(--color-navy-950)] py-20 lg:py-32">
        <div className="absolute inset-x-0 top-0 h-full opacity-10" style={{ backgroundSize: '40px 40px', backgroundImage: 'linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)' }} />
        <div className="absolute top-0 right-0 -mr-24 -mt-24 h-96 w-96 rounded-full bg-[var(--color-gold-400)]/10 blur-3xl text-white" />
        
        <ContentSection className="relative z-10 text-center">
          <SectionLabel className="mb-6 inline-block !text-[var(--color-gold-400)]">THE BEST ACADEMY CURRICULUM</SectionLabel>
          <Heading level={1} display className="mb-6 !text-white leading-tight">
             Design Your <span className="text-[var(--color-gold-400)] italic">Academic</span> Destiny
          </Heading>
          <Body size="lg" className="mx-auto max-w-2xl !text-white/80">
            Our specialized A-Level pathways are engineered to provide the depth, rigor, and clarity required to enter the world's most competitive universities.
          </Body>
        </ContentSection>
      </header>

      {/* Pathways Grid */}
      <ContentSection className="-mt-16">
        <div className="grid gap-8 lg:grid-cols-2">
          {PATHWAYS.map((path) => (
            <Card 
              key={path.id} 
              padding="none" 
              className={`overflow-hidden border-none shadow-xl transition-all hover:-translate-y-2 ${path.bg}`}
            >
              <div className="flex flex-col md:flex-row h-full">
                {/* Visual Accent */}
                <div className={`w-full md:w-3 bg-gradient-to-b ${
                  path.id === 'eng' ? 'from-blue-500 to-blue-700' : 
                  path.id === 'med' ? 'from-emerald-500 to-emerald-700' :
                  path.id === 'bus' ? 'from-amber-500 to-amber-700' :
                  'from-[var(--color-gold-400)] to-[var(--color-gold-600)]'
                }`} />
                
                <div className="flex-1 p-8 lg:p-10">
                  <div className="mb-6 flex items-start justify-between">
                    <div className="rounded-2xl bg-white p-4 shadow-sm dark:bg-[var(--color-navy-900)]">
                      {path.icon}
                    </div>
                    <Badge variant="outline" className="opacity-60 text-[10px] tracking-widest font-black uppercase">Core Pathway</Badge>
                  </div>

                  <Heading level={2} className="mb-4">{path.title}</Heading>
                  <Body className="mb-8 leading-relaxed text-[var(--text-secondary)]">
                    {path.description}
                  </Body>

                  <div className="mb-8 grid gap-4 sm:grid-cols-2">
                    <div>
                      <Label className="mb-3 block text-xs uppercase tracking-widest text-[var(--text-muted)]">Core Subjects</Label>
                      <ul className="space-y-2">
                        {path.subjects.map((s) => (
                          <li key={s} className="flex items-center gap-2 text-sm font-bold">
                            <CheckCircle2 size={14} className="text-[var(--color-gold-600)]" />
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                       <Label className="mb-3 block text-xs uppercase tracking-widest text-[var(--text-muted)]">Program Faculty</Label>
                       <ul className="space-y-2">
                        {path.features.map((f) => (
                          <li key={f} className="flex items-center gap-2 text-xs font-semibold text-[var(--text-secondary)]">
                            <span className="h-1 w-1 rounded-full bg-[var(--text-muted)]" />
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-auto pt-6 border-t border-[var(--border-subtle)] dark:border-[var(--color-navy-800)] flex items-center justify-between">
                     <Link href="/admissions">
                        <Button variant="ghost" className="p-0 hover:bg-transparent text-[var(--color-navy-950)] dark:text-white font-black text-xs uppercase tracking-widest group">
                          Enquire Now <ArrowRight size={14} className="ml-2 transition-transform group-hover:translate-x-1" />
                        </Button>
                     </Link>
                     <Caption className="italic opacity-50 font-medium"> BSA-PATHWAY-2026</Caption>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </ContentSection>

      {/* Institutional Mission */}
      <ContentSection className="mt-24">
        <div className="rounded-3xl bg-[var(--color-navy-900)] p-12 lg:p-20 text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 h-full w-1/3 bg-gradient-to-l from-[var(--color-gold-400)]/5 to-transparent z-0" />
          <div className="relative z-10 max-w-2xl">
            <Heading level={2} className="mb-6 !text-white leading-tight">
              Beyond the <span className="text-[var(--color-gold-400)]">Curriculum</span>
            </Heading>
            <Body className="mb-10 !text-white/70 leading-relaxed">
              BSA's Academic Pathways are more than just a list of subjects. They are integrated journeys that combine traditional British A-Level rigor with character development, university counseling, and project-based learning.
            </Body>
            <div className="grid gap-6 sm:grid-cols-2">
               <div className="flex gap-4">
                  <Library className="text-[var(--color-gold-400)] shrink-0" size={24} />
                  <div>
                    <Heading level={4} className="!text-white mb-2">Resource Rich</Heading>
                    <Caption className="!text-white/50">Access to global libraries, lab equipment, and digital hubs.</Caption>
                  </div>
               </div>
               <div className="flex gap-4">
                  <BookOpen className="text-[var(--color-gold-400)] shrink-0" size={24} />
                  <div>
                    <Heading level={4} className="!text-white mb-2">LMS Integration</Heading>
                    <Caption className="!text-white/50">Core subjects are reinforced with our Digital Athenaeum content.</Caption>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </ContentSection>
      <InTakePromotionBanner />
    </div>
  );
}
