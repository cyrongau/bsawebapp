'use client';

import React, { useState } from 'react';
import { 
  CreditCard, 
  Users, 
  ArrowRightLeft, 
  QrCode, 
  Wifi, 
  Download, 
  Printer, 
  Search, 
  Filter,
  CheckCircle2,
  ChevronRight,
  ShieldCheck,
  Building2,
  Phone,
  Mail,
  MoreVertical,
  RotateCcw,
  Activity
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { IconButton } from '@/components/ui/IconButton';

export default function RegistrationManagementPage() {
  const [activeTab, setActiveTab] = useState<'IDENTITY' | 'PROMOTIONS' | 'STREAMS'>('IDENTITY');
  const [cardSide, setCardSide] = useState<'FRONT' | 'BACK'>('FRONT');

  const selectedStudent = {
    id: 'STU-2026-0042',
    name: 'Sofia Warsame',
    stream: 'A-Level Science A',
    year: 'Year 12',
    photo: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&h=400&fit=crop',
    nfcStatus: 'Active',
    profileUrl: 'https://bestacademy.so/p/STU-2026-0042'
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <section className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight">Academic <span className="text-[var(--color-navy-700)]">Registration</span></h1>
          <p className="text-[var(--text-secondary)] mt-1 font-medium">Manage student identities, cards, and stream assignments.</p>
        </div>
        <div className="flex bg-[var(--bg-surface-secondary)]/50 p-1 rounded-xl border border-[var(--border-subtle)]">
          {['IDENTITY', 'PROMOTIONS', 'STREAMS'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={[
                'px-4 py-2 rounded-lg text-xs font-bold transition-all duration-200',
                activeTab === tab 
                  ? 'bg-white shadow-sm text-[var(--color-navy-900)]' 
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              ].join(' ')}
            >
              {tab === 'IDENTITY' ? 'Smart ID Cards' : tab === 'PROMOTIONS' ? 'Promotions' : 'Stream Mgmt'}
            </button>
          ))}
        </div>
      </section>

      {activeTab === 'IDENTITY' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Card Preview Column */}
          <div className="lg:col-span-1 space-y-6">
            <h3 className="text-sm font-black uppercase tracking-widest text-[var(--text-muted)] mb-4 flex items-center gap-2">
              <CreditCard size={14} /> Digital ID Preview
            </h3>
            
            <div className="perspective-1000">
              <div 
                className={[
                  'relative w-full aspect-[1.586/1] rounded-[24px] shadow-2xl transition-all duration-700 preserve-3d cursor-pointer',
                  cardSide === 'BACK' ? 'rotate-y-180' : ''
                ].join(' ')}
                onClick={() => setCardSide(cardSide === 'FRONT' ? 'BACK' : 'FRONT')}
              >
                {/* Front of Card */}
                <div className="absolute inset-0 backface-hidden bg-gradient-to-br from-[#1e293b] to-[#0f172a] p-6 text-white overflow-hidden rounded-[24px] border border-white/10">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-gold-400)]/5 rounded-full -mr-32 -mt-32 blur-3xl" />
                  
                  <div className="flex justify-between items-start relative z-10">
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-8 bg-white rounded-lg flex items-center justify-center">
                        <span className="text-[var(--color-navy-900)] font-black text-xs">BA</span>
                      </div>
                      <span className="text-[10px] font-black tracking-tighter uppercase opacity-80">Best Academy</span>
                    </div>
                    <Badge variant="gold" className="text-[9px] py-0.5 border-none shadow-sm">STUDENT ID</Badge>
                  </div>

                  <div className="mt-8 flex gap-6 items-center">
                    <div className="h-28 w-28 rounded-2xl border-2 border-[var(--color-gold-400)] p-1 shrink-0 overflow-hidden bg-white/5">
                       <img src={selectedStudent.photo} alt="Student" className="w-full h-full object-cover rounded-xl" />
                    </div>
                    <div className="space-y-1">
                      <h2 className="text-xl font-black tracking-tight">{selectedStudent.name}</h2>
                      <p className="text-[var(--color-gold-400)] font-bold text-xs uppercase tracking-wide">{selectedStudent.stream}</p>
                      <div className="pt-3 space-y-0.5">
                        <p className="text-[10px] uppercase font-black opacity-40">Student Number</p>
                        <p className="text-sm font-mono font-medium tracking-widest">{selectedStudent.id}</p>
                      </div>
                    </div>
                  </div>

                  <div className="absolute bottom-6 right-6 flex items-center gap-2">
                     <div className="relative h-10 w-10 flex items-center justify-center">
                        <div className="absolute inset-0 bg-[var(--color-gold-400)]/20 rounded-full animate-ping" />
                        <Wifi className="text-[var(--color-gold-400)] rotate-90" size={20} />
                     </div>
                     <span className="text-[10px] font-black uppercase opacity-60 tracking-widest">NFC Active</span>
                  </div>
                </div>

                {/* Back of Card */}
                <div className="absolute inset-0 backface-hidden rotate-y-180 bg-[#1e293b] p-6 text-white rounded-[24px] border border-white/10 flex flex-col items-center justify-center text-center space-y-4">
                  <div className="bg-white p-3 rounded-2xl shadow-xl">
                    <QRCodeSVG 
                      value={selectedStudent.profileUrl} 
                      size={120} 
                      fgColor="#0f172a"
                      includeMargin={false}
                    />
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--color-gold-400)]">Scan for Profile</p>
                    <p className="text-[9px] opacity-40 leading-relaxed font-medium">This is a smart proximity card. <br/> Unauthorized duplication is prohibited.</p>
                  </div>
                  <div className="pt-4 border-t border-white/5 w-full flex justify-around opacity-40">
                     <Building2 size={14} />
                     <Phone size={14} />
                     <ShieldCheck size={14} />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" className="flex-1 text-xs gap-2" icon={<RotateCcw size={14} />} onClick={() => setCardSide(cardSide === 'FRONT' ? 'BACK' : 'FRONT')}>Flip Card</Button>
              <Button variant="navy" className="flex-1 text-xs gap-2" icon={<Printer size={14} />}>Print Physical</Button>
            </div>
          </div>

          {/* Directory Column */}
          <div className="lg:col-span-2">
            <Card variant="flat" className="h-full bg-white dark:bg-[var(--color-navy-900)] border-[var(--border-subtle)]">
               <div className="p-6 border-b border-[var(--border-subtle)] flex items-center justify-between">
                  <div className="relative w-72">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={16} />
                    <input 
                      type="text" 
                      placeholder="Search students..." 
                      className="w-full pl-10 pr-4 py-2 bg-[var(--bg-app)] border border-[var(--border-subtle)] rounded-xl text-sm outline-none focus:ring-2 focus:ring-[var(--color-gold-400)]/30"
                    />
                  </div>
                  <div className="flex gap-2">
                    <IconButton icon={<Filter size={18} />} label="Filter" variant="outline" />
                    <IconButton icon={<Download size={18} />} label="Download" variant="outline" />
                  </div>
               </div>

               <div className="overflow-x-auto">
                 <table className="w-full text-left">
                    <thead>
                      <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-app)]/30">
                        <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)]">Student</th>
                        <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)]">Year/Stream</th>
                        <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)]">NFC Status</th>
                        <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)]">Last Swipe</th>
                        <th className="px-6 py-4 text-right"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border-subtle)]">
                      {[
                        { name: 'Sofia Warsame', id: 'STU-2026-0042', stream: 'Year 12 Science A', status: 'Active', last: 'Classroom 4A - 08:30 AM', img: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=100&h=100&fit=crop' },
                        { name: 'Zahra Omar', id: 'STU-2026-0089', stream: 'Year 11 Arts', status: 'Active', last: 'Dining Hall - 12:45 PM', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
                        { name: 'Khaliq Hassan', id: 'STU-2026-0012', stream: 'Year 13 Science B', status: 'Inactive', last: 'Gate 2 Outlet - Mon', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
                      ].map((s, idx) => (
                        <tr key={idx} className="hover:bg-[var(--bg-app)]/50 transition-colors cursor-pointer group">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <Avatar src={s.img} fallback={s.name[0]} size="md" className="rounded-xl ring-2 ring-transparent group-hover:ring-[var(--color-gold-400)] transition-all" />
                              <div>
                                <p className="font-bold text-sm">{s.name}</p>
                                <p className="text-[10px] font-mono text-[var(--text-muted)]">{s.id}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                             <p className="text-xs font-bold">{s.stream}</p>
                          </td>
                          <td className="px-6 py-4">
                             <Badge variant={s.status === 'Active' ? 'success' : 'outline'} className="text-[9px]">
                                {s.status === 'Active' ? 'ENCRYPTED' : 'LOCKED'}
                             </Badge>
                          </td>
                          <td className="px-6 py-4">
                             <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                                <Activity size={12} className={s.status === 'Active' ? 'text-emerald-500' : 'text-red-500'} />
                                {s.last}
                             </div>
                          </td>
                          <td className="px-6 py-4 text-right">
                             <IconButton icon={<MoreVertical size={16} />} label="Menu" variant="ghost" />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                 </table>
               </div>
            </Card>
          </div>
        </div>
      )}

      {activeTab === 'PROMOTIONS' && (
        <Card variant="flat" className="p-8 border-dashed border-2 flex flex-col items-center justify-center min-h-[400px] text-center space-y-4">
           <div className="h-16 w-16 rounded-3xl bg-[var(--color-navy-50)] text-[var(--color-navy-800)] flex items-center justify-center">
              <ArrowRightLeft size={32} />
           </div>
           <div>
             <h3 className="text-xl font-black tracking-tight">Student Promotion Engine</h3>
             <p className="text-sm text-[var(--text-muted)] max-w-md mx-auto mt-2">
               Bulk-transfer students between Academic Years. This tool will automatically update enrollment statuses and stream availability.
             </p>
           </div>
           <Button variant="navy" className="gap-2">Initialize 2026/27 Promotions</Button>
        </Card>
      )}

      {activeTab === 'STREAMS' && (
        <Card variant="flat" className="p-8 border-dashed border-2 flex flex-col items-center justify-center min-h-[400px] text-center space-y-4">
           <div className="h-16 w-16 rounded-3xl bg-[var(--color-gold-50)] text-[var(--color-gold-600)] flex items-center justify-center">
              <Users size={32} />
           </div>
           <div>
             <h3 className="text-xl font-black tracking-tight">Stream Assignment Board</h3>
             <p className="text-sm text-[var(--text-muted)] max-w-md mx-auto mt-2">
               Drag and drop students into streams. Ensure gender balance and classroom capacity are respected.
             </p>
           </div>
           <Button variant="gold" className="gap-2 text-[var(--color-navy-950)]">Open Interaction Board</Button>
        </Card>
      )}

      <style jsx>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .preserve-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>
    </div>
  );
}
