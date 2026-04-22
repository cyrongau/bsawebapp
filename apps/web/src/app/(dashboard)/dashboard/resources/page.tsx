'use client';

import { 
  FolderOpen, 
  FileText, 
  Download, 
  Search, 
  BookMarked,
  Filter,
  ArrowUpRight,
  MoreVertical,
  ShieldCheck,
  Globe
} from 'lucide-react';
import { Heading, Body, Label, Caption, SectionLabel } from '@/components/ui/Typography';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export default function ResourcesPage() {
  const categories = ['Institutional Guides', 'Research Papers', 'Lab Assets', 'Lecture Recordings', 'External References'];
  
  const featuredResources = [
    { title: 'Calculus II Coordination Guide', type: 'PDF', size: '2.4 MB', category: 'Institutional' },
    { title: 'Theoretical Physics Lab Protocol', type: 'DOCX', size: '1.2 MB', category: 'Research' },
    { title: 'Strategic Policy: Term 1 Archive', type: 'ZIP', size: '145 MB', category: 'Institutional' },
  ];

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <SectionLabel className="mb-2">PEDAGOGICAL REPOSITORY</SectionLabel>
          <Heading level={1} className="italic font-black">Library & Assets</Heading>
          <Body muted className="mt-2 text-balance max-w-2xl">
             Access the authoritative knowledge base of Best Academy. Explore departmental research, program guides, and curated digital assets.
          </Body>
        </div>
        <div className="flex bg-[var(--bg-surface-secondary)]/50 p-1 rounded-xl h-fit">
           <button className="px-6 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest bg-white shadow-sm transition-all">Repository</button>
           <button className="px-6 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)] hover:text-[var(--text-secondary)] transition-all">Cloud Drive</button>
        </div>
      </header>

      {/* Global Search Interface */}
      <section>
         <div className="relative group max-w-3xl">
            <Search size={24} className="absolute left-6 top-1/2 -translate-y-1/2 text-[var(--text-muted)] group-focus-within:text-[var(--color-gold-600)] transition-colors" />
            <input 
              type="text" 
              placeholder="Query the institutional knowledge base..." 
              className="w-full h-20 bg-white dark:bg-[var(--color-navy-950)] border-none rounded-[2rem] pl-16 pr-8 text-lg font-medium shadow-2xl shadow-navy-900/5 outline-none focus:ring-2 focus:ring-[var(--color-gold-400)] transition-all" 
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex gap-2">
               <Button variant="secondary" className="rounded-2xl h-12 shadow-sm font-black text-[10px] uppercase tracking-widest">Global Filter</Button>
            </div>
         </div>
         <div className="flex gap-4 mt-6 overflow-x-auto pb-4 scrollbar-hide">
            {categories.map((cat, i) => (
               <Badge key={i} variant="outline" className="px-5 py-2 whitespace-nowrap rounded-full cursor-pointer hover:bg-[var(--color-gold-400)] hover:text-[var(--color-navy-950)] hover:border-transparent transition-all font-bold text-[10px] uppercase tracking-widest opacity-60 hover:opacity-100">
                  {cat}
               </Badge>
            ))}
         </div>
      </section>

      <div className="grid gap-10 lg:grid-cols-12">
         {/* Folder Navigation */}
         <div className="lg:col-span-8 space-y-8">
            <div className="flex items-center justify-between mb-2">
               <Heading level={2} className="flex items-center gap-3">
                  <FolderOpen size={24} className="text-[var(--color-gold-600)]" /> Resource Infrastructure
               </Heading>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
               {featuredResources.map((res, i) => (
                  <Card key={i} padding="none" className="overflow-hidden border-none shadow-sm hover:translate-x-1 transition-all group bg-white dark:bg-[var(--color-navy-950)]">
                     <div className="flex items-center gap-5 p-5">
                        <div className="h-14 w-14 shrink-0 rounded-2xl bg-[var(--bg-surface-secondary)] dark:bg-[var(--color-navy-900)] flex items-center justify-center text-[var(--color-navy-400)] group-hover:text-[var(--color-gold-600)] transition-colors">
                           {res.type === 'PDF' ? <FileText size={28} /> : 
                            res.type === 'ZIP' ? <FolderOpen size={28} /> : 
                            <BookMarked size={28} />}
                        </div>
                        <div className="flex-1 min-w-0">
                           <Label className="text-sm font-black block truncate mb-1 group-hover:text-[var(--color-gold-600)] transition-colors">{res.title}</Label>
                           <div className="flex items-center gap-3">
                              <Caption className="!text-[9px] font-black uppercase tracking-widest text-[var(--text-muted)]">{res.type} • {res.size}</Caption>
                              <Badge variant="navy" className="text-[7px] h-4">{res.category}</Badge>
                           </div>
                        </div>
                        <Button variant="ghost" className="h-10 w-10 p-0 rounded-xl">
                           <Download size={18} />
                        </Button>
                     </div>
                  </Card>
               ))}
            </div>

            {/* Knowledge Bases (Grid) */}
            <div className="pt-6 space-y-6">
               <Heading level={3} className="!text-lg">Departmental Knowledge Bases</Heading>
               <div className="grid gap-4 sm:grid-cols-3">
                  {['Science & Physics', 'Global Economics', 'Mathematics Hub'].map((hub, idx) => (
                     <Card key={idx} variant="flat" padding="lg" className="border-none bg-[var(--bg-surface-secondary)]/30 hover:bg-[var(--bg-surface-secondary)]/50 transition-all cursor-pointer text-center flex flex-col items-center">
                        <div className="h-12 w-12 rounded-full bg-white dark:bg-[var(--color-navy-900)] shadow-sm flex items-center justify-center mb-4">
                           <Globe size={20} className="text-[var(--color-gold-600)]" />
                        </div>
                        <Label className="text-xs font-black block mb-2">{hub}</Label>
                        <Caption className="!text-[10px] opacity-40 italic">240+ Assets</Caption>
                     </Card>
                  ))}
               </div>
            </div>
         </div>

         {/* Access Sidebar */}
         <div className="lg:col-span-4 space-y-10">
            <Card variant="navy" padding="lg" className="border-none shadow-2xl bg-gradient-to-br from-[var(--color-navy-950)] to-[var(--color-navy-800)] text-white relative overflow-hidden">
               <div className="absolute top-0 right-0 h-32 w-32 bg-gold-400/5 blur-3xl rounded-full" />
               <div className="relative z-10">
                  <SectionLabel className="mb-4 !text-white/40">INSTITUTIONAL ACCESS</SectionLabel>
                  <Heading level={3} className="!text-lg text-white mb-4">You have full Research Permissions</Heading>
                  <div className="space-y-4 mb-8">
                     <div className="flex items-center justify-between py-2 border-b border-white/5">
                        <Caption className="!text-white/60">Library Rank</Caption>
                        <Badge variant="gold">ELITE</Badge>
                     </div>
                     <div className="flex items-center justify-between py-2 border-b border-white/5">
                        <Caption className="!text-white/60">Storage Used</Caption>
                        <Caption className="!text-white font-black">1.4 GB / 10 GB</Caption>
                     </div>
                  </div>
                  <Button fullWidth className="rounded-xl h-14 bg-white text-[var(--color-navy-950)] hover:bg-white/90 shadow-xl shadow-white/5">Request Special Access</Button>
               </div>
            </Card>

            <section className="space-y-4">
               <Label className="uppercase tracking-[0.2em] font-black text-[var(--text-muted)] text-[10px]">Security Intelligence</Label>
               <Card padding="md" variant="flat" className="border-none bg-[var(--bg-surface-secondary)]/30">
                  <div className="flex gap-4">
                     <ShieldCheck size={20} className="text-green-500 mt-1" />
                     <div>
                        <Label className="text-[10px] font-black block mb-1 uppercase tracking-widest">Authoritative Sourcing</Label>
                        <Caption className="text-[11px] opacity-50 leading-relaxed italic">"All documents in this repository are vetted by the Faculty Board of Best Academy."</Caption>
                     </div>
                  </div>
               </Card>
            </section>
         </div>
      </div>
    </div>
  );
}
