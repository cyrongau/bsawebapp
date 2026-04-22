'use client';

import { useState } from 'react';
import { 
  ShieldCheck, 
  Search, 
  Filter, 
  Eye, 
  CheckCircle, 
  XCircle, 
  Clock, 
  AlertCircle,
  MoreVertical,
  ChevronRight,
  ExternalLink
} from 'lucide-react';
import { Heading, Body, Label, Caption, SectionLabel } from '@/components/ui/Typography';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';

export default function AdminMarketplaceReview() {
  const [filter, setFilter] = useState<'pending' | 'approved' | 'rejected'>('pending');

  const pendingCourses = [
    { 
      id: 'c1', 
      title: 'Advanced Robotics: Neural Networks', 
      tutor: 'Dr. Sarah Chen', 
      level: 'JUNIOR_HIGH', 
      price: '$120',
      submittedAt: 'Oct 24, 2026',
      modules: 8,
      kyc: 'VERIFIED'
    },
    { 
      id: 'c2', 
      title: 'Digital Marketing Mastery', 
      tutor: 'Alex Rivera', 
      level: 'A_LEVEL', 
      price: '$45',
      submittedAt: 'Oct 25, 2026',
      modules: 12,
      kyc: 'PENDING'
    },
    { 
      id: 'c3', 
      title: 'Somali Cultural History', 
      tutor: 'Prof. Hassan Ali', 
      level: 'UPPER_PRIMARY', 
      price: 'FREE',
      submittedAt: 'Oct 26, 2026',
      modules: 5,
      kyc: 'VERIFIED'
    },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <Heading level={1} className="flex items-center gap-3">
             <ShieldCheck size={32} className="text-[var(--color-navy-700)] dark:text-[var(--color-gold-400)]" />
             Institutional Vetting Hub
          </Heading>
          <Body muted>Review and approve course submissions from private tutors to maintain academic standards.</Body>
        </div>
        <div className="flex gap-2">
           <Button variant="outlined" size="sm" iconLeft={<Filter size={16} />}>Advanced Filters</Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-[var(--border-subtle)] dark:border-[var(--color-navy-800)]">
        {[
          { id: 'pending', label: 'Pending Review', count: pendingCourses.length, icon: <Clock size={14} /> },
          { id: 'approved', label: 'Approved', count: 142, icon: <CheckCircle size={14} /> },
          { id: 'rejected', label: 'Rejected', count: 8, icon: <XCircle size={14} /> },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id as any)}
            className={`flex items-center gap-2 px-6 py-4 text-xs font-bold uppercase tracking-widest transition-all border-b-2 ${
              filter === tab.id 
              ? 'border-[var(--color-navy-950)] text-[var(--color-navy-950)] dark:border-[var(--color-gold-400)] dark:text-[var(--color-gold-400)]' 
              : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            {tab.icon}
            {tab.label}
            <span className={`ml-1 rounded-full px-1.5 py-0.5 text-[10px] ${filter === tab.id ? 'bg-[var(--color-navy-900)] text-white dark:bg-[var(--color-gold-400)] dark:text-[var(--color-navy-950)]' : 'bg-[var(--bg-secondary)]'}`}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Course List */}
      <div className="space-y-4">
        {pendingCourses.map((course) => (
          <Card key={course.id} className="group relative overflow-hidden transition-all hover:bg-[var(--bg-secondary)] dark:hover:bg-[var(--color-navy-800)]/20">
            <div className="flex flex-col gap-6 p-6 lg:flex-row lg:items-center">
              
              {/* Tutor Info */}
              <div className="flex min-w-[200px] items-center gap-4">
                <Avatar initials={course.tutor.split(' ').map(n => n[0]).join('')} size="md" />
                <div>
                  <Label className="block font-bold leading-tight">{course.tutor}</Label>
                  <div className="mt-1 flex items-center gap-1.5">
                    {course.kyc === 'VERIFIED' ? (
                      <Badge variant="navy" className="text-[8px] py-0 px-1">KYC VERIFIED</Badge>
                    ) : (
                      <Badge variant="outline" className="text-[8px] py-0 px-1 flex items-center gap-1">
                        <AlertCircle size={8} /> KYC PENDING
                      </Badge>
                    )}
                  </div>
                </div>
              </div>

              {/* Course Title */}
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <SectionLabel size="sm" className="!tracking-tight">{course.level.replace('_', ' ')}</SectionLabel>
                  <span className="text-xs text-[var(--text-muted)]">•</span>
                  <span className="text-xs text-[var(--text-muted)]">{course.modules} Modules</span>
                </div>
                <Heading level={3} className="text-lg">{course.title}</Heading>
              </div>

              {/* Pricing & Submission */}
              <div className="flex flex-col lg:items-end lg:text-right">
                <Label className="font-bold text-[var(--color-gold-600)] dark:text-[var(--color-gold-400)]">{course.price}</Label>
                <Caption muted className="flex items-center gap-1">
                  <Clock size={12} /> {course.submittedAt}
                </Caption>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 lg:ml-8">
                <Button variant="outlined" size="sm" iconLeft={<Eye size={16} />}>Syllabus</Button>
                <div className="flex gap-1">
                   <IconButton 
                    icon={<CheckCircle size={18} />} 
                    label="Approve" 
                    className="text-green-600 hover:bg-green-50 dark:hover:bg-green-500/10" 
                  />
                   <IconButton 
                    icon={<XCircle size={18} />} 
                    label="Reject" 
                    className="text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10" 
                  />
                </div>
                <button className="p-2 text-[var(--text-muted)] hover:text-[var(--text-primary)]">
                  <MoreVertical size={18} />
                </button>
              </div>
            </div>
            
            {/* Hover overlay hint */}
            <div className="absolute right-0 top-0 h-full w-1 bg-[var(--color-gold-400)] opacity-0 transition-opacity group-hover:opacity-100" />
          </Card>
        ))}
      </div>

      {/* Empty State / Footer */}
      <div className="rounded-xl border border-dashed border-[var(--border-subtle)] p-12 text-center dark:border-[var(--color-navy-800)]">
         <Body muted className="max-w-md mx-auto">
            Vetting guidelines strictly mandate a review of the syllabus, video quality, and assessment accuracy before publication. BSA takes a 20% commission on all approved external courses.
         </Body>
         <Button variant="ghost" className="mt-4 text-xs" iconRight={<ExternalLink size={14} />}>Read Content Guidelines</Button>
      </div>
    </div>
  );
}
