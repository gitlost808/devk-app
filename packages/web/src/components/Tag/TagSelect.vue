<template>
  <UtilSelect v-model="model" placeholder="Select a tag" :items="tags" />
</template>

<script setup lang="ts">
import { useTagsQuery } from '@/composables/queries/useTags';

const model = defineModel<number | null>();
const tagsQuery = useTagsQuery();

const tags = computed(() => tagsQuery.data.value ?? []);
</script>
