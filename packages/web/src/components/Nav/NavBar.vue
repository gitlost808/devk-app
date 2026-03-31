<template>
  <v-app>
    <v-layout>
      <v-navigation-drawer v-model="drawer">
        <div class="px-4 pt-4">
          <p class="text-overline mb-1">DEVK prototype</p>
          <p class="text-body-2 text-medium-emphasis">
            Online callback intake for phone-sales follow-up.
          </p>
        </div>
        <v-divider class="my-4" />
        <v-list nav>
          <NavItem v-for="item in menu" :key="item.name" :item="item" />
        </v-list>
      </v-navigation-drawer>
      <v-app-bar>
        <v-app-bar-nav-icon @click="drawer = !drawer" />
        <v-app-bar-title>DEVK Callback Requests</v-app-bar-title>
        <v-spacer />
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
const drawer = ref(false)
const menu = computed(() => ([
  {
    name: "Overview",
    page: "/",
  },
  {
    name: "Callback form",
    page: "/callback-request",
  },
]))
</script>
