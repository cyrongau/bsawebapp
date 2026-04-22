import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../lib/api';

export interface DurationOption {
  label: string;
  subLabel: string;
  badge: string;
}

export interface MarketingCampaign {
  id: string;
  title: string;
  description: string;
  intakeYear: string;
  requirements: string[];
  durations: DurationOption[];
  hasScholarship: boolean;
  hasProgramGuide: boolean;
  active: boolean;
  imageUrl?: string;
  ctaLabel: string;
}

// -----------------------------
// Marketing Hooks
// -----------------------------

export function useActiveCampaign() {
  return useQuery({
    queryKey: ['marketing', 'active'],
    queryFn: async () => {
      const { data } = await apiClient.get<MarketingCampaign>('/marketing/active');
      return data;
    },
  });
}

export function useAllCampaigns() {
  return useQuery({
    queryKey: ['marketing', 'all'],
    queryFn: async () => {
      const { data } = await apiClient.get<MarketingCampaign[]>('/marketing/campaigns');
      return data;
    },
  });
}

export function useCreateCampaign() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: Partial<MarketingCampaign>) => {
      const { data: response } = await apiClient.post('/marketing/campaigns', data);
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['marketing'] });
    },
  });
}

export function useUpdateCampaign() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<MarketingCampaign> }) => {
      const { data: response } = await apiClient.patch(`/marketing/campaigns/${id}`, data);
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['marketing'] });
    },
  });
}

export function useDeleteCampaign() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { data: response } = await apiClient.delete(`/marketing/campaigns/${id}`);
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['marketing'] });
    },
  });
}
