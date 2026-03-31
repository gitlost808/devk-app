<template>
  <section class="d-flex flex-column ga-4">
    <div>
      <p class="text-overline mb-1">Relation example</p>
      <h1 class="text-h4">Projects</h1>
      <p class="text-body-2 text-medium-emphasis">
        Projects demonstrate optional relations, list filtering, and enum-backed status fields.
      </p>
    </div>

    <v-card variant="tonal">
      <v-card-text>
        <v-row>
          <v-col cols="12" md="4">
            <v-text-field v-model="filters.search" clearable label="Search" />
          </v-col>
          <v-col cols="12" md="4">
            <v-select v-model="filters.status" :items="projectStatuses" clearable label="Status" />
          </v-col>
          <v-col cols="12" md="4">
            <TagSelect v-model="filters.tagId" />
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

    <CardGrid :items="projects">
      <template #form>
        <ProjectDialog button-text="Create project" />
      </template>
      <template #default="{ item }">
        <ProjectCard :project="item" />
      </template>
    </CardGrid>
  </section>
</template>

<script setup lang="ts">
import { useProjectsQuery } from '@/composables/queries/useProjects';

const projectStatuses = ['PLANNING', 'ACTIVE', 'ARCHIVED'];
const filters = reactive({
  status: undefined as string | undefined,
  tagId: null as number | null,
  search: '',
});

const queryFilters = computed(() => ({
  status: filters.status || undefined,
  tagId: filters.tagId ?? undefined,
  search: filters.search || undefined,
}));

const projectsQuery = useProjectsQuery(queryFilters);
const projects = computed(() => projectsQuery.data.value ?? []);
</script>
