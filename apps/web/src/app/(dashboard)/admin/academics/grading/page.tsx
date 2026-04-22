'use client';

import React, { useState } from 'react';
import { 
  Award, 
  Settings2, 
  Target, 
  TrendingUp, 
  ChevronRight, 
  Plus, 
  Save, 
  Calculator, 
  Percent, 
  BookOpen, 
  Layers,
  Activity,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
  MoreVertical
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { IconButton } from '@/components/ui/IconButton';

export default function GradingSystemPage() {
  const [activeSystem, setActiveSystem] = useState<'A-LEVEL' | 'IGCSE'>('A-LEVEL');
  const [thresholds, setThresholds] = useState([
    { grade: 'A*', min: 90, color: '#03244B', label: 'Exceptional Outcome' },
    { grade: 'A', min: 80, color: '#1e3a8a', label: 'Advanced Mastery' },
    { grade: 'B', min: 70, color: '#2563eb', label: 'Consolidated Growth' },
    { grade: 'C', min: 60, color: '#ea580c', label: 'Satisfactory Progress' },
    { grade: 'D', min: 50, color: '#dc2626', label: 'Below Standard' },
    { grade: 'U', min: 0, color: '#94a3b8', label: 'Ungraded' },
  ]);

  const handleThresholdChange = (index: number, val: string) => {
    const newThresholds = [...thresholds];
    newThresholds[index].min = parseInt(val) || 0;
    setThresholds(newThresholds);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <section className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight">Grading <span className="text-[var(--color-navy-700)]">Systems</span></h1>
          <p className="text-[var(--text-secondary)] mt-1 font-medium">Configure academic thresholds and assessment weightings.</p>
        </div>
        <div className="flex bg-[var(--bg-surface-secondary)]/50 p-1 rounded-xl border border-[var(--border-subtle)]">
          {['A-LEVEL', 'IGCSE'].map((sys) => (
            <button
              key={sys}
              onClick={() => setActiveSystem(sys as any)}
              className={[
                'px-4 py-2 rounded-lg text-xs font-bold transition-all',
                activeSystem === sys ? 'bg-white shadow-sm text-[var(--color-navy-900)]' : 'text-[var(--text-muted)]'
              ].join(' ')}
            >
              {sys} Standard
            </button>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
         {/* Thresholds Column */}
         <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center justify-between">
               <h3 className="text-sm font-black uppercase tracking-widest text-[var(--text-secondary)]">Threshold Configuration</h3>
               <Button variant="outline" size="sm" className="gap-2" icon={<RotateCcw size={14} />}>Reset to Pearson Standard</Button>
            </div>

            <Card variant="flat" className="bg-white dark:bg-[var(--color-navy-900)] divide-y divide-[var(--border-subtle)] overflow-hidden">
               {thresholds.map((t, idx) => (
                  <div key={idx} className="p-6 flex items-center justify-between group hover:bg-[var(--bg-app)]/30 transition-colors">
                     <div className="flex items-center gap-6">
                        <div 
                          className="h-12 w-12 rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg"
                          style={{ backgroundColor: t.color }}
                        >
                           {t.grade}
                        </div>
                        <div>
                           <h4 className="font-bold text-sm tracking-tight">{t.label}</h4>
                           <p className="text-[10px] font-medium text-[var(--text-muted)] mt-0.5">Status: Operational</p>
                        </div>
                     </div>
                     <div className="flex items-center gap-8">
                        <div className="text-right">
                           <p className="text-[10px] font-black uppercase opacity-40">Minimum Score</p>
                           <div className="flex items-center gap-2 mt-1">
                              <input 
                                type="number" 
                                value={t.min} 
                                onChange={(e) => handleThresholdChange(idx, e.target.value)}
                                className="w-16 bg-[var(--bg-app)] border border-[var(--border-subtle)] rounded-lg px-2 py-1 text-sm font-black text-center outline-none focus:ring-2 focus:ring-[var(--color-gold-400)]/30"
                              />
                              <span className="text-sm font-bold opacity-40">%</span>
                           </div>
                        </div>
                        <IconButton icon={<Settings2 size={16} />} label="Settings" variant="ghost" />
                     </div>
                  </div>
               ))}
            </Card>

            <div className="flex justify-end pt-4">
               <Button variant="gold" className="gap-2 px-8 text-[var(--color-navy-950)]" icon={<Save size={18} />}>Save Academic Policy</Button>
            </div>
         </div>

         {/* Assessment Weighting Column */}
         <div className="lg:col-span-4 space-y-6">
            <h3 className="text-sm font-black uppercase tracking-widest text-[var(--text-secondary)]">Assessment Weighting</h3>
            <Card variant="navy" padding="lg" className="text-white space-y-6">
               <div className="flex items-center gap-3">
                  <Calculator size={24} className="text-[var(--color-gold-400)]" />
                  <div>
                    <h4 className="font-bold text-sm leading-none">Global Multiplier</h4>
                    <p className="text-[10px] opacity-60 mt-1">Total score calculation logic.</p>
                  </div>
               </div>

               <div className="space-y-4 pt-4 border-t border-white/10">
                  {[
                    { label: 'Final Examination', weight: '70%', color: 'bg-[var(--color-gold-400)]' },
                    { label: 'Internal Assessment', weight: '20%', color: 'bg-emerald-400' },
                    { label: 'Participation', weight: '10%', color: 'bg-blue-400' },
                  ].map((w, i) => (
                    <div key={i} className="space-y-2">
                       <div className="flex justify-between items-center text-[11px] font-bold">
                          <span className="opacity-60">{w.label}</span>
                          <span>{w.weight}</span>
                       </div>
                       <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                          <div className={['h-full rounded-full transition-all duration-1000', w.color].join(' ')} style={{ width: w.weight }} />
                       </div>
                    </div>
                  ))}
               </div>
               
               <Button variant="white" size="sm" className="w-full text-xs gap-2 pt-4">Apply to All Subjects</Button>
            </Card>

            <Card variant="flat" padding="lg" className="bg-white dark:bg-[var(--color-navy-900)] border-[var(--border-subtle)] space-y-4">
               <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-lg bg-[var(--bg-app)] flex items-center justify-center text-[var(--color-navy-800)]">
                     <Layers size={16} />
                  </div>
                  <span className="font-bold text-sm">Subject Overrides</span>
               </div>
               <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  Science subjects utilize a Practical (P) component weighting (15%).
               </p>
               <div className="pt-2">
                  <div className="flex items-center justify-between text-[11px] font-bold py-2 border-b border-[var(--border-subtle)]">
                     <span className="text-[var(--text-primary)]">Chemistry</span>
                     <Badge variant="navy" className="text-[8px] py-0">OVERRIDDEN</Badge>
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-bold py-2 border-b border-[var(--border-subtle)]">
                     <span className="text-[var(--text-primary)]">Biology</span>
                     <Badge variant="navy" className="text-[8px] py-0">OVERRIDDEN</Badge>
                  </div>
               </div>
            </Card>

            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex gap-3">
               <AlertCircle size={20} className="text-amber-600 shrink-0 mt-0.5" />
               <p className="text-[10px] text-amber-800 leading-relaxed font-medium">
                 <span className="font-black uppercase tracking-widest block mb-1">Academic Warning</span>
                 Changing thresholds during a live term may trigger automatic recalculations for all pending reports.
               </p>
            </div>
         </div>
      </div>
    </div>
  );
}
