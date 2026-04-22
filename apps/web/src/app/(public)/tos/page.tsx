'use client';

import { ContentSection, PageHeader } from '@/components/layout/layouts';
import { Heading, Body, Label } from '@/components/ui/Typography';
import { Card } from '@/components/ui/Card';
import { Shield, CreditCard, UserCheck, BookOpen, AlertCircle } from 'lucide-react';

export default function TermsOfServicePage() {
  return (
    <div className="flex flex-col bg-[var(--bg-primary)] pb-24">
      {/* Header */}
      <div className="bg-[var(--bg-secondary)] py-16 border-b border-[var(--border-subtle)] dark:bg-[var(--color-navy-950)] dark:border-[var(--color-navy-800)]">
        <ContentSection>
          <PageHeader
            eyebrow="Legal Framework"
            title="Terms of Service"
            description="Our commitment to excellence, transparency, and the academic integrity of the Best Academy Marketplace."
            className="mb-0"
          />
        </ContentSection>
      </div>

      <ContentSection className="mt-12">
        <div className="mx-auto max-w-4xl">
          <Card padding="lg" className="border-none shadow-[var(--shadow-md)] bg-white dark:bg-[var(--color-navy-900)]">
            <div className="mb-10 flex items-center justify-between border-b border-[var(--border-subtle)] pb-6 dark:border-[var(--color-navy-800)]">
              <div>
                 <Label className="block uppercase tracking-widest text-[var(--color-navy-400)] text-[10px] font-black">Contract Version 1.4</Label>
                 <Body size="sm" muted>Last Updated: April 15, 2026</Body>
              </div>
              <Shield className="text-[var(--color-gold-500)]" size={32} />
            </div>

            <div className="space-y-12">
              <section>
                <Heading level={2} className="mb-4 italic">Welcome to the Best Academy Marketplace</Heading>
                <Body>
                  By registering as a Tutor or purchasing a course, you enter into a binding agreement with Best Academy. 
                  Our goal is to provide a platform where high-standard education is accessible globally while ensuring fair 
                  compensation for educators and quality assurance for students.
                </Body>
              </section>

              <section>
                <div className="mb-4 flex items-center gap-3">
                   <div className="rounded-full bg-[var(--color-navy-50)] p-2 dark:bg-[var(--color-navy-800)]">
                      <CreditCard size={20} className="text-[var(--color-navy-600)] dark:text-[var(--color-gold-400)]" />
                   </div>
                   <Heading level={3}>1. For Tutors (External Teachers)</Heading>
                </div>
                
                <div className="ml-11 space-y-6">
                  <div>
                    <Label className="block font-bold mb-1">1.1 Commission & Fees</Label>
                    <Body muted>
                      Best Academy deducts a <span className="font-bold text-[var(--text-primary)]">fixed 20% commission</span> on every successful course sale. 
                      This fee covers high-performance hosting, secure global payment gateways, and institutional marketing. 
                      The remaining 80% is credited to your tutor dashboard and is available for withdrawal via your preferred mobile method.
                    </Body>
                  </div>
                  
                  <div>
                    <Label className="block font-bold mb-1">1.2 KYC & Manual Verification</Label>
                    <Body muted>
                      Academic excellence is our priority. All tutors must provide valid identification (National ID or Passport) 
                      for <span className="font-bold text-[var(--text-primary)]">KYC verification</span>. Best Academy reserves the 
                      absolute right to veto content that does not match our pedagogical standards.
                    </Body>
                  </div>

                  <div>
                    <Label className="block font-bold mb-1">1.3 Content Intellectual Property</Label>
                    <Body muted>
                      You retain full ownership of your intellectual property. However, you grant Best Academy a non-exclusive, 
                      global license to host, stream, and distribute the content to registered students via our encrypted players.
                    </Body>
                  </div>
                </div>
              </section>

              <section>
                <div className="mb-4 flex items-center gap-3">
                   <div className="rounded-full bg-[var(--color-navy-50)] p-2 dark:bg-[var(--color-navy-800)]">
                      <UserCheck size={20} className="text-[var(--color-navy-600)] dark:text-[var(--color-gold-400)]" />
                   </div>
                   <Heading level={3}>2. For Students</Heading>
                </div>
                
                <div className="ml-11 space-y-6">
                  <div>
                    <Label className="block font-bold mb-1">2.1 Access Policy</Label>
                    <Body muted>
                      Enrollment in a paid course typically grants lifetime access to the curriculum. For school-internal 
                      students, access to compulsory live sessions is mandatory and tracked for institutional grading.
                    </Body>
                  </div>
                  
                  <div>
                    <Label className="block font-bold mb-1">2.2 Refund Integrity</Label>
                    <Body muted>
                      Refunds are processed within 14 business days. Requests must be submitted within 7 days 
                      of purchase, provided that less than 20% of the course modules have been accessed.
                    </Body>
                  </div>
                </div>
              </section>

              <section className="rounded-xl bg-[var(--color-navy-50)] p-8 dark:bg-[var(--color-navy-950)] border border-[var(--border-subtle)] dark:border-[var(--color-navy-800)]">
                <div className="mb-4 flex items-center gap-3">
                   <AlertCircle size={24} className="text-[var(--color-gold-600)]" />
                   <Heading level={2} className="italic tracking-tight">3. Institutional Conduct</Heading>
                </div>
                <Body className="leading-relaxed font-medium">
                  Best Academy is an institution of excellence. Our marketplace is a extension of our physical campus. 
                  Any content deemed inappropriate, factually inaccurate, or detrimental to the academic growth of 
                  our students will be removed immediately without prior notice.
                </Body>
              </section>
            </div>
          </Card>
        </div>
      </ContentSection>
    </div>
  );
}
