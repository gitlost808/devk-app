<template>
  <UtilEditOrCreateButton :button-text="buttonText" :dialog-title="dialogTitle" :save-handler="store" @reset="reset">
    <v-text-field v-model="model.name" label="Name" />
    <v-text-field v-model="model.color" hint="Optional hex value such as #2563eb" label="Color" persistent-hint />
  </UtilEditOrCreateButton>
</template>

<script setup lang="ts">
import type { SaveTagInput, Tag } from '@/api/tags';
import { useSaveTagMutation } from '@/composables/queries/useTags';

const saveTagMutation = useSaveTagMutation();

const model = defineModel<SaveTagInput>({
  default: () => ({
    name: '',
    color: '',
  }),
});

const props = withDefaults(defineProps<{
  tag?: Tag;
  buttonText?: string;
}>(), {
  tag: undefined,
  buttonText: 'Create tag',
});

const dialogTitle = computed(() => props.tag ? 'Edit tag' : 'Create tag');

function reset() {
  model.value = {
    id: props.tag?.id,
    name: props.tag?.name ?? '',
    color: props.tag?.color ?? '',
  };
}

async function store() {
  await saveTagMutation.mutateAsync(model.value);
}
</script>
