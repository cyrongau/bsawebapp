'use client';

import { useState } from 'react';
import { 
  Users, 
  MessageSquare, 
  Plus, 
  Search, 
  Filter, 
  TrendingUp, 
  Hash, 
  Globe, 
  Bookmark,
  Share2,
  MoreVertical,
  ThumbsUp,
  MessageCircle,
  GraduationCap,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { Heading, Body, Label, Caption } from '@/components/ui/Typography';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { IconButton } from '@/components/ui/IconButton';
import { useGlobalFeed, useForumGroups, useCreatePost, useJoinGroup } from '@/hooks/useForum';

/* ============================================
   Best Academy — Campus Forum
   Unified Social Engagement Hub
   ============================================ */

export default function ForumPage() {
  const [content, setContent] = useState('');
  const { data: feed, isLoading: isFeedLoading } = useGlobalFeed();
  const { data: groups, isLoading: isGroupsLoading } = useForumGroups();
  const createPost = useCreatePost();
  const joinGroup = useJoinGroup();

  const handlePost = () => {
    if (!content.trim()) return;
    // Hardcoded author for dev role sync simulation (Ahmed Ali)
    createPost.mutate({
      content,
      authorId: 'dev-user-id', // Would be from auth context
    });
    setContent('');
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Page Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <Heading level={1} className="mb-2">Campus Forum</Heading>
          <Body className="text-[var(--text-muted)]">Engage with scholars, tutors, and faculty in our unified academic ecosystem.</Body>
        </div>
        <div className="flex gap-2">
           <div className="relative">
             <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
             <input 
               type="text" 
               placeholder="Search discussions..." 
               className="h-10 rounded-full bg-[var(--bg-surface-secondary)] pl-10 pr-4 text-xs font-semibold outline-none border border-transparent focus:border-[var(--color-gold-400)] transition-all sm:w-64" 
             />
           </div>
           <Button variant="navy" className="gap-2 rounded-full shadow-lg">
             <Plus size={18} /> New Group
           </Button>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-4">
        {/* Left Sidebar: Groups & Categories */}
        <aside className="space-y-6">
          <section>
             <Label className="mb-4 block text-[10px] uppercase tracking-widest text-[var(--text-muted)]">Academic Groups</Label>
             <div className="space-y-2">
                {isGroupsLoading ? (
                  <div className="h-20 animate-pulse rounded-xl bg-[var(--bg-surface-secondary)]" />
                ) : groups?.map((group) => (
                  <Card key={group.id} variant="default" padding="sm" className="group cursor-pointer hover:border-[var(--color-gold-400)] transition-all">
                     <div className="flex items-center gap-3">
                        <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-[var(--bg-surface-secondary)] text-[var(--color-gold-600)] group-hover:bg-[var(--color-navy-900)] group-hover:text-[var(--color-gold-400)] transition-colors">
                           <Hash size={20} />
                        </div>
                        <div className="flex-1 overflow-hidden">
                           <p className="truncate text-xs font-bold leading-tight">{group.name}</p>
                           <Caption className="text-[9px]">{group._count.members} Members</Caption>
                        </div>
                        <IconButton 
                          icon={<Plus size={14} />} 
                          label="Join Group" 
                          variant="ghost" 
                          size="sm" 
                          onClick={(e) => {
                            e.stopPropagation();
                            joinGroup.mutate({ groupId: group.id, userId: 'dev-user' });
                          }}
                        />
                     </div>
                  </Card>
                ))}
                {!isGroupsLoading && groups?.length === 0 && (
                   <Caption className="italic">No groups active. Be the first to start an Academic Hub!</Caption>
                )}
             </div>
          </section>

          <Card variant="navy" padding="lg" className="bg-gradient-to-br from-[var(--color-navy-950)] to-[var(--color-navy-800)] border-none text-white relative overflow-hidden">
             <div className="relative z-10">
                <div className="flex items-center gap-2 mb-3">
                   <Zap size={16} className="text-[var(--color-gold-400)]" />
                   <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--color-gold-400)]">Tutor Tip</span>
                </div>
                <p className="text-xs font-medium leading-relaxed opacity-90 italic">
                  "Use groups to deep-dive into specific A-Level modules. Our 'Science Hub' is active for Physics P3 prep!"
                </p>
             </div>
             <div className="absolute -right-4 -bottom-4 h-24 w-24 bg-gold-400/5 blur-2xl rounded-full" />
          </Card>
        </aside>

        {/* Main Feed Column */}
        <main className="lg:col-span-3 space-y-6">
          {/* Post Creation Box */}
          <Card padding="md" className="shadow-[var(--shadow-md)] focus-within:ring-2 focus-within:ring-[var(--color-gold-200)] transition-all">
             <div className="flex gap-4">
                <Avatar size="md" fallback="A" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop" />
                <div className="flex-1 space-y-4">
                   <textarea 
                     value={content}
                     onChange={(e) => setContent(e.target.value)}
                     placeholder="Share an academic insight, seek help, or start a discussion..."
                     className="w-full bg-transparent text-sm font-medium outline-none placeholder:text-[var(--text-muted)] resize-none"
                     rows={3}
                   />
                   <div className="flex items-center justify-between pt-2 border-t border-[var(--border-subtle)]">
                      <div className="flex gap-2">
                         <IconButton icon={<Globe size={16} />} label="Public Feed" variant="ghost" className="!bg-[var(--bg-surface-secondary)] text-[var(--color-navy-600)]" />
                         <IconButton icon={<Users size={16} />} label="Member Groups" variant="ghost" />
                      </div>
                      <Button 
                        size="sm" 
                        variant="navy" 
                        className="rounded-full px-6 shadow-md"
                        disabled={!content.trim() || createPost.isPending}
                        onClick={handlePost}
                      >
                        {createPost.isPending ? 'Posting...' : 'Publish to Feed'}
                      </Button>
                   </div>
                </div>
             </div>
          </Card>

          {/* Activity Stream */}
          <div className="space-y-6">
             {isFeedLoading ? (
               <div className="space-y-4">
                 {[1,2,3].map(i => <div key={i} className="h-48 animate-pulse rounded-2xl bg-[var(--bg-surface-secondary)]" />)}
               </div>
             ) : feed?.map((post) => (
               <Card key={post.id} variant="default" padding="lg" className="hover:border-[var(--color-gold-200)] transition-all group/card">
                  <div className="flex gap-4">
                     <Avatar 
                       src={post.author.avatar} 
                       alt={post.author.firstName} 
                       fallback={post.author.firstName[0]} 
                     />
                     <div className="flex-1 space-y-3">
                        <div className="flex items-start justify-between">
                           <div>
                              <div className="flex items-center gap-2">
                                 <span className="text-sm font-bold">{post.author.firstName} {post.author.lastName}</span>
                                 <Badge variant="outline" className={`text-[8px] h-4 tracking-tighter ${
                                   post.author.role === 'FACULTY' ? 'text-emerald-600 border-emerald-200' : 'text-[var(--color-navy-600)]'
                                 }`}>
                                   {post.author.role}
                                 </Badge>
                                 {post.group && (
                                   <div className="flex items-center gap-1 text-[var(--text-muted)]">
                                      <span className="text-xs">in</span>
                                      <span className="text-xs font-extrabold text-[var(--color-gold-600)] hover:underline cursor-pointer">{post.group.name}</span>
                                   </div>
                                 )}
                              </div>
                              <Caption className="text-[10px] font-medium opacity-60">
                                {new Date(post.createdAt).toLocaleDateString()} • Global Hub
                              </Caption>
                           </div>
                           <IconButton icon={<MoreVertical size={16} />} label="Options" variant="ghost" size="sm" />
                        </div>

                        <p className="text-sm text-[var(--text-secondary)] leading-relaxed font-medium">
                           {post.content}
                        </p>

                        <div className="flex items-center gap-6 pt-2">
                           <button className="flex items-center gap-1.5 text-xs font-bold text-[var(--text-muted)] hover:text-[var(--color-gold-600)] transition-colors">
                              <ThumbsUp size={16} /> 24
                           </button>
                           <button className="flex items-center gap-1.5 text-xs font-bold text-[var(--text-muted)] hover:text-[var(--color-navy-600)] transition-colors">
                              <MessageCircle size={16} /> {post._count.comments} Comments
                           </button>
                           <IconButton icon={<Bookmark size={16} />} label="Save" variant="ghost" size="sm" className="ml-auto" />
                           <IconButton icon={<Share2 size={16} />} label="Share" variant="ghost" size="sm" />
                        </div>
                     </div>
                  </div>
               </Card>
             ))}

             {!isFeedLoading && feed?.length === 0 && (
               <div className="text-center py-20 bg-[var(--bg-surface-secondary)]/30 rounded-3xl border-2 border-dashed border-[var(--border-subtle)]">
                  <div className="mx-auto h-16 w-16 bg-white dark:bg-[var(--color-navy-900)] rounded-full flex items-center justify-center text-[var(--color-gold-400)] mb-4 shadow-sm">
                     <MessageSquare size={32} />
                  </div>
                  <Heading level={4}>The hub is quiet today.</Heading>
                  <Body className="text-[var(--text-muted)] mt-2">Start the first discussion to inspire your peers!</Body>
               </div>
             )}
          </div>
        </main>
      </div>
    </div>
  );
}
