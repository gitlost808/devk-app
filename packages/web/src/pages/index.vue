<template>
  <div class="d-flex flex-column ga-6">
    <section>
      <p class="text-overline mb-2">Starter overview</p>
      <h1 class="text-h4 font-weight-bold">Template dashboard</h1>
      <p class="text-body-1 text-medium-emphasis mt-2">
        This example app shows common patterns: relational CRUD, filtered lists,
        optimistic invalidation via Vue Query, and a small dashboard summary endpoint.
      </p>
    </section>

    <v-row>
      <v-col v-for="metric in metrics" :key="metric.label" cols="12" sm="6" lg="2">
        <v-card>
          <v-card-text>
            <p class="text-overline">{{ metric.label }}</p>
            <p class="text-h4 font-weight-bold">{{ metric.value }}</p>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-card>
      <v-card-title>Recent open tasks</v-card-title>
      <v-divider />
      <v-list lines="two">
        <v-list-item v-for="task in recentTasks" :key="task.id">
          <template #prepend>
            <v-chip size="small" variant="tonal">{{ task.priority }}</v-chip>
          </template>
          <v-list-item-title>{{ task.title }}</v-list-item-title>
          <v-list-item-subtitle>
            {{ task.project?.name || 'No project' }}
            <span v-if="task.dueDate">
              • due <UtilDateFormat :date="task.dueDate" format="keyboardDateTime24h" />
            </span>
          </v-list-item-subtitle>
          <template #append>
            <v-chip size="small">{{ task.status }}</v-chip>
          </template>
        </v-list-item>
        <v-list-item v-if="!recentTasks.length">
          <v-list-item-title>No open tasks yet.</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-card>
  </div>
</template>

<script setup lang="ts">
import { useDashboardSummaryQuery } from '@/composables/queries/useDashboard';

const dashboardSummaryQuery = useDashboardSummaryQuery();

const metrics = computed(() => {
  const summary = dashboardSummaryQuery.data.value;

  return [
    { label: 'Tags', value: summary?.tagCount ?? 0 },
    { label: 'Projects', value: summary?.projectCount ?? 0 },
    { label: 'Tasks', value: summary?.taskCount ?? 0 },
    { label: 'Completed', value: summary?.completedTaskCount ?? 0 },
    { label: 'Overdue', value: summary?.overdueTaskCount ?? 0 },
    { label: 'Notes', value: summary?.noteCount ?? 0 },
  ];
});

const recentTasks = computed(() => dashboardSummaryQuery.data.value?.recentTasks ?? []);
</script>
