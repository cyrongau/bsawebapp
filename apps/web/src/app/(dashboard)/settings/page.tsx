'use client';

import { 
  Settings as SettingsIcon,
  User,
  Bell,
  Lock,
  Globe,
  Palette,
  Shield,
  HelpCircle,
  Smartphone,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export default function SettingsPage() {
  const sections = [
    {
      id: 'account',
      title: 'Account & Identity',
      icon: <User size={20} className="text-[var(--color-navy-400)]" />,
      items: [
        { label: 'Profile Information', description: 'Update your official name and institutional identity.', status: 'Verified' },
        { label: 'Email Preferences', description: 'Manage how Best Academy communicates with you.', status: 'Active' },
      ]
    },
    {
      id: 'security',
      title: 'Security & Access',
      icon: <Shield size={20} className="text-emerald-500" />,
      items: [
        { label: 'Login Credentials', description: 'Change password and manage 2-factor authentication.', status: 'Secure' },
        { label: 'Device Management', description: 'Monitor active sessions on tablets and browsers.', status: '3 Active' },
      ]
    },
    {
      id: 'preferences',
      title: 'Customization',
      icon: <Palette size={20} className="text-[var(--color-gold-500)]" />,
      items: [
        { label: 'Display Theme', description: 'Switch between Light, Dark, and System modes.', status: 'System' },
        { label: 'Notification Channels', description: 'Configure push alerts and mobile SMS updates.', status: 'On' },
      ]
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <section>
         <h1 className="font-heading text-3xl font-extrabold tracking-tight md:text-4xl text-[var(--color-navy-950)] dark:text-white">Dashboard Settings</h1>
         <p className="text-[var(--text-secondary)] mt-1 font-medium">Manage your institutional presence, security, and notification triggers.</p>
      </section>

      <div className="grid gap-6">
         {sections.map((section) => (
           <div key={section.id} className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-widest text-[var(--text-muted)] flex items-center gap-2 px-2">
                 {section.icon}
                 {section.title}
              </h3>
              <Card variant="default" padding="none" className="overflow-hidden border-[var(--border-subtle)] shadow-xl divide-y divide-[var(--border-subtle)]">
                 {section.items.map((item, idx) => (
                   <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 group hover:bg-[var(--bg-surface-secondary)]/30 transition-colors cursor-pointer">
                      <div className="space-y-1">
                         <p className="text-sm font-bold group-hover:text-[var(--color-gold-600)] dark:group-hover:text-[var(--color-gold-400)] transition-colors">{item.label}</p>
                         <p className="text-xs text-[var(--text-muted)] font-medium max-w-sm">{item.description}</p>
                      </div>
                      <div className="flex items-center gap-4 mt-3 sm:mt-0">
                         <Badge variant="flat" className="bg-[var(--bg-surface-secondary)] text-[var(--text-muted)] group-hover:bg-white text-[9px] font-bold">
                            {item.status}
                         </Badge>
                         <ChevronRight size={16} className="text-[var(--text-muted)] opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-1" />
                      </div>
                   </div>
                 ))}
              </Card>
           </div>
         ))}
      </div>

      <Card variant="highlight" padding="lg" className="bg-[var(--bg-surface-secondary)]/20 border-dashed">
         <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="h-16 w-16 rounded-2xl bg-white dark:bg-[var(--color-navy-900)] shadow-lg flex items-center justify-center text-[var(--color-navy-900)] dark:text-[var(--color-gold-400)] border border-[var(--border-subtle)]">
               <HelpCircle size={32} />
            </div>
            <div className="flex-1 text-center md:text-left">
               <h4 className="font-bold text-lg">Need Assistance?</h4>
               <p className="text-sm text-[var(--text-secondary)]">If you are facing issues with your institutional permissions or data visibility, please contact the Academic Support Office.</p>
            </div>
            <Button variant="outline" className="gap-2">Official Policy <Globe size={16} /></Button>
         </div>
      </Card>

      <div className="pt-8 flex items-center justify-center gap-8 border-t border-[var(--border-subtle)] opacity-40">
         <div className="flex items-center gap-2 text-xs font-bold text-[var(--text-muted)]">
            <Smartphone size={16} /> Mobile App Enabled
         </div>
         <div className="flex items-center gap-2 text-xs font-bold text-[var(--text-muted)]">
            <CheckCircle2 size={16} /> End-to-End Encrypted
         </div>
      </div>
    </div>
  );
}
