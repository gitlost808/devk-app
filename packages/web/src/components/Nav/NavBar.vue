<template>
  <v-app>
    <v-layout>
      <v-navigation-drawer v-model="drawer">
        <div class="px-4 pt-4">
          <p class="text-overline mb-1">{{ t('app.prototype') }}</p>
          <p class="text-body-2 text-medium-emphasis">
            {{ t('app.subtitle') }}
          </p>
        </div>
        <v-divider class="my-4" />
        <v-list nav>
          <NavItem v-for="item in menu" :key="item.name" :item="item" />
        </v-list>
      </v-navigation-drawer>
      <v-app-bar>
        <v-app-bar-nav-icon @click="drawer = !drawer" />
        <v-app-bar-title>{{ t('app.title') }}</v-app-bar-title>
        <v-spacer />
        <v-select
          v-model="locale"
          class="locale-switch"
          density="compact"
          hide-details
          :items="localeOptions"
          item-title="label"
          item-value="value"
          :label="t('app.language')"
          variant="outlined"
        />
        <slot name="controls" />
      </v-app-bar>
      <v-main>
        <v-container>
          <slot />
        </v-container>
      </v-main>
    </v-layout>
  </v-app>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { useLocale } from '@/composables/useLocale';

const { t } = useI18n();
const { locale, localeOptions } = useLocale();
const drawer = ref(false)
const menu = computed(() => ([
  {
    name: t('app.nav.overview'),
    page: "/",
  },
  {
    name: t('app.nav.callbackForm'),
    page: "/callback-request",
  },
]))
</script>

<style scoped>
.locale-switch {
  max-width: 112px;
}
</style>
