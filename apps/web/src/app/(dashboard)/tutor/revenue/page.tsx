'use client';

import { useState } from 'react';
import { 
  Banknote, 
  ArrowUpRight, 
  ArrowDownRight, 
  Clock, 
  CheckCircle2, 
  Wallet, 
  CreditCard, 
  Smartphone,
  ChevronRight,
  Info,
  History,
  Download
} from 'lucide-react';
import { Heading, Body, Label, Caption } from '@/components/ui/Typography';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const chartData = [
  { name: 'Mon', revenue: 150 },
  { name: 'Tue', revenue: 320 },
  { name: 'Wed', revenue: 280 },
  { name: 'Thu', revenue: 540 },
  { name: 'Fri', revenue: 410 },
  { name: 'Sat', revenue: 680 },
  { name: 'Sun', revenue: 950 },
];

const transactions = [
  { id: '#TR-8901', course: 'Quantum Physics Intro', student: 'Sarah Ahmed', date: 'Today, 2:40 PM', gross: '$50.00', net: '$40.00', status: 'Completed' },
  { id: '#TR-8900', course: 'Advanced Calculus', student: 'Abdi Hassan', date: 'Today, 11:05 AM', gross: '$75.00', net: '$60.00', status: 'Completed' },
  { id: '#TR-8899', course: 'Quantum Physics Intro', student: 'Mustafe Ismail', date: 'Yesterday', gross: '$50.00', net: '$40.00', status: 'Completed' },
  { id: '#TR-8898', course: 'English Literature', student: 'Layla Dualeh', date: 'Yesterday', gross: '$40.00', net: '$32.00', status: 'Completed' },
];

const providers = [
  { id: 'evc', name: 'EVC Plus', network: 'Hormuud', type: 'Mobile Money' },
  { id: 'edahab', name: 'eDahab', network: 'Somtel', type: 'Mobile Money' },
  { id: 'zaad', name: 'ZAAD', network: 'Telesom', type: 'Mobile Money' },
  { id: 'mpesa', name: 'M-Pesa', network: 'Safaricom', type: 'Mobile Money' },
  { id: 'premier', name: 'Premier Wallet', network: 'Premier Bank', type: 'Bank Wallet' },
];

