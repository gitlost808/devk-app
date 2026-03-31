<template>
  <UtilEditOrCreateButton :button-text="buttonText" :dialog-title="dialogTitle" :save-handler="store" @reset="reset">
    <v-text-field v-model="model.name" label="Name" />
    <v-textarea v-model="model.description" label="Description" rows="3" />
    <v-select v-model="model.status" :items="projectStatuses" label="Status" />
    <TagSelect v-model="tagIdModel" />
  </UtilEditOrCreateButton>
</template>

<script setup lang="ts">
import type { Project, SaveProjectInput } from '@/api/projects';
import { useSaveProjectMutation } from '@/composables/queries/useProjects';

const projectStatuses = ['PLANNING', 'ACTIVE', 'ARCHIVED'];
const saveProjectMutation = useSaveProjectMutation();

const model = defineModel<SaveProjectInput>({
  default: () => ({
    name: '',
    description: '',
    status: 'ACTIVE',
    tagId: null,
  }),
});

const props = withDefaults(defineProps<{
  project?: Project;
  buttonText?: string;
}>(), {
  project: undefined,
  buttonText: 'Create project',
});

const dialogTitle = computed(() => props.project ? 'Edit project' : 'Create project');

const tagIdModel = computed({
  get: () => model.value.tagId ?? null,
  set: (value: number | null) => {
    model.value = {
      ...model.value,
      tagId: value,
    };
  },
});

function reset() {
  model.value = {
    id: props.project?.id,
    name: props.project?.name ?? '',
    description: props.project?.description ?? '',
    status: (props.project?.status as SaveProjectInput['status']) ?? 'ACTIVE',
    tagId: props.project?.tagId ?? null,
  };
}

async function store() {
  await saveProjectMutation.mutateAsync(model.value);
}
</script>
