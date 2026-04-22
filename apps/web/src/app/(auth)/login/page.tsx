'use client';

import Link from 'next/link';
import { Lock, User, Info, HelpCircle, Globe, ShieldCheck, Building2 } from 'lucide-react';
import { Heading, Body, Label, Caption } from '@/components/ui/Typography';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Checkbox } from '@/components/ui/Checkbox';
import { SplitPanel } from '@/components/layout/layouts';
import { useRouter, useSearchParams } from 'next/navigation';

export default function MemberLogin() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const LeftPanel = (
    <div className="relative flex h-full flex-col justify-between overflow-hidden bg-[var(--color-navy-950)] p-12 text-white">
      {/* Dynamic Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-[10000ms] hover:scale-110" 
        style={{ backgroundImage: 'url("/images/auth/login-bg.png")' }}
      >
        <div className="absolute inset-0 bg-[var(--color-navy-950)]/40" />
        <div className="absolute inset-0 opacity-10" style={{ backgroundSize: '40px 40px', backgroundImage: 'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)' }} />
      </div>
      <div className="absolute inset-x-0 bottom-0 z-0 h-1/2 bg-gradient-to-t from-[var(--color-navy-950)] to-transparent" />
      
      <div className="relative z-10">
        <div className="mb-10 flex h-16 w-16 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-gold-400)] text-[var(--color-navy-950)] shadow-lg shadow-[var(--color-gold-400)]/20">
           <Building2 size={32} />
        </div>
        <Heading level={1} display className="mb-6 !text-white leading-[1.1]">
          Pursue<br />Academic<br />Excellence.
        </Heading>
        <Body size="lg" className="max-w-md !text-white/80">
          Access your research, course materials, and administrative protocols through our secure digital gateway.
        </Body>
      </div>

      <div className="relative z-10 flex items-center gap-2 text-[var(--color-gold-400)]">
        <ShieldCheck size={16} />
        <Caption className="!font-semibold uppercase tracking-wider !text-[var(--color-gold-400)]">Institutional Security Protocol</Caption>
      </div>
    </div>
  );

  const RightPanel = (
    <div className="flex h-full flex-col justify-center px-12 py-16 lg:px-24">
      <Heading level={2} className="mb-2">Member Login</Heading>
      <Body className="mb-10 text-[var(--text-secondary)]">Enter your institutional credentials to continue.</Body>

      <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
        <Input 
          label="Institutional ID or Student Code" 
          placeholder="e.g. AV-2024-8832" 
          icon={<User size={18} />} 
          className="bg-[var(--bg-surface)] dark:bg-[var(--bg-primary)] border-transparent"
        />
        
        <div>
          <div className="mb-2 flex items-center justify-between">
            <Label htmlFor="password">Security Access Key</Label>
            <Link href="/forgot-password" className="font-label text-xs font-semibold text-[var(--color-gold-600)] dark:text-[var(--color-gold-400)] hover:underline">
              Forgot Password?
            </Link>
          </div>
          <Input 
            id="password"
            type="password" 
            placeholder="••••••••" 
            icon={<Lock size={18} />} 
            className="bg-[var(--bg-surface)] dark:bg-[var(--bg-primary)] border-transparent"
          />
        </div>

        <Checkbox label="Maintain persistent session" />

        <Button type="submit" fullWidth size="lg" className="mt-4">
          Authenticate Access
        </Button>
      </form>

      {/* Developer Shortcuts — Rapid Role Testing */}
      <div className="mt-10 border-t border-[var(--border-subtle)] dark:border-[var(--color-navy-800)] pt-8">
        <Label className="mb-4 block text-center text-[10px] uppercase tracking-widest text-[var(--text-muted)]">Developer Access Shortcuts</Label>
        <div className="grid grid-cols-2 gap-3">
          <Button 
            variant="secondary" 
            size="sm" 
            className="text-[10px] font-black uppercase" 
            onClick={() => {
              document.cookie = 'bsa-session=true; path=/;';
              localStorage.setItem('bsa-dev-role', 'STUDENT');
              const callback = searchParams.get('callbackUrl') || '/dashboard';
              router.push(callback);
            }}
          >
            Student Hub
          </Button>
          <Button 
            variant="secondary" 
            size="sm" 
            className="text-[10px] font-black uppercase"
            onClick={() => {
              document.cookie = 'bsa-session=true; path=/;';
              localStorage.setItem('bsa-dev-role', 'ADMIN');
              const callback = searchParams.get('callbackUrl') || '/admin';
              router.push(callback);
            }}
          >
            Admin Command
          </Button>
          <Button 
            variant="secondary" 
            size="sm" 
            className="text-[10px] font-black uppercase"
            onClick={() => {
              document.cookie = 'bsa-session=true; path=/;';
              localStorage.setItem('bsa-dev-role', 'TUTOR');
              const callback = searchParams.get('callbackUrl') || '/tutor';
              router.push(callback);
            }}
          >
            Tutor Portal
          </Button>
          <Button 
            variant="secondary" 
            size="sm" 
            className="text-[10px] font-black uppercase"
            onClick={() => {
              document.cookie = 'bsa-session=true; path=/;';
              localStorage.setItem('bsa-dev-role', 'FACULTY');
              const callback = searchParams.get('callbackUrl') || '/faculty';
              router.push(callback);
            }}
          >
            Faculty Suite
          </Button>
        </div>
      </div>

      <div className="mt-8 text-center text-sm">
        <span className="text-[var(--text-secondary)]">New to the Vanguard? </span>
        <Link href="/register" className="font-semibold text-[var(--text-primary)] hover:underline">
          Register for Enrollment
        </Link>
      </div>

      <div className="mt-8 flex items-center justify-center gap-6 text-[var(--border-strong)] dark:text-[var(--text-muted)]">
        <Info size={20} className="cursor-pointer hover:text-[var(--color-gold-400)] transition-colors" />
        <HelpCircle size={20} className="cursor-pointer hover:text-[var(--color-gold-400)] transition-colors" />
        <Globe size={20} className="cursor-pointer hover:text-[var(--color-gold-400)] transition-colors" />
      </div>
    </div>
  );

  return (
    <div className="mx-auto w-full max-w-5xl">
       <SplitPanel left={LeftPanel} right={RightPanel} className="min-h-[640px]" />
    </div>
  );
}
