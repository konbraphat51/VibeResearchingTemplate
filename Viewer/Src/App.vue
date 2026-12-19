<template>
  <div class="app-layout" :class="{ 'sidebar-hidden': !preferences.sidebarOpen }">
    <AppHeader class="app-header" />
    <DocumentSidebar v-show="preferences.sidebarOpen" class="app-sidebar" />
    <main class="app-main">
      <RouterView />
    </main>
  </div>
</template>

<script setup lang="ts">
// Root layout: header on top, file tree on the left, the routed page on the right.
import { onMounted } from "vue";

import AppHeader from "./Components/Layout/AppHeader.vue";
import DocumentSidebar from "./Components/Sidebar/DocumentSidebar.vue";
import { refreshDocumentIndex } from "./State/DocumentIndex.ts";
import { startLiveUpdates } from "./State/LiveUpdates.ts";
import { preferences } from "./State/Preferences.ts";

defineOptions({ name: "App" });

onMounted(() => {
  void refreshDocumentIndex();
  startLiveUpdates();
});
</script>

<style scoped>
.app-layout {
  display: grid;
  grid-template-rows: 52px minmax(0, 1fr);
  grid-template-columns: 300px minmax(0, 1fr);
  grid-template-areas:
    "header header"
    "sidebar main";
  height: 100%;
}

.app-layout.sidebar-hidden {
  grid-template-columns: minmax(0, 1fr);
  grid-template-areas:
    "header"
    "main";
}

.app-header {
  grid-area: header;
}

.app-sidebar {
  grid-area: sidebar;
  min-height: 0;
}

.app-main {
  grid-area: main;
  min-height: 0;
  overflow: hidden;
}
</style>
