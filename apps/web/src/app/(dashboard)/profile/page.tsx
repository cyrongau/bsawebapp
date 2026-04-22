'use client';

import { 
  User, 
  Mail, 
  Shield, 
  Settings, 
  Bell, 
  Lock, 
  Globe, 
  CheckCircle2,
  Calendar,
  Layers,
  GraduationCap,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { Input } from '@/components/ui/Input';

export default function ProfilePage() {
  // Mock current user based on simulated role logic
  const user = {
    name: 'Ahmed Ali',
    email: 'ahmed.ali@bestacademy.so',
    role: 'Student',
    id: 'STU-2026-001',
    isInternal: true, // Internal Student specific
    grade: 'Year 12',
    stream: 'Science A',
    semester: 'Spring Semester',
    year: '2025/2026',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    joined: 'August 2024',
    status: 'Verified'
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <section className="flex flex-col md:flex-row items-center gap-6 pb-6 border-b border-[var(--border-subtle)]">
         <div className="relative group">
            <Avatar src={user.avatar} initials={user.name[0]} size="2xl" ring className="ring-offset-4 ring-[var(--color-navy-950)] dark:ring-[var(--color-gold-400)] transition-all duration-300 transform group-hover:scale-105" />
            <button className="absolute bottom-2 right-2 bg-white dark:bg-[var(--color-navy-800)] rounded-full p-2 shadow-xl border border-[var(--border-subtle)] hover:scale-110 transition-transform">
               <Settings size={16} />
            </button>
         </div>
         <div className="flex-1 text-center md:text-left space-y-2">
            <div className="flex flex-col md:flex-row md:items-center gap-3">
               <h1 className="text-3xl font-black">{user.name}</h1>
               <div className="flex items-center justify-center md:justify-start gap-2">
                  <Badge variant="gold" className="text-[10px] uppercase font-bold tracking-widest px-3">{user.role}</Badge>
                  <Badge variant="flat" className="bg-emerald-500/10 text-emerald-600 text-[10px] font-bold gap-1">
                     <CheckCircle2 size={12} /> {user.status}
                  </Badge>
               </div>
            </div>
            <p className="text-[var(--text-muted)] font-medium flex items-center justify-center md:justify-start gap-2">
               <Mail size={16} /> {user.email}
            </p>
         </div>
         <div className="flex gap-2">
            <Button variant="outline" className="gap-2">Edit Details</Button>
            <Button className="bg-[var(--color-navy-950)] text-[var(--color-gold-400)] hover:bg-[var(--color-navy-900)]">Settings</Button>
         </div>
      </section>

      <div className="grid gap-8 md:grid-cols-3">
         {/* Sidebar Navigation */}
         <div className="space-y-4">
            <Card variant="default" padding="none" className="overflow-hidden border-[var(--border-subtle)]">
               <div className="flex flex-col divide-y divide-[var(--border-subtle)]">
                  <button className="flex items-center gap-3 px-6 py-4 text-sm font-bold bg-[var(--bg-surface-secondary)]/50 text-[var(--color-navy-950)] dark:text-white transition-colors">
                     <User size={18} className="text-[var(--color-gold-500)]" /> Personal Information
                  </button>
                  <button className="flex items-center gap-3 px-6 py-4 text-sm font-medium text-[var(--text-muted)] hover:bg-[var(--bg-surface-secondary)]/30 hover:text-[var(--text-primary)] transition-colors text-left">
                     <Lock size={18} /> Account Security
                  </button>
                  <button className="flex items-center gap-3 px-6 py-4 text-sm font-medium text-[var(--text-muted)] hover:bg-[var(--bg-surface-secondary)]/30 hover:text-[var(--text-primary)] transition-colors text-left">
                     <Bell size={18} /> Notifications
                  </button>
                  <button className="flex items-center gap-3 px-6 py-4 text-sm font-medium text-[var(--text-muted)] hover:bg-[var(--bg-surface-secondary)]/30 hover:text-[var(--text-primary)] transition-colors text-left">
                     <Shield size={18} /> Privacy & Permissions
                  </button>
               </div>
            </Card>

            <Card variant="navy" padding="lg" className="bg-gradient-to-br from-[var(--color-navy-950)] to-[var(--color-navy-800)] border-none relative overflow-hidden">
               <div className="relative z-10 space-y-2 text-white">
                  <h4 className="font-heading font-bold flex items-center gap-2">
                     <Sparkles size={16} className="text-[var(--color-gold-400)]" /> Premium Student
                  </h4>
                  <p className="text-[10px] text-navy-100 opacity-80 leading-relaxed font-medium">
                     Your verified institutional status provides full access to physical laboratory bookings and advanced research papers.
                  </p>
               </div>
               <div className="absolute -right-6 -bottom-6 h-20 w-20 rounded-full bg-[var(--color-gold-400)]/20 blur-2xl" />
            </Card>
         </div>

         {/* Main Form Content */}
         <div className="md:col-span-2 space-y-6">
            <Card variant="default" padding="lg" className="border-[var(--border-subtle)] shadow-xl bg-white dark:bg-[var(--color-navy-900)]">
               <h3 className="text-lg font-bold mb-6 flex items-center gap-2 border-b border-[var(--border-subtle)] pb-4">
                  <User size={20} className="text-[var(--color-navy-400)]" /> Institutional Identity
               </h3>
               
               <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-1.5">
                     <label className="text-[10px] font-bold tracking-widest uppercase text-[var(--text-muted)]">Full Name</label>
                     <Input defaultValue={user.name} className="bg-[var(--bg-surface-secondary)]/30" readOnly />
                  </div>
                  <div className="space-y-1.5">
                     <label className="text-[10px] font-bold tracking-widest uppercase text-[var(--text-muted)]">Student ID Number</label>
                     <Input defaultValue={user.id} className="bg-[var(--bg-surface-secondary)]/30" readOnly />
                  </div>
                  <div className="space-y-1.5">
                     <label className="text-[10px] font-bold tracking-widest uppercase text-[var(--text-muted)]">Official Email</label>
                     <Input defaultValue={user.email} className="bg-[var(--bg-surface-secondary)]/30" readOnly />
                  </div>
                  <div className="space-y-1.5">
                     <label className="text-[10px] font-bold tracking-widest uppercase text-[var(--text-muted)]">Enrollment Date</label>
                     <Input defaultValue={user.joined} className="bg-[var(--bg-surface-secondary)]/30" readOnly />
                  </div>
               </div>

               {/* Internal Student Exclusive Fields */}
               {user.isInternal && (
                  <div className="mt-8 pt-6 border-t border-dashed border-[var(--border-subtle)]">
                     <h4 className="text-[var(--color-gold-600)] dark:text-[var(--color-gold-400)] font-black text-xs uppercase tracking-widest mb-4 flex items-center gap-2">
                        <GraduationCap size={16} /> Internal Academic Extensions
                     </h4>
                     <div className="grid gap-6 sm:grid-cols-2">
                        <div className="space-y-1.5">
                           <label className="text-[10px] font-bold text-[var(--text-muted)] uppercase">Current Grade/Level</label>
                           <p className="text-sm font-bold bg-[var(--bg-surface-secondary)]/50 p-2.5 rounded-lg border border-[var(--border-subtle)] flex items-center gap-2">
                              {user.grade}
                           </p>
                        </div>
                        <div className="space-y-1.5">
                           <label className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-tight">Academic Stream</label>
                           <p className="text-sm font-bold bg-[var(--bg-surface-secondary)]/50 p-2.5 rounded-lg border border-[var(--border-subtle)] flex items-center gap-2">
                              <Layers size={14} className="text-[var(--color-gold-500)]" /> {user.stream}
                           </p>
                        </div>
                        <div className="space-y-1.5">
                           <label className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-tight">Active Semester/Session</label>
                           <p className="text-sm font-bold bg-[var(--bg-surface-secondary)]/50 p-2.5 rounded-lg border border-[var(--border-subtle)] flex items-center gap-2">
                              <Calendar size={14} className="text-[var(--color-gold-500)]" /> {user.semester}
                           </p>
                        </div>
                        <div className="space-y-1.5">
                           <label className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-tight">Registration Year</label>
                           <p className="text-sm font-bold bg-[var(--bg-surface-secondary)]/50 p-2.5 rounded-lg border border-[var(--border-subtle)]">
                              {user.year}
                           </p>
                        </div>
                     </div>
                  </div>
               )}
            </Card>

            <div className="flex items-center justify-between p-6 bg-[var(--color-navy-950)]/5 rounded-2xl border border-[var(--border-subtle)] border-dashed">
               <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                     <Globe size={20} />
                  </div>
                  <div>
                     <p className="text-sm font-bold">Public Listing</p>
                     <p className="text-[10px] text-[var(--text-muted)]">Allow your profile to be visible in the Best Academy scholar's directory.</p>
                  </div>
               </div>
               <Badge variant="flat" className="bg-emerald-500 text-white font-bold text-[9px] px-3 py-1 cursor-pointer">ENABLED</Badge>
            </div>
         </div>
      </div>
    </div>
  );
}
