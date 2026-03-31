<template>
  <section class="overview d-flex flex-column ga-6">
    <div class="overview-hero">
      <p class="text-overline mb-2 text-white">DEVK callback flow</p>
      <h1 class="text-h3 font-weight-bold text-white">Single-purpose intake app</h1>
      <p class="text-body-1 text-blue-grey-lighten-4 mt-3">
        This repository has been trimmed down to one path: collecting callback
        requests, validating them, and storing them as HTML for later processing.
      </p>
      <div class="d-flex flex-wrap ga-3 mt-6">
        <v-btn color="white" to="/callback-request" variant="flat">
          Open callback form
        </v-btn>
        <v-btn
          class="text-white"
          href="http://localhost:3002/docs"
          target="_blank"
          variant="outlined"
        >
          Open API docs
        </v-btn>
      </div>
    </div>

    <v-row>
      <v-col v-for="item in highlights" :key="item.title" cols="12" md="4">
        <v-card class="overview-card" elevation="0">
          <v-card-text class="pa-6">
            <p class="text-overline mb-2">{{ item.kicker }}</p>
            <h2 class="text-h6 mb-2">{{ item.title }}</h2>
            <p class="text-body-2 text-medium-emphasis mb-0">{{ item.body }}</p>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </section>
</template>

<script setup lang="ts">
const highlights = [
  {
    kicker: 'Validation',
    title: 'Conditional rules by customer status',
    body: 'Existing customers provide customer number, while new prospects provide full contact details.',
  },
  {
    kicker: 'Persistence',
    title: 'Server-side HTML storage',
    body: 'Every successful submission becomes a timestamped HTML file for downstream pickup by another service.',
  },
  {
    kicker: 'Contract',
    title: 'Typed API and mirrored client rules',
    body: 'The Vue form and Nest endpoint share one generated OpenAPI contract for the callback request payload.',
  },
];
</script>

<style scoped>
.overview-hero {
  padding: 32px;
  border-radius: 28px;
  background:
    radial-gradient(circle at top right, rgba(255, 255, 255, 0.22), transparent 32%),
    linear-gradient(135deg, #0f3d73 0%, #1667a8 45%, #6fb6d9 100%);
}

.overview-card {
  border: 1px solid rgba(15, 61, 115, 0.08);
  border-radius: 24px;
  background: linear-gradient(180deg, #ffffff 0%, #f9fbfd 100%);
}
</style>
