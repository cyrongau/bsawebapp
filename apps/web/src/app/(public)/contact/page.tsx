'use client';

import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send, 
  ArrowRight,
  Headphones,
  School,
  ExternalLink
} from 'lucide-react';
import { Heading, Body, Label, Caption, SectionLabel } from '@/components/ui/Typography';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ContentSection } from '@/components/layout/layouts';

export default function ContactUsPage() {
  return (
    <div className="flex flex-col animate-in fade-in duration-1000 pb-20">
      {/* Premium Header */}
      <section className="relative py-24 bg-[var(--color-navy-950)] text-white overflow-hidden">
         <div className="absolute top-0 right-0 h-[600px] w-[600px] bg-gold-400/5 blur-[100px] rounded-full translate-x-1/2 -translate-y-1/2" />
         <ContentSection className="relative z-10 text-center">
            <Badge variant="gold" className="mb-6 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-2xl">Connect with Excellence</Badge>
            <Heading level={1} display className="!text-white italic font-black mb-6 max-w-4xl mx-auto leading-tight">
               Get in Touch with Best Academy
            </Heading>
            <Body size="lg" className="!text-white/70 max-w-2xl mx-auto">
               We're here to answer your questions, guide your admissions journey, and support your educational goals.
            </Body>
         </ContentSection>
      </section>

      {/* Main Contact Grid */}
      <section className="py-24 bg-white dark:bg-[var(--color-navy-950)]">
         <ContentSection>
            <div className="grid lg:grid-cols-12 gap-16">
               {/* Contact Form Area */}
               <div className="lg:col-span-7">
                  <Card padding="lg" className="border-none shadow-2xl rounded-[2.5rem] bg-white dark:bg-[var(--color-navy-900)] p-10">
                     <div className="mb-10">
                        <SectionLabel className="mb-3">SEND US A MESSAGE</SectionLabel>
                        <Heading level={3} className="font-black italic">Institutional Inquiry Portal</Heading>
                     </div>

                     <form className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                           <div className="space-y-2">
                              <Label className="text-xs font-black uppercase tracking-widest opacity-40">First Name</Label>
                              <input type="text" placeholder="John" className="w-full h-14 rounded-2xl bg-[var(--bg-surface-secondary)]/50 border-none px-6 text-sm outline-none focus:ring-2 focus:ring-[var(--color-gold-400)] transition-all" />
                           </div>
                           <div className="space-y-2">
                              <Label className="text-xs font-black uppercase tracking-widest opacity-40">Last Name</Label>
                              <input type="text" placeholder="Doe" className="w-full h-14 rounded-2xl bg-[var(--bg-surface-secondary)]/50 border-none px-6 text-sm outline-none focus:ring-2 focus:ring-[var(--color-gold-400)] transition-all" />
                           </div>
                        </div>

                        <div className="space-y-2">
                           <Label className="text-xs font-black uppercase tracking-widest opacity-40">Email Address *</Label>
                           <input type="email" placeholder="john@example.com" className="w-full h-14 rounded-2xl bg-[var(--bg-surface-secondary)]/50 border-none px-6 text-sm outline-none focus:ring-2 focus:ring-[var(--color-gold-400)] transition-all" />
                        </div>

                        <div className="space-y-2">
                           <Label className="text-xs font-black uppercase tracking-widest opacity-40">Subject of Inquiry</Label>
                           <input type="text" placeholder="Admissions Consultation" className="w-full h-14 rounded-2xl bg-[var(--bg-surface-secondary)]/50 border-none px-6 text-sm outline-none focus:ring-2 focus:ring-[var(--color-gold-400)] transition-all" />
                        </div>

                        <div className="space-y-2">
                           <Label className="text-xs font-black uppercase tracking-widest opacity-40">Message *</Label>
                           <textarea rows={5} placeholder="How can our admissions counselor assist you?" className="w-full rounded-2xl bg-[var(--bg-surface-secondary)]/50 border-none p-6 text-sm outline-none focus:ring-2 focus:ring-[var(--color-gold-400)] transition-all resize-none"></textarea>
                        </div>

                        <Button fullWidth className="h-16 rounded-2xl bg-[var(--color-navy-950)] text-white hover:bg-[var(--color-navy-900)] shadow-xl shadow-navy-950/20 font-black gap-2 transition-all">
                           Initialize Communication <Send size={18} />
                        </Button>
                     </form>
                  </Card>
               </div>

               {/* Contact Vectors Sidebar */}
               <div className="lg:col-span-5 space-y-10">
                  <section className="space-y-6">
                     <SectionLabel>CONTACT VECTORS</SectionLabel>
                     <div className="space-y-4">
                        {[
                           { title: 'Physical Location', detail: 'Best Academy, Badda Cas, Hargeisa, Somaliland', icon: <MapPin size={24} /> },
                           { title: 'Direct Communications', detail: '0638 216486 | 0657 474648', icon: <Phone size={24} /> },
                           { title: 'Electronic Mail', detail: 'info@bestacademy.org.uk', icon: <Mail size={24} /> },
                           { title: 'Administrative Hours', detail: 'Sunday - Thursday: 8:00 AM - 4:00 PM', icon: <Clock size={24} /> },
                        ].map((v, i) => (
                           <Card key={i} variant="flat" padding="md" className="border-none bg-[var(--bg-surface-secondary)]/30 group hover:translate-x-1 transition-all">
                              <div className="flex gap-6">
                                 <div className="h-12 w-12 rounded-xl bg-white dark:bg-[var(--color-navy-900)] shadow-sm flex items-center justify-center text-[var(--color-gold-600)] group-hover:bg-[var(--color-gold-400)] group-hover:text-white transition-all">
                                    {v.icon}
                                 </div>
                                 <div className="flex-1">
                                    <Label className="text-[10px] font-black uppercase tracking-widest opacity-40 block mb-1">{v.title}</Label>
                                    <Body className="!text-sm font-bold">{v.detail}</Body>
                                 </div>
                              </div>
                           </Card>
                        ))}
                     </div>
                  </section>

                  {/* Advisor CTA */}
                  <Card padding="lg" variant="navy" className="border-none shadow-2xl bg-[url('https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80')] bg-cover bg-center rounded-[2rem] relative overflow-hidden group">
                     <div className="absolute inset-0 bg-[var(--color-navy-950)]/90 backdrop-blur-sm group-hover:backdrop-blur-none transition-all duration-700" />
                     <div className="relative z-10 flex flex-col items-center text-center py-6">
                        <div className="h-16 w-16 rounded-full bg-[var(--color-gold-400)]/20 text-[var(--color-gold-400)] flex items-center justify-center mb-6">
                           <Headphones size={32} />
                        </div>
                        <Heading level={3} className="!text-white mb-2">Speak to an Academic Advisor</Heading>
                        <Body className="!text-white/60 text-xs mb-8">Receive personalized guidance on program selection and academic roadmap planning.</Body>
                        <Button fullWidth className="bg-white text-[var(--color-navy-950)] font-black hover:bg-white/90 rounded-xl gap-2 h-12">
                           <Phone size={16} /> Call Now
                        </Button>
                     </div>
                  </Card>
               </div>
            </div>
         </ContentSection>
      </section>

      {/* Map Integration (Mocked) */}
      <section className="h-[400px] bg-[var(--bg-surface-secondary)] relative overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000">
         <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80" className="w-full h-full object-cover opacity-50" alt="Mapping Overview" />
         <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-white dark:bg-[var(--color-navy-950)] p-6 rounded-3xl shadow-2xl border border-[var(--border-subtle)]/50 text-center animate-bounce">
               <MapPin size={32} className="text-red-500 mx-auto mb-2" />
               <Label className="font-black text-xs uppercase tracking-widest">Best Academy Campus</Label>
               <Button variant="ghost" size="sm" className="mt-2 text-[10px] uppercase font-black text-[var(--color-gold-600)]">Open in Maps <ExternalLink size={12} className="ml-1" /></Button>
            </div>
         </div>
      </section>

      {/* Admission Banner */}
      <section className="py-20 bg-[var(--color-navy-950)] text-white text-center relative overflow-hidden">
         <div className="absolute -top-1/2 -left-1/2 h-[600px] w-[600px] bg-gold-400/5 blur-[100px] rounded-full" />
         <ContentSection className="relative z-10 py-10 text-center flex flex-col items-center">
            <School size={40} className="mb-6 text-[var(--color-gold-400)]" />
            <Heading level={1} className="font-black italic mb-4 max-w-3xl leading-tight text-center">A-Level Admissions 2026 Now Open!</Heading>
            <Body className="mb-10 max-w-2xl opacity-70 text-center">Enroll in a flexible, supportive, and empowering environment. Choose from 2-year, 18-month, or 12-month programs. Resit options available.</Body>
            <Button size="lg" className="h-16 px-12 rounded-2xl bg-[var(--color-gold-400)] text-[var(--color-navy-950)] hover:bg-[var(--color-gold-500)] shadow-2xl font-black">
               Apply for Admission <ArrowRight size={20} className="ml-2" />
            </Button>
         </ContentSection>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-white dark:bg-[var(--color-navy-900)] border-t border-[var(--border-subtle)]/30">
         <ContentSection>
            <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
               <div>
                  <Heading level={3} className="font-black italic mb-2">Subscribe to Our Newsletter</Heading>
                  <Body muted>Stay informed about institutional news, events, and academic updates.</Body>
               </div>
               <div className="flex w-full md:w-auto gap-2">
                  <input type="email" placeholder="Your Email Address" className="h-14 flex-1 md:w-80 rounded-2xl bg-[var(--bg-surface-secondary)]/50 border-none px-6 outline-none focus:ring-2 focus:ring-[var(--color-gold-400)]" />
                  <Button variant="navy" className="h-14 px-8 rounded-2xl shadow-lg">Subscribe</Button>
               </div>
            </div>
         </ContentSection>
      </section>
    </div>
  );
}
