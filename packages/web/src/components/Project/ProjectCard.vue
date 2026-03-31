<template>
  <v-card :title="project.name" :subtitle="project.status">
    <v-card-text>
      <p class="mb-4 text-body-2 text-medium-emphasis">
        {{ project.description || 'No description yet.' }}
      </p>
      <dl>
        <dt><strong>Tasks</strong></dt>
        <dd>{{ taskCount }}</dd>
      </dl>
    </v-card-text>
    <v-card-actions>
      <v-spacer />
      <UtilDeleteButton name="project" @delete="removeProject" />
      <ProjectDialog :project="project" button-text="Edit" />
    </v-card-actions>
  </v-card>
</template>

<script setup lang="ts">
import type { Project } from '@/api/projects';
import { useDeleteProjectMutation } from '@/composables/queries/useProjects';
import { useTasksQuery } from '@/composables/queries/useTasks';

const deleteProjectMutation = useDeleteProjectMutation();
const tasksQuery = useTasksQuery(ref({}));

const props = defineProps<{
  project: Project;
}>();

const taskCount = computed(() => {
  return (tasksQuery.data.value ?? []).filter((task) => task.projectId === props.project.id).length;
});

async function removeProject() {
  await deleteProjectMutation.mutateAsync(props.project.id);
}
</script>
