'use client';

import React, { useState } from 'react';
import { 
  MessageSquare, 
  Broadcast, 
  Send, 
  Clock, 
  Users, 
  Activity, 
  Mail, 
  Phone, 
  Bell, 
  CheckCircle2, 
  Plus, 
  Search, 
  Filter,
  MoreVertical,
  ArrowUpRight,
  TrendingUp,
  FileText
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import { Avatar } from '@/components/ui/Avatar';
import { IconButton } from '@/components/ui/IconButton';

const engagementData = [
  { name: 'App Notification', value: 65, color: '#03244B' },
  { name: 'School Email', value: 25, color: '#64748b' },
  { name: 'SMS / Text', value: 10, color: '#EDC54C' },
];

const logs = [
  { id: 'COM-001', subject: 'Term 1 Final Grades Published', recipient: 'All Students & Parents', date: 'April 12, 2026', engagement: '92%', status: 'Delivered' },
  { id: 'COM-002', subject: 'Campus Maintenance Notice', recipient: 'All Staff', date: 'April 11, 2026', engagement: '100%', status: 'Delivered' },
  { id: 'COM-003', subject: 'Upcoming Parent-Teacher Consultation', recipient: 'Parent Cohort 2026', date: 'April 10, 2026', engagement: '74%', status: 'Active' },
  { id: 'COM-004', subject: 'Scholarship Application Deadline', recipient: 'Senior Cohort', date: 'April 08, 2026', engagement: '45%', status: 'Delivered' },
];

export default function AdministrativeCommunicationsPage() {
  const [activeTab, setActiveTab] = useState<'TERMINAL' | 'LOGS'>('TERMINAL');

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Header */}
      <section className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight">Communications <span className="text-[var(--color-navy-700)]">Hub</span></h1>
          <p className="text-[var(--text-secondary)] mt-1 font-medium">Send and manage school messages across the platform.</p>
        </div>
        <div className="flex bg-[var(--bg-surface-secondary)]/50 p-1 rounded-xl border border-[var(--border-subtle)]">
           <button 
             onClick={() => setActiveTab('TERMINAL')}
             className={[
               'px-4 py-2 text-xs font-black uppercase tracking-widest rounded-lg transition-all',
               activeTab === 'TERMINAL' ? 'bg-[var(--color-navy-900)] text-white shadow-lg' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
             ].join(' ')}
           >
              Send Message
           </button>
           <button 
             onClick={() => setActiveTab('LOGS')}
             className={[
               'px-4 py-2 text-xs font-black uppercase tracking-widest rounded-lg transition-all',
               activeTab === 'LOGS' ? 'bg-[var(--color-navy-900)] text-white shadow-lg' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
             ].join(' ')}
           >
              Message History
           </button>
        </div>
      </section>

      {activeTab === 'TERMINAL' ? (
        <div className="grid gap-8 lg:grid-cols-12 items-start">
           {/* Terminal Input */}
           <div className="lg:col-span-7 space-y-6">
              <Card variant="default" padding="lg" className="border-t-4 border-t-[var(--color-gold-500)] shadow-2xl">
                 <div className="flex items-center gap-3 mb-8">
                    <div className="h-12 w-12 rounded-xl bg-[var(--color-navy-950)] text-white flex items-center justify-center shadow-lg">
                       <Send size={20} />
                    </div>
                    <div>
                       <h3 className="font-heading font-bold text-lg leading-tight text-[var(--color-navy-950)] dark:text-white">New Message</h3>
                       <p className="text-xs text-[var(--text-muted)] font-medium">Compose and send messages to students, parents, or staff.</p>
                    </div>
                 </div>

                 <form className="space-y-6">
                    <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)]">Target Audience / Cohort</label>
                       <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                          {['ALL', 'STAFF', 'STUDENTS', 'PARENTS'].map((role) => (
                            <button key={role} type="button" className="px-3 py-2 border border-[var(--border-subtle)] rounded-lg text-[10px] font-bold uppercase tracking-tight hover:border-[var(--color-gold-400)] hover:bg-[var(--bg-surface-secondary)] transition-all">
                               {role}
                            </button>
                          ))}
                       </div>
                    </div>

                    <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)]">Subject / Title</label>
                       <Input placeholder="Enter the primary theme of this broadcast..." className="font-bold text-sm h-12" />
                    </div>

                    <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)]">Message Content</label>
                       <textarea 
                         placeholder="Enter your message here..." 
                         className="w-full bg-[var(--bg-app)] border border-[var(--border-subtle)] rounded-xl p-5 text-sm min-h-[160px] focus:border-[var(--color-gold-400)] outline-none transition-all resize-none font-medium leading-relaxed"
                       />
                    </div>

                    <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)]">Communication Channels</label>
                       <div className="flex gap-4">
                          <label className="flex items-center gap-2 cursor-pointer group">
                             <div className="h-4 w-4 rounded border-2 border-[var(--border-subtle)] group-hover:border-[var(--color-gold-500)] transition-colors" />
                             <span className="text-[10px] font-bold uppercase text-[var(--text-muted)]">In-App Notification</span>
                          </label>
                          <label className="flex items-center gap-2 cursor-pointer group">
                             <div className="h-4 w-4 rounded border-2 border-[var(--border-subtle)] group-hover:border-[var(--color-gold-500)] transition-colors" />
                             <span className="text-[10px] font-bold uppercase text-[var(--text-muted)]">Official Email</span>
                          </label>
                          <label className="flex items-center gap-2 cursor-pointer group opacity-50">
                             <div className="h-4 w-4 rounded border-2 border-[var(--border-subtle)]" />
                             <span className="text-[10px] font-bold uppercase text-[var(--text-muted)]">SMS Gateway (Pro)</span>
                          </label>
                       </div>
                    </div>

                    <div className="pt-6 flex gap-3">
                       <Button size="lg" className="flex-1 gap-2 shadow-xl shadow-navy-900/20 bg-[var(--color-navy-950)] text-white hover:bg-black transition-all">
                          <Send size={18} /> Send Message Now
                       </Button>
                       <Button variant="outline" size="lg" className="px-8 border-[var(--border-subtle)]">Schedule</Button>
                    </div>
                 </form>
              </Card>

              <div className="grid gap-4 sm:grid-cols-3">
                 <Card variant="default" padding="md" className="flex flex-col items-center text-center space-y-2">
                    <div className="h-10 w-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center"><Bell size={20} /></div>
                    <p className="text-[10px] font-bold uppercase text-[var(--text-muted)] mb-1">Push Reach</p>
                    <p className="text-xl font-black">4,822</p>
                 </Card>
                 <Card variant="default" padding="md" className="flex flex-col items-center text-center space-y-2">
                    <div className="h-10 w-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center"><Mail size={20} /></div>
                    <p className="text-[10px] font-bold uppercase text-[var(--text-muted)] mb-1">Email Delivered</p>
                    <p className="text-xl font-black">100%</p>
                 </Card>
                 <Card variant="default" padding="md" className="flex flex-col items-center text-center space-y-2">
                    <div className="h-10 w-10 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center"><Phone size={20} /></div>
                    <p className="text-[10px] font-bold uppercase text-[var(--text-muted)] mb-1">Gateway Ping</p>
                    <p className="text-xl font-black text-emerald-500">Active</p>
                 </Card>
              </div>
           </div>

           {/* Metrics Sidebar */}
           <div className="lg:col-span-5 space-y-6">
              <Card variant="default" padding="lg" className="relative overflow-hidden">
                 <div className="mb-6 flex justify-between items-start">
                    <div>
                       <h3 className="font-heading font-bold text-lg tracking-tight">Channel Engagement</h3>
                       <p className="text-xs text-[var(--text-muted)] mt-0.5">Distribution of user interaction by medium.</p>
                    </div>
                    <Activity className="text-[var(--color-navy-800)] opacity-20" size={32} />
                 </div>
                 <div className="h-[240px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                       <PieChart>
                          <Pie
                            data={engagementData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            {engagementData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', fontSize: '11px' }} />
                       </PieChart>
                    </ResponsiveContainer>
                 </div>
                 <div className="space-y-3 mt-4">
                    {engagementData.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between p-2 rounded-lg bg-[var(--bg-surface-secondary)]/50 border border-[var(--border-subtle)]">
                         <div className="flex items-center gap-2">
                            <div className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
                            <span className="text-[10px] font-black uppercase tracking-widest">{item.name}</span>
                         </div>
                         <span className="text-xs font-bold text-[var(--color-navy-700)]">{item.value}%</span>
                      </div>
                    ))}
                 </div>
              </Card>

              <Card variant="flat" padding="lg" className="bg-[var(--color-navy-950)] text-white border-none shadow-2xl relative overflow-hidden">
                 <div className="absolute top-0 right-0 p-8 opacity-5">
                    <TrendingUp size={120} />
                 </div>
                 <h4 className="font-heading font-bold text-sm uppercase tracking-widest text-navy-400 mb-6">Interaction Rate</h4>
                 <div className="space-y-6 relative z-10">
                    <div className="flex items-end gap-3 text-emerald-400">
                       <h3 className="text-4xl font-black">82%</h3>
                       <span className="text-xs font-bold mb-1 flex items-center gap-1"><ArrowUpRight size={14} /> +12% this week</span>
                    </div>
                    <p className="text-[10px] font-medium text-navy-300 leading-relaxed uppercase tracking-widest">Aggregate interaction rate across all institutional announcement channels.</p>
                    <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                       <div className="h-full bg-[var(--color-gold-400)] transition-all duration-1000" style={{ width: '82%' }} />
                    </div>
                 </div>
              </Card>
           </div>
        </div>
      ) : (
        <Card variant="default" padding="none" className="overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
           <div className="p-6 border-b border-[var(--border-subtle)] flex flex-col md:flex-row md:items-center justify-between gap-4">
              <h3 className="font-heading font-bold text-lg tracking-tight">Broadcast History <span className="text-[var(--color-navy-600)]">& Analysis</span></h3>
              <div className="flex items-center gap-2">
                 <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={16} />
                    <Input placeholder="Filter by subject or date..." className="pl-9 h-9 w-[280px]" />
                 </div>
                 <IconButton icon={<Filter size={16} />} label="Filter" variant="ghost" size="sm" />
              </div>
           </div>
           <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                 <thead>
                    <tr className="bg-[var(--bg-surface-secondary)]/30 border-b border-[var(--border-subtle)] uppercase">
                       <th className="p-4 text-[10px] font-bold tracking-widest text-[var(--text-muted)]">Communication Details</th>
                       <th className="p-4 text-[10px] font-bold tracking-widest text-[var(--text-muted)]">Recipient Context</th>
                       <th className="p-4 text-[10px] font-bold tracking-widest text-[var(--text-muted)]">Transmission Date</th>
                       <th className="p-4 text-[10px] font-bold tracking-widest text-[var(--text-muted)]">Engagement</th>
                       <th className="p-4 text-[10px] font-bold tracking-widest text-[var(--text-muted)]">Status</th>
                       <th className="p-4 text-[10px] font-bold tracking-widest text-[var(--text-muted)] text-right">Audit</th>
                    </tr>
                 </thead>
                 <tbody>
                    {logs.map((log) => (
                      <tr key={log.id} className="border-b last:border-none border-[var(--border-subtle)] hover:bg-[var(--bg-surface-secondary)]/20 transition-colors group">
                         <td className="p-4">
                            <p className="text-xs font-bold leading-tight tracking-tight">{log.subject}</p>
                            <p className="text-[10px] font-black text-[var(--color-navy-700)] mt-0.5">{log.id}</p>
                         </td>
                         <td className="p-4">
                            <div className="flex items-center gap-2">
                               <Users size={14} className="text-[var(--text-muted)]" />
                               <span className="text-[11px] font-bold tracking-tight text-[var(--text-secondary)]">{log.recipient}</span>
                            </div>
                         </td>
                         <td className="p-4">
                            <div className="flex items-center gap-2 text-[var(--text-muted)]">
                               <Clock size={14} />
                               <span className="text-[11px] font-medium tracking-tight whitespace-nowrap">{log.date}</span>
                            </div>
                         </td>
                         <td className="p-4">
                            <div className="flex items-center gap-2">
                               <span className="text-xs font-black text-[var(--color-navy-900)] dark:text-[var(--color-gold-400)]">{log.engagement}</span>
                               <div className="h-1.5 w-16 bg-[var(--bg-surface-secondary)] rounded-full overflow-hidden">
                                  <div className="h-full bg-emerald-500" style={{ width: log.engagement }} />
                               </div>
                            </div>
                         </td>
                         <td className="p-4">
                            <Badge variant={log.status === 'Delivered' ? 'navy' : 'gold'} className="px-2 py-0.5 text-[9px] font-black uppercase tracking-widest">
                               {log.status}
                            </Badge>
                         </td>
                         <td className="p-4 text-right">
                            <IconButton icon={<MoreVertical size={16} />} label="More" variant="ghost" size="sm" />
                         </td>
                      </tr>
                    ))}
                 </tbody>
              </table>
           </div>
        </Card>
      )}
    </div>
  );
}
