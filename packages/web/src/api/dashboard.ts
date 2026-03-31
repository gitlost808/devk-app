import { apiRequest } from './client';

type RecentTaskResponse = {
  id: number;
  title: string;
  status: string;
  priority: string;
  dueDate: string | null;
  projectId: number | null;
  project: { id: number; name: string } | null;
};

type DashboardSummaryResponse = {
  tagCount: number;
  projectCount: number;
  taskCount: number;
  completedTaskCount: number;
  overdueTaskCount: number;
  noteCount: number;
  recentTasks: RecentTaskResponse[];
};

export type RecentTask = Omit<RecentTaskResponse, 'dueDate'> & {
  dueDate: Date | null;
};

export type DashboardSummary = Omit<DashboardSummaryResponse, 'recentTasks'> & {
  recentTasks: RecentTask[];
};

function hydrateRecentTask(task: RecentTaskResponse): RecentTask {
  return {
    ...task,
    dueDate: task.dueDate ? new Date(task.dueDate) : null,
  };
}

export async function getDashboardSummary(): Promise<DashboardSummary> {
  const summary = await apiRequest<DashboardSummaryResponse>('/api/dashboard/summary');
  return {
    ...summary,
    recentTasks: summary.recentTasks.map(hydrateRecentTask),
  };
}
