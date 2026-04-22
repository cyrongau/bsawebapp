'use client';

import React from 'react';
import { 
  Users, 
  TrendingUp, 
  Activity, 
  Clock, 
  ArrowUpRight, 
  ArrowDownRight,
  Shield,
  Zap,
  Globe,
  Radio,
  FileText,
  Lock,
  Download,
  Banknote,
  BarChart3,
  Calendar,
  Database
} from 'lucide-react';
import Link from 'next/link';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { ProgressBar } from '@/components/ui/ProgressBar';

const revenueData = [
  { name: 'Jan', revenue: 45000 },
  { name: 'Feb', revenue: 52000 },
  { name: 'Mar', revenue: 48000 },
  { name: 'Apr', revenue: 61000 },
  { name: 'May', revenue: 55000 },
  { name: 'Jun', revenue: 67000 },
  { name: 'Jul', revenue: 72000 },
];

const pipelineData = [
  { name: 'Inquiry', value: 450, color: '#94a3b8' },
  { name: 'Entrance Exam', value: 320, color: '#64748b' },
  { name: 'Interview', value: 180, color: '#03244B' },
  { name: 'Offered', value: 142, color: '#EDC54C' },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Header Section */}
      <section className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--color-gold-600)] dark:text-[var(--color-gold-400)] mb-1">General Overview</p>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight text-[var(--color-navy-950)] dark:text-white">
            Admin <span className="text-[var(--color-gold-500)]">Dashboard</span>
          </h1>
        </div>
        <div className="flex items-center gap-3">
           <Button variant="outline" className="gap-2 border-[var(--border-subtle)] text-xs font-bold">
             <Download size={16} /> Export Audit
           </Button>
           <Button className="gap-2 bg-[var(--color-navy-900)] hover:bg-black text-white shadow-xl shadow-navy-900/10 text-xs font-bold">
             <Radio size={16} /> Send Broadcast
           </Button>
        </div>
      </section>

      {/* KPI Row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card variant="default" padding="lg" className="relative overflow-hidden group border-b-4 border-b-blue-500">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)] mb-1">Active Students</p>
              <h3 className="text-3xl font-black">4,822</h3>
            </div>
            <div className="h-10 w-10 rounded-xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center text-blue-500 group-hover:scale-110 transition-transform">
               <Users size={20} />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <Badge variant="flat" className="bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400 text-[10px] font-bold flex items-center gap-1">
              <TrendingUp size={10} /> +12%
            </Badge>
            <span className="text-[10px] text-[var(--text-muted)] font-medium underline underline-offset-4 decoration-dotted">vs. last academic year</span>
          </div>
        </Card>

        <Card variant="default" padding="lg" className="relative overflow-hidden group border-b-4 border-b-emerald-500">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)] mb-1">Revenue Health</p>
              <h3 className="text-3xl font-black">$1.24M</h3>
            </div>
            <div className="h-10 w-10 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center text-emerald-500 group-hover:scale-110 transition-transform">
               <ArrowUpRight size={20} />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 font-bold text-xs text-emerald-500">
            <Activity size={14} /> 94% Collection Rate
          </div>
        </Card>

        <Card variant="default" padding="lg" className="relative overflow-hidden group border-b-4 border-b-amber-500">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)] mb-1">System Uptime</p>
              <h3 className="text-3xl font-black">99.98%</h3>
            </div>
            <div className="h-10 w-10 rounded-xl bg-amber-50 dark:bg-amber-500/10 flex items-center justify-center text-amber-500 group-hover:scale-110 transition-transform">
               <Zap size={20} />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 font-bold text-xs text-emerald-500">
            <Radio size={14} /> All Nodes Operational
          </div>
        </Card>

        <Card variant="gold" padding="lg" className="relative overflow-hidden group border-b-4 border-b-[var(--color-navy-900)]">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--color-navy-950)]/60 mb-1">Admissions</p>
              <h3 className="text-3xl font-black text-[var(--color-navy-950)]">142</h3>
            </div>
            <div className="h-10 w-10 rounded-xl bg-white/50 flex items-center justify-center text-[var(--color-navy-950)] group-hover:scale-110 transition-transform">
               <Clock size={20} />
            </div>
          </div>
          <p className="mt-4 text-[10px] font-bold text-[var(--color-navy-950)] uppercase tracking-tight">Pending Final Review</p>
        </Card>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Main Analytics Area */}
        <div className="lg:col-span-8 space-y-8">
           {/* Revenue Chart */}
           <Card variant="default" padding="lg" className="shadow-sm">
             <div className="flex items-center justify-between mb-8">
                <div>
                   <h3 className="font-heading font-bold text-lg">Revenue Trajectory</h3>
                   <p className="text-xs text-[var(--text-muted)] mt-0.5">Monthly fee collection performance across all cohorts.</p>
                </div>
                <div className="flex items-center gap-2">
                   <div className="flex items-center gap-1.5 px-3 py-1 bg-[var(--bg-surface-secondary)] rounded-full text-[10px] font-bold border border-[var(--border-subtle)]">
                      <div className="h-2 w-2 rounded-full bg-[var(--color-navy-600)]" /> Actual
                   </div>
                </div>
             </div>
             <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={revenueData}>
                    <defs>
                      <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#03244B" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#03244B" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                    <XAxis 
                      dataKey="name" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fontSize: 10, fontWeight: 600, fill: '#64748b' }} 
                      dy={10}
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fontSize: 10, fontWeight: 600, fill: '#64748b' }} 
                      tickFormatter={(value) => `$${value/1000}k`}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        borderRadius: '8px', 
                        border: '1px solid #E2E8F0', 
                        boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
                        fontSize: '12px'
                      }} 
                    />
                    <Area 
                      type="monotone" 
                      dataKey="revenue" 
                      stroke="#03244B" 
                      strokeWidth={3}
                      fillOpacity={1} 
                      fill="url(#colorRev)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
             </div>
           </Card>

           {/* Courses & Activity Grid */}
           <div className="grid gap-8 md:grid-cols-2">
              <div className="space-y-4">
                 <div className="flex items-center justify-between">
                    <h3 className="font-heading font-bold text-sm uppercase tracking-widest text-[var(--text-muted)]">Top Performing Courses</h3>
                    <button className="text-[10px] font-black uppercase text-[var(--color-navy-600)] hover:underline">View All</button>
                 </div>
                 <div className="grid gap-4">
                    {[
                      { name: 'Advanced Quantum Physics', dept: 'Natural Sciences', enrolled: 342, grade: 'A-', img: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop' },
                      { name: 'Applied Moral Philosophy', dept: 'Humanities', enrolled: 289, grade: 'A', img: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=400&h=200&fit=crop' },
                    ].map((course, idx) => (
                      <Card key={idx} variant="default" padding="none" className="overflow-hidden group cursor-pointer hover:border-[var(--color-gold-400)] transition-all">
                        <div className="h-32 w-full relative">
                           <img src={course.img} alt={course.name} className="h-full w-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                           <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                           <div className="absolute bottom-3 left-4">
                              <p className="text-[8px] font-black uppercase tracking-[0.2em] text-[var(--color-gold-400)]">{course.dept}</p>
                              <h4 className="text-white font-bold text-sm">{course.name}</h4>
                           </div>
                        </div>
                        <div className="p-4 flex items-center justify-between bg-white dark:bg-[var(--color-navy-900)]">
                           <div className="flex items-center gap-4">
                              <div>
                                 <p className="text-[8px] font-bold uppercase text-[var(--text-muted)]">Enrolled</p>
                                 <p className="text-xs font-black">{course.enrolled}</p>
                              </div>
                              <div>
                                 <p className="text-[8px] font-bold uppercase text-[var(--text-muted)]">Avg. Grade</p>
                                 <Badge variant="flat" className="bg-[var(--color-navy-950)] text-white text-[10px] py-0 px-2">{course.grade}</Badge>
                              </div>
                           </div>
                           <ArrowUpRight size={16} className="text-[var(--text-muted)] group-hover:text-[var(--color-gold-500)] transition-colors" />
                        </div>
                      </Card>
                    ))}
                 </div>
              </div>

              <div className="space-y-4">
                 <div className="flex items-center justify-between">
                    <h3 className="font-heading font-bold text-sm uppercase tracking-widest text-[var(--text-muted)]">Recent Administrative Actions</h3>
                    <Activity size={16} className="text-[var(--text-muted)]" />
                 </div>
                 <Card variant="default" padding="none" className="bg-white/50 dark:bg-[var(--color-navy-900)]/50 border-none shadow-none">
                    <div className="space-y-1">
                       {[
                         { title: 'New Financial Report generated', sub: 'by Admin Sarah Kern', time: '24 mins ago', icon: <FileText size={14} /> },
                         { title: '45 Freshmen Applications moved', sub: 'to Final Review stage', time: '2 hours ago', icon: <Users size={14} /> },
                         { title: 'Security Patch v.2.4.1 deployed', sub: 'successfully to Infrastructure', time: '5 hours ago', icon: <Shield size={14} /> },
                       ].map((item, idx) => (
                         <div key={idx} className="p-4 flex gap-4 hover:bg-white dark:hover:bg-[var(--color-navy-800)] transition-colors border-b last:border-none border-[var(--border-subtle)]">
                            <div className="h-9 w-9 rounded-lg bg-[var(--bg-surface-secondary)] flex items-center justify-center text-[var(--color-navy-800)] shrink-0">
                               {item.icon}
                            </div>
                            <div>
                               <p className="text-xs font-bold leading-tight">{item.title} <span className="text-[var(--text-muted)] font-medium">{item.sub}</span></p>
                               <p className="text-[10px] text-[var(--text-muted)] mt-1 font-medium">{item.time}</p>
                            </div>
                         </div>
                       ))}
                    </div>
                 </Card>
                 <button className="w-full py-3 bg-[var(--bg-surface-secondary)]/50 rounded-xl text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)] hover:text-[var(--color-navy-800)] transition-colors border border-transparent hover:border-[var(--border-subtle)]">View System Audit Log</button>
              </div>
           </div>
        </div>        {/* Sidebar Analytics */}
        <div className="lg:col-span-4 space-y-8">
           <Card variant="flat" padding="lg" className="bg-[var(--color-navy-950)] text-white border-none shadow-2xl relative overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-navy-900)] to-black opacity-50" />
             <h4 className="font-heading font-bold text-xs uppercase tracking-widest text-navy-400 mb-6 relative z-10">System Health Core</h4>
             <div className="space-y-8 relative z-10">
                <div className="space-y-3">
                   <div className="flex justify-between text-[11px] font-bold uppercase tracking-widest text-white/60">
                      <span>Server Load</span>
                      <span className="text-white">42%</span>
                   </div>
                   <ProgressBar value={42} size="sm" color="gold" className="bg-white/10" />
                </div>
                <div className="space-y-3">
                   <div className="flex justify-between text-[11px] font-bold uppercase tracking-widest text-white/60">
                      <span>API Response Time</span>
                      <span className="text-white">180ms</span>
                   </div>
                   <ProgressBar value={12} size="sm" color="gold" className="bg-white/10" />
                </div>
                
                <div className="pt-2">
                   <div className="flex items-center gap-3 px-4 py-3 bg-white/5 border border-white/10 rounded-xl justify-center">
                      <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400">All Clusters Operational</span>
                   </div>
                </div>
             </div>
           </Card>

           <div className="space-y-4">
              <h4 className="font-heading font-bold text-sm uppercase tracking-widest text-[var(--text-muted)]">Admissions Pipeline</h4>
              <div className="space-y-3">
                 {[
                   { label: 'Inquiry Overflow', val: 'Waitlist: 24 candidates' },
                   { label: 'Financial Aid Review', val: '12 documents pending' },
                   { label: 'Entrance Exam Portal', val: 'Active Monitoring' },
                 ].map((item, idx) => (
                   <div key={idx} className="p-4 bg-white dark:bg-[var(--color-navy-900)] border border-[var(--border-subtle)] rounded-xl group hover:border-[var(--color-gold-400)] transition-all cursor-default">
                      <p className="text-sm font-bold tracking-tight">{item.label}</p>
                      <p className="text-[10px] text-[var(--text-muted)] font-medium mt-1">{item.val}</p>
                   </div>
                 ))}
              </div>
           </div>

           <div className="space-y-4">
              <h4 className="font-heading font-bold text-sm uppercase tracking-widest text-[var(--text-muted)]">Command Actions</h4>
              <div className="grid grid-cols-2 gap-3">
                 {[
                   { label: 'Broadcast', icon: <Radio size={18} /> },
                   { label: 'Backup', icon: <Database size={18} /> },
                   { label: 'Export Docs', icon: <FileText size={18} /> },
                   { label: 'Permissions', icon: <Lock size={18} /> },
                 ].map((action, idx) => (
                   <button key={idx} className="flex flex-col items-center justify-center gap-3 p-6 rounded-2xl bg-white dark:bg-[var(--color-navy-900)] border border-[var(--border-subtle)] hover:border-[var(--color-gold-400)] hover:scale-[1.02] transition-all group shadow-sm">
                      <div className="text-[var(--text-muted)] group-hover:text-[var(--color-gold-500)] transition-colors">
                        {action.icon}
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-widest leading-none">{action.label}</span>
                   </button>
                 ))}
              </div>
            </div>
         </div>
      </div>
    </div>
  );
}
