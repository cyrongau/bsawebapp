'use client';

import { useState } from 'react';
import { 
  X, 
  Calendar, 
  Clock, 
  User, 
  BookOpen, 
  Search,
  CheckCircle2,
  ChevronRight,
  Sparkles,
  Info
} from 'lucide-react';
import { Heading, Body, Label, Caption } from '@/components/ui/Typography';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { useCreateBooking } from '@/hooks/useBookings';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PURPOSES = [
  { id: 'COACHING', label: 'Extra Coaching', description: 'Intensive session on core curriculum' },
  { id: 'CLARIFICATION', label: 'Clarification', description: 'Ask questions on specific topics' },
  { id: 'ASSIGNMENTS', label: 'Assignment Help', description: 'Guidance on upcoming submissions' },
  { id: 'GUIDANCE', label: 'Career Guidance', description: 'Professional & academic path planning' },
];

export function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<any>({
    purpose: '',
    tutorId: '',
    courseId: '',
    sessionDate: '',
    message: ''
  });

  const createBooking = useCreateBooking();

  if (!isOpen) return null;

  const handleNext = () => setStep(prev => prev + 1);
  const handlePrev = () => setStep(prev => prev - 1);

  const handleSubmit = async () => {
    try {
      await createBooking.mutateAsync(formData);
      setStep(4); // Success step
    } catch (error) {
       console.error('Booking failed', error);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 lg:p-8 animate-in fade-in duration-300">
      <div className="absolute inset-0 bg-[var(--color-navy-950)]/80 backdrop-blur-md" onClick={onClose} />
      
      <Card padding="none" className="relative w-full max-w-2xl overflow-hidden bg-[var(--bg-surface)] dark:bg-[var(--color-navy-900)] border-none shadow-[0_32px_64px_-12px_rgba(0,0,0,0.5)]">
        
        {/* Progress bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-[var(--bg-surface-secondary)]">
          <div 
            className="h-full bg-[var(--color-gold-400)] transition-all duration-500" 
            style={{ width: `${(step / 3) * 100}%` }} 
          />
        </div>

        <div className="flex flex-col h-full max-h-[90vh]">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-[var(--border-subtle)] dark:border-[var(--color-navy-800)]">
             <div>
                <Heading level={3} className="!text-lg">Institutional Tutorship Request</Heading>
                <Caption className="text-[var(--text-muted)] font-bold uppercase tracking-widest">Step {step} of 3</Caption>
             </div>
             <button onClick={onClose} className="p-2 rounded-full hover:bg-[var(--bg-surface-secondary)]">
                <X size={20} />
             </button>
          </div>

          <div className="flex-1 overflow-y-auto p-8">
            
            {/* STEP 1: Purpose Selection */}
            {step === 1 && (
               <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                  <Label className="mb-4 block text-[var(--color-navy-400)] font-black uppercase tracking-widest text-xs">What is the focus of this session?</Label>
                  <div className="grid gap-4 sm:grid-cols-2">
                     {PURPOSES.map((p) => (
                        <button
                          key={p.id}
                          onClick={() => setFormData({ ...formData, purpose: p.id })}
                          className={`flex flex-col items-start p-5 rounded-2xl text-left transition-all border-2 ${formData.purpose === p.id ? 'border-[var(--color-gold-400)] bg-[var(--color-gold-400)]/5 shadow-lg shadow-gold-400/5' : 'border-transparent bg-[var(--bg-surface-secondary)]/50 hover:bg-[var(--bg-surface-secondary)]'}`}
                        >
                           <Label className="font-black text-sm mb-1">{p.label}</Label>
                           <Caption className="text-[10px] opacity-60 leading-tight">{p.description}</Caption>
                        </button>
                     ))}
                  </div>
                  <div className="mt-8 p-4 rounded-xl bg-[var(--color-navy-50)] dark:bg-white/5 flex items-start gap-4">
                     <Info size={18} className="text-[var(--color-navy-400)] shrink-0 mt-1" />
                     <Caption className="!text-[11px] leading-relaxed opacity-70">Requests are sent directly to the faculty lead for priority scheduling. Most tutors respond within 24 hours.</Caption>
                  </div>
               </div>
            )}

            {/* STEP 2: Tutor & Schedule */}
            {step === 2 && (
               <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
                  <div className="space-y-4">
                     <Label className="block text-xs font-black uppercase tracking-widest opacity-40">Select specialized instructor</Label>
                     <div className="grid gap-3">
                        {[
                          { id: '1', name: 'Dr. James Smith', specialty: 'Advanced Mathematics', avatar: null },
                          { id: '2', name: 'Prof. Sarah Chen', specialty: 'Theoretical Physics', avatar: null },
                        ].map((t) => (
                           <button
                             key={t.id}
                             onClick={() => setFormData({ ...formData, tutorId: t.id })}
                             className={`flex items-center gap-4 p-4 rounded-2xl text-left border-2 transition-all ${formData.tutorId === t.id ? 'border-[var(--color-gold-400)] bg-[var(--color-gold-400)]/5' : 'border-transparent bg-[var(--bg-surface-secondary)]/50'}`}
                           >
                              <Avatar initials={t.name[0]} size="md" />
                              <div className="flex-1">
                                 <Label className="text-sm font-bold block leading-none">{t.name}</Label>
                                 <Caption className="text-[10px] opacity-40">{t.specialty}</Caption>
                              </div>
                              <ChevronRight size={16} className="opacity-20" />
                           </button>
                        ))}
                     </div>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-[var(--border-subtle)] dark:border-[var(--color-navy-800)]">
                     <Label className="block text-xs font-black uppercase tracking-widest opacity-40">Proposed Session Date</Label>
                     <div className="relative">
                        <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-gold-600)]" size={18} />
                        <input 
                           type="datetime-local" 
                           className="w-full h-12 bg-[var(--bg-surface-secondary)]/50 border-none rounded-xl pl-12 pr-4 text-sm font-bold outline-none focus:ring-2 focus:ring-[var(--color-gold-400)]"
                           onChange={(e) => setFormData({ ...formData, sessionDate: e.target.value })}
                        />
                     </div>
                  </div>
               </div>
            )}

            {/* STEP 3: Context & Message */}
            {step === 3 && (
               <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                  <Label className="block text-xs font-black uppercase tracking-widest opacity-40">Additional Context for Instructor</Label>
                  <textarea 
                    className="w-full h-40 bg-[var(--bg-surface-secondary)]/50 border-none rounded-2xl p-6 text-sm outline-none focus:ring-2 focus:ring-[var(--color-gold-400)]"
                    placeholder="Briefly describe what you would like to achieve in this session..."
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                  <div className="pt-6 flex flex-col items-center">
                     <Sparkles size={24} className="text-[var(--color-gold-500)] mb-2" />
                     <Caption className="text-center italic opacity-60">This session will be recorded and added to your learning portfolio for future review.</Caption>
                  </div>
               </div>
            )}

            {/* SUCCESS STEP */}
            {step === 4 && (
               <div className="h-full flex flex-col items-center justify-center text-center p-8 animate-in zoom-in-95 duration-500">
                  <div className="h-20 w-20 rounded-full bg-green-50 text-green-600 flex items-center justify-center mb-6">
                     <CheckCircle2 size={48} />
                  </div>
                  <Heading level={2} className="mb-2">Request Transmitted!</Heading>
                  <Body muted className="max-w-xs mx-auto mb-8">Your tutorship request has been sent to the instructor. You will be notified once they confirm the slot.</Body>
                  <Button fullWidth onClick={onClose} className="rounded-xl h-12">Return to Dashboard</Button>
               </div>
            )}

          </div>

          {/* Footer */}
          {step < 4 && (
            <div className="p-6 border-t border-[var(--border-subtle)] dark:border-[var(--color-navy-800)] flex items-center justify-between bg-[var(--bg-surface)] dark:bg-[var(--color-navy-900)]">
               <Button 
                 variant="ghost" 
                 onClick={handlePrev} 
                 disabled={step === 1}
                 className="text-xs uppercase font-black tracking-widest"
               >
                  Go Back
               </Button>
               <Button 
                onClick={step === 3 ? handleSubmit : handleNext} 
                disabled={step === 1 && !formData.purpose}
                className="rounded-xl px-10 gap-2 h-12"
               >
                  {step === 3 ? 'Confirm Request' : 'Continue'} <ChevronRight size={18} />
               </Button>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
