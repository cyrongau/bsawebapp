import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../lib/api';

export interface ForumGroup {
  id: string;
  name: string;
  slug: string;
  description?: string;
  icon?: string;
  isPrivate: boolean;
  moderatorId: string;
  _count: {
    members: number;
    posts: number;
  };
}

export interface ForumPost {
  id: string;
  content: string;
  createdAt: string;
  authorId: string;
  groupId?: string;
  author: {
    firstName: string;
    lastName: string;
    avatar?: string;
    role: string;
  };
  group?: {
    name: string;
    slug: string;
  };
  _count: {
    comments: number;
  };
}

// -----------------------------
// Forum Hooks
// -----------------------------

export function useGlobalFeed() {
  return useQuery({
    queryKey: ['forum', 'feed', 'global'],
    queryFn: async () => {
      const { data } = await apiClient.get<ForumPost[]>('/forums/feed/global');
      return data;
    },
  });
}

export function useForumGroups(userId?: string) {
  return useQuery({
    queryKey: ['forum', 'groups', userId],
    queryFn: async () => {
      const { data } = await apiClient.get<ForumGroup[]>('/forums/groups', {
        params: { userId }
      });
      return data;
    },
  });
}

export function useCreatePost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: { content: string; authorId: string; groupId?: string }) => {
      const { data: response } = await apiClient.post('/forums/posts', data);
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['forum', 'feed'] });
    },
  });
}

export function useJoinGroup() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ groupId, userId }: { groupId: string; userId: string }) => {
      const { data: response } = await apiClient.post(`/forums/groups/${groupId}/join`, { userId });
      return response;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['forum', 'groups'] });
    },
  });
}
