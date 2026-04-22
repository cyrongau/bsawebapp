'use client';

import React, { useState } from 'react';
import { 
  Banknote, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight, 
  Search, 
  Filter, 
  Download, 
  FileText,
  CreditCard,
  Wallet,
  Calendar,
  MoreVertical,
  CheckCircle2,
  Clock,
  AlertCircle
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
  LineChart,
  Line
} from 'recharts';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { IconButton } from '@/components/ui/IconButton';

const collectionData = [
  { name: 'Week 1', collected: 12500, target: 15000 },
  { name: 'Week 2', collected: 18400, target: 16000 },
  { name: 'Week 3', collected: 14200, target: 16000 },
  { name: 'Week 4', collected: 21000, target: 18000 },
];

const transactions = [
  { id: 'TXN-9402', student: 'Ahmed Ali', idNum: 'STU-2026-001', type: 'Tuition Fee', method: 'Direct Bank', amount: 1200, date: '2026-04-12', status: 'Cleared' },
  { id: 'TXN-9401', student: 'Mariam Osman', idNum: 'STU-2026-002', type: 'Lab Deposit', method: 'Credit Card', amount: 350, date: '2026-04-12', status: 'Cleared' },
  { id: 'TXN-9398', student: 'Khalid Yusuf', idNum: 'STU-2026-003', type: 'Tuition Fee', method: 'Mobile Pay', amount: 1200, date: '2026-04-11', status: 'Pending' },
  { id: 'TXN-9395', student: 'Fatima Zahra', idNum: 'STU-2026-005', type: 'Admin Charges', method: 'Cash', amount: 150, date: '2026-04-11', status: 'Cleared' },
  { id: 'TXN-9392', student: 'Omar Hassan', idNum: 'STU-2026-009', type: 'Exam Fee', method: 'Direct Bank', amount: 450, date: '2026-04-10', status: 'Overdue' },
  { id: 'TXN-9388', student: 'Hassan Aden', idNum: 'STU-2026-012', type: 'Tuition Fee', method: 'Credit Card', amount: 1200, date: '2026-04-10', status: 'Cleared' },
  { id: 'TXN-9385', student: 'Zainab Duale', idNum: 'STU-2026-015', type: 'Tuition Fee', method: 'Mobile Pay', amount: 1200, date: '2026-04-09', status: 'Pending' },
];

