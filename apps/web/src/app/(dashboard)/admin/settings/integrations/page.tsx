'use client';

import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Zap, 
  Database, 
  Mail, 
  MessageSquare, 
  MessageCircle,
  Bell,
  Globe,
  BrainCircuit,
  Key,
  Server,
  Smartphone,
  CheckCircle2,
  AlertCircle,
  Save,
  Eye,
  Settings2,
  ExternalLink,
  ChevronRight,
  Code2,
  Banknote,
  CreditCard
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { IconButton } from '@/components/ui/IconButton';

export default function IntegrationsHubPage() {
  const [activeCategory, setActiveCategory] = useState<'AI' | 'MESSAGING' | 'INFRA'>('AI');

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <section className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight">Integrations <span className="text-[var(--color-navy-700)]">Hub</span></h1>
          <p className="text-[var(--text-secondary)] mt-1 font-medium">Configure AI engines, messaging APIs, and core infrastructure.</p>
        </div>
        <div className="flex bg-[var(--bg-surface-secondary)]/50 p-1 rounded-xl border border-[var(--border-subtle)]">
          {[
            { id: 'AI', label: 'AI Intelligence', icon: <BrainCircuit size={14} /> },
            { id: 'MESSAGING', label: 'Messaging', icon: <MessageSquare size={14} /> },
            { id: 'PAYMENTS', label: 'Payments', icon: <Banknote size={14} /> },
            { id: 'INFRA', label: 'Infrastructure', icon: <Server size={14} /> }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={[
                'px-4 py-2 rounded-lg text-xs font-bold transition-all duration-200 flex items-center gap-2',
                activeCategory === cat.id 
                  ? 'bg-white shadow-sm text-[var(--color-navy-900)]' 
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              ].join(' ')}
            >
              {cat.icon}
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Settings Area */}
        <div className="lg:col-span-8 space-y-8">
          
          {activeCategory === 'AI' && (
             <div className="space-y-6">
                <Card variant="flat" border={true} className="p-6 space-y-6 bg-white dark:bg-[var(--color-navy-900)]">
                   <div className="flex items-start justify-between">
                      <div className="flex gap-4">
                         <div className="h-12 w-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                            <BrainCircuit size={24} />
                         </div>
                         <div>
                            <h3 className="font-bold">OpenRouter AI Intelligence</h3>
                            <p className="text-xs text-[var(--text-muted)] mt-1">Unified access to Top AI models (Claude 3, GPT-4o, Llama 3).</p>
                         </div>
                      </div>
                      <Badge variant="success" className="text-[9px]">ACTIVE</Badge>
                   </div>
                   
                   <div className="space-y-4 pt-4 border-t border-[var(--border-subtle)]">
                      <div>
                         <label className="text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">OpenRouter API Key</label>
                         <div className="relative">
                            <Key className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={14} />
                            <input type="password" value="sk-or-v1-****************" className="w-full pl-9 pr-4 py-2.5 bg-[var(--bg-app)] border border-[var(--border-subtle)] rounded-xl text-sm font-medium outline-none" readOnly />
                         </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                         <div>
                            <label className="text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">Default Model</label>
                            <select className="w-full bg-[var(--bg-app)] border border-[var(--border-subtle)] rounded-xl px-3 py-2 text-sm font-bold outline-none">
                               <option>Anthropic: Claude 3.5 Sonnet</option>
                               <option>OpenAI: GPT-4o</option>
                               <option>Meta: Llama 3.1 405B</option>
                            </select>
                         </div>
                         <div>
                            <label className="text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">Temperature</label>
                            <input type="range" className="w-full h-1.5 bg-[var(--border-subtle)] rounded-lg appearance-none cursor-pointer accent-[var(--color-gold-400)] mt-4" min="0" max="1" step="0.1" />
                         </div>
                      </div>
                   </div>
                </Card>
             </div>
          )}

          {activeCategory === 'MESSAGING' && (
             <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
                {/* WhatsApp */}
                <Card variant="flat" border={true} className="p-6 space-y-6 bg-white dark:bg-[var(--color-navy-900)]">
                   <div className="flex items-start justify-between">
                      <div className="flex gap-4">
                         <div className="h-12 w-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                            <MessageCircle size={24} />
                         </div>
                         <div>
                            <h3 className="font-bold">WhatsApp Business API</h3>
                            <p className="text-xs text-[var(--text-muted)] mt-1">Outbound notifications and 2-way parent engagement.</p>
                         </div>
                      </div>
                      <Badge variant="outline" className="text-[9px]">SETUP REQUIRED</Badge>
                   </div>
                   
                   <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[var(--border-subtle)]">
                      <div className="col-span-2">
                         <label className="text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">Access Token</label>
                         <input type="text" placeholder="EAABWzp..." className="w-full px-4 py-2.5 bg-[var(--bg-app)] border border-[var(--border-subtle)] rounded-xl text-sm outline-none" />
                      </div>
                      <div>
                         <label className="text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">Phone Number ID</label>
                         <input type="text" placeholder="1025546..." className="w-full px-4 py-2.5 bg-[var(--bg-app)] border border-[var(--border-subtle)] rounded-xl text-sm outline-none" />
                      </div>
                      <div>
                         <label className="text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">WABA Account ID</label>
                         <input type="text" placeholder="109827..." className="w-full px-4 py-2.5 bg-[var(--bg-app)] border border-[var(--border-subtle)] rounded-xl text-sm outline-none" />
                      </div>
                   </div>
                </Card>

                {/* SMS & Push */}
                <div className="grid grid-cols-2 gap-6">
                   <Card variant="flat" border={true} className="p-5 bg-white dark:bg-[var(--color-navy-900)] border-l-4 border-l-blue-500">
                      <div className="flex items-center gap-3 mb-4">
                         <Smartphone size={20} className="text-blue-500" />
                         <span className="font-bold text-sm">Twilio SMS</span>
                      </div>
                      <input type="text" placeholder="Account SID" className="w-full px-3 py-2 bg-[var(--bg-app)] border border-[var(--border-subtle)] rounded-lg text-xs mb-2 outline-none" />
                      <input type="password" placeholder="Auth Token" className="w-full px-3 py-2 bg-[var(--bg-app)] border border-[var(--border-subtle)] rounded-lg text-xs outline-none" />
                   </Card>
                   <Card variant="flat" border={true} className="p-5 bg-white dark:bg-[var(--color-navy-900)] border-l-4 border-l-orange-500">
                      <div className="flex items-center gap-3 mb-4">
                         <Zap size={20} className="text-orange-500" />
                         <span className="font-bold text-sm">Firebase FCM</span>
                      </div>
                      <div className="h-20 border-2 border-dashed border-[var(--border-subtle)] rounded-lg flex flex-col items-center justify-center text-[10px] text-[var(--text-muted)]">
                         <Database size={16} className="mb-1" />
                         Drop Service Account JSON
                      </div>
                   </Card>
                </div>
             </div>
          )}

          {activeCategory === 'PAYMENTS' && (
              <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
                 {/* Somali Mobile Money Gateways */}
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                      { name: 'Edahab', color: 'bg-emerald-50 text-emerald-600', icon: <Smartphone size={20} /> },
                      { name: 'ZAAD / telescop', color: 'bg-orange-50 text-orange-600', icon: <Smartphone size={20} /> },
                      { name: 'EVC Plus', color: 'bg-indigo-50 text-indigo-600', icon: <Smartphone size={20} /> },
                    ].map((p, i) => (
                      <Card key={i} variant="flat" border={true} className="p-5 bg-white dark:bg-[var(--color-navy-900)]">
                         <div className="flex items-center gap-3 mb-4">
                            <div className={['h-10 w-10 rounded-xl flex items-center justify-center', p.color].join(' ')}>
                               {p.icon}
                            </div>
                            <div>
                               <p className="text-sm font-bold">{p.name}</p>
                               <p className="text-[10px] text-[var(--text-muted)] font-medium">Somalian Gateway</p>
                            </div>
                         </div>
                         <div className="space-y-2">
                            <input type="text" placeholder="Merchant ID" className="w-full px-3 py-2 bg-[var(--bg-app)] border border-[var(--border-subtle)] rounded-lg text-xs outline-none" />
                            <input type="password" placeholder="API Secret" className="w-full px-3 py-2 bg-[var(--bg-app)] border border-[var(--border-subtle)] rounded-lg text-xs outline-none" />
                         </div>
                      </Card>
                    ))}
                 </div>

                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* M-pesa Daraja */}
                    <Card variant="flat" border={true} className="p-6 bg-white dark:bg-[var(--color-navy-900)]">
                       <div className="flex items-center justify-between mb-6">
                          <div className="flex items-center gap-4">
                             <div className="h-12 w-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                                <Banknote size={24} />
                             </div>
                             <div>
                                <h3 className="font-bold">M-pesa Daraja API</h3>
                                <p className="text-xs text-[var(--text-muted)] mt-1">Safaricom Mobile Money Integration.</p>
                             </div>
                          </div>
                          <Badge variant="outline" className="text-[9px]">REGIONAL</Badge>
                       </div>
                       <div className="grid grid-cols-2 gap-4">
                          <div className="col-span-2">
                             <label className="text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">Consumer Key</label>
                             <input type="text" placeholder="5fR9..." className="w-full px-4 py-2 bg-[var(--bg-app)] border border-[var(--border-subtle)] rounded-xl text-xs outline-none" />
                          </div>
                          <div>
                             <label className="text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">Consumer Secret</label>
                             <input type="password" placeholder="••••••••" className="w-full px-4 py-2 bg-[var(--bg-app)] border border-[var(--border-subtle)] rounded-xl text-xs outline-none" />
                          </div>
                          <div>
                             <label className="text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">Shortcode</label>
                             <input type="text" placeholder="174379" className="w-full px-4 py-2 bg-[var(--bg-app)] border border-[var(--border-subtle)] rounded-xl text-xs outline-none" />
                          </div>
                       </div>
                    </Card>

                    {/* Premier Bank Card Integration */}
                    <Card variant="flat" border={true} className="p-6 bg-white dark:bg-[var(--color-navy-900)] border-l-4 border-l-[var(--color-navy-800)]">
                       <div className="flex items-center justify-between mb-6">
                          <div className="flex items-center gap-4">
                             <div className="h-12 w-12 rounded-2xl bg-indigo-50 text-indigo-800 flex items-center justify-center">
                                <CreditCard size={24} />
                             </div>
                             <div>
                                <h3 className="font-bold text-[var(--color-navy-900)] dark:text-white">Premier Bank API</h3>
                                <p className="text-xs text-[var(--text-muted)] mt-1">Direct Credit Card & Wallet payments.</p>
                             </div>
                          </div>
                          <Badge variant="success" className="text-[9px]">BETA SUPPORT</Badge>
                       </div>
                       <div className="space-y-4">
                          <div className="flex items-center justify-between p-3 rounded-xl bg-[var(--bg-app)]/50 border border-[var(--border-subtle)]">
                             <span className="text-xs font-bold">Enable Premier Wallet</span>
                             <div className="h-5 w-9 bg-emerald-500 rounded-full relative"><div className="absolute right-0.5 top-0.5 h-4 w-4 bg-white rounded-full shadow-sm" /></div>
                          </div>
                          <div className="flex items-center justify-between p-3 rounded-xl bg-[var(--bg-app)]/50 border border-[var(--border-subtle)]">
                             <span className="text-xs font-bold">3D Secure Card Verification</span>
                             <div className="h-5 w-9 bg-gray-200 rounded-full relative"><div className="absolute left-0.5 top-0.5 h-4 w-4 bg-white rounded-full shadow-sm" /></div>
                          </div>
                       </div>
                    </Card>
                 </div>
              </div>
          )}

          {activeCategory === 'INFRA' && (
             <Card variant="flat" border={true} className="p-6 space-y-6 bg-white dark:bg-[var(--color-navy-900)]">
                <div className="flex items-center gap-4 mb-6">
                   <div className="h-12 w-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                      <Mail size={24} />
                   </div>
                   <div>
                      <h3 className="font-bold">SMTP Mail Server</h3>
                      <p className="text-xs text-[var(--text-muted)] mt-1">Core institutional email deliverability.</p>
                   </div>
                </div>
                
                 <div className="grid grid-cols-12 gap-4">
                    <div className="col-span-8">
                       <label className="text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">SMTP Host</label>
                       <input type="text" placeholder="smtp.gmail.com" className="w-full px-4 py-2.5 bg-[var(--bg-app)] border border-[var(--border-subtle)] rounded-xl text-sm outline-none" />
                    </div>
                    <div className="col-span-4">
                       <label className="text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">Port</label>
                       <input type="text" placeholder="587" className="w-full px-4 py-2.5 bg-[var(--bg-app)] border border-[var(--border-subtle)] rounded-xl text-sm outline-none" />
                    </div>
                    <div className="col-span-6">
                       <label className="text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">From Name</label>
                       <input type="text" placeholder="Best Academy Admin" className="w-full px-4 py-2.5 bg-[var(--bg-app)] border border-[var(--border-subtle)] rounded-xl text-sm outline-none font-bold" />
                    </div>
                    <div className="col-span-6">
                       <label className="text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">From Email Address</label>
                       <input type="email" placeholder="notifications@bestacademy.so" className="w-full px-4 py-2.5 bg-[var(--bg-app)] border border-[var(--border-subtle)] rounded-xl text-sm outline-none font-bold" />
                    </div>
                    <div className="col-span-6">
                       <label className="text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">Username</label>
                       <input type="text" placeholder="admin@bestacademy.so" className="w-full px-4 py-2.5 bg-[var(--bg-app)] border border-[var(--border-subtle)] rounded-xl text-sm outline-none" />
                    </div>
                    <div className="col-span-6">
                       <label className="text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)] mb-1.5 block">Password</label>
                       <input type="password" placeholder="••••••••••••" className="w-full px-4 py-2.5 bg-[var(--bg-app)] border border(--border-subtle)] rounded-xl text-sm outline-none" />
                    </div>
                 </div>
                 <div className="pt-4 flex justify-between items-center">
                    <p className="text-[10px] text-[var(--text-muted)] flex items-center gap-1"><AlertCircle size={12} /> TLS encryption will be used by default.</p>
                    <Button variant="outline" size="sm" className="gap-2">Test Connectivity</Button>
                 </div>
             </Card>
          )}

          <div className="flex justify-end pt-4">
             <Button variant="navy" className="gap-2 px-8" icon={<Save size={18} />}>Save All Changes</Button>
          </div>
        </div>

        {/* Sidebar Help/Preview Area */}
        <div className="lg:col-span-4 space-y-6">
           <Card variant="navy" padding="lg" className="text-white space-y-6">
              <div className="flex items-center justify-between">
                 <h4 className="font-bold text-sm">System Health</h4>
                 <Globe size={18} className="text-[var(--color-gold-400)] animate-pulse" />
              </div>
              <div className="space-y-3">
                 {[
                   { label: 'API Gateway', status: 'Online' },
                   { label: 'Email Relay', status: 'Healthy' },
                   { label: 'Cloud Storage', status: 'Healthy' },
                 ].map((s, idx) => (
                   <div key={idx} className="flex justify-between items-center text-[11px] font-bold">
                      <span className="opacity-60">{s.label}</span>
                      <span className="text-emerald-400">{s.status}</span>
                   </div>
                 ))}
              </div>
           </Card>

           <h3 className="text-sm font-black uppercase tracking-widest text-[var(--text-secondary)]">Branded Templates</h3>
           <Card variant="flat" border={true} className="overflow-hidden bg-white dark:bg-[var(--color-navy-950)] border-[var(--border-subtle)] group cursor-pointer relative shadow-sm h-56">
              <div className="p-3 border-b border-[var(--border-subtle)] bg-white dark:bg-[var(--color-navy-900)] flex items-center justify-between">
                 <div className="flex items-center gap-2">
                    <div className="h-4 w-4 rounded bg-[var(--color-navy-900)]" />
                    <span className="text-[9px] font-black uppercase tracking-widest opacity-40">Template Preview</span>
                 </div>
                 <Badge variant="gold" className="text-[8px] py-0 px-2">CURRENT BRAND</Badge>
              </div>
              <div className="p-6 flex flex-col items-center justify-center text-center space-y-3">
                 <div className="h-8 w-8 rounded-full bg-[var(--color-navy-50)] flex items-center justify-center">
                    <Mail size={16} className="text-[var(--color-navy-800)]" />
                 </div>
                 <div className="space-y-1">
                    <p className="text-[13px] font-extrabold tracking-tight">Best Academy Official</p>
                    <p className="text-[10px] text-[var(--text-muted)] leading-relaxed">Your school logo and colors will be injected into all system emails.</p>
                 </div>
                 <div className="h-6 w-20 bg-[var(--color-gold-400)] rounded shadow-sm" />
              </div>
              <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[1px]">
                 <Button variant="white" size="sm" className="gap-2 shadow-2xl scale-95 group-hover:scale-100 transition-transform" icon={<Settings2 size={14} />}>Open Designer</Button>
              </div>
           </Card>

           <h3 className="text-sm font-black uppercase tracking-widest text-[var(--text-secondary)]">System Notifications</h3>
           <Card variant="flat" padding="md" className="bg-white dark:bg-[var(--color-navy-900)] border-[var(--border-subtle)] divide-y divide-[var(--border-subtle)]">
              {[
                { label: 'New Enrollment', id: 'enr', active: true },
                { label: 'Fee Reminder', id: 'fee', active: true },
                { label: 'Exam Results Out', id: 'exam', active: false },
                { label: 'Attendance Alert', id: 'att', active: true },
                { label: 'Password Reset', id: 'pwd', active: true },
              ].map((tpl) => (
                <div key={tpl.id} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between">
                   <span className="text-xs font-bold text-[var(--text-primary)]">{tpl.label}</span>
                   <button className={['h-5 w-9 rounded-full relative transition-colors', tpl.active ? 'bg-emerald-500' : 'bg-gray-200'].join(' ')}>
                       <div className={['absolute top-0.5 h-4 w-4 bg-white rounded-full transition-transform', tpl.active ? 'right-0.5' : 'left-0.5'].join(' ')} />
                   </button>
                </div>
              ))}
           </Card>

           <div className="bg-[var(--bg-surface-hover)] rounded-2xl p-6 border border-[var(--border-subtle)] space-y-4">
              <div className="flex items-center gap-3">
                 <Code2 size={20} className="text-[var(--text-muted)]" />
                 <span className="font-bold text-sm">Developer SDK</span>
              </div>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                 Use our secure Webhook endpoints to connect external gates and RFID attendance hardware.
              </p>
              <Button variant="ghost" className="w-full text-xs gap-2" icon={<ExternalLink size={14} />}>View API Docs</Button>
           </div>
        </div>
      </div>
    </div>
  );
}
