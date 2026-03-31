<template>
  <section class="d-flex flex-column ga-4">
    <div>
      <p class="text-overline mb-1">Workflow example</p>
      <h1 class="text-h4">Tasks</h1>
      <p class="text-body-2 text-medium-emphasis">
        Tasks demonstrate query filters, relations to projects, enum inputs, and date handling.
      </p>
    </div>

    <v-card variant="tonal">
      <v-card-text>
        <v-row>
          <v-col cols="12" md="4">
            <v-text-field v-model="filters.search" clearable label="Search" />
          </v-col>
          <v-col cols="12" md="3">
            <ProjectSelect v-model="filters.projectId" />
          </v-col>
          <v-col cols="12" md="2">
            <v-select v-model="filters.status" :items="taskStatuses" clearable label="Status" />
          </v-col>
          <v-col cols="12" md="2">
            <v-select v-model="filters.priority" :items="taskPriorities" clearable label="Priority" />
          </v-col>
          <v-col cols="12" md="1">
            <v-switch v-model="filters.overdue" color="primary" hide-details inset label="Overdue" />
          </v-col>
        </v-row>
      </v-card-text>
      <v-card-actions>
        <v-spacer />
        <TaskDialog button-text="Create task" />
      </v-card-actions>
    </v-card>

    <v-card>
      <v-data-table :headers="headers" :items="tasks">
        <template #item.projectId="{ value }">
          {{ projectName(value) }}
        </template>
        <template #item.dueDate="{ value }">
          <UtilDateFormat v-if="value" :date="value" format="keyboardDateTime24h" />
          <span v-else class="text-medium-emphasis">None</span>
        </template>
        <template #item.actions="{ item }">
          <div class="d-flex ga-2 justify-end">
            <TaskDialog :task="item" button-text="Edit" />
            <UtilDeleteButton name="task" @delete="removeTask(item.id)" />
          </div>
        </template>
      </v-data-table>
    </v-card>
  </section>
</template>

<script setup lang="ts">
import type { DataTableHeader } from 'vuetify';
import { useProjectsQuery } from '@/composables/queries/useProjects';
import { useDeleteTaskMutation, useTasksQuery } from '@/composables/queries/useTasks';

const taskStatuses = ['TODO', 'IN_PROGRESS', 'BLOCKED', 'DONE'];
const taskPriorities = ['LOW', 'MEDIUM', 'HIGH'];

const headers: DataTableHeader[] = [
  { title: 'Title', key: 'title' },
  { title: 'Status', key: 'status' },
  { title: 'Priority', key: 'priority' },
  { title: 'Project', key: 'projectId' },
  { title: 'Due date', key: 'dueDate' },
  { title: '', key: 'actions', align: 'end', sortable: false },
];

const filters = reactive({
  projectId: null as number | null,
  status: undefined as string | undefined,
  priority: undefined as string | undefined,
  search: '',
  overdue: false,
});

const queryFilters = computed(() => ({
  projectId: filters.projectId ?? undefined,
  status: filters.status || undefined,
  priority: filters.priority || undefined,
  search: filters.search || undefined,
  overdue: filters.overdue || undefined,
}));

const tasksQuery = useTasksQuery(queryFilters);
const projectsQuery = useProjectsQuery(ref({}));
const deleteTaskMutation = useDeleteTaskMutation();

const tasks = computed(() => tasksQuery.data.value ?? []);
const projects = computed(() => projectsQuery.data.value ?? []);

function projectName(projectId: number | null) {
  return projects.value.find((project) => project.id === projectId)?.name ?? 'No project';
}

async function removeTask(id: number) {
  await deleteTaskMutation.mutateAsync(id);
}
</script>
