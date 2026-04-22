'use client';

import { useState } from 'react';
import { 
  Users, 
  Search, 
  Filter, 
  ChevronRight,
  GraduationCap,
  Calendar,
  AlertTriangle,
  Mail,
  MoreVertical,
  Plus
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { Input } from '@/components/ui/Input';

export default function FacultyStudentsPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const itemsPerPage = 25;

  const students = [
    {
      id: 'stu-1',
      name: 'Ahmed Ali',
      idNumber: 'STU-2026-001',
      grade: 'Year 12',
      stream: 'Science A',
      gpa: 3.85,
      attendance: 94.2,
      status: 'Active',
      lastActive: '2 hours ago',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      type: 'Internal',
    },
    {
      id: 'stu-2',
      name: 'Mariam Osman',
      idNumber: 'STU-2026-002',
      grade: 'Year 12',
      stream: 'Science B',
      gpa: 3.72,
      attendance: 92.5,
      status: 'Active',
      lastActive: '5 hours ago',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      type: 'Internal',
    },
    {
      id: 'stu-3',
      name: 'Khalid Yusuf',
      idNumber: 'STU-2026-003',
      grade: 'Year 12',
      stream: 'Arts',
      gpa: 2.15,
      attendance: 68.4,
      status: 'At-Risk',
      lastActive: '2 days ago',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
      type: 'External',
    },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <section className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight md:text-4xl text-[var(--color-navy-950)] dark:text-white">Student Enrollment</h1>
          <p className="text-[var(--text-secondary)] mt-1">Institutional records for registered students across all streams.</p>
        </div>
        <div className="flex gap-2">
           <Button variant="outline" className="gap-2 h-10"><Mail size={18} /> Communication</Button>
           <Button className="gap-2 shadow-lg bg-[var(--color-navy-950)] text-[var(--color-gold-400)] hover:bg-[var(--color-navy-900)] h-10">
              <Plus size={18} /> Enroll Student
           </Button>
        </div>
      </section>

      {/* Filters & Search */}
      <Card variant="flat" padding="md" className="flex flex-col md:flex-row items-center gap-4 bg-white dark:bg-[var(--color-navy-900)] border-[var(--border-subtle)]">
         <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={18} />
            <Input 
              placeholder="Search by name, ID, or stream..." 
              className="pl-10 h-10 w-full" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
         </div>
         <div className="flex gap-2 w-full md:w-auto">
            <Button variant="outline" className="gap-2 h-10 px-4"><Filter size={14} /> Filters</Button>
            <Badge variant="navy" className="px-3 flex items-center h-10">Year 12</Badge>
         </div>
      </Card>

      {/* Student Table */}
      <Card variant="default" padding="none" className="overflow-hidden border-[var(--border-subtle)] shadow-xl">
         <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
               <thead>
                  <tr className="bg-[var(--bg-surface-secondary)] border-b border-[var(--border-subtle)]">
                     <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)]">Student Details</th>
                     <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)]">ID Number</th>
                     <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)] text-center">GPA</th>
                     <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)] text-center">Attendance</th>
                     <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)]">Status</th>
                     <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)] text-right">Actions</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-[var(--border-subtle)]">
                  {students.map((student) => (
                    <tr key={student.id} className="group hover:bg-[var(--bg-surface-secondary)]/30 transition-colors">
                       <td className="px-6 py-4">
                          <a href={`/faculty/students/${student.id}`} className="flex items-center gap-3 group/link">
                             <Avatar src={student.avatar} initials={student.name[0]} size="sm" />
                             <div>
                                <p className="text-sm font-bold group-hover/link:text-[var(--color-navy-600)] dark:group-hover/link:text-[var(--color-gold-400)] transition-colors">{student.name}</p>
                                <p className="text-[10px] text-[var(--text-muted)]">{student.grade} • {student.stream}</p>
                             </div>
                          </a>
                       </td>
                       <td className="px-6 py-4 text-xs font-mono font-medium text-[var(--text-secondary)]">{student.idNumber}</td>
                       <td className="px-6 py-4 text-center">
                          <span className={`text-sm font-bold ${student.gpa < 2.5 ? 'text-red-500' : 'text-[var(--text-primary)]'}`}>{student.gpa}</span>
                       </td>
                       <td className="px-6 py-4">
                          <div className="flex flex-col items-center gap-1">
                             <span className="text-xs font-bold">{student.attendance}%</span>
                             <div className="w-16 h-1 bg-[var(--border-subtle)] rounded-full overflow-hidden">
                                <div className="h-full bg-emerald-500" style={{ width: `${student.attendance}%` }} />
                             </div>
                          </div>
                       </td>
                       <td className="px-6 py-4">
                          <Badge variant={student.status === 'At-Risk' ? 'red' : 'gold'} className="text-[9px] uppercase tracking-tighter">
                             {student.status}
                          </Badge>
                       </td>
                       <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                             <Button variant="ghost" size="sm" asChild className="h-8">
                                <a href={`/faculty/students/${student.id}`}>Record</a>
                             </Button>
                             <Button variant="ghost" size="icon" className="h-8 w-8 text-[var(--text-muted)]">
                                <MoreVertical size={16} />
                             </Button>
                          </div>
                       </td>
                    </tr>
                  ))}
               </tbody>
            </table>
         </div>

         {/* Pagination */}
         <div className="px-6 py-4 bg-[var(--bg-surface-secondary)]/50 border-t border-[var(--border-subtle)] flex items-center justify-between">
            <p className="text-xs text-[var(--text-muted)] font-medium">
               Showing <span className="text-[var(--text-primary)] font-bold">1 - {students.length}</span> of <span className="text-[var(--text-primary)] font-bold">42</span> students
            </p>
            <div className="flex items-center gap-2">
               <Button variant="outline" size="sm" disabled className="h-8">Previous</Button>
               <div className="flex items-center gap-1">
                  <Button variant="navy" size="sm" className="h-8 w-8 p-0">1</Button>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">2</Button>
               </div>
               <Button variant="outline" size="sm" className="h-8">Next</Button>
            </div>
         </div>
      </Card>
    </div>
  );
}
