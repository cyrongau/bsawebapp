'use client';

import { 
  StickyNote, 
  FileEdit, 
  Trash2, 
  Search, 
  Plus,
  ArrowUpRight,
  Clock,
  Tag,
  Share2,
  Lock
} from 'lucide-react';
import { Heading, Body, Label, Caption, SectionLabel } from '@/components/ui/Typography';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export default function NotesPage() {
  const notes = [
    { id: '1', title: 'Calculus Integral Proofs', lastModified: '1h ago', category: 'Math', isPrivate: true },
    { id: '2', title: 'Macroeconomic Equilibrium Notes', lastModified: 'Yesterday', category: 'Economics', isPrivate: false },
    { id: '3', title: 'Quantum Entanglement Lab Observations', lastModified: '3 days ago', category: 'Physics', isPrivate: true },
  ];

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <SectionLabel className="mb-2">PERSONAL KNOWLEDGE NODES</SectionLabel>
          <Heading level={1} className="italic font-black">Research Notes</Heading>
          <Body muted className="mt-2 text-balance max-w-2xl">
             Your private pedagogical sanctuary. Organize your findings, annotate institutional research, and store your academic insights.
          </Body>
        </div>
        <div className="flex gap-3">
           <Button className="h-12 px-8 rounded-xl gap-2 shadow-lg shadow-gold-500/10">
              <Plus size={18} /> New Research Node
           </Button>
        </div>
      </header>

      <div className="grid gap-10 lg:grid-cols-12">
        {/* Notes Grid Area */}
        <div className="lg:col-span-8 space-y-8">
           <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                 <div className="relative group">
                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] group-focus-within:text-[var(--color-gold-600)] transition-colors" />
                    <input type="text" placeholder="Filter insights..." className="h-12 bg-white dark:bg-[var(--color-navy-950)] border-none rounded-2xl pl-10 pr-4 text-xs outline-none focus:ring-2 focus:ring-[var(--color-gold-400)] shadow-sm" />
                 </div>
                 <Button variant="secondary" className="h-12 rounded-2xl px-4 flex gap-2">
                    <Tag size={16} /> <span className="text-[10px] font-black uppercase tracking-widest">Categories</span>
                 </Button>
              </div>
              <div className="flex items-center gap-2">
                 <Caption className="!font-black uppercase tracking-widest text-[var(--text-muted)] opacity-40">View:</Caption>
                 <button className="h-10 w-10 flex items-center justify-center rounded-xl bg-[var(--bg-surface-secondary)]/50 text-[var(--color-navy-400)]">
                    <StickyNote size={18} />
                 </button>
              </div>
           </div>

           <div className="grid gap-6 sm:grid-cols-2">
              {notes.map((note) => (
                 <Card key={note.id} padding="none" className="overflow-hidden border-none shadow-sm hover:border-[var(--color-gold-400)] transition-all group bg-white dark:bg-[var(--color-navy-950)] flex flex-col min-h-[180px]">
                    <div className="p-6 flex-1">
                       <div className="flex items-start justify-between mb-4">
                          <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${note.isPrivate ? 'bg-[var(--color-navy-50)] text-[var(--color-navy-600)]' : 'bg-[var(--color-gold-50)] text-[var(--color-gold-600)]'}`}>
                             {note.isPrivate ? <Lock size={18} /> : <StickyNote size={18} />}
                          </div>
                          <div className="flex gap-1">
                             <Button variant="ghost" className="h-8 w-8 p-0 rounded-lg hover:bg-emerald-50 hover:text-emerald-600">
                                <FileEdit size={14} />
                             </Button>
                             <Button variant="ghost" className="h-8 w-8 p-0 rounded-lg hover:bg-red-50 hover:text-red-600">
                                <Trash2 size={14} />
                             </Button>
                          </div>
                       </div>
                       <Heading level={4} className="!text-sm font-black mb-2 group-hover:text-[var(--color-gold-600)] transition-colors">{note.title}</Heading>
                       <Badge variant="outline" className="text-[7px] font-black tracking-widest h-4">{note.category}</Badge>
                    </div>
                    <div className="px-6 py-4 bg-[var(--bg-surface-secondary)]/30 border-t border-[var(--border-subtle)] dark:border-white/5 flex items-center justify-between">
                       <Caption className="!text-[9px] flex items-center gap-1 opacity-50"><Clock size={10} /> {note.lastModified}</Caption>
                       <Button variant="ghost" className="h-8 w-8 p-0 rounded-lg">
                          <Share2 size={14} />
                       </Button>
                    </div>
                 </Card>
              ))}
              
              <button className="border-2 border-dashed border-[var(--border-subtle)] dark:border-white/5 rounded-3xl flex flex-col items-center justify-center p-8 text-[var(--text-muted)] hover:border-[var(--color-gold-400)] hover:text-[var(--color-gold-600)] transition-all group">
                 <div className="h-12 w-12 rounded-full bg-[var(--bg-surface-secondary)]/50 flex items-center justify-center mb-3 group-hover:bg-[var(--color-gold-400)] group-hover:text-white transition-all">
                    <Plus size={24} />
                 </div>
                 <Label className="text-xs font-black uppercase tracking-widest">Add New Insight</Label>
              </button>
           </div>
        </div>

        {/* Categories Sidebar */}
        <div className="lg:col-span-4 space-y-10">
           <Card padding="lg" variant="flat" className="border-none bg-white dark:bg-[var(--color-navy-950)] shadow-sm">
              <SectionLabel className="mb-4">COORDINATED TAGS</SectionLabel>
              <div className="space-y-3">
                 {[
                   { name: 'Research Nodes', count: 12, color: 'navy' },
                   { name: 'Pedagogical Logs', count: 5, color: 'gold' },
                   { name: 'Exam Hypotheses', count: 3, color: 'red' },
                 ].map((tag, i) => (
                    <div key={i} className="flex items-center justify-between group cursor-pointer">
                       <div className="flex items-center gap-3">
                          <div className={`h-2 w-2 rounded-full ${tag.color === 'navy' ? 'bg-[var(--color-navy-400)]' : tag.color === 'gold' ? 'bg-[var(--color-gold-400)]' : 'bg-red-400'}`} />
                          <Label className="text-xs group-hover:text-[var(--color-gold-600)] transition-colors">{tag.name}</Label>
                       </div>
                       <Caption className="!font-black text-[10px] opacity-40">{tag.count}</Caption>
                    </div>
                 ))}
              </div>
           </Card>

           <Card padding="lg" className="bg-[var(--color-navy-950)] border-none shadow-2xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-gold-400)]/0 to-[var(--color-gold-400)]/5" />
              <SectionLabel className="mb-4 !text-white/40 italic">RESEARCH TIP</SectionLabel>
              <Body className="text-white text-xs leading-relaxed italic opacity-80">
                 "Connecting personal notes to institutional guides increases citation recall by 40% during exams."
              </Body>
              <div className="mt-8 flex justify-end">
                 <div className="h-12 w-12 rounded-full bg-white/5 flex items-center justify-center text-[var(--color-gold-400)] group-hover:rotate-45 transition-transform duration-500">
                    <ArrowUpRight size={24} />
                 </div>
              </div>
           </Card>
        </div>
      </div>
    </div>
  );
}
