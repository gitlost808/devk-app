<template>
  <v-dialog v-model="dialog" max-width="600">
    <template #activator="{ props: activatorProps }">
      <v-btn color="blue" :text="buttonText" v-bind="activatorProps" @click="$emit('reset')" />
    </template>

    <v-card :disabled="loading" :loading="loading" :title="dialogTitle">
      <v-form @submit.prevent>
        <v-card-text>
          <v-alert v-if="errorMessage" class="mb-4" type="error" variant="tonal">
            {{ errorMessage }}
          </v-alert>
          <slot />
        </v-card-text>

        <v-divider />

        <v-card-actions>
          <v-spacer />

          <v-btn :text="cancelText" variant="plain" @click="cancelHandler" />

          <v-btn color="primary" :text="saveText" type="submit" variant="tonal" @click="confirmHandler" />
        </v-card-actions>
      </v-form>
    </v-card>
  </v-dialog>
</template>
<script setup lang="ts">
defineEmits(['reset'])
const props = defineProps({
  buttonText: {
    type: String,
    default: 'Edit'
  },
  dialogTitle: {
    type: String,
    default: '',
  },
  cancelText: {
    type: String,
    default: 'Cancel',
  },
  saveText: {
    type: String,
    default: 'Save',
  },
  saveHandler: {
    type: Function,
    default: () => {},
  },
})
const dialog = ref(false);
const errorMessage = ref('');
async function cancelHandler() {
  dialog.value = false;
  errorMessage.value = '';
}
const loading = ref(false);
async function confirmHandler() {
  try {
    loading.value = true;
    errorMessage.value = '';
    await props.saveHandler()
    dialog.value = false;
  } catch (err: unknown) {
    errorMessage.value = err instanceof Error ? err.message : String(err);
  } finally {
    loading.value = false;
  }
}
</script>
