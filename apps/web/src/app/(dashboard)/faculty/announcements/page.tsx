'use client';

import { 
  Bell, 
  Plus, 
  Search, 
  Calendar, 
  Clock, 
  Users, 
  Trash2, 
  Edit2,
  Send,
  MoreVertical,
  CheckCircle2
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import { Avatar } from '@/components/ui/Avatar';

export default function FacultyAnnouncementsPage() {
  const announcements = [
    {
      id: 'ann-1',
      title: 'Winter Mock Exam Schedule Released',
      content: 'The final schedule for the Winter Mock Exams is now available in the resources tab. Please download it and check your seating arrangements.',
      author: 'Academic Office',
      date: 'Today, 10:45 AM',
      type: 'Institutional',
      recipients: 'All Students, All Parents',
      status: 'Published',
    },
    {
      id: 'ann-2',
      title: 'Advanced Mathematics: Quiz Postponed',
      content: 'The quiz scheduled for tomorrow has been moved to next Tuesday to allow for more revision on Integrals.',
      author: 'Dr. James Smith',
      date: 'Yesterday, 4:20 PM',
      type: 'Course Specific',
      recipients: 'Mathematics Year 12',
      status: 'Published',
    },
    {
      id: 'ann-3',
      title: 'Science Lab Maintenance Notice',
      content: 'Lab 4 will be closed for maintenance this Friday. All physics practicals will be relocated to Lab 2.',
      author: 'Faculty Admin',
      date: '2 days ago',
      type: 'Facility',
      recipients: 'Science Department',
      status: 'Archived',
    },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <section className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight md:text-4xl">Campus Communications</h1>
          <p className="text-[var(--text-secondary)] mt-1">Broadcast official notices, curriculum updates, and institutional reminders.</p>
        </div>
        <Button className="gap-2 shadow-lg bg-[var(--color-gold-400)] text-[var(--color-navy-950)] hover:bg-[var(--color-gold-500)] font-bold">
           <Plus size={18} /> New Announcement
        </Button>
      </section>

      <div className="grid gap-8 lg:grid-cols-12 items-start">
        {/* Active Communications List */}
        <div className="lg:col-span-8 space-y-6">
           <div className="flex items-center gap-4">
              <div className="relative flex-1">
                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={18} />
                 <Input placeholder="Search past announcements..." className="pl-10 h-10 w-full" />
              </div>
              <Button variant="outline" className="h-10 px-4 gap-2">Filter <Clock size={16} /></Button>
           </div>

           <div className="space-y-4">
             {announcements.map((ann) => (
               <Card key={ann.id} variant="default" padding="none" className="overflow-hidden group hover:border-[var(--color-gold-400)] transition-all">
                  <div className="p-5 flex flex-col md:flex-row gap-6">
                     <div className="flex-1 space-y-3">
                        <div className="flex items-center justify-between">
                           <div className="flex items-center gap-2">
                              <Badge variant={ann.type === 'Institutional' ? 'navy' : 'flat'} className="text-[10px] font-bold uppercase tracking-widest">{ann.type}</Badge>
                              <span className="text-[10px] text-[var(--text-muted)] font-bold uppercase tracking-widest">{ann.date}</span>
                           </div>
                           <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                              <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500 hover:bg-red-50"><Trash2 size={16} /></Button>
                              <Button variant="ghost" size="icon" className="h-8 w-8"><Edit2 size={16} /></Button>
                           </div>
                        </div>
                        <h3 className="font-heading font-bold text-lg">{ann.title}</h3>
                        <p className="text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-2">{ann.content}</p>
                        
                        <div className="flex items-center gap-6 pt-2">
                           <div className="flex items-center gap-2 text-[10px] font-bold text-[var(--text-muted)]">
                              <Users size={14} /> <span className="text-[var(--text-primary)]">Target:</span> {ann.recipients}
                           </div>
                           <div className="flex items-center gap-2 text-[10px] font-bold text-emerald-600 uppercase">
                              <CheckCircle2 size={14} /> {ann.status}
                           </div>
                        </div>
                     </div>
                  </div>
               </Card>
             ))}
           </div>
           <Button variant="ghost" className="w-full text-xs font-bold uppercase tracking-widest text-[var(--text-muted)]">View Archive</Button>
        </div>

        {/* Global Sidebar - Quick Actions */}
        <div className="lg:col-span-4 space-y-6">
           <Card variant="flat" padding="lg" className="bg-[var(--bg-surface-secondary)]/50 border-[var(--border-subtle)] space-y-6">
              <div className="space-y-1">
                 <h4 className="font-heading font-bold text-sm">Communication Stats</h4>
                 <p className="text-[10px] text-[var(--text-muted)]">Current academic term engagement</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                 <div className="p-4 bg-white dark:bg-[var(--color-navy-900)] rounded-xl border border-[var(--border-subtle)]">
                    <p className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-tight">Sent Notices</p>
                    <p className="text-2xl font-black text-[var(--color-navy-800)] dark:text-[var(--color-gold-400)]">24</p>
                 </div>
                 <div className="p-4 bg-white dark:bg-[var(--color-navy-900)] rounded-xl border border-[var(--border-subtle)]">
                    <p className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-tight">Open Rate</p>
                    <p className="text-2xl font-black text-emerald-600">92%</p>
                 </div>
              </div>

              <div className="space-y-4 pt-4 mt-4 border-t border-[var(--border-subtle)]">
                 <h5 className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)] mb-3">Recent Contributors</h5>
                 {[
                    { name: 'Dr. James Smith', role: 'Mathematics', id: 'AA' },
                    { name: 'Prof. Sarah Chen', role: 'Physics', id: 'SC' }
                 ].map((user) => (
                    <div key={user.name} className="flex items-center gap-3">
                       <Avatar size="xs" initials={user.id} />
                       <div className="flex-1 overflow-hidden">
                          <p className="text-xs font-bold truncate">{user.name}</p>
                          <p className="text-[9px] text-[var(--text-muted)]">{user.role}</p>
                       </div>
                    </div>
                 ))}
              </div>

              <Button className="w-full gap-2 shadow-xl bg-[var(--color-navy-950)] text-white hover:bg-[var(--color-navy-900)]" size="lg">
                 <Send size={18} /> Broadcast Now
              </Button>
           </Card>
        </div>
      </div>
    </div>
  );
}
