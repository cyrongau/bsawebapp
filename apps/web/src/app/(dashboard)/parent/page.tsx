'use client';

import { 
  Users, 
  TrendingUp, 
  MapPin, 
  ChevronRight, 
  FileText, 
  Bell, 
  Clock,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  MessageSquare,
  ArrowRight
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { ProgressBar } from '@/components/ui/ProgressBar';

export default function ParentDashboardPage() {
  const children = [
    {
      id: 'stu-1',
      name: 'Ahmed Ali',
      grade: 'Year 12 / A-Level',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      gpa: 3.85,
      attendance: 94.2,
      lastUpdate: '2 hours ago',
      status: 'In Good Standing',
      courses: ['Applied Math', 'Theoretical Physics', 'Economics'],
    },
    {
      id: 'stu-2',
      name: 'Leyla Ali',
      grade: 'Year 10 / IGCSE',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      gpa: 3.92,
      attendance: 98.4,
      lastUpdate: '1 day ago',
      status: 'Academic Honors',
      courses: ['English Lit', 'Biology', 'Computer Science'],
    },
  ];

  const schoolVitals = [
    { label: 'Overall School GPA', value: '3.45', trend: '+0.2' },
    { label: 'Uni Admission Rate', value: '96%', trend: '+4%' },
    { label: 'Active Learners', value: '1,240', trend: '+12' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Welcome Section */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight md:text-4xl">
            Sabbax, <span className="text-[var(--color-gold-700)] dark:text-[var(--color-gold-400)]">Mr. Mohammed</span>!
          </h1>
          <p className="mt-2 text-[var(--text-secondary)]">
            Review the academic wellness and campus status of your <span className="font-bold">{children.length} children</span>.
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
           <Card variant="flat" padding="none" className="group cursor-pointer hover:border-[var(--color-gold-400)] transition-all bg-gradient-to-r from-[var(--color-navy-950)] to-[var(--color-navy-900)] border-none shadow-2xl overflow-hidden">
              <div className="px-6 py-4 flex items-center gap-4">
                 <div className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center text-[var(--color-gold-400)] group-hover:scale-110 transition-transform">
                    <FileText size={20} />
                 </div>
                 <div className="pr-4">
                    <p className="text-[10px] font-bold text-white/60 uppercase tracking-widest">Accounts</p>
                    <p className="text-sm font-bold text-white">Financial Portal</p>
                 </div>
                 <ArrowRight size={16} className="text-white/40 group-hover:text-[var(--color-gold-400)] transition-colors" />
              </div>
           </Card>

           <Card variant="flat" padding="none" className="group cursor-pointer hover:border-[var(--color-gold-400)] transition-all bg-white dark:bg-[var(--color-navy-900)] border-[var(--border-subtle)] overflow-hidden">
              <div className="px-6 py-4 flex items-center gap-4">
                 <div className="h-10 w-10 rounded-xl bg-[var(--color-gold-100)] dark:bg-[var(--color-gold-900)]/30 flex items-center justify-center text-[var(--color-gold-600)] group-hover:scale-110 transition-transform">
                    <ShieldCheck size={20} />
                 </div>
                 <div className="pr-4">
                    <p className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-widest">Compliance</p>
                    <p className="text-sm font-bold text-[var(--text-primary)]">Verify Documents</p>
                 </div>
                 <ArrowRight size={16} className="text-[var(--text-muted)] group-hover:text-[var(--color-gold-600)] transition-colors" />
              </div>
           </Card>
        </div>
      </section>

      {/* Public School Performance (Publicly displayed for parents) */}
      <div className="grid gap-4 sm:grid-cols-3">
        {schoolVitals.map((stat) => (
          <Card key={stat.label} variant="flat" padding="lg" className="bg-[var(--bg-surface-secondary)]/50 backdrop-blur-sm border-[var(--border-subtle)]">
            <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)] mb-1">{stat.label}</p>
            <div className="flex items-end gap-3">
              <span className="text-2xl font-extrabold">{stat.value}</span>
              <span className="text-[10px] font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full mb-1">{stat.trend}</span>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Children Management */}
        <div className="lg:col-span-2 space-y-6">
           <div className="flex items-center justify-between">
              <h2 className="font-heading text-xl font-bold flex items-center gap-2">
                 <Users size={20} className="text-[var(--color-navy-600)]" />
                 Academic Monitoring
              </h2>
           </div>

           <div className="space-y-6">
              {children.map((child) => (
                <Card key={child.id} variant="default" padding="none" className="overflow-hidden group hover:border-[var(--color-gold-400)] transition-all">
                   <div className="flex flex-col md:flex-row">
                      <div className="p-6 flex-1 space-y-4">
                         <div className="flex items-start gap-4">
                            <Avatar src={child.avatar} initials={child.name[0]} size="lg" />
                            <div className="flex-1 min-w-0">
                               <div className="flex items-center gap-2">
                                  <h3 className="font-heading font-bold text-lg">{child.name}</h3>
                                  <Badge variant="gold" className="text-[8px]">{child.grade}</Badge>
                               </div>
                               <p className="text-xs text-[var(--text-muted)] mt-0.5">{child.status}</p>
                            </div>
                            <Button variant="ghost" size="sm" className="gap-1">Full Report <ChevronRight size={14} /></Button>
                         </div>

                         <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-[var(--border-subtle)]">
                            <div>
                               <p className="text-[9px] font-bold uppercase text-[var(--text-muted)] tracking-tighter">Current GPA</p>
                               <p className="text-lg font-bold text-[var(--color-navy-900)] dark:text-[var(--color-gold-400)]">{child.gpa}</p>
                            </div>
                            <div>
                               <p className="text-[9px] font-bold uppercase text-[var(--text-muted)] tracking-tighter">Attendance</p>
                               <p className="text-lg font-bold">{child.attendance}%</p>
                            </div>
                            <div className="col-span-2">
                               <p className="text-[9px] font-bold uppercase text-[var(--text-muted)] tracking-tighter mb-1">Learning Progress</p>
                               <ProgressBar value={75} size="xs" color="gold" />
                            </div>
                         </div>
                      </div>
                      
                      <div className="bg-[var(--bg-surface-secondary)]/50 dark:bg-[var(--color-navy-950)]/30 w-full md:w-64 p-6 border-l border-[var(--border-subtle)]">
                         <h4 className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)] mb-3">Enrolled Pathways</h4>
                         <div className="space-y-2">
                            {child.courses.map((course) => (
                              <div key={course} className="flex items-center gap-2 text-xs font-semibold">
                                 <CheckCircle2 size={12} className="text-emerald-500" />
                                 {course}
                              </div>
                            ))}
                         </div>
                         <div className="mt-6">
                            <Button variant="outline" size="xs" className="w-full text-[9px] gap-2">
                               <MessageSquare size={12} /> Contact Instructor
                            </Button>
                         </div>
                      </div>
                   </div>
                </Card>
              ))}
           </div>
        </div>

        {/* Parent Alerts & Activities */}
        <div className="space-y-6">
           <section className="space-y-4">
              <h2 className="font-heading text-xl font-bold flex items-center gap-2">
                 <Bell size={20} className="text-[var(--color-gold-500)]" />
                 Parent Portal Feed
              </h2>
              <div className="space-y-3">
                 <Card variant="flat" padding="md" className="border-l-4 border-l-[var(--color-gold-400)] bg-white dark:bg-[var(--color-navy-900)]">
                    <p className="text-[10px] text-[var(--text-muted)] font-bold mb-1">FEE REMINDER</p>
                    <p className="text-xs font-bold">Term 2 Tuition Invoice Ready</p>
                    <p className="text-[10px] text-[var(--text-muted)] mt-1">Please review the invoice for Ahmed Ali's next semester.</p>
                    <Button variant="link" size="xs" className="p-0 h-auto mt-2 text-[var(--color-gold-600)]">Pay with eDahab →</Button>
                 </Card>
                                  <Card variant="flat" padding="md">
                     <p className="text-[10px] text-emerald-600 font-bold mb-1">EXAM UPDATE</p>
                     <p className="text-xs font-bold">Winter Mock Exam Results Released</p>
                     <p className="text-[10px] text-[var(--text-muted)] mt-1">Ahmed and Leyla's results are now available for download.</p>
                  </Card>

                  {/* Academic Memos */}
                  <section className="pt-4 space-y-4">
                     <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-2">
                        <FileText size={14} /> Official Academic Memos
                     </h3>
                     <div className="space-y-3">
                        <Card variant="default" padding="md" className="border-l-2 border-l-[var(--color-navy-400)]">
                           <p className="text-[10px] font-bold text-[var(--text-muted)]">MARCH 12, 2026</p>
                           <p className="text-xs font-bold leading-tight">New Science Laboratory Safety Protocols</p>
                           <Button variant="link" size="xs" className="p-0 h-auto mt-2 text-[var(--color-navy-600)]">Read PDF Memo →</Button>
                        </Card>
                        <Card variant="default" padding="md" className="border-l-2 border-l-[var(--color-navy-400)]">
                           <p className="text-[10px] font-bold text-[var(--text-muted)]">FEB 28, 2026</p>
                           <p className="text-xs font-bold leading-tight">Graduation Ceremony Pre-Registration</p>
                           <Button variant="link" size="xs" className="p-0 h-auto mt-2 text-[var(--color-navy-600)]">Register Now →</Button>
                        </Card>
                     </div>
                  </section>
               </div>
            </section>

           <Card variant="navy" padding="lg" className="bg-gradient-to-br from-[var(--color-navy-950)] to-[var(--color-navy-800)] border-none relative overflow-hidden">
              <div className="relative z-10 space-y-3">
                 <h4 className="font-heading font-bold text-white">Institutional Support</h4>
                 <p className="text-[10px] text-navy-100 opacity-80 leading-relaxed">
                    Need help interpreting the reports? Our academic advisors are available for virtual consultations.
                 </p>
                 <Button size="sm" variant="outline" className="text-white border-white/20 hover:bg-white/10 w-full gap-2 mt-2">
                    <Clock size={14} /> Book Consultation
                 </Button>
              </div>
              <div className="absolute -right-6 -bottom-6 h-20 w-20 rounded-full bg-[var(--color-gold-400)]/20 blur-2xl" />
           </Card>

           <div className="p-4 bg-[var(--bg-surface-secondary)] rounded-xl border border-[var(--border-subtle)] text-center">
              <p className="text-[10px] font-bold opacity-60 flex items-center justify-center gap-1">
                 <ShieldCheck size={12} /> SECURED BY ENCRYPTION
              </p>
           </div>
        </div>
      </div>
    </div>
  );
}

