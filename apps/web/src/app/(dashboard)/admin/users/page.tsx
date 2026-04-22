'use client';

import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  Filter, 
  MoreVertical, 
  UserPlus, 
  Download,
  Mail,
  Shield,
  Clock,
  ChevronLeft,
  ChevronRight,
  Eye,
  Settings,
  Lock,
  Plus
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { Input } from '@/components/ui/Input';
import { IconButton } from '@/components/ui/IconButton';

type UserRole = 'STUDENT' | 'FACULTY' | 'PARENT' | 'ADMIN';

const users = [
  { id: 'STU-2026-001', name: 'Ahmed Ali', role: 'STUDENT', email: 'ahmed.ali@bestacademy.so', status: 'Active', lastActive: '2 mins ago', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
  { id: 'FAC-001', name: 'Dr. James Smith', role: 'FACULTY', email: 'j.smith@bestacademy.so', status: 'Active', lastActive: '10 mins ago', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop' },
  { id: 'PAR-104', name: 'Mohammed Ali', role: 'PARENT', email: 'm.ali@gmail.com', status: 'Inactive', lastActive: '3 days ago', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop' },
  { id: 'ADM-001', name: 'System Admin', role: 'ADMIN', email: 'admin@bestacademy.so', status: 'Active', lastActive: 'Just now', avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=100&h=100&fit=crop' },
  { id: 'STU-2026-002', name: 'Mariam Osman', role: 'STUDENT', email: 'm.osman@bestacademy.so', status: 'Active', lastActive: '5 hours ago', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop' },
  { id: 'FAC-002', name: 'Prof. Sarah Chen', role: 'FACULTY', email: 's.chen@bestacademy.so', status: 'Active', lastActive: '1 hour ago', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop' },
  { id: 'STU-2026-003', name: 'Khalid Yusuf', role: 'STUDENT', email: 'k.yusuf@bestacademy.so', status: 'Banned', lastActive: '2 weeks ago', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop' },
];

export default function UserManagementPage() {
  const [filter, setFilter] = useState<UserRole | 'ALL'>('ALL');
  const [search, setSearch] = useState('');

  const filteredUsers = users.filter(u => {
    const matchesRole = filter === 'ALL' || u.role === filter;
    const matchesSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.id.toLowerCase().includes(search.toLowerCase());
    return matchesRole && matchesSearch;
  });

  const getRoleColor = (role: UserRole) => {
    switch (role) {
      case 'ADMIN': return 'bg-purple-50 text-purple-600 border-purple-100';
      case 'FACULTY': return 'bg-blue-50 text-blue-600 border-blue-100';
      case 'STUDENT': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      case 'PARENT': return 'bg-amber-50 text-amber-600 border-amber-100';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-emerald-50 text-emerald-600';
      case 'Inactive': return 'bg-slate-50 text-slate-600';
      case 'Banned': return 'bg-red-50 text-red-600';
      default: return 'bg-slate-50 text-slate-600';
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <section className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight">User <span className="text-[var(--color-navy-700)]">Management</span></h1>
          <p className="text-[var(--text-secondary)] mt-1 font-medium">Add, manage, and monitor all institutional stakeholders.</p>
        </div>
        <div className="flex items-center gap-3">
           <Button variant="outline" className="gap-2"><Download size={16} /> Export User List</Button>
           <Button className="gap-2 bg-[var(--color-navy-950)] text-white shadow-xl shadow-navy-900/10"><Plus size={16} /> Add New User</Button>
        </div>
      </section>

      {/* Control Bar */}
      <Card variant="flat" padding="md" className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-[var(--bg-surface-secondary)]/30">
        <div className="flex flex-1 items-center gap-3">
           <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={18} />
              <input 
                type="text" 
                placeholder="Search by name, ID or institutional email..." 
                className="w-full bg-white dark:bg-[var(--color-navy-900)] border border-[var(--border-subtle)] rounded-xl py-2 pl-10 pr-4 text-sm focus:border-[var(--color-gold-400)] outline-none transition-all"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
           </div>
           <div className="h-10 w-10 rounded-xl bg-white dark:bg-[var(--color-navy-900)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-muted)] cursor-pointer hover:border-[var(--color-gold-400)] transition-all">
              <Filter size={18} />
           </div>
        </div>
        
        <div className="flex items-center gap-1 bg-white dark:bg-[var(--color-navy-900)] p-1 rounded-xl border border-[var(--border-subtle)]">
           {(['ALL', 'ADMIN', 'FACULTY', 'STUDENT', 'PARENT'] as const).map((role) => (
             <button
               key={role}
               onClick={() => setFilter(role)}
               className={[
                 'px-4 py-1.5 text-[10px] font-black uppercase tracking-widest rounded-lg transition-all',
                 filter === role 
                   ? 'bg-[var(--color-navy-900)] text-white shadow-md' 
                   : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-secondary)]'
               ].join(' ')}
             >
               {role}
             </button>
           ))}
        </div>
      </Card>

      {/* High-Density Table */}
      <Card variant="default" padding="none" className="overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[var(--bg-surface-secondary)]/50 border-b border-[var(--border-subtle)]">
                <th className="p-4 text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)]">User Identity</th>
                <th className="p-4 text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)]">Institutional Role</th>
                <th className="p-4 text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)]">Status</th>
                <th className="p-4 text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)]">Temporal Status</th>
                <th className="p-4 text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)] text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <tr key={user.id} className="border-b last:border-none border-[var(--border-subtle)] hover:bg-[var(--bg-surface-secondary)]/30 transition-colors group">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                         <Avatar src={user.avatar} initials={user.name[0]} size="md" className="ring-2 ring-transparent group-hover:ring-[var(--color-gold-400)] transition-all" />
                         <div>
                            <p className="text-sm font-bold tracking-tight">{user.name}</p>
                            <p className="text-[10px] text-[var(--text-muted)] font-medium">{user.email}</p>
                            <p className="text-[10px] text-[var(--color-navy-400)] font-black uppercase mt-0.5">{user.id}</p>
                         </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className={[
                        'px-2 py-1 rounded text-[9px] font-black tracking-widest border',
                        getRoleColor(user.role as UserRole)
                      ].join(' ')}>
                        {user.role}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                         <div className={['h-1.5 w-1.5 rounded-full', 
                           user.status === 'Active' ? 'bg-emerald-500' : user.status === 'Banned' ? 'bg-red-500' : 'bg-slate-400'
                         ].join(' ')} />
                         <span className={['text-xs font-bold leading-none px-2 py-1 rounded-full', getStatusColor(user.status)].join(' ')}>
                           {user.status}
                         </span>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-1.5 text-[var(--text-muted)]">
                         <Clock size={14} />
                         <span className="text-xs font-medium tracking-tight whitespace-nowrap">{user.lastActive}</span>
                      </div>
                    </td>
                    <td className="p-4 text-right">
                       <div className="flex items-center justify-end gap-1">
                          <IconButton icon={<Eye size={16} />} label="View Dossier" variant="ghost" size="sm" className="hover:text-[var(--color-navy-600)]" />
                          <IconButton icon={<Mail size={16} />} label="Send Message" variant="ghost" size="sm" />
                          <IconButton icon={<Lock size={16} />} label="Security Settings" variant="ghost" size="sm" className="hover:text-amber-600" />
                          <IconButton icon={<MoreVertical size={16} />} label="More Options" variant="ghost" size="sm" />
                       </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="p-20 text-center">
                     <div className="flex flex-col items-center justify-center opacity-40">
                        <Search size={48} className="mb-4" />
                        <p className="font-heading font-bold text-lg">No matching entities found</p>
                        <p className="text-sm">Adjust your filters or search query.</p>
                     </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 bg-[var(--bg-surface-secondary)]/20 border-t border-[var(--border-subtle)] flex items-center justify-between">
           <p className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-widest">Showing {filteredUsers.length} of {users.length} Institutional Entities</p>
           <div className="flex items-center gap-2">
              <Button variant="outline" size="xs" disabled className="px-2 min-w-0"><ChevronLeft size={16} /></Button>
              <div className="flex items-center gap-1">
                 <button className="h-7 w-7 rounded bg-[var(--color-navy-900)] text-white text-xs font-bold">1</button>
                 <button className="h-7 w-7 rounded hover:bg-[var(--bg-surface-secondary)] text-xs font-bold transition-colors">2</button>
              </div>
              <Button variant="outline" size="xs" className="px-2 min-w-0"><ChevronRight size={16} /></Button>
           </div>
        </div>
      </Card>
    </div>
  );
}
