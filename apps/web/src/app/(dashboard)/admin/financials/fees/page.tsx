'use client';

import React, { useState } from 'react';
import { 
  Banknote, 
  Settings2, 
  Plus, 
  Search, 
  Filter, 
  BellRing, 
  Mail, 
  MessageSquare,
  Bus,
  Utensils,
  Plane,
  BookOpen,
  ArrowRight,
  MoreVertical,
  ChevronRight,
  Calculator,
  Save,
  Clock,
  CheckCircle2,
  Users,
  Smartphone,
  AlertCircle
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { IconButton } from '@/components/ui/IconButton';

export default function FeeManagementPage() {
  const [activeSegment, setActiveSegment] = useState<'SPECIAL_FEES' | 'REMINDERS'>('SPECIAL_FEES');

  const specialFees = [
    { id: 1, type: 'Transportation (Zone A)', category: 'Transport', amount: '$450.00', frequency: 'Termly', students: 156, icon: <Bus size={18} />, color: 'blue' },
    { id: 2, type: 'Dormitory Meal Plan', category: 'Meals', amount: '$1,200.00', frequency: 'Termly', students: 84, icon: <Utensils size={18} />, color: 'orange' },
    { id: 3, type: 'Science Labs Year 12', category: 'Academic', amount: '$150.00', frequency: 'One-time', students: 112, icon: <BookOpen size={18} />, color: 'emerald' },
    { id: 4, type: 'Dubai Field Trip 2026', category: 'Excursion', amount: '$2,400.00', frequency: 'One-time', students: 45, icon: <Plane size={18} />, color: 'navy' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <section className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight text-[var(--color-navy-950)] dark:text-white">Fee <span className="text-[var(--color-gold-500)]">Settings</span></h1>
          <p className="text-[var(--text-secondary)] mt-1 font-medium">Define special charges and orchestrate payment reminders.</p>
        </div>
        <div className="flex gap-3">
           <Button variant="outline" className="gap-2 border-2 px-6 h-12 font-bold hover:bg-[var(--bg-surface-secondary)]">
              <Plus size={18} /> New Fee Type
           </Button>
           <Button className="gap-2 bg-gradient-to-r from-[var(--color-gold-400)] to-[var(--color-gold-600)] text-[var(--color-navy-950)] font-black uppercase tracking-widest px-8 h-12 shadow-[0_8px_20px_-6px_rgba(234,179,8,0.4)] hover:shadow-gold-500/50 hover:scale-[1.02] transition-all duration-300">
              <BellRing size={18} /> Trigger Batch Alerts
           </Button>
        </div>
      </section>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <Card variant="flat" padding="lg" className="bg-white dark:bg-[var(--color-navy-900)] border-l-4 border-l-blue-500 shadow-sm">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--text-muted)]">Special Billing</p>
            <div className="mt-2 flex items-baseline justify-between">
               <h3 className="text-3xl font-black text-[var(--color-navy-950)] dark:text-white">$42,300</h3>
               <Badge variant="navy" className="text-[9px] px-2">ACTIVE SESSION</Badge>
            </div>
         </Card>
         <Card variant="flat" padding="lg" className="bg-white dark:bg-[var(--color-navy-900)] border-l-4 border-l-[var(--color-gold-500)] shadow-sm">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--text-muted)]">Pending Requests</p>
            <div className="mt-2 flex items-baseline justify-between">
               <h3 className="text-3xl font-black text-[var(--color-navy-950)] dark:text-white">12</h3>
               <div className="h-8 w-8 rounded-full bg-[var(--color-gold-50)] flex items-center justify-center">
                  <Clock size={16} className="text-[var(--color-gold-500)]" />
               </div>
            </div>
         </Card>
         <Card variant="flat" padding="lg" className="bg-white dark:bg-[var(--color-navy-900)] border-l-4 border-l-emerald-500 shadow-sm">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--text-muted)]">Reminder ROI</p>
            <div className="mt-2 flex items-baseline justify-between">
               <h3 className="text-3xl font-black text-[var(--color-navy-950)] dark:text-white">84%</h3>
               <div className="h-8 w-8 rounded-full bg-emerald-50 flex items-center justify-center">
                  <CheckCircle2 size={16} className="text-emerald-500" />
               </div>
            </div>
         </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
         {/* Main Controls */}
         <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center justify-between">
               <h3 className="text-sm font-black uppercase tracking-widest text-[var(--text-secondary)]">Defined Special Fees</h3>
               <div className="flex gap-2">
                  <IconButton icon={<Search size={16} />} label="Search" variant="outline" size="sm" />
                  <IconButton icon={<Filter size={16} />} label="Filter" variant="outline" size="sm" />
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               {specialFees.map((fee) => (
                  <Card key={fee.id} variant="flat" className="group hover:border-[var(--color-gold-400)] transition-all cursor-pointer bg-white dark:bg-[var(--color-navy-900)]">
                     <div className="p-5 space-y-4">
                        <div className="flex items-start justify-between">
                           <div className={['h-10 w-10 rounded-xl flex items-center justify-center', 
                              fee.color === 'blue' ? 'bg-blue-50 text-blue-600' :
                              fee.color === 'orange' ? 'bg-orange-50 text-orange-600' :
                              fee.color === 'emerald' ? 'bg-emerald-50 text-emerald-600' :
                              'bg-indigo-50 text-indigo-600'
                           ].join(' ')}>
                              {fee.icon}
                           </div>
                           <IconButton icon={<MoreVertical size={14} />} label="Menu" variant="ghost" size="sm" />
                        </div>
                        <div>
                           <h4 className="font-bold text-sm leading-tight">{fee.type}</h4>
                           <p className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-wide mt-1">{fee.category}</p>
                        </div>
                        <div className="flex items-end justify-between pt-2 border-t border-[var(--border-subtle)]">
                           <div>
                              <p className="text-[10px] font-black opacity-30 uppercase">Fee Amount</p>
                              <p className="text-lg font-black text-[var(--color-navy-900)] dark:text-white leading-none">{fee.amount}</p>
                           </div>
                           <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--text-muted)] bg-[var(--bg-app)] px-2 py-1 rounded-lg">
                              <Users size={12} /> {fee.students}
                           </div>
                        </div>
                     </div>
                  </Card>
               ))}
            </div>
         </div>

         {/* Side Assignment Panel */}
         <div className="lg:col-span-4 space-y-6">
            <h3 className="text-sm font-black uppercase tracking-widest text-[var(--text-secondary)]">Push to student Account</h3>
            <Card variant="gold" padding="lg" className="space-y-6 border-[var(--color-gold-400)]/30">
               <div className="space-y-4">
                  <div>
                     <label className="text-[10px] font-black uppercase tracking-widest text-[var(--color-navy-900)]/60 mb-1.5 block">Select Fee Type</label>
                     <select className="w-full bg-white/50 border border-[var(--color-gold-400)]/30 rounded-xl px-3 py-2 text-sm font-bold outline-none focus:ring-2 focus:ring-[var(--color-gold-400)]/40">
                        <option>Dubai Field Trip 2026</option>
                        <option>Transportation (Zone A)</option>
                        <option>Dormitory Meal Plan</option>
                     </select>
                  </div>

                  <div>
                     <label className="text-[10px] font-black uppercase tracking-widest text-[var(--color-navy-900)]/60 mb-1.5 block">Target Audience</label>
                     <div className="grid grid-cols-2 gap-2">
                        <button className="px-3 py-2 bg-white rounded-xl text-[10px] font-black uppercase tracking-widest border border-[var(--color-gold-400)] shadow-sm">Individual</button>
                        <button className="px-3 py-2 bg-[var(--color-gold-100)] rounded-xl text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)]">Full Class</button>
                     </div>
                  </div>

                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={14} />
                    <input type="text" placeholder="Search student name..." className="w-full pl-9 pr-4 py-2 bg-white/50 border border-[var(--color-gold-400)]/30 rounded-xl text-xs font-medium outline-none" />
                  </div>
               </div>

               <div className="pt-4 border-t border-[var(--color-gold-400)]/20">
                  <div className="flex justify-between items-center mb-4">
                     <div>
                        <p className="text-[10px] font-black uppercase opacity-40">Estimated Impact</p>
                        <p className="text-sm font-bold">$2,400.00 <span className="text-[10px] font-medium opacity-60">per student</span></p>
                     </div>
                     <Calculator size={18} className="opacity-30" />
                  </div>
                  <Button variant="navy" className="w-full gap-2" icon={<Save size={16} />}>Update Account</Button>
               </div>
            </Card>

            {/* Automated Reminders Configuration */}
            <Card variant="flat" padding="lg" className="bg-[var(--color-navy-950)] text-white border-none shadow-xl">
               <div className="flex items-center gap-2 mb-4">
                  <div className="h-6 w-6 rounded-lg bg-[var(--color-gold-400)] flex items-center justify-center">
                     <BellRing size={16} className="text-[var(--color-navy-950)]" />
                  </div>
                  <h4 className="font-heading font-bold text-sm">Automated Reminders</h4>
               </div>
               
               <p className="text-[10px] opacity-60 font-medium leading-relaxed mb-6"> Configure how the system orchestrates outstanding balance notifications.</p>

               <div className="space-y-4">
                  {[
                    { label: 'WhatsApp Broadcast', icon: <MessageSquare size={14} />, active: true, color: 'text-emerald-400' },
                    { label: 'Branded Email Relay', icon: <Mail size={14} />, active: true, color: 'text-blue-400' },
                    { label: 'Push Notifications', icon: <Smartphone size={14} />, active: false, color: 'text-orange-400' },
                  ].map((reminder, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                       <div className="flex items-center gap-3">
                          <span className={reminder.color}>{reminder.icon}</span>
                          <span className="text-xs font-bold leading-none">{reminder.label}</span>
                       </div>
                       <button className={['h-4 w-8 rounded-full relative transition-colors', reminder.active ? 'bg-emerald-500' : 'bg-white/20'].join(' ')}>
                          <div className={['absolute top-0.5 h-3 w-3 bg-white rounded-full transition-transform', reminder.active ? 'right-0.5' : 'left-0.5'].join(' ')} />
                       </button>
                    </div>
                  ))}
               </div>

               <div className="mt-6 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20">
                  <p className="text-[9px] text-amber-500 font-bold flex items-center gap-2">
                     <AlertCircle size={12} />
                     Reminders trigger 3 days before deadline.
                  </p>
               </div>
            </Card>
         </div>
      </div>
    </div>
  );
}
