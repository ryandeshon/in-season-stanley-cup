<template>
  <v-app>
    <!-- Navigation Bar -->
    <NavigationBar />

    <!-- Main Content -->
    <v-main>
      <PreviewControls v-if="preview" />
      <v-alert v-if="seasonStore.catalogError" type="error">{{
        seasonStore.catalogError
      }}</v-alert>
      <router-view v-else :key="seasonStore.currentSeason"></router-view>
    </v-main>

    <!-- Footer -->
    <v-footer
      class="app-footer"
      height="50"
      :key="seasonStore.currentSeason"
      :app="seasonStore.currentSeason !== 'season3'"
      color="primary"
      :style="{ zIndex: 2000 }"
    >
      <span class="mx-auto"
        >© {{ new Date().getFullYear() }} In Season Cup |
        <a
          :href="changelogUrl"
          class="app-version-link"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="`Open public changelog for version ${appVersion}`"
          >v{{ appVersion }}</a
        ></span
      >
    </v-footer>
  </v-app>
</template>

<script setup>
import { defineAsyncComponent, watch, computed, onMounted, provide } from 'vue';
import { useTheme } from '@/composables/useTheme';
import { useTheme as useVuetifyTheme } from 'vuetify';
import { useSeasonStore } from '@/store/seasonStore';
import { previewEnabled } from '@/utilities/previewConfig';
import NavigationBar from '@/components/NavigationBar.vue';

const preview = previewEnabled;
const PreviewControls = preview
  ? defineAsyncComponent(
      () => import('@/components/arcade/PreviewControls.vue')
    )
  : null;
const appVersion = process.env.VUE_APP_VERSION || 'dev';
const changelogUrl =
  process.env.VUE_APP_CHANGELOG_URL ||
  'https://github.com/ryandeshon/in-season-stanley-cup/blob/main/CHANGELOG.md';
const { isDarkTheme } = useTheme();
const seasonStore = useSeasonStore();
provide(
  'streakSeason',
  computed(() => seasonStore.selectedSeason)
);
const theme = useVuetifyTheme();

// Initialize season store early
onMounted(() => {
  seasonStore.loadSeasonFromStorage();
});

// Computed theme name based on season and dark/light mode
const currentThemeName = computed(() => {
  // Ensure we have valid values before computing theme name
  const seasonValue = seasonStore.currentSeason || 'season2';
  const season = ['season1', 'season2', 'season3'].includes(seasonValue)
    ? seasonValue
    : 'season2';
  const mode = isDarkTheme.value ? 'dark' : 'light';
  const themeName = `${season}-${mode}`;
  return themeName;
});

// Watch for theme changes and update Vuetify theme
watch(
  currentThemeName,
  (newThemeName) => {
    document.body.dataset.mode = isDarkTheme.value ? 'dark' : 'light';
    if (newThemeName && theme.global?.name) {
      theme.global.name.value = newThemeName;
    }
  },
  { immediate: true }
);

// Also watch for dark theme changes to update immediately
watch(
  () => isDarkTheme.value,
  () => {
    if (currentThemeName.value && theme.global?.name) {
      theme.global.name.value = currentThemeName.value;
    }
  }
);

// Watch for season changes to update theme
watch(
  () => seasonStore.currentSeason,
  (newSeason) => {
    if (currentThemeName.value && theme.global?.name) {
      theme.global.name.value = currentThemeName.value;
    }
    // Update body data attribute for season-specific styles
    document.body.setAttribute('data-season', newSeason);
  },
  { immediate: true }
);
</script>

<style>
/* Import CSS files from the assets folder */
@import '@/assets/_variables.css';
@import '@/assets/style.css';
@import '@/assets/arcade.css';

.app-footer {
  flex: 0 0 50px !important;
  height: 50px !important;
  min-height: 0 !important;
  max-height: 50px !important;
  padding: 6px 16px !important;
  font-size: 12px;
  line-height: 18px;
}
.app-version-link {
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 2px;
}
</style>
