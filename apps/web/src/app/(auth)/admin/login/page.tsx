'use client';

import { Lock, User, KeyRound, Fingerprint, ShieldAlert, FileText } from 'lucide-react';
import { Heading, Body, Label, Caption } from '@/components/ui/Typography';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { SplitPanel } from '@/components/layout/layouts';

export default function AdminLogin() {
  const LeftPanel = (
    <div className="relative flex h-full flex-col justify-between overflow-hidden bg-[var(--color-navy-950)] p-12 text-white">
      <div className="relative z-10">
        <Badge variant="gold" className="mb-10 text-xs py-1.5 px-4 !bg-[#0E1525] border border-[var(--color-gold-400)]/30 !text-[var(--color-gold-400)] inline-flex gap-2 items-center">
           <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[var(--color-gold-400)] text-[10px] text-[var(--color-navy-950)]">e</span>
           SECURE ACCESS ONLY
        </Badge>
        
        <Heading level={1} display className="mb-6 !text-white leading-[1.1]">
          Institutional<br />Command<br />Core
        </Heading>
        <Body size="lg" className="max-w-md !text-white/80">
          Accessing the Academic Vanguard administrative layer requires Tier-3 authentication. Ensure you are on a secured network.
        </Body>
      </div>

      <div className="relative z-10 space-y-6 mt-12">
        <div className="flex gap-4">
          <ShieldAlert size={20} className="text-[var(--text-muted)] shrink-0 mt-1" />
          <div>
            <Label className="!text-white mb-1">End-to-End Encryption</Label>
            <Caption>All session data is protected via AES-256 protocols.</Caption>
          </div>
        </div>
        <div className="flex gap-4">
          <FileText size={20} className="text-[var(--text-muted)] shrink-0 mt-1" />
          <div>
            <Label className="!text-white mb-1">Audit Logging</Label>
            <Caption>Login attempts are recorded for institutional security audits.</Caption>
          </div>
        </div>
      </div>
      
      <div className="mt-12 text-xs font-mono text-[var(--text-muted)] tracking-widest uppercase">
         VANGUARD SECURITY V4.2
      </div>
    </div>
  );

  const RightPanel = (
    <div className="flex h-full flex-col justify-center px-12 py-16 lg:px-24">
      <Heading level={2} className="mb-2">System Login</Heading>
      <Body className="mb-10 text-[var(--text-secondary)]">Enter your administrative credentials to manage the academic architecture.</Body>

      <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
        <Input 
          label="Administrator ID" 
          placeholder="e.g. ADM-092-V" 
          className="bg-[var(--bg-surface)] dark:bg-[var(--bg-primary)] border-transparent"
        />
        
        <div>
          <div className="mb-2 flex items-center justify-between">
            <Label htmlFor="admin-password">Security Passkey</Label>
            <div className="font-label text-xs font-semibold text-[var(--color-gold-600)] dark:text-[var(--color-gold-400)] cursor-pointer hover:underline uppercase">
              Forgot Key?
            </div>
          </div>
          <Input 
            id="admin-password"
            type="password" 
            placeholder="••••••••••••" 
            className="bg-[var(--bg-surface)] dark:bg-[var(--bg-primary)] border-transparent"
          />
        </div>

        <div className="mt-6 flex items-start gap-4 rounded-[var(--radius-sm)] bg-[var(--color-navy-50)] p-4 dark:bg-[var(--color-navy-800)]/30 border border-transparent dark:border-[var(--color-navy-700)]">
           <ShieldAlert size={18} className="text-[var(--color-gold-600)] dark:text-[var(--color-gold-400)] shrink-0 mt-0.5" />
           <Caption className="!text-[var(--text-secondary)] leading-relaxed">
             By proceeding, you confirm that you are an authorized representative of <strong className="text-[var(--text-primary)]">The Academic Vanguard</strong>. Unauthorized access is prohibited by Institutional Protocol 403-B.
           </Caption>
        </div>

        <Button type="submit" fullWidth size="lg" className="mt-6">
          Authenticate Access
        </Button>
      </form>

      <div className="my-10 flex items-center gap-4">
        <div className="h-px flex-1 bg-[var(--border-subtle)] dark:bg-[var(--color-navy-700)]" />
        <Caption className="uppercase tracking-widest">EXTERNAL SERVICES</Caption>
        <div className="h-px flex-1 bg-[var(--border-subtle)] dark:bg-[var(--color-navy-700)]" />
      </div>

      <div className="grid grid-cols-2 gap-4">
         <Button variant="outlined" className="bg-[var(--bg-surface)] dark:bg-transparent" iconLeft={<KeyRound size={16} />}>
           SAML SSO
         </Button>
         <Button variant="outlined" className="bg-[var(--bg-surface)] dark:bg-transparent" iconLeft={<Fingerprint size={16} />}>
           U2F Token
         </Button>
      </div>
    </div>
  );

  return (
    <div className="mx-auto w-full max-w-5xl">
       <SplitPanel left={LeftPanel} right={RightPanel} className="min-h-[700px]" leftWidth="40%" />
    </div>
  );
}
