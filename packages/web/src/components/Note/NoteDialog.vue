<template>
  <UtilEditOrCreateButton :button-text="buttonText" :dialog-title="dialogTitle" :save-handler="store" @reset="reset">
    <v-text-field v-model="model.title" label="Title" />
    <v-textarea v-model="model.text" label="Text" rows="4" />
    <v-switch v-model="model.pinned" color="primary" label="Pinned" />
    <v-text-field v-model="timestampLocal" label="Timestamp" type="datetime-local" />
  </UtilEditOrCreateButton>
</template>

<script setup lang="ts">
import type { CreateNoteInput, Note, UpdateNoteInput } from '@/api/notes';
import { useCreateNoteMutation, useUpdateNoteMutation } from '@/composables/queries/useNotes';

type NoteDialogModel = {
  id?: number;
  title?: string | null;
  text: string;
  pinned: boolean;
  timestamp?: string;
};

const props = withDefaults(defineProps<{
  note?: Note;
  buttonText?: string;
  filters: { from?: string; to?: string; pinned?: boolean };
}>(), {
  note: undefined,
  buttonText: 'Create note',
});

const model = defineModel<NoteDialogModel>({
  default: () => ({
    title: '',
    text: '',
    pinned: false,
  }),
});

const timestampLocal = ref('');
const filterRef = computed(() => props.filters);
const createNoteMutation = useCreateNoteMutation(filterRef);
const updateNoteMutation = useUpdateNoteMutation(filterRef);

const dialogTitle = computed(() => props.note ? 'Edit note' : 'Create note');

watch(timestampLocal, (value) => {
  model.value = {
    ...model.value,
    timestamp: value ? new Date(value).toISOString() : undefined,
  };
});

function formatForInput(date?: Date | null) {
  if (!date) {
    return '';
  }

  return new Date(date.getTime() - date.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 16);
}

function reset() {
  model.value = {
    id: props.note?.id,
    title: props.note?.title ?? '',
    text: props.note?.text ?? '',
    pinned: props.note?.pinned ?? false,
    timestamp: props.note?.timestamp?.toISOString(),
  };
  timestampLocal.value = formatForInput(props.note?.timestamp);
}

async function store() {
  if (model.value.id) {
    await updateNoteMutation.mutateAsync({
      id: model.value.id,
      input: {
        title: model.value.title ?? undefined,
        text: model.value.text,
        pinned: model.value.pinned,
        timestamp: model.value.timestamp,
      } satisfies UpdateNoteInput,
    });
    return;
  }

  await createNoteMutation.mutateAsync({
    title: model.value.title ?? undefined,
    text: model.value.text,
    pinned: model.value.pinned,
    timestamp: model.value.timestamp,
  } satisfies CreateNoteInput);
}
</script>
