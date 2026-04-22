'use client';

import Link from 'next/link';
import { Mail, ArrowLeft } from 'lucide-react';
import { Heading, Body } from '@/components/ui/Typography';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';

export default function ForgotPassword() {
  return (
    <div className="mx-auto w-full max-w-[440px]">
      <Link href="/login" className="mb-8 inline-flex items-center text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--color-navy-800)] dark:hover:text-[var(--color-gold-400)] transition-colors">
        <ArrowLeft size={16} className="mr-2" /> Return to Login
      </Link>
      
      <Card padding="lg" className="border-[var(--border-subtle)] shadow-[var(--shadow-lg)] dark:border-[var(--color-navy-700)] dark:bg-[var(--bg-surface)]">
        <Heading level={2} className="mb-2">Account Recovery</Heading>
        <Body className="mb-8 text-[var(--text-secondary)]">
          Enter your institutional email address or student ID. We will send you secure instructions to reset your access key.
        </Body>

        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <Input 
            label="Institutional Email / ID" 
            placeholder="student@vanguard.ac.uk" 
            icon={<Mail size={18} />} 
          />
          
          <Button type="submit" fullWidth size="lg">
            Send Recovery Protocol
          </Button>
        </form>
      </Card>
    </div>
  );
}
