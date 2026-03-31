<template>
  <v-dialog v-model="dialog" width="auto">
    <template #activator="{ props: activatorProps }">
      <v-btn :color="color" :icon="icon" :size="size" text="Delete" v-bind="activatorProps" />
    </template>

    <v-card :title="`Delete ${name}?`">
      <v-card-actions>
        <v-spacer />

        <v-btn text="Cancel" variant="plain" @click="dialog = false" />

        <v-btn color="red" text="Delete" variant="tonal" @click="deleteHandler" />
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>
<script setup>
const dialog = ref(false);
defineProps({
  name: {
    type: String,
    default: 'item',
  },
  color: {
    type: String,
    default: 'red',
  },
  icon: {
    default: false,
  },
  size: {
    type: String,
    default: 'default',
  },
})
const emit = defineEmits(["delete"])

function deleteHandler() {
  dialog.value = false;
  emit("delete");
}
</script>