export default function FinancialPortfolioPage() {
  const [search, setSearch] = useState('');

  const filteredTransactions = transactions.filter(t => 
    t.student.toLowerCase().includes(search.toLowerCase()) || 
    t.id.toLowerCase().includes(search.toLowerCase())
  );

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'Cleared': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      case 'Pending': return 'bg-amber-50 text-amber-600 border-amber-100';
      case 'Overdue': return 'bg-red-50 text-red-600 border-red-100';
      default: return 'bg-slate-50 text-slate-600 border-slate-100';
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Header */}
      <section className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
             <Badge variant="navy" className="bg-[var(--color-navy-900)] text-white text-[9px] font-black tracking-[0.2em] uppercase px-2">Finance Hub</Badge>
          </div>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight">Institutional <span className="text-[var(--color-navy-700)]">Financials</span></h1>
          <p className="text-[var(--text-secondary)] mt-1 font-medium">Real-time revenue monitoring and fee collection status.</p>
        </div>
        <div className="flex items-center gap-3">
           <Button variant="outline" className="gap-2 text-xs font-bold"><Download size={16} /> Export Report</Button>
           <Button className="gap-2 bg-[var(--color-navy-950)] shadow-xl text-xs font-bold"><Wallet size={16} /> Disburse Funds</Button>
        </div>
      </section>

      {/* Financial Health Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
         <Card variant="default" padding="lg" className="border-l-4 border-l-emerald-500">
            <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)] mb-1">Total Revenue (MTD)</p>
            <div className="flex items-end justify-between">
               <h3 className="text-3xl font-black">$242,500</h3>
               <div className="flex items-center gap-1 text-emerald-500 font-bold text-xs">
                  <TrendingUp size={14} /> +8.4%
               </div>
            </div>
         </Card>
         <Card variant="default" padding="lg" className="border-l-4 border-l-amber-500">
            <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)] mb-1">Pending Fees</p>
            <div className="flex items-end justify-between">
               <h3 className="text-3xl font-black">$42,180</h3>
               <div className="text-[var(--text-muted)] font-bold text-xs italic">17.4% of Target</div>
            </div>
         </Card>
         <Card variant="default" padding="lg" className="border-l-4 border-l-blue-500">
            <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)] mb-1">Expenses</p>
            <div className="flex items-end justify-between">
               <h3 className="text-3xl font-black">$84,300</h3>
               <div className="flex items-center gap-1 text-red-500 font-bold text-xs">
                  <ArrowUpRight size={14} /> +3.2%
               </div>
            </div>
         </Card>
         <Card variant="gold" padding="lg" className="border-l-4 border-l-[var(--color-navy-950)]">
            <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--color-navy-950)]/60 mb-1">Expected Profit</p>
            <div className="flex items-end justify-between">
               <h3 className="text-3xl font-black text-[var(--color-navy-950)]">$116,020</h3>
               <CheckCircle2 size={24} className="text-[var(--color-navy-950)] opacity-40" />
            </div>
         </Card>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
         {/* Revenue Trend Chart */}
         <Card variant="default" padding="lg" className="lg:col-span-2">
            <div className="flex items-center justify-between mb-8">
               <div>
                  <h3 className="font-heading font-bold text-lg">Fee Collection</h3>
                  <p className="text-xs text-[var(--text-muted)] mt-0.5">Weekly fee collection against school targets.</p>
               </div>
               <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-[var(--text-muted)]">
                     <div className="h-2 w-2 rounded-full bg-[var(--color-navy-800)]" /> Target
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-[var(--text-muted)]">
                     <div className="h-2 w-2 rounded-full bg-[var(--color-gold-400)]" /> Actual
                  </div>
               </div>
            </div>
            <div className="h-[300px] w-full">
               <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={collectionData} barGap={8}>
                     <XAxis 
                       dataKey="name" 
                       axisLine={false} 
                       tickLine={false} 
                       tick={{ fontSize: 11, fontWeight: 700, fill: '#64748b' }} 
                       dy={10}
                     />
                     <YAxis 
                       axisLine={false} 
                       tickLine={false} 
                       tick={{ fontSize: 11, fontWeight: 700, fill: '#64748b' }}
                       tickFormatter={(v) => `$${v/1000}k`}
                     />
                     <Tooltip 
                       contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', fontSize: '12px' }}
                     />
                     <Bar dataKey="target" fill="#e2e8f0" radius={[4, 4, 0, 0]} barSize={40} />
                     <Bar dataKey="collected" fill="#EDC54C" radius={[4, 4, 0, 0]} barSize={40} />
                  </BarChart>
               </ResponsiveContainer>
            </div>
         </Card>

         {/* Distribution */}
         <Card variant="flat" padding="lg" className="bg-[var(--bg-surface-secondary)]/50 border-none">
            <h3 className="font-heading font-bold text-sm uppercase tracking-widest text-[var(--text-muted)] mb-6">Revenue Distribution</h3>
            <div className="space-y-6">
               {[
                 { label: 'Tuition Fees', value: 78, color: '#03244B' },
                 { label: 'Exam Fees', value: 12, color: '#EDC54C' },
                 { label: 'Admin Charges', value: 6, color: '#64748b' },
                 { label: 'Merchandise/Books', value: 4, color: '#94a3b8' },
               ].map((item, idx) => (
                 <div key={idx} className="space-y-2">
                    <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                       <span className="text-[var(--text-secondary)]">{item.label}</span>
                       <span>{item.value}%</span>
                    </div>
                    <div className="h-2 w-full bg-white dark:bg-[var(--color-navy-950)] rounded-full overflow-hidden">
                       <div className="h-full rounded-full" style={{ width: `${item.value}%`, backgroundColor: item.color }} />
                    </div>
                 </div>
               ))}
            </div>
            <div className="mt-10 p-4 rounded-xl bg-[var(--color-navy-900)] text-white flex items-center justify-between shadow-xl">
               <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-navy-300">Gateway Status</p>
                  <p className="text-xs font-bold mt-0.5">Stripe Production</p>
               </div>
               <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[10px] font-black uppercase tracking-tight text-emerald-400">Live</span>
               </div>
            </div>
         </Card>
      </div>

      {/* Full Transaction Ledger */}
      <Card variant="default" padding="none" className="overflow-hidden shadow-sm">
         <div className="p-6 border-b border-[var(--border-subtle)] flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h3 className="font-heading font-bold text-lg tracking-tight">Full Transaction <span className="text-[var(--color-gold-600)]">Ledger</span></h3>
            <div className="flex items-center gap-3">
               <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={16} />
                  <input 
                    type="text" 
                    placeholder="Search transactions..." 
                    className="bg-[var(--bg-app)] border border-[var(--border-subtle)] rounded-lg py-1.5 pl-9 pr-4 text-xs focus:border-[var(--color-gold-400)] outline-none min-w-[240px]"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
               </div>
               <IconButton icon={<Filter size={16} />} label="Filter" variant="ghost" size="sm" />
            </div>
         </div>
         <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
               <thead>
                  <tr className="bg-[var(--bg-surface-secondary)]/30 border-b border-[var(--border-subtle)]">
                     <th className="p-4 text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)]">Reference ID</th>
                     <th className="p-4 text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)]">Student Name</th>
                     <th className="p-4 text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)]">Description / Type</th>
                     <th className="p-4 text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)]">Method</th>
                     <th className="p-4 text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)]">Amount</th>
                     <th className="p-4 text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)]">Status</th>
                     <th className="p-4 text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)] text-right">Actions</th>
                  </tr>
               </thead>
               <tbody>
                  {filteredTransactions.map((txn) => (
                    <tr key={txn.id} className="border-b last:border-none border-[var(--border-subtle)] hover:bg-[var(--bg-surface-secondary)]/20 transition-colors group">
                       <td className="p-4">
                          <p className="text-xs font-black font-mono text-[var(--color-navy-800)] dark:text-[var(--color-gold-400)]">{txn.id}</p>
                          <p className="text-[10px] text-[var(--text-muted)] flex items-center gap-1 mt-0.5"><Calendar size={10} /> {txn.date}</p>
                       </td>
                       <td className="p-4">
                          <div className="flex items-center gap-2">
                             <Avatar initials={txn.student[0]} size="sm" />
                             <div>
                                <p className="text-xs font-bold leading-tight">{txn.student}</p>
                                <p className="text-[10px] text-[var(--text-muted)] font-medium tracking-tighter">{txn.idNum}</p>
                             </div>
                          </div>
                       </td>
                       <td className="p-4 font-bold text-xs uppercase tracking-tight text-[var(--text-secondary)]">{txn.type}</td>
                       <td className="p-4">
                          <div className="flex items-center gap-2 text-[var(--text-muted)]">
                             {txn.method === 'Credit Card' ? <CreditCard size={14} /> : txn.method === 'Mobile Pay' ? <TrendingUp size={14} /> : <Banknote size={14} />}
                             <span className="text-[10px] font-bold tracking-tight">{txn.method}</span>
                          </div>
                       </td>
                       <td className="p-4">
                          <p className="font-black text-sm text-[var(--text-primary)]">${txn.amount.toLocaleString()}</p>
                       </td>
                       <td className="p-4">
                          <span className={[
                            'px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-tight border',
                            getStatusStyle(txn.status)
                          ].join(' ')}>
                             {txn.status}
                          </span>
                       </td>
                       <td className="p-4 text-right">
                          <IconButton icon={<MoreVertical size={16} />} label="Actions" variant="ghost" size="sm" />
                       </td>
                    </tr>
                  ))}
               </tbody>
            </table>
         </div>
         <div className="p-4 bg-[var(--bg-surface-secondary)]/10 border-t border-[var(--border-subtle)] flex items-center justify-between">
            <p className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-widest italic">Ledger synchronized with central database.</p>
            <Button variant="ghost" size="xs" className="text-[var(--color-navy-600)] hover:underline uppercase font-black tracking-widest text-[9px]">View All Transactions →</Button>
         </div>
      </Card>
    </div>
  );
}
