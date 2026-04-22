'use client';

import { useState } from 'react';
import { 
  Plus, 
  Megaphone, 
  BarChart3, 
  CheckCircle2, 
  Rocket, 
  Layout, 
  Edit3, 
  XCircle, 
  Trash2, 
  Calendar,
  Image as ImageIcon,
  FileText,
  Mail,
  Search,
  Filter,
  MoreVertical,
  ChevronRight
} from 'lucide-react';
import { Heading, Body, Label, Caption, SectionLabel } from '@/components/ui/Typography';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { IconButton } from '@/components/ui/IconButton';
import { useAllCampaigns, useUpdateCampaign, useDeleteCampaign } from '@/hooks/useMarketing';

type CMSTab = 'CAMPAIGNS' | 'BLOG' | 'EVENTS' | 'GALLERY' | 'INQUIRIES';

export default function AdminMarketingCMSPage() {
  const [activeTab, setActiveTab] = useState<CMSTab>('CAMPAIGNS');
  const { data: campaigns, isLoading: campaignsLoading } = useAllCampaigns();
  const updateCampaign = useUpdateCampaign();
  const deleteCampaign = useDeleteCampaign();

  const tabs = [
    { id: 'CAMPAIGNS', label: 'Admissions', icon: <Megaphone size={16} /> },
    { id: 'BLOG', label: 'Blogs & News', icon: <FileText size={16} /> },
    { id: 'EVENTS', label: 'School Events', icon: <Calendar size={16} /> },
    { id: 'GALLERY', label: 'Institutional Gallery', icon: <ImageIcon size={16} /> },
    { id: 'INQUIRIES', label: 'Public Inquiries', icon: <Mail size={16} /> },
  ];

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      {/* Page Header */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <SectionLabel className="mb-2">MARKETING COMMAND & CMS</SectionLabel>
          <Heading level={1} className="italic font-black">Institutional Outreach</Heading>
          <Body muted className="mt-2">The authoritative center for public content coordination and admissions growth.</Body>
        </div>
        <div className="flex gap-3">
          <Button variant="navy" className="h-12 px-8 rounded-xl shadow-lg gap-2">
            <Plus size={18} /> New {activeTab.toLowerCase().slice(0, -1)}
          </Button>
        </div>
      </header>

      {/* Stats Quick View */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
         <Card variant="flat" padding="lg" className="border-none bg-emerald-50 dark:bg-emerald-950/20">
            <SectionLabel className="!text-emerald-700">ACTIVE CAMPAIGNS</SectionLabel>
            <Heading level={2} className="text-emerald-800 dark:text-emerald-400 mt-2">04</Heading>
         </Card>
         <Card variant="flat" padding="lg" className="border-none bg-[var(--color-navy-50)]">
            <SectionLabel>PENDING INQUIRIES</SectionLabel>
            <Heading level={2} className="text-[var(--color-navy-900)] mt-2">12</Heading>
         </Card>
         <Card variant="flat" padding="lg" className="border-none bg-[var(--color-gold-50)]">
            <SectionLabel className="!text-[var(--color-gold-600)]">GALLERY NODES</SectionLabel>
            <Heading level={2} className="text-[var(--color-gold-700)] mt-2">124</Heading>
         </Card>
         <Card variant="flat" padding="lg" className="border-none bg-red-50 dark:bg-red-950/20">
            <SectionLabel className="!text-red-600">UPCOMING EVENTS</SectionLabel>
            <Heading level={2} className="text-red-700 mt-2">02</Heading>
         </Card>
      </div>

      {/* Tab Navigation */}
      <div className="flex items-center gap-2 p-1 bg-[var(--bg-surface-secondary)]/50 rounded-2xl w-fit overflow-x-auto max-w-full no-scrollbar">
         {tabs.map((tab) => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id as CMSTab)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${activeTab === tab.id ? 'bg-white shadow-sm text-[var(--color-navy-950)]' : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]'}`}
            >
              {tab.icon} {tab.label}
            </button>
         ))}
      </div>

      {/* Dynamic Management Area */}
      <div className="space-y-6">
         {activeTab === 'CAMPAIGNS' && (
            <div className="space-y-6">
               <div className="flex items-center justify-between">
                  <Label className="text-[10px] font-black uppercase tracking-widest opacity-40">Admissions Promotions</Label>
                  <div className="flex bg-white dark:bg-[var(--color-navy-900)] p-1 rounded-xl shadow-sm">
                     <IconButton icon={<Search size={16} />} label="Search" variant="ghost" />
                     <IconButton icon={<Filter size={16} />} label="Filter" variant="ghost" />
                  </div>
               </div>
               
               {campaignsLoading ? (
                 <div className="h-64 animate-pulse bg-[var(--bg-surface-secondary)] rounded-3xl" />
               ) : campaigns?.map((campaign) => (
                 <Card key={campaign.id} padding="none" className="overflow-hidden border-none shadow-sm group hover:shadow-xl transition-all">
                    <div className="flex flex-col md:flex-row">
                       <div className="w-full md:w-48 aspect-video md:aspect-auto bg-[var(--bg-surface-secondary)] relative shrink-0">
                          {campaign.imageUrl && <img src={campaign.imageUrl} className="h-full w-full object-cover" />}
                          <div className="absolute top-4 left-4"><Badge variant={campaign.active ? 'gold' : 'neutral'}>{campaign.active ? 'Active' : 'Draft'}</Badge></div>
                       </div>
                       <div className="flex-1 p-8">
                          <div className="flex items-center justify-between mb-2">
                             <Heading level={3} className="!text-base font-black italic">{campaign.title}</Heading>
                             <div className="flex gap-2">
                                <IconButton icon={<Edit3 size={18} />} label="Edit" variant="flat" />
                                <IconButton icon={campaign.active ? <XCircle size={18} /> : <CheckCircle2 size={18} />} label="Toggle" variant="flat" className={campaign.active ? 'text-amber-600' : 'text-emerald-600'} />
                                <IconButton icon={<Trash2 size={18} />} label="Delete" variant="flat" className="text-red-500" />
                             </div>
                          </div>
                          <Body muted className="text-xs line-clamp-2">{campaign.description}</Body>
                       </div>
                    </div>
                 </Card>
               ))}
            </div>
         )}

         {activeTab === 'INQUIRIES' && (
            <div className="space-y-6">
               <Label className="text-[10px] font-black uppercase tracking-widest opacity-40">Public Contact Capture</Label>
               <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                     <Card key={i} padding="lg" className="border-none shadow-sm flex items-center justify-between group hover:bg-[var(--bg-surface-secondary)]/30 transition-all cursor-pointer">
                        <div className="flex items-center gap-6">
                           <div className="h-12 w-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
                              <Mail size={20} />
                           </div>
                           <div>
                              <Label className="text-sm font-black block group-hover:text-[var(--color-navy-950)]">Ahmed Suleiman</Label>
                              <Caption className="!text-[10px] opacity-50">Inquiry about A-Level Physics availability</Caption>
                           </div>
                        </div>
                        <div className="flex items-center gap-6">
                           <Badge variant="flat" className="text-[8px]">ADMISSIONS</Badge>
                           <Caption className="!text-[9px] font-bold">2 hours ago</Caption>
                           <ChevronRight size={18} className="text-[var(--text-muted)] group-hover:translate-x-1 transition-all" />
                        </div>
                     </Card>
                  ))}
               </div>
            </div>
         )}

         {/* Placeholders for other tabs */}
         {['BLOG', 'EVENTS', 'GALLERY'].includes(activeTab) && (
            <div className="py-24 text-center bg-[var(--bg-surface-secondary)]/20 rounded-[3rem] border-2 border-dashed border-[var(--border-subtle)]">
                <div className="h-20 w-20 mx-auto rounded-full bg-white dark:bg-[var(--color-navy-900)] flex items-center justify-center text-[var(--color-gold-400)] mb-6 shadow-xl shadow-gold-400/5">
                   {tabs.find(t => t.id === activeTab)?.icon}
                </div>
                <Heading level={3} className="opacity-40">{activeTab} CMS Placeholder</Heading>
                <Body muted className="mt-2">Managing institutional {activeTab.toLowerCase()} content is currently being initialized.</Body>
                <Button className="mt-8 rounded-xl h-12 shadow-lg h-12 px-8">Enable Module Hub</Button>
            </div>
         )}
      </div>
    </div>
  );
}
