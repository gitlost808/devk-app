<template>
  <UtilEditOrCreateButton :button-text="buttonText" :dialog-title="dialogTitle" :save-handler="store" @reset="reset">
    <v-text-field v-model="model.title" label="Title" />
    <v-textarea v-model="model.description" label="Description" rows="3" />
    <v-row>
      <v-col cols="12" md="6">
        <v-select v-model="model.status" :items="taskStatuses" label="Status" />
      </v-col>
      <v-col cols="12" md="6">
        <v-select v-model="model.priority" :items="taskPriorities" label="Priority" />
      </v-col>
    </v-row>
    <ProjectSelect v-model="projectIdModel" />
    <v-text-field v-model="dueDateLocal" label="Due date" type="datetime-local" />
  </UtilEditOrCreateButton>
</template>

<script setup lang="ts">
import type { SaveTaskInput, Task } from '@/api/tasks';
import { useSaveTaskMutation } from '@/composables/queries/useTasks';

const taskStatuses = ['TODO', 'IN_PROGRESS', 'BLOCKED', 'DONE'];
const taskPriorities = ['LOW', 'MEDIUM', 'HIGH'];
const saveTaskMutation = useSaveTaskMutation();

const model = defineModel<SaveTaskInput>({
  default: () => ({
    title: '',
    description: '',
    status: 'TODO',
    priority: 'MEDIUM',
    projectId: null,
    dueDate: undefined,
  }),
});

const dueDateLocal = ref('');

const props = withDefaults(defineProps<{
  task?: Task;
  buttonText?: string;
}>(), {
  task: undefined,
  buttonText: 'Create task',
});

const dialogTitle = computed(() => props.task ? 'Edit task' : 'Create task');

const projectIdModel = computed({
  get: () => model.value.projectId ?? null,
  set: (value: number | null) => {
    model.value = {
      ...model.value,
      projectId: value,
    };
  },
});

watch(dueDateLocal, (value) => {
  model.value = {
    ...model.value,
    dueDate: value ? new Date(value).toISOString() : undefined,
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
    id: props.task?.id,
    title: props.task?.title ?? '',
    description: props.task?.description ?? '',
    status: (props.task?.status as SaveTaskInput['status']) ?? 'TODO',
    priority: (props.task?.priority as SaveTaskInput['priority']) ?? 'MEDIUM',
    projectId: props.task?.projectId ?? null,
    dueDate: props.task?.dueDate?.toISOString(),
    completedAt: props.task?.completedAt?.toISOString(),
  };
  dueDateLocal.value = formatForInput(props.task?.dueDate ?? null);
}

async function store() {
  await saveTaskMutation.mutateAsync(model.value);
}
</script>
