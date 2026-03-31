<template>
  <section class="d-flex flex-column ga-4">
    <div>
      <p class="text-overline mb-1">Time-based data example</p>
      <h1 class="text-h4">Notes</h1>
      <p class="text-body-2 text-medium-emphasis">
        Notes demonstrate timestamp filters and lightweight content editing.
      </p>
    </div>

    <v-card variant="tonal">
      <v-card-text>
        <v-row>
          <v-col cols="12" md="4">
            <v-text-field v-model="filterInputs.from" label="From" type="date" />
          </v-col>
          <v-col cols="12" md="4">
            <v-text-field v-model="filterInputs.to" label="To" type="date" />
          </v-col>
          <v-col cols="12" md="4">
            <v-switch v-model="filterInputs.pinnedOnly" color="primary" inset label="Pinned only" />
          </v-col>
        </v-row>
      </v-card-text>
      <v-card-actions>
        <v-spacer />
        <NoteDialog :filters="noteFilters" button-text="Create note" />
      </v-card-actions>
    </v-card>

    <v-row>
      <v-col v-for="note in notes" :key="note.id" cols="12" lg="6">
        <v-card>
          <v-card-item>
            <template #prepend>
              <v-chip v-if="note.pinned" color="primary" size="small" variant="tonal">Pinned</v-chip>
            </template>
            <v-card-title>{{ note.title || 'Untitled note' }}</v-card-title>
            <v-card-subtitle>
              <UtilDateFormat :date="note.timestamp" format="keyboardDateTime24h" />
            </v-card-subtitle>
          </v-card-item>
          <v-card-text>{{ note.text }}</v-card-text>
          <v-card-actions>
            <v-spacer />
            <UtilDeleteButton name="note" @delete="removeNote(note.id)" />
            <NoteDialog :filters="noteFilters" :note="note" button-text="Edit" />
          </v-card-actions>
        </v-card>
      </v-col>
      <v-col v-if="!notes.length" cols="12">
        <v-card>
          <v-card-text class="text-medium-emphasis">
            No notes match the current filters.
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </section>
</template>

<script setup lang="ts">
import { useDeleteNoteMutation, useNotesQuery } from '@/composables/queries/useNotes';

const filterInputs = reactive({
  from: '',
  to: '',
  pinnedOnly: false,
});

const noteFilters = computed(() => ({
  from: filterInputs.from ? new Date(`${filterInputs.from}T00:00:00.000Z`).toISOString() : undefined,
  to: filterInputs.to ? new Date(`${filterInputs.to}T23:59:59.999Z`).toISOString() : undefined,
  pinned: filterInputs.pinnedOnly || undefined,
}));

const notesQuery = useNotesQuery(noteFilters);
const deleteNoteMutation = useDeleteNoteMutation(noteFilters);

const notes = computed(() => notesQuery.data.value ?? []);

async function removeNote(id: number) {
  await deleteNoteMutation.mutateAsync(id);
}
</script>
