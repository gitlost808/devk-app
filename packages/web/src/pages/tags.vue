<template>
  <section class="d-flex flex-column ga-4">
    <div>
      <p class="text-overline mb-1">Reference slice</p>
      <h1 class="text-h4">Tags</h1>
      <p class="text-body-2 text-medium-emphasis">
        Small independent records with create, edit, delete, and relation counts.
      </p>
    </div>

    <CardGrid :items="tags">
      <template #form>
        <TagDialog button-text="Create tag" />
      </template>
      <template #default="{ item }">
        <TagCard :tag="item" />
      </template>
    </CardGrid>
  </section>
</template>

<script setup lang="ts">
import { useTagsQuery } from '@/composables/queries/useTags';

const tagsQuery = useTagsQuery();
const tags = computed(() => tagsQuery.data.value ?? []);
</script>
