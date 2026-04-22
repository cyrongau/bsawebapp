'use client';

import { 
  Rocket, 
  CheckCircle2, 
  Clock, 
  FileText, 
  Heart, 
  Download, 
  ArrowRight,
  ShieldCheck,
  Star,
  Info
} from 'lucide-react';
import { Heading, Body, Label, Caption } from '@/components/ui/Typography';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ContentSection } from '@/components/layout/layouts';
import Link from 'next/link';

interface DurationOption {
  label: string;
  subLabel: string;
  badge: string;
}

interface InTakePromotionBannerProps {
  intakeYear?: string;
  requirements?: string[];
  durations?: DurationOption[];
  imageUrl?: string;
}

const DEFAULT_REQUIREMENTS = [
  'Completion of secondary education (IGCSE or equivalent)',
  'Minimum of 5 subjects passed at grade C or above',
  'B or above in relevant subjects for chosen pathway',
  'Successful performance in entrance assessment',
  'Interview with academic staff'
];

const DEFAULT_DURATIONS: DurationOption[] = [
  { label: '2-Year Program', subLabel: 'Standard A-Level duration', badge: 'Full Curriculum' },
  { label: '18-month', subLabel: 'Accelerated option', badge: 'Intensive Study' },
  { label: '12-month', subLabel: 'Fast-track for resits', badge: 'Focused Revision' },
];

export function InTakePromotionBanner({
  intakeYear = '2026',
  requirements = DEFAULT_REQUIREMENTS,
  durations = DEFAULT_DURATIONS,
  imageUrl = '/images/marketing/admissions-student.png'
}: InTakePromotionBannerProps) {
  return (
    <ContentSection className="py-24 bg-[var(--bg-primary)]">
       {/* Global Heading & Rocket Icon */}
       <div className="text-center mb-16">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--bg-surface-secondary)] text-[var(--color-navy-900)] dark:text-[var(--color-gold-400)] mb-6 shadow-sm">
             <Rocket size={32} />
          </div>
          <Heading level={2} className="mb-4">Begin Your Journey at Best Academy</Heading>
          <Body className="mx-auto max-w-2xl text-[var(--text-secondary)]">
             Our admissions are now open for {intakeYear} A-Level Programs. We welcome students who are eager to thrive academically and grow personally.
          </Body>
       </div>

       <div className="grid gap-8 lg:grid-cols-2">
          {/* Left Column: Requirements & Durations */}
          <div className="space-y-8">
             {/* Entry Requirements */}
             <Card variant="flat" padding="lg" className="border-none bg-[var(--bg-surface-secondary)]/50">
                <Heading level={3} className="mb-6">Entry Requirements</Heading>
                <ul className="space-y-4">
                   {requirements.map((req, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                         <CheckCircle2 size={18} className="text-[var(--color-gold-600)] shrink-0 mt-0.5" />
                         <span className="text-sm font-medium text-[var(--text-secondary)]">{req}</span>
                      </li>
                   ))}
                </ul>
             </Card>

             {/* Duration Options */}
             <section className="space-y-6">
                <Heading level={3}>Study Duration Options</Heading>
                <div className="grid gap-4 sm:grid-cols-3">
                   {durations.map((dur, idx) => (
                      <Card key={idx} padding="md" className="text-center hover:border-[var(--color-gold-400)] transition-all cursor-default">
                         <Label className="mb-2 block text-xs font-black">{dur.label}</Label>
                         <p className="text-[10px] text-[var(--text-muted)] mb-3 leading-tight">{dur.subLabel}</p>
                         <Badge variant="outline" className="text-[8px] tracking-wide uppercase font-bold">{dur.badge}</Badge>
                      </Card>
                   ))}
                </div>
             </section>
          </div>

          {/* Right Column: Hero Image Card */}
          <Card padding="none" className="relative h-full min-h-[500px] overflow-hidden group shadow-2xl border-none">
             <img 
               src={imageUrl} 
               alt="Best Academy Admissions" 
               className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" 
             />
             {/* Overlay Gradient */}
             <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-navy-950)] via-[var(--color-navy-900)]/40 to-transparent" />
             
             {/* Content Overlay */}
             <div className="absolute inset-0 flex flex-col items-center justify-end p-12 text-center text-white">
                <Heading level={2} className="!text-white mb-2 leading-tight">Form 1 (Year-9) To A-Level</Heading>
                <span className="mb-8 font-black uppercase tracking-[0.3em] text-[var(--color-gold-400)] text-xs">Admissions Now Open</span>
                
                <Link href="/admissions">
                   <Button variant="outline" className="rounded-full border-2 border-white px-10 py-6 text-white hover:bg-white hover:text-[var(--color-navy-950)] transition-all">
                      Apply for Admission
                   </Button>
                </Link>
             </div>
          </Card>
       </div>

       {/* Bottom Integrated Modules */}
       <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <Card padding="lg" className="flex flex-col sm:flex-row gap-8 items-start bg-[var(--bg-surface-secondary)]/30 border-none transition-all hover:bg-[var(--bg-surface-secondary)]/50">
             <div className="flex-1">
                <Heading level={3} className="mb-4">Scholarships & Financial Aid</Heading>
                <Body size="sm" className="mb-8 leading-relaxed">
                   We offer merit-based scholarships and need-based financial aid to ensure access to quality education for all qualified students.
                </Body>
                <Button variant="navy" size="sm" className="gap-2 rounded-full shadow-md">
                   Learn more about financial support options <ArrowRight size={16} />
                </Button>
             </div>
          </Card>

          <Card padding="lg" className="bg-[var(--bg-app)] border-none">
             <Heading level={3} className="mb-4">Program Guide</Heading>
             <Body size="sm" className="mb-8 leading-relaxed">
                Download our comprehensive program guide to learn more about our curriculum, faculty, and student life.
             </Body>
             <Button variant="primary" size="sm" className="gap-2 rounded-full font-bold px-10">
                <Download size={18} /> Download Program Guide (PDF)
             </Button>
          </Card>
       </div>
    </ContentSection>
  );
}
