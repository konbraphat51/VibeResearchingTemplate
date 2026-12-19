<template>
  <header class="header">
    <button type="button" class="icon-button" :class="{ pressed: preferences.sidebarOpen }" :title="t('header.toggleSidebar')" :aria-label="t('header.toggleSidebar')" @click="preferences.sidebarOpen = !preferences.sidebarOpen">
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M1 3h14v1.5H1zm0 4.25h14v1.5H1zM1 11.5h14V13H1z" /></svg>
    </button>
    <RouterLink to="/" class="brand" :title="t('header.home')">
      <span class="brand-title">{{ t("app.title") }}</span>
      <span v-if="indexState.rootName" class="brand-root">{{ indexState.rootName }}</span>
    </RouterLink>
    <GlobalSearchBox class="header-search" />
    <div class="header-settings">
      <LocaleSelect />
      <ThemeSelect />
    </div>
  </header>
</template>

<script setup lang="ts">
// Top bar: sidebar toggle, title, global search and display settings.
import { useI18n } from "vue-i18n";

import { indexState } from "../../State/DocumentIndex.ts";
import { preferences } from "../../State/Preferences.ts";
import GlobalSearchBox from "./GlobalSearchBox.vue";
import LocaleSelect from "./LocaleSelect.vue";
import ThemeSelect from "./ThemeSelect.vue";

defineOptions({ name: "AppHeader" });

const { t } = useI18n();
</script>

<style scoped>
.header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 12px;
  border-bottom: 1px solid var(--border);
  background: var(--bg-sidebar);
}

.brand {
  display: flex;
  flex-direction: column;
  min-width: 0;
  color: var(--text);
  line-height: 1.2;
}

.brand:hover {
  text-decoration: none;
}

.brand-title {
  font-weight: 600;
  white-space: nowrap;
}

.brand-root {
  color: var(--text-muted);
  font-size: 12px;
  white-space: nowrap;
}

.header-search {
  flex: 1;
  max-width: 560px;
  margin-left: auto;
}

.header-settings {
  display: flex;
  gap: 6px;
  margin-left: auto;
}
</style>
