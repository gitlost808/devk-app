<template>
  <v-card :title="tag.name">
    <template v-if="tag.color" #subtitle>
      <span class="d-inline-flex align-center ga-2">
        <span class="tag-swatch" :style="{ backgroundColor: tag.color }" />
        {{ tag.color }}
      </span>
    </template>
    <v-card-text>
      <dl>
        <dt><strong>Projects</strong></dt>
        <dd>{{ projectCount }}</dd>
      </dl>
    </v-card-text>
    <v-card-actions>
      <v-spacer />
      <UtilDeleteButton name="tag" @delete="removeTag" />
      <TagDialog :tag="tag" button-text="Edit" />
    </v-card-actions>
  </v-card>
</template>

<script setup lang="ts">
import type { Tag } from '@/api/tags';
import { useDeleteTagMutation } from '@/composables/queries/useTags';
import { useProjectsQuery } from '@/composables/queries/useProjects';

const deleteTagMutation = useDeleteTagMutation();
const projectsQuery = useProjectsQuery(ref({}));

const props = defineProps<{
  tag: Tag;
}>();

const projectCount = computed(() => {
  return (projectsQuery.data.value ?? []).filter((project) => project.tagId === props.tag.id).length;
});

async function removeTag() {
  await deleteTagMutation.mutateAsync(props.tag.id);
}
</script>

<style scoped>
.tag-swatch {
  width: 0.875rem;
  height: 0.875rem;
  border-radius: 999px;
  border: 1px solid rgba(0, 0, 0, 0.15);
}
</style>
