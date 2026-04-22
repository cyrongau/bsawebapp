'use client';

import React, { useState } from 'react';
import { 
  Banknote, 
  Search, 
  Filter, 
  Download, 
  Printer, 
  ArrowUpRight, 
  ArrowDownLeft, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  MoreVertical,
  ChevronRight,
  FileText,
  CreditCard,
  User
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { IconButton } from '@/components/ui/IconButton';
import { Avatar } from '@/components/ui/Avatar';

export default function PaymentLedgerPage() {
  const [activeFilter, setActiveFilter] = useState<'ALL' | 'PAID' | 'PENDING' | 'OVERDUE'>('ALL');

  const transactions = [
    { id: 'INV-2026-001', student: 'Sofia Warsame', date: 'April 14, 2026', amount: '$1,200.00', status: 'PAID', type: 'Tuition', method: 'E-Dahab' },
    { id: 'INV-2026-002', student: 'Zahra Omar', date: 'April 12, 2026', amount: '$450.00', status: 'PENDING', type: 'Transport', method: 'Premier Bank' },
    { id: 'INV-2026-003', student: 'Khaliq Hassan', date: 'April 10, 2026', amount: '$2,400.00', status: 'OVERDUE', type: 'Tuition', method: 'Credit Card' },
    { id: 'INV-2026-004', student: 'Amira Farah', date: 'April 08, 2026', amount: '$150.00', status: 'PAID', type: 'Lab Fees', method: 'Waafi' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <section className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight">Payment <span className="text-[var(--color-navy-700)]">Ledger</span></h1>
          <p className="text-[var(--text-secondary)] mt-1 font-medium">Monitor institutional transactions and financial receivables.</p>
        </div>
        <div className="flex gap-2">
           <Button variant="outline" className="gap-2" icon={<Download size={16} />}>Export PDF</Button>
           <Button variant="navy" className="gap-2" icon={<ArrowUpRight size={16} />}>Manual Entry</Button>
        </div>
      </section>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
         {[
           { label: 'Total Receivables', value: '$84,200', icon: <Banknote className="text-blue-500" />, color: 'bg-blue-50' },
           { label: 'Collected', value: '$62,400', icon: <CheckCircle2 className="text-emerald-500" />, color: 'bg-emerald-50' },
           { label: 'Pending', value: '$12,300', icon: <Clock className="text-orange-500" />, color: 'bg-orange-50' },
           { label: 'Overdue', value: '$9,500', icon: <AlertCircle className="text-red-500" />, color: 'bg-red-50' },
         ].map((stat, idx) => (
           <Card key={idx} variant="flat" padding="md" className="flex items-center gap-4 bg-white dark:bg-[var(--color-navy-900)] border-[var(--border-subtle)]">
              <div className={['h-10 w-10 rounded-xl flex items-center justify-center', stat.color].join(' ')}>
                 {stat.icon}
              </div>
              <div>
                 <p className="text-[10px] font-black uppercase text-[var(--text-muted)]">{stat.label}</p>
                 <h4 className="text-xl font-black">{stat.value}</h4>
              </div>
           </Card>
         ))}
      </div>

      {/* Ledger Table Section */}
      <Card variant="flat" className="bg-white dark:bg-[var(--color-navy-900)] border-[var(--border-subtle)] overflow-hidden">
         <div className="p-6 border-b border-[var(--border-subtle)] flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex bg-[var(--bg-surface-secondary)]/50 p-1 rounded-xl border border-[var(--border-subtle)]">
               {['ALL', 'PAID', 'PENDING', 'OVERDUE'].map((filter) => (
                 <button
                   key={filter}
                   onClick={() => setActiveFilter(filter as any)}
                   className={[
                     'px-4 py-1.5 rounded-lg text-xs font-bold transition-all',
                     activeFilter === filter 
                       ? 'bg-white shadow-sm text-[var(--color-navy-900)]' 
                       : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                   ].join(' ')}
                 >
                   {filter}
                 </button>
               ))}
            </div>
            <div className="relative flex-1 md:max-w-xs">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={16} />
               <input 
                 type="text" 
                 placeholder="Search student or invoice..." 
                 className="w-full pl-10 pr-4 py-2 bg-[var(--bg-app)] border border-[var(--border-subtle)] rounded-xl text-sm outline-none focus:ring-2 focus:ring-[var(--color-gold-400)]/30"
               />
            </div>
         </div>

         <div className="overflow-x-auto">
            <table className="w-full text-left">
               <thead>
                  <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-app)]/30">
                     <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)]">Invoice ID</th>
                     <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)]">Student / Entity</th>
                     <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)]">Category</th>
                     <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)]">Amount</th>
                     <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)]">Status</th>
                     <th className="px-6 py-4 text-right"></th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-[var(--border-subtle)]">
                  {transactions.map((tx, idx) => (
                    <tr key={idx} className="hover:bg-[var(--bg-app)]/50 transition-colors group cursor-pointer">
                       <td className="px-6 py-5">
                          <div className="flex items-center gap-3">
                             <FileText size={16} className="text-[var(--text-muted)]" />
                             <span className="text-xs font-mono font-bold">{tx.id}</span>
                          </div>
                       </td>
                       <td className="px-6 py-5">
                          <div className="flex items-center gap-3">
                             <Avatar initials={tx.student[0]} size="sm" className="rounded-lg" />
                             <div>
                                <p className="text-sm font-bold">{tx.student}</p>
                                <p className="text-[10px] text-[var(--text-muted)]">{tx.method}</p>
                             </div>
                          </div>
                       </td>
                       <td className="px-6 py-5">
                          <Badge variant="outline" className="text-[9px] uppercase">{tx.type}</Badge>
                       </td>
                       <td className="px-6 py-5 font-black text-sm">{tx.amount}</td>
                       <td className="px-6 py-5">
                          <Badge variant={tx.status === 'PAID' ? 'success' : tx.status === 'PENDING' ? 'gold' : 'danger'}>
                             {tx.status}
                          </Badge>
                       </td>
                       <td className="px-6 py-5 text-right">
                          <IconButton icon={<MoreVertical size={16} />} label="Actions" variant="ghost" />
                       </td>
                    </tr>
                  ))}
               </tbody>
            </table>
         </div>
      </Card>
    </div>
  );
}
