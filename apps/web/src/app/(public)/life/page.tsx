'use client';

import { 
  Trophy, 
  Music, 
  Palette, 
  Zap, 
  Clock, 
  School, 
  Coffee,
  Heart,
  Grid,
  Maximize2,
  Dribbble,
  Code,
  Users
} from 'lucide-react';
import { Heading, Body, Label, Caption, SectionLabel } from '@/components/ui/Typography';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ContentSection } from '@/components/layout/layouts';

export default function LifeAtBsaPage() {
  const activities = [
    { title: 'The Debate Society', icon: <Zap size={24} />, desc: 'Sharpening critical thought and rhetorical excellence.' },
    { title: 'Innovation Lab', icon: <Code size={24} />, desc: 'Bridging technology and practical engineering solutions.' },
    { title: 'Creative Arts Board', icon: <Palette size={24} />, desc: 'Exploring aesthetic expression in modern humanities.' },
    { title: 'Elite Sports Council', icon: <Trophy size={24} />, desc: 'Building resilience and teamwork through athletic discipline.' },
  ];

  const galleryItems = [
    { url: 'https://images.unsplash.com/photo-1541339907198-e08756ebafe3?auto=format&fit=crop&q=80', cat: 'Infrastructure' },
    { url: 'https://images.unsplash.com/photo-1523050853064-8bf190e29202?auto=format&fit=crop&q=80', cat: 'Library' },
    { url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80', cat: 'Science Lab' },
    { url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80', cat: 'Tech Hub' },
    { url: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80', cat: 'Sports' },
    { url: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80', cat: 'Graduation' },
  ];

  return (
    <div className="flex flex-col animate-in fade-in duration-1000 pb-20">
      {/* Dynamic Header */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center bg-[var(--color-navy-950)] text-white overflow-hidden">
         <div className="absolute inset-0 opacity-30 bg-[url('https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80')] bg-cover bg-center grayscale" />
         <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-navy-950)] to-transparent" />
         <ContentSection className="relative z-10 text-center">
            <Badge variant="gold" className="mb-4">Beyond the Classroom</Badge>
            <Heading level={1} display className="!text-white font-black italic mb-4 leading-tight">Elite Student Experience</Heading>
            <Body className="!text-white/70 max-w-xl mx-auto">Explore the vibrant institutional ecosystem of Best Academy, where academic rigor meets character development and physical discipline.</Body>
         </ContentSection>
      </section>

      {/* Routine & Lifestyle */}
      <section className="py-24 bg-white dark:bg-[var(--color-navy-950)]">
         <ContentSection>
            <div className="flex flex-col lg:flex-row items-center gap-20">
               <div className="lg:w-1/2 space-y-8">
                  <div>
                     <SectionLabel className="mb-3">DAILY TRAJECTORY</SectionLabel>
                     <Heading level={2} className="italic font-black leading-tight">The Institutional Pulse</Heading>
                  </div>
                  <Body className="leading-relaxed opacity-80">Life at Best Academy is meticulously coordinated to maximize pedagogical potential and personal wellbeing. Our daily structure balances intense A-Level sessions with mindfulness and restorative windows.</Body>
                  
                  <div className="space-y-4">
                     {[
                        { time: '08:00', event: 'Coordination & Assembly', icon: <Users size={18} /> },
                        { time: '08:30', event: 'Pedagogical Session I', icon: <School size={18} /> },
                        { time: '11:00', event: 'Reflective Break & Refreshment', icon: <Coffee size={18} /> },
                        { time: '14:00', event: 'Extracurricular Modules', icon: <Heart size={18} /> },
                     ].map((item, i) => (
                        <div key={i} className="flex items-center gap-6 p-4 rounded-2xl bg-[var(--bg-surface-secondary)]/30 border border-transparent hover:border-[var(--color-gold-400)] transition-all group">
                           <Label className="text-[var(--color-gold-600)] font-black w-14 shrink-0">{item.time}</Label>
                           <div className="h-2 w-2 rounded-full bg-[var(--border-subtle)] group-hover:bg-[var(--color-gold-400)]" />
                           <div className="flex items-center gap-3 text-sm font-bold opacity-80 group-hover:opacity-100 transition-opacity">
                              {item.icon} {item.event}
                           </div>
                        </div>
                     ))}
                  </div>
               </div>
               <div className="lg:w-1/2 relative">
                  <div className="aspect-square bg-[var(--bg-surface-secondary)] rounded-[3rem] overflow-hidden relative shadow-2xl">
                     <img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80" className="object-cover h-full w-full" alt="Students Daily Life" />
                     <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-navy-950)]/40 to-transparent" />
                  </div>
                  <Card variant="navy" padding="lg" className="absolute -bottom-10 -left-10 w-64 border-none shadow-2xl hidden md:block rounded-2xl">
                     <Heading level={3} className="!text-white !text-2xl font-black mb-1">08 Hr</Heading>
                     <Label className="text-white/50 uppercase tracking-widest text-[10px] font-black">Average Engagement Window</Label>
                  </Card>
               </div>
            </div>
         </ContentSection>
      </section>

      {/* Extracurricular Activities */}
      <section className="py-24 bg-[var(--bg-surface-secondary)]/20 border-y border-[var(--border-subtle)]/50">
         <ContentSection>
            <div className="text-center mb-16">
               <SectionLabel className="mb-3">DIVERSITY OF EXPERIENCE</SectionLabel>
               <Heading level={2} className="italic font-black">Extracurricular Infrastructure</Heading>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
               {activities.map((act, i) => (
                  <Card key={i} padding="lg" className="border-none shadow-sm dark:bg-[var(--color-navy-900)] text-center flex flex-col items-center hover:-translate-y-2 transition-all duration-500">
                     <div className="h-14 w-14 bg-[var(--color-gold-50)] text-[var(--color-gold-600)] rounded-xl flex items-center justify-center mb-6">
                        {act.icon}
                     </div>
                     <Heading level={4} className="mb-4 !text-sm font-black">{act.title}</Heading>
                     <Body size="xs" muted className="italic">{act.desc}</Body>
                  </Card>
               ))}
            </div>
         </ContentSection>
      </section>

      {/* Institutional Infrastructure */}
      <section className="py-24 bg-white dark:bg-[var(--color-navy-950)]">
         <ContentSection>
            <div className="grid lg:grid-cols-2 gap-20 items-center">
               <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                     <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-lg"><img src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80" className="object-cover h-full w-full" /></div>
                     <div className="aspect-square rounded-3xl overflow-hidden shadow-lg"><img src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80" className="object-cover h-full w-full" /></div>
                  </div>
                  <div className="space-y-4 pt-12">
                     <div className="aspect-square rounded-3xl overflow-hidden shadow-lg"><img src="https://images.unsplash.com/photo-1523050853064-8bf190e29202?auto=format&fit=crop&q=80" className="object-cover h-full w-full" /></div>
                     <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-lg"><img src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80" className="object-cover h-full w-full" /></div>
                  </div>
               </div>
               <div className="space-y-8">
                  <div>
                     <SectionLabel className="mb-3">THE ACADEMIC CAMPUS</SectionLabel>
                     <Heading level={2} className="italic font-black">Modern Educational Framework</Heading>
                  </div>
                  <Body className="leading-relaxed opacity-70">Best Academy provides a state-of-the-art environment designed to stimulate focus and foster collaborative research. From high-spec laboratories to expansive digital archives, our infrastructure is a cornerstone of the student experience.</Body>
                  <ul className="grid gap-6">
                     <li className="flex gap-4 items-start">
                        <div className="h-6 w-6 mt-1 flex items-center justify-center rounded-full bg-[var(--color-gold-400)]/10 text-[var(--color-gold-600)]"><Zap size={14} /></div>
                        <div>
                           <Label className="text-xs font-black block mb-1">High-Spec Science Labs</Label>
                           <Caption className="!text-[10px]">Equipped for Advanced Physics, Chemistry, and Biology research.</Caption>
                        </div>
                     </li>
                     <li className="flex gap-4 items-start">
                        <div className="h-6 w-6 mt-1 flex items-center justify-center rounded-full bg-[var(--color-gold-400)]/10 text-[var(--color-gold-600)]"><Zap size={14} /></div>
                        <div>
                           <Label className="text-xs font-black block mb-1">Digital Innovation Hub</Label>
                           <Caption className="!text-[10px]">High-speed infrastructure for technology-driven learning paths.</Caption>
                        </div>
                     </li>
                  </ul>
               </div>
            </div>
         </ContentSection>
      </section>

      {/* Institutional Gallery Section */}
      <section className="py-24 bg-[var(--bg-surface-secondary)]/10">
         <ContentSection>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
               <div>
                  <SectionLabel className="mb-3">VISUAL ARCHIVE</SectionLabel>
                  <Heading level={2} className="italic font-black">Institutional Gallery</Heading>
               </div>
               <div className="flex gap-2">
                  <Button variant="ghost" className="h-10 font-black text-[10px] uppercase tracking-widest bg-white dark:bg-[var(--color-navy-900)] shadow-sm">All</Button>
                  <Button variant="ghost" className="h-10 font-black text-[10px] uppercase tracking-widest opacity-40 hover:opacity-100">Events</Button>
                  <Button variant="ghost" className="h-10 font-black text-[10px] uppercase tracking-widest opacity-40 hover:opacity-100">Campus</Button>
               </div>
            </div>

            <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8">
               {galleryItems.map((item, i) => (
                  <div key={i} className="relative group overflow-hidden rounded-[2rem] shadow-sm cursor-pointer break-inside-avoid">
                     <img src={item.url} className="w-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Gallery Item" />
                     <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-navy-950)]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                     <div className="absolute bottom-6 left-6 right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                        <Badge variant="gold" className="mb-2 text-[8px]">{item.cat}</Badge>
                        <div className="flex items-center justify-between">
                           <Label className="text-white text-xs font-black">Life at Best Academy</Label>
                           <Maximize2 size={16} className="text-white/60" />
                        </div>
                     </div>
                  </div>
               ))}
            </div>

            <div className="mt-16 text-center">
               <Button className="h-14 px-10 rounded-2xl bg-[var(--color-navy-950)] text-white hover:bg-[var(--color-navy-900)] shadow-xl shadow-navy-950/20">
                  Load Institutional Archive
               </Button>
            </div>
         </ContentSection>
      </section>
    </div>
  );
}
