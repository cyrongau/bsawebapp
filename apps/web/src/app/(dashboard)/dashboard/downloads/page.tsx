'use client';

import { 
  Download, 
  FileText, 
  Archive, 
  Search, 
  CheckCircle2,
  Clock,
  ArrowRight,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { Heading, Body, Label, Caption, SectionLabel } from '@/components/ui/Typography';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export default function DownloadsPage() {
  const downloads = [
    { title: 'Full Program Guide 2026', type: 'PDF', size: '14.2 MB', date: 'Oct 10, 2026', status: 'LATEST' },
    { title: 'Physics II: Modular Toolkit', type: 'ZIP', size: '45.8 MB', date: 'Oct 08, 2026', status: 'AVAILABLE' },
    { title: 'Internal Admission Certificate', type: 'PDF', size: '1.1 MB', date: 'Sep 24, 2026', status: 'ARCHIVED' },
  ];

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <SectionLabel className="mb-2">OFFICIAL ASSET CENTER</SectionLabel>
          <Heading level={1} className="italic font-black">Institutional Downloads</Heading>
          <Body muted className="mt-2 text-balance max-w-2xl">
             Securely retrieve your academic credentials, program manifestos, and pedagogical assets. All files are digitally signed and vetted.
          </Body>
        </div>
        <div className="flex gap-3">
           <Button variant="outline" className="h-12 px-6 rounded-xl border-dashed gap-2">
              <Archive size={18} /> Batch Archive
           </Button>
        </div>
      </header>

      <div className="grid gap-10 lg:grid-cols-12">
        {/* Main Download Grid */}
        <div className="lg:col-span-8 space-y-8">
           <div className="flex items-center justify-between">
              <div className="relative group max-w-sm w-full">
                 <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] group-focus-within:text-[var(--color-gold-600)] transition-colors" />
                 <input type="text" placeholder="Locate specific guides..." className="h-10 w-full bg-white dark:bg-[var(--color-navy-950)] border-none rounded-xl pl-10 pr-4 text-xs outline-none focus:ring-2 focus:ring-[var(--color-gold-400)] shadow-sm" />
              </div>
              <div className="flex items-center gap-2">
                 <Badge variant="navy" className="h-6">3 New Assets</Badge>
              </div>
           </div>

           <div className="space-y-4">
              {downloads.map((asset, i) => (
                 <Card key={i} padding="none" className="overflow-hidden border-none shadow-sm hover:border-[var(--color-gold-400)] transition-all group bg-white dark:bg-[var(--color-navy-950)]">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-6 p-6">
                       <div className="h-14 w-14 shrink-0 rounded-2xl bg-[var(--bg-surface-secondary)] dark:bg-[var(--color-navy-900)] flex items-center justify-center text-[var(--color-gold-600)] group-hover:scale-110 transition-transform duration-500">
                          <Download size={32} />
                       </div>
                       <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-3 mb-1">
                             <Heading level={4} className="!text-sm font-black truncate">{asset.title}</Heading>
                             <Badge variant={asset.status === 'LATEST' ? 'gold' : 'navy'} className="text-[7px] h-4">{asset.status}</Badge>
                          </div>
                          <div className="flex items-center gap-4">
                             <Caption className="!text-[9px] font-black uppercase tracking-widest opacity-40">{asset.type} • {asset.size}</Caption>
                             <div className="flex items-center gap-1.5 text-[9px] opacity-40">
                                <Clock size={10} /> {asset.date}
                             </div>
                          </div>
                       </div>
                       <div className="flex items-center gap-2">
                          <Button variant="secondary" size="sm" className="h-10 rounded-xl px-4 font-black text-[10px] uppercase">Verify</Button>
                          <Button variant="primary" size="sm" className="h-10 w-10 p-0 rounded-xl">
                             <Download size={18} />
                          </Button>
                       </div>
                    </div>
                 </Card>
              ))}
           </div>
        </div>

        {/* Sync & Security Sidebar */}
        <div className="lg:col-span-4 space-y-10">
           <Card padding="lg" className="bg-white dark:bg-[var(--color-navy-950)] border-none shadow-sm space-y-6">
              <SectionLabel>SYNCHRONIZATION STATUS</SectionLabel>
              <div className="flex items-center gap-4 p-4 rounded-xl bg-green-50/50 dark:bg-green-950/20 border border-green-100 dark:border-green-800/30">
                 <CheckCircle2 size={24} className="text-green-500" />
                 <div>
                    <Label className="text-xs font-black block leading-none">All Assets Localized</Label>
                    <Caption className="!text-[10px] opacity-60">Last sync: 14 mins ago</Caption>
                 </div>
              </div>
              <div className="space-y-4 pt-4 border-t border-[var(--border-subtle)] dark:border-white/5">
                 <div className="flex justify-between items-center text-[10px] font-black uppercase opacity-40">
                    <span>Vault Capacity</span>
                    <span>1.2 / 5 GB</span>
                 </div>
                 <div className="h-1.5 w-full bg-[var(--bg-surface-secondary)] rounded-full overflow-hidden">
                    <div className="h-full bg-[var(--color-gold-400)]" style={{ width: '24%' }} />
                 </div>
              </div>
           </Card>

           <Card padding="lg" className="bg-[var(--color-navy-950)] text-white border-none shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 h-24 w-24 bg-gold-400/10 blur-3xl rounded-full" />
              <SectionLabel className="mb-4 !text-white/40">PEDAGOGICAL INTEGRITY</SectionLabel>
              <div className="flex gap-4 mb-8">
                 <ShieldCheck size={28} className="text-[var(--color-gold-400)] shrink-0" />
                 <Body className="text-white text-[11px] leading-relaxed italic opacity-80">
                    "Every digital asset downloaded from this portal is cryptographically signed to ensure authenticity and curriculum alignment."
                 </Body>
              </div>
              <Button fullWidth className="rounded-xl h-12 gap-2 text-[var(--color-navy-950)] bg-white hover:bg-white/90">
                 System Security Guide <Zap size={16} fill="currentColor" />
              </Button>
           </Card>

           <section className="space-y-4">
              <Label className="uppercase tracking-[0.2em] font-black text-[var(--text-muted)] text-[10px]">Institutional Support</Label>
              <Button variant="ghost" fullWidth className="h-12 border-dashed border-2 rounded-xl text-[10px] font-black uppercase tracking-widest opacity-50 hover:opacity-100 transition-all">Report Asset Inconsistency</Button>
           </section>
        </div>
      </div>
    </div>
  );
}
