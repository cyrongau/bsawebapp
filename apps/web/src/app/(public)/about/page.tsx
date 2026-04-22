'use client';

import { 
  History, 
  Target, 
  Eye, 
  ShieldCheck, 
  Users, 
  BookOpen, 
  Globe, 
  ArrowRight,
  Sparkles,
  School
} from 'lucide-react';
import { Heading, Body, Label, Caption, SectionLabel } from '@/components/ui/Typography';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ContentSection } from '@/components/layout/layouts';

export default function AboutPage() {
  const values = [
    { title: 'Academic Rigor', desc: 'Upholding the highest standards of the British curriculum.', icon: <BookOpen size={24} /> },
    { title: 'Ethical Leadership', desc: 'Cultivating integrity and moral courage in every student.', icon: <ShieldCheck size={24} /> },
    { title: 'Global Citizenship', desc: 'Preparing learners for success in an interconnected world.', icon: <Globe size={24} /> },
  ];

  const management = [
    { name: 'Khalif Noor', role: 'Founder & Chairman', bio: 'A visionary education reformer with over 20 years of expertise in British curriculum standards.' },
    { name: 'Dr. Sarah Ahmed', role: 'Head of Academics', bio: 'Oxford alumna specializing in pedagogical innovation and student success strategies.' },
    { name: 'Arthur Sterling', role: 'Director of Operations', bio: 'Expert in institutional management and global educational infrastructure.' },
  ];

  return (
    <div className="flex flex-col animate-in fade-in duration-1000">
      {/* Hero Header */}
      <section className="relative h-[70vh] min-h-[600px] flex items-center justify-center overflow-hidden bg-[var(--color-navy-950)] text-white pt-20">
        <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1541339907198-e08756ebafe3?auto=format&fit=crop&q=80')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-navy-950)]/80 via-[var(--color-navy-950)]/40 to-[var(--color-navy-950)]" />
        
        <ContentSection className="relative z-10 text-center flex flex-col items-center">
           <Badge variant="gold" className="mb-8 px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest shadow-2xl animate-pulse">Founded on Excellence</Badge>
           <Heading level={1} display className="!text-white italic font-black mb-8 max-w-4xl leading-tight text-6xl md:text-7xl">
              Architecting the Future of Academic Leadership
           </Heading>
           <Body size="lg" className="!text-white/80 max-w-2xl mb-12 text-balance leading-relaxed">
              Best Academy is more than an institution; it is a prestigious pathway for ambitious learners to master the British curriculum and lead with integrity.
           </Body>
           <Button size="lg" className="h-16 px-12 rounded-2xl bg-[var(--color-gold-400)] text-[var(--color-navy-950)] font-black hover:bg-[var(--color-gold-500)] shadow-[0_20px_50px_rgba(234,179,8,0.3)] transition-all transform hover:scale-105">
              Join Our Legacy <ArrowRight size={20} className="ml-2" />
           </Button>
        </ContentSection>
      </section>

      {/* History & Origin */}
      <section className="py-24 bg-white dark:bg-[var(--color-navy-950)]">
         <ContentSection>
            <div className="grid lg:grid-cols-2 gap-20 items-center">
               <div className="relative group">
                  <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl bg-[var(--color-navy-900)]">
                     <img src="https://images.unsplash.com/photo-1523050853064-8bf190e29202?auto=format&fit=crop&q=80" className="object-cover h-full w-full opacity-90 group-hover:scale-105 transition-transform duration-700" alt="Institutional Heritage" />
                  </div>
                  <div className="absolute -bottom-10 -right-10 h-64 w-64 bg-[var(--color-gold-400)] rounded-[2rem] p-10 flex flex-col justify-end shadow-2xl hidden md:flex">
                     <Heading level={1} className="!text-white !text-6xl font-black !mb-0">20+</Heading>
                     <Label className="text-white font-black uppercase tracking-widest text-xs">Years of Innovation</Label>
                  </div>
               </div>
               <div className="space-y-8">
                  <div>
                     <SectionLabel className="mb-3">Our Origins</SectionLabel>
                     <Heading level={2} className="italic font-black">A Visionary Foundation</Heading>
                  </div>
                  <Body className="leading-relaxed text-balance italic opacity-80">
                     Founded by Khalif Noor, Best Academy emerged from a singular objective: to bridge the gap between regional potential and global academic standards. Noor, a dedicated reformer, envisioned a sanctuary where the rigor of British A-Levels integrates seamlessly with local values.
                  </Body>
                  <Body className="leading-relaxed text-[var(--text-muted)]">
                     Today, we stand as a beacon of pedagogical excellence, empowering students to secure placements at the world's most elite universities through a balanced focus on scholarship and character.
                  </Body>
                  <div className="flex gap-4 pt-4">
                     <Card variant="flat" padding="md" className="flex-1 bg-[var(--bg-surface-secondary)]/50 border-none">
                        <History size={20} className="text-[var(--color-gold-600)] mb-2" />
                        <Label className="text-xs font-black block">Founded</Label>
                        <Caption className="!text-[10px]">Strategic Evolution since early 2000s</Caption>
                     </Card>
                     <Card variant="flat" padding="md" className="flex-1 bg-[var(--bg-surface-secondary)]/50 border-none">
                        <Users size={20} className="text-[var(--color-navy-400)] mb-2" />
                        <Label className="text-xs font-black block">Global Network</Label>
                        <Caption className="!text-[10px]">Alumni in Top 10 Universities</Caption>
                     </Card>
                  </div>
               </div>
            </div>
         </ContentSection>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-[var(--color-navy-950)] text-white overflow-hidden relative">
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[800px] w-[800px] bg-gold-400/5 blur-[120px] rounded-full" />
         <ContentSection className="relative z-10">
            <div className="grid md:grid-cols-2 gap-10">
               <Card padding="lg" className="bg-white/5 border-white/10 backdrop-blur-md rounded-[2.5rem] group hover:bg-white/10 transition-all duration-500">
                  <div className="h-16 w-16 bg-[var(--color-gold-400)] text-[var(--color-navy-950)] rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                     <Target size={32} strokeWidth={2.5} />
                  </div>
                  <SectionLabel className="!text-[var(--color-gold-400)] mb-4">THE MISSION</SectionLabel>
                  <Heading level={2} className="!text-white font-black mb-6">Empowering Ethical Intellectuals</Heading>
                  <Body className="!text-white/70 leading-relaxed text-lg italic">
                     "To provide a world-class educational environment that fosters intellectual curiosity, encourages critical thinking, and prepares students for leadership in a global society."
                  </Body>
               </Card>

               <Card padding="lg" className="bg-white/5 border-white/10 backdrop-blur-md rounded-[2.5rem] group hover:bg-white/10 transition-all duration-500">
                  <div className="h-16 w-16 bg-white text-[var(--color-navy-950)] rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                     <Eye size={32} strokeWidth={2.5} />
                  </div>
                  <SectionLabel className="!text-white mb-4 opacity-40">THE VISION</SectionLabel>
                  <Heading level={2} className="!text-white font-black mb-6">The Global gold Standard</Heading>
                  <Body className="!text-white/70 leading-relaxed text-lg italic">
                     "To be recognized globally as the premier institution for British A-Level education, where heritage and innovation converge to create the leaders of tomorrow."
                  </Body>
               </Card>
            </div>
         </ContentSection>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-[var(--bg-app)]">
         <ContentSection>
            <div className="text-center max-w-2xl mx-auto mb-16">
               <SectionLabel className="mb-3">OUR ETHOS</SectionLabel>
               <Heading level={2} className="italic font-black">Coordinating Human Excellence</Heading>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
               {values.map((v, i) => (
                  <Card key={i} padding="lg" className="border-none shadow-sm text-center flex flex-col items-center bg-white dark:bg-[var(--color-navy-900)] hover:-translate-y-2 transition-all duration-500">
                     <div className="h-16 w-16 bg-[var(--bg-surface-secondary)]/50 text-[var(--color-gold-600)] rounded-2xl flex items-center justify-center mb-6">
                        {v.icon}
                     </div>
                     <Heading level={3} className="mb-4 !text-lg">{v.title}</Heading>
                     <Body size="sm" muted className="italic">{v.desc}</Body>
                  </Card>
               ))}
            </div>
         </ContentSection>
      </section>

      {/* Leadership Board */}
      <section className="py-24 bg-white dark:bg-[var(--color-navy-950)]">
         <ContentSection>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
               <div>
                  <SectionLabel className="mb-3">ADMINISTRATIVE COUNSEL</SectionLabel>
                  <Heading level={2} className="italic font-black">Management Board</Heading>
               </div>
               <Button variant="outline" className="h-12 px-6 rounded-xl border-dashed">Faculty Directory</Button>
            </div>
            <div className="grid md:grid-cols-3 gap-10">
               {management.map((m, i) => (
                  <div key={i} className="group cursor-pointer">
                     <div className="aspect-[3/4] rounded-[2rem] overflow-hidden mb-6 relative shadow-lg">
                        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-navy-950)] via-transparent to-transparent opacity-0 group-hover:opacity-80 transition-opacity duration-500" />
                        <div className="h-full w-full bg-[var(--bg-surface-secondary)] flex items-center justify-center">
                           <Users size={64} className="text-[var(--color-navy-200)] group-hover:scale-110 transition-transform duration-700" />
                        </div>
                        <div className="absolute bottom-6 left-6 right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                           <Body className="!text-white !text-xs leading-relaxed line-clamp-3">{m.bio}</Body>
                        </div>
                     </div>
                     <Heading level={4} className="!text-base font-black mb-1 group-hover:text-[var(--color-gold-600)] transition-colors">{m.name}</Heading>
                     <Caption className="!text-[10px] font-black uppercase tracking-widest text-[var(--color-gold-600)]">{m.role}</Caption>
                  </div>
               ))}
            </div>
         </ContentSection>
      </section>

      {/* Admission CTA */}
      <section className="py-20 bg-[var(--color-gold-400)] text-[var(--color-navy-950)] text-center relative overflow-hidden">
         <div className="absolute top-0 left-0 h-full w-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
         <ContentSection className="relative z-10">
            <School size={48} className="mx-auto mb-6 opacity-40" />
            <Heading level={1} className="font-black italic mb-4">Start Your Academic Journey Today</Heading>
            <Body className="mb-10 max-w-xl mx-auto font-bold opacity-80">Our admissions for the upcoming academic year are now open. Secure your place at Best Academy and architect your future.</Body>
            <div className="flex flex-wrap justify-center gap-4">
               <Button size="lg" className="h-16 px-12 rounded-2xl bg-[var(--color-navy-950)] text-white hover:bg-[var(--color-navy-900)] shadow-2xl transition-all">
                  Apply Online
               </Button>
               <Button size="lg" variant="outline" className="h-16 px-12 rounded-2xl border-2 border-[var(--color-navy-950)] text-[var(--color-navy-950)] font-black hover:bg-[var(--color-navy-950)] hover:text-white transition-all">
                  Request Prospectus
               </Button>
            </div>
         </ContentSection>
      </section>
    </div>
  );
}
