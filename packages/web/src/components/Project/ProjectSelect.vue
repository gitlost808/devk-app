<template>
  <UtilSelect v-model="model" placeholder="Select a project" :items="projects" />
</template>

<script setup lang="ts">
import { useProjectsQuery } from '@/composables/queries/useProjects';

const model = defineModel<number | null>();
const projectsQuery = useProjectsQuery(ref({}));

const projects = computed(() => projectsQuery.data.value ?? []);
</script>
