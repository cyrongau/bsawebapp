'use client';

import React, { useState } from 'react';
import { 
  Shield, 
  Settings, 
  Calendar, 
  Building, 
  Globe, 
  Zap, 
  Lock, 
  Database, 
  BrainCircuit, 
  Bell, 
  Eye, 
  ChevronRight,
  Save,
  Clock,
  Activity,
  UserCheck,
  Plus
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import { IconButton } from '@/components/ui/IconButton';

export default function AdministrativeSettingsPage() {
  const [activeSegment, setActiveSegment] = useState<'INSTITUTION' | 'ACADEMIC' | 'SYSTEM' | 'AI'>('INSTITUTION');


  const settingsSegments = [
    { id: 'INSTITUTION', label: 'School Profile', icon: <Building size={16} /> },
    { id: 'ACADEMIC', label: 'Academic Calendar', icon: <Calendar size={16} /> },
    { id: 'SYSTEM', label: 'Security', icon: <Shield size={16} /> },
    { id: 'AI', label: 'AI Settings', icon: <BrainCircuit size={16} /> },
  ] as const;

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Header */}
      <section className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight text-[var(--color-navy-950)] dark:text-white">
            School <span className="text-[var(--color-gold-500)]">Settings</span>
          </h1>
          <p className="text-[var(--text-secondary)] mt-1 font-medium">Change school details, academic calendar, and security.</p>
        </div>
        <div className="flex items-center gap-2">
           <Button variant="outline" className="gap-2">Discard</Button>
           <Button className="gap-2 bg-[var(--color-navy-950)] text-white shadow-xl shadow-navy-900/10">
              <Save size={16} /> Save Settings
           </Button>
        </div>
      </section>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Navigation Sidebar */}
        <aside className="lg:col-span-3 space-y-4">
           <div className="bg-[var(--bg-surface-secondary)]/50 border border-[var(--border-subtle)] rounded-2xl p-2 space-y-1">
              {settingsSegments.map((segment) => (
                <button
                  key={segment.id}
                  onClick={() => setActiveSegment(segment.id)}
                  className={[
                    'w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all',
                    activeSegment === segment.id 
                      ? 'bg-[var(--color-navy-900)] text-white shadow-md shadow-navy-900/20' 
                      : 'text-[var(--text-muted)] hover:bg-[var(--bg-surface-secondary)] hover:text-[var(--text-primary)]'
                  ].join(' ')}
                >
                   {segment.icon}
                   {segment.label}
                   {activeSegment === segment.id && <ChevronRight size={14} className="ml-auto opacity-50" />}
                </button>
              ))}
           </div>

           <Card variant="flat" padding="lg" className="bg-[var(--bg-app)] border border-[var(--border-subtle)] flex flex-col items-center text-center space-y-3">
              <div className="h-12 w-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100">
                 <Lock size={20} />
              </div>
              <div>
                 <p className="text-[10px] font-black uppercase tracking-widest text-[var(--color-navy-900)]">System Status</p>
                 <p className="text-sm font-bold mt-1">System Secure</p>
                 <p className="text-[10px] text-[var(--text-muted)] mt-1">Last check: April 14, 2026</p>
              </div>
           </Card>
        </aside>

        {/* Content Area */}
        <main className="lg:col-span-9 space-y-8">
           {activeSegment === 'INSTITUTION' && (
             <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
                <Card variant="default" padding="lg" className="space-y-6 shadow-sm border-t-2 border-t-[var(--color-navy-900)]">
                   <div className="flex items-center gap-3">
                      <div className="h-4 w-1 bg-[var(--color-gold-500)] rounded-full" />
                      <h3 className="font-heading font-bold text-lg tracking-tight">School Details</h3>
                   </div>
                   <div className="grid gap-6 md:grid-cols-2">
                      <div className="space-y-2">
                         <label className="text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)]">Official School Name</label>
                         <Input defaultValue="Best Academy International" className="font-bold" />
                      </div>
                      <div className="space-y-2">
                         <label className="text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)]">School Domain</label>
                         <Input defaultValue="bestacademy.so" className="font-bold" />
                      </div>
                      <div className="space-y-2">
                         <label className="text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)]">Contact Email</label>
                         <Input defaultValue="admin@bestacademy.so" />
                      </div>
                      <div className="space-y-2">
                         <label className="text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)]">Official Phone</label>
                         <Input defaultValue="+252 61 7890000" />
                      </div>
                   </div>
                   <div className="space-y-2 pt-4">
                      <label className="text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)]">School Address</label>
                      <textarea className="w-full bg-[var(--bg-app)] border border-[var(--border-subtle)] rounded-xl p-4 text-sm font-medium focus:border-[var(--color-gold-400)] outline-none min-h-[100px] resize-none" defaultValue="Km4 Area, Wadajir District, Mogadishu, Somalia" />
                   </div>
                </Card>

                <Card variant="default" padding="lg" className="space-y-6">
                   <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                         <div className="h-4 w-1 bg-[var(--color-gold-500)] rounded-full" />
                         <h3 className="font-heading font-bold text-lg tracking-tight">Logo & Branding</h3>
                      </div>
                   </div>
                   
                   <div className="grid gap-6 md:grid-cols-3">
                      <div className="space-y-3">
                         <p className="text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)]">Institutional Logo</p>
                         <div className="relative group overflow-hidden border border-[var(--border-subtle)] rounded-2xl h-32 flex flex-col items-center justify-center bg-[var(--bg-surface-secondary)] hover:border-[var(--color-gold-400)] transition-all cursor-pointer">
                            <div className="h-14 w-14 rounded-xl bg-[var(--color-navy-900)] text-white flex items-center justify-center font-black text-2xl shadow-lg group-hover:scale-110 transition-transform">B</div>
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                               <Button variant="white" size="sm" className="text-[10px] font-black uppercase tracking-widest h-8">Change</Button>
                            </div>
                         </div>
                      </div>

                      <div className="space-y-3">
                         <p className="text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)]">Favicon (32x32)</p>
                         <div className="border border-[var(--border-subtle)] border-dashed rounded-2xl h-32 flex flex-col items-center justify-center bg-[var(--bg-surface-secondary)]/30 hover:bg-[var(--bg-surface-secondary)] transition-all cursor-pointer">
                            <Plus size={24} className="text-[var(--text-muted)] opacity-50 mb-2" />
                            <span className="text-[10px] font-bold text-[var(--text-muted)]">Upload .ico</span>
                         </div>
                      </div>

                      <div className="space-y-3">
                         <p className="text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)]">App Splash Logo</p>
                         <div className="border border-[var(--border-subtle)] border-dashed rounded-2xl h-32 flex flex-col items-center justify-center bg-[var(--bg-surface-secondary)]/30 hover:bg-[var(--bg-surface-secondary)] transition-all cursor-pointer">
                            <Plus size={24} className="text-[var(--text-muted)] opacity-50 mb-2" />
                            <span className="text-[10px] font-bold text-[var(--text-muted)]">Upload .png</span>
                         </div>
                      </div>
                   </div>

                   <div className="pt-4 space-y-4 border-t border-[var(--border-subtle)] pt-6 flex items-center justify-between">
                      <span className="text-xs font-bold">Theme Primary Color</span>
                      <div className="flex gap-2">
                         {['#03244B', '#ea580c', '#1e3a8a', '#10b981'].map((c) => (
                            <button 
                              key={c} 
                              className={['h-6 w-6 rounded-full border-2 transition-transform hover:scale-125', c === '#03244B' ? 'border-[var(--color-gold-400)] scale-110' : 'border-transparent'].join(' ')} 
                              style={{ backgroundColor: c }} 
                            />
                         ))}
                         <button className="h-6 w-6 rounded-full border border-[var(--border-subtle)] bg-white flex items-center justify-center">
                            <Plus size={10} className="text-[var(--text-muted)]" />
                          </button>
                      </div>
                   </div>
                </Card>
             </div>
           )}

           {activeSegment === 'ACADEMIC' && (
             <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
                <Card variant="default" padding="lg" className="space-y-6">
                   <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                         <div className="h-4 w-1 bg-[var(--color-gold-500)] rounded-full" />
                         <h3 className="font-heading font-bold text-lg tracking-tight">Term Cycles</h3>
                      </div>
                      <Button variant="outline" size="sm" className="gap-2"><Plus size={14} /> Add Term</Button>
                   </div>
                   <div className="space-y-3">
                      {[
                        { term: 'Academic Year 2025/2026 - Term 2', status: 'Scheduled', start: 'May 10, 2026', end: 'Aug 15, 2026' },
                        { term: 'Academic Year 2025/2026 - Term 1', status: 'Active', start: 'Jan 15, 2026', end: 'Apr 30, 2026' },
                      ].map((term, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-secondary)]/30">
                           <div className="flex items-center gap-4">
                              <Calendar size={20} className="text-[var(--text-muted)]" />
                              <div>
                                 <p className="text-sm font-bold tracking-tight">{term.term}</p>
                                 <p className="text-[10px] text-[var(--text-muted)] font-medium">{term.start} — {term.end}</p>
                              </div>
                           </div>
                           <Badge variant={term.status === 'Active' ? 'navy' : 'gold'}>{term.status}</Badge>
                        </div>
                      ))}
                   </div>
                </Card>
             </div>
           )}

           {activeSegment === 'SYSTEM' && (
             <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
                <Card variant="default" padding="lg" className="space-y-8">
                   <div className="space-y-4">
                      <div className="flex items-center gap-3">
                         <div className="h-4 w-1 bg-[var(--color-navy-900)] rounded-full" />
                         <h3 className="font-heading font-bold text-lg tracking-tight">Login Activity</h3>
                      </div>
                      <div className="space-y-1">
                         {[
                           { event: 'Admin Login', user: 'admin_adm', result: 'Success', time: '2 mins ago', ip: '197.64.22.1' },
                           { event: 'Permission Change', user: 'system_ctl', result: 'Success', time: '1 hour ago', ip: 'Internal' },
                           { event: 'IP Blocked', user: 'Firewall', result: 'Blocked', time: '3 hours ago', ip: '103.22.10.4' },
                         ].map((log, idx) => (
                           <div key={idx} className="flex items-center justify-between p-3 border-b last:border-none border-[var(--border-subtle)] text-[10px] group transition-colors hover:bg-[var(--bg-surface-secondary)]/40">
                              <div className="flex items-center gap-4">
                                 <div className={['h-2 w-2 rounded-full', log.result === 'Success' ? 'bg-emerald-500' : 'bg-red-500'].join(' ')} />
                                 <div>
                                    <p className="font-bold text-[var(--text-primary)]">{log.event}</p>
                                    <p className="text-[var(--text-muted)] font-medium flex items-center gap-1"><UserCheck size={10} /> {log.user} | <Globe size={10} /> {log.ip}</p>
                                 </div>
                              </div>
                              <span className="text-[var(--text-muted)] font-medium">{log.time}</span>
                           </div>
                         ))}
                      </div>
                      <Button variant="ghost" size="sm" className="w-full text-[9px] font-black uppercase tracking-[0.2em] text-[var(--color-navy-400)]">View Full History →</Button>
                   </div>
                </Card>
             </div>
           )}

           {activeSegment === 'AI' && (
             <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
                <Card variant="flat" padding="lg" className="bg-[var(--color-navy-950)] text-white border-none shadow-2xl relative overflow-hidden">
                   <div className="absolute top-0 right-0 p-8 opacity-5">
                      <BrainCircuit size={160} />
                   </div>
                   <div className="flex items-center gap-3 mb-6 relative z-10">
                      <div className="h-4 w-1 bg-[var(--color-gold-400)] rounded-full" />
                      <h3 className="font-heading font-bold text-lg tracking-tight">Phase 6: AI Intelligence Layer</h3>
                   </div>
                   <p className="text-sm text-navy-300 leading-relaxed max-w-lg mb-8 relative z-10">
                      Configure your school Large Language Models, prompt templates, and autonomous agent parameters. Currently in early access for School Administrators.
                   </p>
                   
                   <div className="grid gap-4 md:grid-cols-2 relative z-10">
                      <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-3">
                         <p className="text-[10px] font-black uppercase tracking-widest text-navy-400">Primary Model Hub</p>
                         <select className="w-full bg-white/10 border-white/20 rounded-lg p-2 text-xs font-bold outline-none">
                            <option>Claude-3.5-Sonnet (Production)</option>
                            <option>GPT-4o (Standard)</option>
                            <option>Gemini-1.5-Pro (Analytic)</option>
                         </select>
                      </div>
                      <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-3">
                         <p className="text-[10px] font-black uppercase tracking-widest text-navy-400">AI Creativity</p>
                         <div className="h-2 w-full bg-white/10 rounded-full relative">
                            <div className="absolute h-4 w-4 rounded-full bg-[var(--color-gold-400)] top-1/2 -translate-y-1/2 left-[30%]" />
                         </div>
                         <p className="text-[10px] text-right font-bold text-[var(--color-gold-400)]">Concise</p>
                      </div>
                   </div>
                </Card>

                <div className="grid gap-6 md:grid-cols-2">
                   <Card variant="default" padding="lg" className="space-y-4">
                      <div className="flex items-center gap-2">
                         <Bell size={16} className="text-[var(--color-navy-800)]" />
                         <span className="text-[10px] font-black uppercase tracking-widest">Autonomous Alerts</span>
                      </div>
                      <p className="text-xs text-[var(--text-muted)] font-medium">Enable AI to automatically detect at-risk student behavior and suggest interventions.</p>
                      <div className="flex items-center justify-between pt-2">
                         <span className="text-xs font-bold">Risk Detection Pipeline</span>
                         <div className="h-6 w-11 bg-emerald-500 rounded-full flex items-center px-1">
                            <div className="h-4 w-4 bg-white rounded-full ml-auto" />
                         </div>
                      </div>
                   </Card>
                   <Card variant="default" padding="lg" className="space-y-4">
                      <div className="flex items-center gap-2">
                         <Database size={16} className="text-[var(--color-navy-800)]" />
                         <span className="text-[10px] font-black uppercase tracking-widest">RAG Indexing</span>
                      </div>
                      <p className="text-xs text-[var(--text-muted)] font-medium">Auto-index curriculum and institutional policies for AI augmented support.</p>
                      <div className="flex items-center justify-between pt-2">
                         <span className="text-xs font-bold">Real-time Indexing</span>
                         <div className="h-6 w-11 bg-emerald-500 rounded-full flex items-center px-1">
                            <div className="h-4 w-4 bg-white rounded-full ml-auto" />
                         </div>
                      </div>
                   </Card>
                </div>
             </div>
           )}
        </main>
      </div>
    </div>
  );
}
