<template>
  <v-list-item :to="item.page">
    <v-list-item-title>{{ item.name }}</v-list-item-title>
  </v-list-item>
</template>
<script setup lang="ts">
defineProps<{
  item: {
    name: string;
    page: string;
  };
}>()
</script>
