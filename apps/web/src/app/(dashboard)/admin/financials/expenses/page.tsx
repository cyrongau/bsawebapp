'use client';

import React from 'react';
import { 
  BarChart, 
  ArrowUpRight, 
  ArrowDownRight, 
  Building2, 
  Users, 
  Zap, 
  Wrench, 
  ShieldCheck, 
  MoreVertical,
  Plus,
  Download,
  Calendar,
  Filter,
  ChevronRight
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { IconButton } from '@/components/ui/IconButton';

export default function ExpensesPage() {
  const expenseCategories = [
    { title: 'Faculty Payroll', amount: '$42,500', change: '+2.4%', icon: <Users className="text-blue-500" />, color: 'bg-blue-50' },
    { title: 'Facility Maintenance', amount: '$8,200', change: '-12%', icon: <Wrench className="text-orange-500" />, color: 'bg-orange-50' },
    { title: 'Utilities & Power', amount: '$3,800', change: '+5%', icon: <Zap className="text-yellow-500" />, color: 'bg-yellow-50' },
    { title: 'Institutional Security', amount: '$5,400', change: '0%', icon: <ShieldCheck className="text-emerald-500" />, color: 'bg-emerald-50' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <section className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight">Institutional <span className="text-[var(--color-navy-700)]">Expenses</span></h1>
          <p className="text-[var(--text-secondary)] mt-1 font-medium">Track and categorize school-wide expenditures.</p>
        </div>
        <div className="flex gap-2">
           <Button variant="outline" className="gap-2" icon={<Download size={16} />}>Report</Button>
           <Button variant="navy" className="gap-2" icon={<Plus size={16} />}>Log Expense</Button>
        </div>
      </section>

      {/* Expense Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {expenseCategories.map((cat, idx) => (
          <Card key={idx} variant="flat" padding="lg" className="bg-white dark:bg-[var(--color-navy-900)] border border-[var(--border-subtle)] group hover:border-[var(--color-gold-400)] transition-all">
             <div className="flex justify-between items-start mb-4">
                <div className={['h-12 w-12 rounded-2xl flex items-center justify-center', cat.color].join(' ')}>
                   {cat.icon}
                </div>
                <div className={['flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full', 
                   cat.change.startsWith('+') ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-600'
                ].join(' ')}>
                   {cat.change.startsWith('+') ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
                   {cat.change}
                </div>
             </div>
             <div>
                <h4 className="text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)]">{cat.title}</h4>
                <p className="text-2xl font-black mt-1">{cat.amount}</p>
             </div>
          </Card>
        ))}
      </div>

      {/* Main Analysis Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
         <div className="lg:col-span-8">
            <Card variant="flat" className="h-[400px] flex flex-col items-center justify-center border-dashed border-2 bg-[var(--bg-app)]/30 text-[var(--text-muted)]">
               <BarChart size={48} className="opacity-20 mb-4" />
               <p className="text-sm font-bold">Expenditure Visualizer</p>
               <p className="text-xs opacity-60">Visual data will populate as logs are synchronized.</p>
            </Card>
         </div>
         
         <div className="lg:col-span-4 space-y-6">
            <h3 className="text-sm font-black uppercase tracking-widest text-[var(--text-secondary)]">Recent Log Entries</h3>
            <div className="space-y-4">
               {[
                 { item: 'Chemistry Lab Supplies', amount: '$340.00', date: '2h ago', cat: 'Academic' },
                 { item: 'Staff Room Coffee/Supplies', amount: '$120.00', date: '5h ago', cat: 'Facilities' },
                 { item: 'Internet Infrastructure Upkeep', amount: '$890.00', date: '1d ago', cat: 'IT/Tech' },
               ].map((log, i) => (
                 <div key={i} className="flex items-center justify-between p-4 rounded-2xl border border-[var(--border-subtle)] bg-white dark:bg-[var(--color-navy-900)] hover:shadow-md transition-all group">
                    <div className="flex gap-3 items-center">
                       <div className="h-2 w-2 rounded-full bg-[var(--color-gold-400)]" />
                       <div>
                          <p className="text-sm font-bold leading-tight">{log.item}</p>
                          <p className="text-[10px] font-medium text-[var(--text-muted)] mt-1">{log.cat} • {log.date}</p>
                       </div>
                    </div>
                    <div className="text-right">
                       <p className="text-xs font-black">{log.amount}</p>
                       <IconButton icon={<ChevronRight size={14} />} label="View" variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                 </div>
               ))}
               <Button variant="ghost" className="w-full text-xs font-black uppercase tracking-widest py-6 border-dashed border border-[var(--border-subtle)]">
                 Load Full History
               </Button>
            </div>
         </div>
      </div>
    </div>
  );
}
