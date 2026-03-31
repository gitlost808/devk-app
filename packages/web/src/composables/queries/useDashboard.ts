import { useQuery } from '@tanstack/vue-query';
import { getDashboardSummary } from '@/api/dashboard';

export function useDashboardSummaryQuery() {
  return useQuery({
    queryKey: ['dashboard', 'summary'],
    queryFn: getDashboardSummary,
  });
}
