'use client';

import { useState } from 'react';
import { ArrowRight, Eye, Info, ShieldCheck, GraduationCap, Laptop, UserCheck } from 'lucide-react';
import { Heading, Body, Label, Caption, SectionLabel } from '@/components/ui/Typography';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Checkbox } from '@/components/ui/Checkbox';
import { SplitPanel } from '@/components/layout/layouts';
import Link from 'next/link';

type UserRole = 'STUDENT' | 'TUTOR';

export default function Register() {
  const [role, setRole] = useState<UserRole>('STUDENT');
  const [showPassword, setShowPassword] = useState(false);

  const LeftPanel = (
    <div className="relative flex h-full flex-col justify-between overflow-hidden bg-[var(--color-navy-950)] p-12 text-white">
      {/* Dynamic Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-[15000ms] hover:scale-110" 
        style={{ backgroundImage: 'url("/images/auth/register-bg.png")' }}
      >
        <div className="absolute inset-0 bg-[var(--color-navy-950)]/40" />
        <div className="absolute inset-0 opacity-10" style={{ backgroundSize: '40px 40px', backgroundImage: 'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)' }} />
      </div>

      <div className="absolute -left-20 top-1/4 h-96 w-96 rounded-full bg-[var(--color-navy-800)]/40 blur-3xl" />
      
      <div className="relative z-10">
        <Heading level={1} display className="mb-6 !text-white leading-[1.1]">
          {role === 'STUDENT' ? (
            <>Secure Your<br />Place in the<br />Vanguard.</>
          ) : (
            <>Join the<br />Faculty of<br />Excellence.</>
          )}
        </Heading>
        <Body size="lg" className="max-w-md !text-white/80">
          {role === 'STUDENT' 
            ? "Access the most prestigious A-Level curriculum and join a community of scholars dedicated to academic excellence."
            : "Share your expertise with a global audience. Join our verified marketplace of private tutors and shape the leaders of tomorrow."
          }
        </Body>
      </div>

      <div className="relative z-10 space-y-6 mt-12">
        <div className="flex gap-4 p-4 rounded-[var(--radius-sm)] bg-white/5 border border-white/10 backdrop-blur-sm">
          <ShieldCheck size={24} className="text-[var(--color-gold-400)] shrink-0" />
          <div>
            <Label className="!text-white mb-1">Institutional Integrity</Label>
            <Caption className="!text-white/70">
              {role === 'STUDENT' ? "Secure academic records." : "Verified identity and credentials."}
            </Caption>
          </div>
        </div>
        <div className="flex gap-4 p-4 rounded-[var(--radius-sm)] bg-white/5 border border-white/10 backdrop-blur-sm">
          {role === 'STUDENT' ? <GraduationCap size={24} className="text-[var(--color-gold-400)] shrink-0" /> : <Laptop size={24} className="text-[var(--color-gold-400)] shrink-0" />}
          <div>
            <Label className="!text-white mb-1">{role === 'STUDENT' ? "Merit Rewards" : "Global Reach"}</Label>
            <Caption className="!text-white/70">
              {role === 'STUDENT' ? "Earn awards for excellence." : "Teach students from across the globe."}
            </Caption>
          </div>
        </div>
      </div>
    </div>
  );

  const RightPanel = (
    <div className="flex h-full flex-col justify-center px-12 py-12 lg:px-20 overflow-y-auto">
      
      {/* Role Picker */}
      <div className="mb-8 flex rounded-full bg-[var(--bg-secondary)] p-1 dark:bg-[var(--color-navy-900)]">
        <button 
          onClick={() => setRole('STUDENT')}
          className={`flex-1 rounded-full py-2.5 text-xs font-semibold uppercase tracking-wider transition-all ${role === 'STUDENT' ? 'bg-white shadow-sm text-[var(--color-navy-950)] dark:bg-[var(--color-navy-800)] dark:text-white' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'}`}
        >
          For Students
        </button>
        <button 
          onClick={() => setRole('TUTOR')}
          className={`flex-1 rounded-full py-2.5 text-xs font-semibold uppercase tracking-wider transition-all ${role === 'TUTOR' ? 'bg-white shadow-sm text-[var(--color-navy-950)] dark:bg-[var(--color-navy-800)] dark:text-white' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'}`}
        >
          For Private Tutors
        </button>
      </div>

      <div className="mb-8 w-full max-w-md">
        <div className="flex items-center justify-between mb-2">
           <SectionLabel className="!text-[var(--color-gold-600)] dark:!text-[var(--color-gold-400)]">STEP 01 / 03</SectionLabel>
           <SectionLabel className="!text-[var(--text-primary)] uppercase">Credentials</SectionLabel>
        </div>
        <div className="flex h-1.5 w-full rounded-full bg-[var(--border-subtle)] dark:bg-[var(--color-navy-800)]">
           <div className="w-1/3 rounded-full bg-[var(--color-navy-950)] dark:bg-[var(--color-gold-400)]" />
        </div>
      </div>

      <Heading level={2} className="mb-2">{role === 'STUDENT' ? 'Initialize Portal' : 'Tutor Application'}</Heading>
      <Body className="mb-8 text-[var(--text-secondary)]">
        {role === 'STUDENT' 
          ? "Apply for the external marketplace or join our global learning community."
          : "Apply to become a verified educator on our global marketplace."}
      </Body>

      <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
        
        <div className="grid grid-cols-2 gap-4">
           <Input label="First Name" placeholder="E.g., Julian" className="bg-[var(--bg-surface)] dark:bg-[var(--bg-primary)] border-transparent" />
           <Input label="Last Name" placeholder="E.g., Sterling" className="bg-[var(--bg-surface)] dark:bg-[var(--bg-primary)] border-transparent" />
        </div>

        {role === 'STUDENT' ? (
          <div>
            <div className="mb-2 flex items-center justify-between pointer-events-none">
              <Label>External Student / Application ID</Label>
              <Info size={14} className="text-[var(--text-muted)]" />
            </div>
            <Input 
              placeholder="VGD-XXXX-2024" 
              className="bg-[var(--bg-surface)] dark:bg-[var(--bg-primary)] border-transparent"
            />
          </div>
        ) : (
          <Input 
            label="Area of Expertise" 
            placeholder="E.g., Advanced Mathematics, Quantum Physics..."
            className="bg-[var(--bg-surface)] dark:bg-[var(--bg-primary)] border-transparent"
          />
        )}

        <Input 
          label="Professional Email" 
          placeholder="your@email.com" 
          type="email"
          className="bg-[var(--bg-surface)] dark:bg-[var(--bg-primary)] border-transparent"
        />
        
        <div>
          <Input 
            label="Security Password"
            type={showPassword ? 'text' : 'password'} 
            placeholder="••••••••••••" 
            icon={<Eye size={18} className="cursor-pointer" onClick={() => setShowPassword(!showPassword)} />} 
            className="bg-[var(--bg-surface)] dark:bg-[var(--bg-primary)] border-transparent mb-2"
          />
          <Caption>Min. 12 characters with symbols and uppercase.</Caption>
        </div>

        {role === 'TUTOR' && (
           <div className="p-4 rounded-[var(--radius-sm)] border border-dashed border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50">
              <div className="flex items-center gap-2 mb-2">
                 <UserCheck size={16} className="text-[var(--color-gold-600)]" />
                 <Label className="font-semibold">Identity Verification (KYC)</Label>
              </div>
              <Caption className="mb-4">You will be required to upload a valid ID in the next stage to proceed with course publishing.</Caption>
              <Button variant="outlined" size="sm" className="bg-white dark:bg-transparent">Prepare Document</Button>
           </div>
        )}

        <div className="mt-4 flex items-start gap-4 rounded-[var(--radius-sm)] bg-[var(--bg-surface)] p-4 dark:bg-[var(--color-navy-800)]/30">
          <div className="mt-1">
             <Checkbox />
          </div>
          <Caption className="!text-[var(--text-secondary)] leading-relaxed">
            I agree to the <strong className="text-[var(--text-primary)]">Best Academy Terms of Service</strong>, including the 
            {role === 'TUTOR' && <Link href="/tos" className="mx-1 font-bold text-[var(--color-navy-600)] underline">Marketplace Commission Policy</Link>} 
            and privacy guidelines.
          </Caption>
        </div>

        <Button type="submit" fullWidth size="lg" className="mt-6" iconRight={<ArrowRight size={18} />}>
          {role === 'STUDENT' ? 'Next: Verify Enrollment' : 'Next: Verification Upload'}
        </Button>
      </form>

      <div className="mt-8 text-center text-sm">
        <span className="text-[var(--text-secondary)]">Already have an account? </span>
        <Link href="/login" className="font-semibold text-[var(--color-gold-600)] dark:text-[var(--color-gold-400)] hover:underline">
          Portal Login
        </Link>
      </div>
    </div>
  );

  return (
    <div className="mx-auto w-full max-w-5xl">
       <SplitPanel left={LeftPanel} right={RightPanel} leftWidth="35%" className="min-h-[780px]" />
    </div>
  );
}
