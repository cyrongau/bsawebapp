import { Calendar, ChevronDown, Phone, Mail, ArrowRight } from 'lucide-react';
import { Heading, Body, Label, Caption } from '@/components/ui/Typography';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { ContentSection, DashboardLayout } from '@/components/layout/layouts';

import { InTakePromotionBanner } from '@/components/marketing/InTakePromotionBanner';

export default function AdmissionsPortal() {
  const ApplicationSidebar = (
    <div className="w-[280px] shrink-0 pr-8 hidden md:block">
      <Card variant="flat" padding="lg" className="mb-6">
        <Heading level={4} className="mb-6">Application Progress</Heading>
        <div className="space-y-6">
          <div className="flex items-center gap-3">
             <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--accent-primary)] text-xs font-bold text-[var(--bg-surface)]">1</div>
             <Label className="!mb-0" uppercase>Personal Details</Label>
          </div>
           <div className="flex items-center gap-3">
             <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--border-subtle)] text-xs font-bold text-[var(--text-muted)]">2</div>
             <Label className="!mb-0 !text-[var(--text-muted)]" uppercase>Academic History</Label>
          </div>
          <div className="flex items-center gap-3">
             <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--border-subtle)] text-xs font-bold text-[var(--text-muted)]">3</div>
             <Label className="!mb-0 !text-[var(--text-muted)]" uppercase>Subject Selection</Label>
          </div>
          <div className="flex items-center gap-3">
             <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--border-subtle)] text-xs font-bold text-[var(--text-muted)]">4</div>
             <Label className="!mb-0 !text-[var(--text-muted)]" uppercase>Documents</Label>
          </div>
        </div>
      </Card>

      <Card variant="navy" padding="lg">
         <Heading level={4} className="mb-3 !text-white">Need Assistance?</Heading>
         <Body size="sm" className="mb-6 !text-white/80">
            Our admissions officers are here to help you through every step of the process.
         </Body>
         <div className="space-y-4">
           <div className="flex items-center gap-3 text-[var(--color-gold-400)]">
             <Phone size={18} />
             <Caption className="!text-white font-medium">+44 20 7946 0123</Caption>
           </div>
           <div className="flex items-center gap-3 text-[var(--color-gold-400)]">
             <Mail size={18} />
             <Caption className="!text-white font-medium">apply@bestacademy.edu</Caption>
           </div>
         </div>
      </Card>
    </div>
  );

  const FAQSidebar = (
    <div className="w-[320px] shrink-0 pl-8 hidden lg:block">
       <Card padding="lg" className="mb-6 shadow-[var(--shadow-md)] border-t-4 border-t-[var(--color-navy-800)] dark:border-t-[var(--color-gold-400)]">
         <Heading level={4} className="mb-6">Admissions FAQ</Heading>
         
         <div className="space-y-4 divide-y divide-[var(--border-subtle)] dark:divide-[var(--color-navy-700)]">
           <div className="pb-4">
             <div className="flex items-center justify-between cursor-pointer">
               <Label className="!font-semibold">When is the intake deadline?</Label>
               <ChevronDown size={16} className="text-[var(--text-muted)]" />
             </div>
             <Body size="sm" muted className="mt-2">
               For the upcoming Autumn Term, applications must be submitted by July 15th.
             </Body>
           </div>
           
           <div className="py-4">
             <div className="flex items-center justify-between cursor-pointer">
               <Label className="!font-semibold">Which documents are mandatory?</Label>
               <ChevronDown size={16} className="text-[var(--text-muted)]" />
             </div>
           </div>
           
           <div className="py-4">
             <div className="flex items-center justify-between cursor-pointer">
               <Label className="!font-semibold">How long for a decision?</Label>
               <ChevronDown size={16} className="text-[var(--text-muted)]" />
             </div>
           </div>
         </div>
         
         <div className="mt-6 flex items-center justify-center text-sm font-semibold uppercase tracking-wider text-[var(--color-navy-600)] dark:text-[var(--color-gold-400)] cursor-pointer hover:underline">
            View Full Knowledge Base <ArrowRight size={16} className="ml-2" />
         </div>
       </Card>
       
       <div className="relative h-64 w-full overflow-hidden rounded-[var(--radius-sm)] shadow-[var(--shadow-md)]">
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-navy-900)] to-[var(--color-navy-800)] flex flex-col justify-end p-6 border border-[var(--color-navy-700)]">
             <Label className="mb-1 text-white/60">CAMPUS LIFE</Label>
             <Heading level={3} className="text-white">Vibrant campus community awaits you.</Heading>
          </div>
       </div>
    </div>
  );

  return (
    <div className="bg-[var(--bg-primary)] px-4 py-8 lg:py-16 min-h-screen">
      <ContentSection maxWidth="full" className="max-w-7xl">
        <div className="flex items-start">
          
          {ApplicationSidebar}
          
          {/* Main Content */}
          <main className="flex-1 bg-[var(--bg-surface)] p-8 rounded-[var(--radius-sm)] shadow-[var(--shadow-md)] border border-[var(--border-subtle)]">
             <Heading level={1} className="mb-2 transition-colors">Student Application</Heading>
             <Body size="lg" muted className="mb-10 transition-colors">Step 1: Personal Information & Identification</Body>
             
             <div className="space-y-8">
               <div className="grid gap-6 md:grid-cols-2">
                 <Input label="Given Name" placeholder="e.g. Alex" />
                 <Input label="Family Name" placeholder="e.g. Smith" />
               </div>
               
               <Input label="Primary Email Address" placeholder="alex.smith@example.com" type="email" />
               
               <div className="grid gap-6 md:grid-cols-2">
                 <Input label="Date of Birth" placeholder="mm/dd/yyyy" icon={<Calendar size={16} />} />
                 <Select 
                   label="Nationality" 
                   options={[
                     { value: 'uk', label: 'United Kingdom' },
                     { value: 'sl', label: 'Somaliland' },
                     { value: 'other', label: 'Other' },
                   ]}
                 />
               </div>
               
               <div className="pt-8">
                  <Heading level={3} className="mb-6">Home Address</Heading>
                  <Input label="Street Address" placeholder="123 Education Lane" className="mb-6" />
                  <div className="grid gap-6 md:grid-cols-2">
                    <Input label="City" placeholder="London" />
                    <Input label="Postcode" placeholder="EC1A 1BB" />
                  </div>
               </div>
               
               <div className="pt-10 mt-10 flex items-center justify-between border-t border-[var(--border-subtle)] dark:border-[var(--color-navy-700)]">
                 <Button variant="ghost" className="text-[var(--color-gold-600)] dark:text-[var(--color-gold-400)]">Save Draft</Button>
                 <Button iconRight={<ArrowRight size={16} />}>Continue to Academics</Button>
               </div>
             </div>
          </main>
          
          {FAQSidebar}

        </div>
      </ContentSection>
      <div className="mt-8 border-t border-[var(--border-subtle)] dark:border-[var(--color-navy-800)]">
         <InTakePromotionBanner />
      </div>
    </div>
  );
}