export default function TutorRevenuePage() {
  const [selectedProvider, setSelectedProvider] = useState(providers[0].id);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Heading level={1} className="italic">Revenue & Earnings</Heading>
          <Body muted>Real-time financial tracking and marketplace payout management.</Body>
        </div>
        <Button variant="outlined" iconLeft={<Download size={18} />}>Export Statements</Button>
      </div>

      {/* Financial Health KPIs */}
      <div className="grid gap-6 sm:grid-cols-3">
        {[
          { label: 'Available Balance', value: '$2,240.50', sub: 'Commission already deducted', color: 'gold' },
          { label: 'Pending Clearance', value: '$840.00', sub: 'Expected in 48 hours', color: 'navy' },
          { label: 'Lifetime Earnings', value: '$14,250.00', sub: 'Since joining Best Academy', color: 'gold' },
        ].map((stat, i) => (
          <Card key={i} padding="lg" className="border-none shadow-[var(--shadow-md)] bg-[var(--bg-surface)] dark:bg-[var(--color-navy-900)]">
             <div className="flex items-center justify-between mb-2">
                <Label size="sm" muted className="font-bold uppercase tracking-widest">{stat.label}</Label>
                {stat.label.includes('Available') && <CheckCircle2 size={16} className="text-green-500" />}
             </div>
             <Heading level={2} className="mb-2 !text-3xl font-black">{stat.value}</Heading>
             <Caption muted className="italic">{stat.sub}</Caption>
          </Card>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Earnings Chart */}
        <Card padding="lg" className="lg:col-span-2 border-none shadow-[var(--shadow-md)]">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <Label className="font-bold uppercase tracking-wider">Weekly Performance</Label>
              <Caption muted>Net earnings (after 20% platform fee)</Caption>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-[var(--bg-secondary)] p-1 dark:bg-[var(--color-navy-800)]">
              {['Week', 'Month', 'Year'].map(t => (
                <button key={t} className={`px-4 py-1.5 text-xs font-bold rounded-full transition-all ${t === 'Week' ? 'bg-white text-[var(--color-navy-950)] shadow-sm dark:bg-[var(--color-navy-700)] dark:text-white' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'}`}>
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div className="h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-navy-500)" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="var(--color-navy-500)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-subtle)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: 'var(--text-muted)'}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: 'var(--text-muted)'}} tickFormatter={(v) => `$${v}`} />
                <Tooltip />
                <Area type="monotone" dataKey="revenue" stroke="var(--color-navy-500)" strokeWidth={3} fill="url(#revenueGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Payout Channels */}
        <Card padding="lg" className="border-none shadow-[var(--shadow-md)]">
          <Label className="block mb-6 font-bold uppercase tracking-wider">Withdrawal Channels</Label>
          <div className="space-y-3 mb-8">
            {providers.map((p) => (
              <button
                key={p.id}
                onClick={() => setSelectedProvider(p.id)}
                className={`flex w-full items-center justify-between rounded-xl px-4 py-4 transition-all border ${
                  selectedProvider === p.id 
                  ? 'border-[var(--color-gold-400)] bg-[var(--color-gold-50)] dark:bg-[var(--color-navy-800)]' 
                  : 'border-[var(--border-subtle)] hover:border-[var(--text-muted)]'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${selectedProvider === p.id ? 'bg-[var(--color-gold-400)] text-white' : 'bg-[var(--bg-secondary)]'}`}>
                    <Smartphone size={20} />
                  </div>
                  <div className="text-left">
                    <Label className="block font-bold">{p.name}</Label>
                    <Caption muted size="xs">{p.network} • {p.type}</Caption>
                  </div>
                </div>
                {selectedProvider === p.id && <CheckCircle2 size={18} className="text-[var(--color-gold-600)]" />}
              </button>
            ))}
          </div>

          <div className="p-4 rounded-xl bg-[var(--bg-secondary)] dark:bg-[var(--color-navy-800)]/50 mb-6 border border-dashed border-[var(--border-subtle)]">
            <div className="flex items-center gap-2 mb-2 text-[var(--color-gold-600)]">
                <Info size={14} />
                <Label size="sm" className="font-bold uppercase tracking-tighter">Commission Rule</Label>
            </div>
            <Caption className="leading-relaxed">Best Academy Marketplace applies a flat 20% institutional fee to support global academic expansion. Your displayed balance is already net of this fee.</Caption>
          </div>

          <Button variant="primary" fullWidth size="lg">Initiate Payout</Button>
        </Card>
      </div>

      {/* Transaction History */}
      <Card padding="lg" className="border-none shadow-[var(--shadow-md)] overflow-hidden">
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <History className="text-[var(--color-navy-400)]" />
            <Label className="font-bold uppercase tracking-wider">Platform Transaction History</Label>
          </div>
          <Badge variant="navy">Last 30 Days</Badge>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-[var(--border-subtle)] text-xs font-bold uppercase tracking-widest text-[var(--text-muted)] dark:border-[var(--color-navy-800)]">
                <th className="pb-4 pl-4 font-bold">Transaction ID</th>
                <th className="pb-4 font-bold">Academic Course</th>
                <th className="pb-4 font-bold">Student</th>
                <th className="pb-4 font-bold">Gross Sale</th>
                <th className="pb-4 font-bold">Marketplace Fee (20%)</th>
                <th className="pb-4 font-bold">Net Earnings</th>
                <th className="pb-4 pr-4 text-right font-bold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)] dark:divide-[var(--color-navy-800)]">
              {transactions.map((tr) => (
                <tr key={tr.id} className="group hover:bg-[var(--bg-secondary)] transition-colors">
                  <td className="py-5 pl-4">
                    <Label size="sm" className="font-mono font-bold tracking-tighter">{tr.id}</Label>
                    <Caption muted className="block uppercase text-[10px]">{tr.date}</Caption>
                  </td>
                  <td className="py-5">
                    <Label size="sm" className="font-bold leading-none">{tr.course}</Label>
                  </td>
                  <td className="py-5">
                    <div className="flex items-center gap-2">
                      <Avatar initials={tr.student.split(' ').map(n => n[0]).join('')} size="xs" />
                      <Label size="sm">{tr.student}</Label>
                    </div>
                  </td>
                  <td className="py-5">
                    <Caption className="font-semibold text-[var(--text-muted)]">{tr.gross}</Caption>
                  </td>
                  <td className="py-5">
                    <Caption className="font-semibold text-red-500">-$10.00</Caption>
                  </td>
                  <td className="py-5">
                    <Label size="sm" className="font-black text-[var(--color-navy-700)] dark:text-[var(--color-gold-400)]">{tr.net}</Label>
                  </td>
                  <td className="py-5 pr-4 text-right">
                    <Badge variant="gold" className="uppercase text-[10px] font-black">{tr.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="mt-6 flex justify-center">
           <Button variant="ghost" size="sm" iconRight={<ChevronRight size={14} />}>Load More Records</Button>
        </div>
      </Card>
    </div>
  );
}
