'use client';

import React, { useState } from 'react';
import { 
  Megaphone, 
  Plus, 
  Search, 
  Filter, 
  Calendar, 
  Clock, 
  Eye, 
  Users, 
  CheckCircle2, 
  AlertCircle,
  MoreVertical,
  ChevronRight,
  Pin,
  Globe,
  Lock,
  MessageSquare,
  Save,
  Trash2
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { IconButton } from '@/components/ui/IconButton';

export default function AnnouncementsManagementPage() {
  const [activeSegment, setActiveSegment] = useState<'ACTIVE' | 'DRAFTS' | 'EXPIRED'>('ACTIVE');

  const announcements = [
    { id: 1, title: 'Term 2 Final Exam Schedule Released', date: 'April 14, 2026', author: 'Academic Office', audience: 'All', status: 'Active', priority: 'High', views: 856 },
    { id: 2, title: 'Annual Science Fair - Registrations Open', date: 'April 12, 2026', author: 'Science Dept', audience: 'Students', status: 'Active', priority: 'Medium', views: 420 },
    { id: 3, title: 'Notice: Swimming Pool Maintenance', date: 'April 10, 2026', author: 'Facility Mgmt', audience: 'All', status: 'Active', priority: 'Low', views: 125 },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <section className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight text-[var(--color-navy-950)] dark:text-white">System <span className="text-[var(--color-gold-500)]">Announcements</span></h1>
          <p className="text-[var(--text-secondary)] mt-1 font-medium">Broadcast institutional notices and manage the digital board.</p>
        </div>
        <div className="flex gap-3">
           <Button variant="outline" className="gap-2 border-2 px-6 h-12 font-bold hover:bg-[var(--bg-surface-secondary)]">
              Draft New
           </Button>
           <Button className="gap-2 bg-gradient-to-r from-[var(--color-navy-800)] to-[var(--color-navy-950)] text-[var(--color-gold-400)] font-black uppercase tracking-widest px-8 h-12 shadow-[0_8px_20px_-6px_rgba(15,23,42,0.4)] hover:shadow-navy-900/50 hover:scale-[1.02] transition-all duration-300">
              <Megaphone size={18} /> Post Announcement
           </Button>
        </div>
      </section>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
         <Card variant="flat" padding="md" className="flex items-center gap-4 bg-white dark:bg-[var(--color-navy-900)] border-[var(--border-subtle)]">
            <div className="h-10 w-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
               <Globe size={20} />
            </div>
            <div>
               <p className="text-[10px] font-black uppercase text-[var(--text-muted)]">Active</p>
               <h4 className="text-xl font-black">12</h4>
            </div>
         </Card>
         <Card variant="flat" padding="md" className="flex items-center gap-4 bg-white dark:bg-[var(--color-navy-900)] border-[var(--border-subtle)]">
            <div className="h-10 w-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center">
               <Pin size={20} />
            </div>
            <div>
               <p className="text-[10px] font-black uppercase text-[var(--text-muted)]">Pinned</p>
               <h4 className="text-xl font-black">3</h4>
            </div>
         </Card>
         <Card variant="flat" padding="md" className="flex items-center gap-4 bg-white dark:bg-[var(--color-navy-900)] border-[var(--border-subtle)]">
            <div className="h-10 w-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
               <Eye size={20} />
            </div>
            <div>
               <p className="text-[10px] font-black uppercase text-[var(--text-muted)]">Total Reach</p>
               <h4 className="text-xl font-black">2.4k</h4>
            </div>
         </Card>
         <Card variant="flat" padding="md" className="flex items-center gap-4 bg-white dark:bg-[var(--color-navy-900)] border-[var(--border-subtle)]">
            <div className="h-10 w-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
               <MessageSquare size={20} />
            </div>
            <div>
               <p className="text-[10px] font-black uppercase text-[var(--text-muted)]">Responses</p>
               <h4 className="text-xl font-black">56</h4>
            </div>
         </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
         {/* Editor / Creation Panel */}
         <div className="lg:col-span- realism-panel bg-white dark:bg-[var(--color-navy-900)] rounded-3xl border border-[var(--border-subtle)] overflow-hidden flex flex-col h-full lg:col-span-7">
            <div className="p-6 border-b border-[var(--border-subtle)] flex items-center justify-between">
               <h3 className="font-bold">Composer</h3>
               <div className="flex gap-2">
                  <Badge variant="navy" className="text-[9px]">BRICKED PREVIEW</Badge>
               </div>
            </div>
            <div className="p-8 space-y-6 flex-1">
               <div className="space-y-4">
                  <div>
                    <input 
                      type="text" 
                      placeholder="Announcement Title..." 
                      className="w-full text-2xl font-black tracking-tight border-none outline-none placeholder:opacity-30 p-0"
                    />
                    <div className="h-0.5 w-12 bg-[var(--color-gold-400)] mt-1" />
                  </div>
                  
                  <div className="flex gap-4">
                     <select className="bg-[var(--bg-app)] text-xs font-bold px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] outline-none">
                        <option>All Audience</option>
                        <option>Faculty Only</option>
                        <option>Parents & Students</option>
                     </select>
                     <div className="flex items-center gap-2 text-xs font-medium text-[var(--text-muted)]">
                        <Calendar size={14} />
                        Expires: May 01, 2026
                     </div>
                  </div>

                  <textarea 
                    placeholder="Start typing your institutional message..." 
                    className="w-full h-48 resize-none bg-transparent border-none outline-none text-sm leading-relaxed placeholder:opacity-40"
                  />
               </div>
            </div>
            <div className="p-6 bg-[var(--bg-app)]/50 border-t border-[var(--border-subtle)] flex items-center justify-between">
               <div className="flex gap-4">
                  <IconButton icon={<Lock size={16} />} label="Private" variant="ghost" />
                  <IconButton icon={<Trash2 size={16} />} label="Discard" variant="ghost" />
               </div>
               <Button variant="navy" className="gap-2" icon={<Save size={16} />}>Save & Publish</Button>
            </div>
         </div>

         {/* Noticeboard Feed */}
         <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center justify-between">
               <div className="flex bg-[var(--bg-surface-secondary)]/50 p-1 rounded-xl border border-[var(--border-subtle)]">
                 {['ACTIVE', 'DRAFTS', 'EXPIRED'].map((tab) => (
                   <button
                     key={tab}
                     onClick={() => setActiveSegment(tab as any)}
                     className={[
                       'px-3 py-1.5 rounded-lg text-xs font-bold transition-all',
                       activeSegment === tab 
                         ? 'bg-white shadow-sm text-[var(--color-navy-900)]' 
                         : 'text-[var(--text-muted)]'
                     ].join(' ')}
                   >
                     {tab}
                   </button>
                 ))}
               </div>
               <IconButton icon={<Filter size={16} />} label="Filter" variant="outline" size="sm" />
            </div>

            <div className="space-y-4">
               {announcements.map((a) => (
                  <Card key={a.id} variant="flat" className="group hover:ring-2 hover:ring-[var(--color-gold-400)]/30 transition-all bg-white dark:bg-[var(--color-navy-900)]">
                     <div className="p-5 flex gap-4">
                        <div className={['h-10 w-10 shrink-0 rounded-xl flex items-center justify-center', 
                           a.priority === 'High' ? 'bg-red-50 text-red-600' : 
                           a.priority === 'Medium' ? 'bg-orange-50 text-orange-600' : 
                           'bg-blue-50 text-blue-600'
                        ].join(' ')}>
                           {a.priority === 'High' ? <AlertCircle size={20} /> : <Megaphone size={20} />}
                        </div>
                        <div className="flex-1 space-y-2">
                           <div className="flex items-center justify-between">
                              <Badge variant={a.priority === 'High' ? 'gold' : 'navy'} className="text-[8px] py-0">{a.priority} Priority</Badge>
                              <span className="text-[10px] font-bold text-[var(--text-muted)]">{a.date}</span>
                           </div>
                           <h4 className="font-bold text-sm leading-tight group-hover:text-[var(--color-navy-800)] transition-colors">{a.title}</h4>
                           <div className="flex items-center justify-between pt-1">
                              <div className="flex items-center gap-3">
                                 <div className="flex items-center gap-1 text-[10px] font-bold text-[var(--text-secondary)]">
                                    <Users size={10} /> {a.audience}
                                 </div>
                                 <div className="flex items-center gap-1 text-[10px] font-bold text-[var(--text-secondary)]">
                                    <Eye size={10} /> {a.views}
                                 </div>
                              </div>
                              <IconButton icon={<ChevronRight size={14} />} label="View" variant="ghost" size="sm" />
                           </div>
                        </div>
                     </div>
                  </Card>
               ))}
            </div>

            <Button variant="outline" className="w-full text-xs font-black uppercase tracking-widest py-6 border-dashed">
               View Full Archive
            </Button>
         </div>
      </div>
    </div>
  );
}
