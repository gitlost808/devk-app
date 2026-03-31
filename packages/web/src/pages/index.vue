<template>
  <section class="overview d-flex flex-column ga-6">
    <div class="overview-hero">
      <p class="text-overline mb-2 text-white">{{ t('overview.eyebrow') }}</p>
      <h1 class="text-h3 font-weight-bold text-white">{{ t('overview.title') }}</h1>
      <p class="text-body-1 text-blue-grey-lighten-4 mt-3">
        {{ t('overview.body') }}
      </p>
      <div class="d-flex flex-wrap ga-3 mt-6">
        <v-btn color="white" to="/callback-request" variant="flat">
          {{ t('overview.openForm') }}
        </v-btn>
        <v-btn
          class="text-white"
          href="http://localhost:3002/docs"
          target="_blank"
          variant="outlined"
        >
          {{ t('overview.openDocs') }}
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
import { useI18n } from 'vue-i18n';

const { t } = useI18n();

const highlights = computed(() => [
  {
    kicker: t('overview.cards.validation.kicker'),
    title: t('overview.cards.validation.title'),
    body: t('overview.cards.validation.body'),
  },
  {
    kicker: t('overview.cards.persistence.kicker'),
    title: t('overview.cards.persistence.title'),
    body: t('overview.cards.persistence.body'),
  },
  {
    kicker: t('overview.cards.contract.kicker'),
    title: t('overview.cards.contract.title'),
    body: t('overview.cards.contract.body'),
  },
]);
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
