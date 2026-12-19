<template>
  <nav class="sidebar">
    <div class="sidebar-tools">
      <input v-model="filterText" type="search" class="text-input" :placeholder="t('sidebar.filterPlaceholder')" :aria-label="t('sidebar.filterPlaceholder')" />
      <button type="button" class="icon-button" :title="t('sidebar.collapseAll')" :aria-label="t('sidebar.collapseAll')" @click="preferences.expandedFolders = []">
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M3 7h10v1.5H3zM8 1 4.5 4.5h7zm0 14 3.5-3.5h-7z" /></svg>
      </button>
    </div>
    <PinnedDocuments />
    <div class="sidebar-count muted">{{ t("sidebar.documentCount", { count: tree.documentCount }) }}</div>
    <p v-if="indexState.error" class="sidebar-message error-text">{{ t("sidebar.loadError", { message: indexState.error }) }}</p>
    <div class="sidebar-tree">
      <FolderTreeItem :folder="tree" :depth="0" :force-expanded="isFiltering" :active-key="activeKey" root />
      <p v-if="isFiltering && tree.documentCount === 0" class="sidebar-message muted">{{ t("sidebar.noMatch") }}</p>
    </div>
  </nav>
</template>

<script setup lang="ts">
// Left panel: filterable folder tree of every document; follows the open document.
import { computed, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import { useRoute } from "vue-router";

import { ancestorFolders, buildFileTree, filterGroups } from "../../Documents/FileTree.ts";
import { groupKeyOfPath } from "../../Documents/LanguageVariants.ts";
import { documentGroups, documentTree, indexState } from "../../State/DocumentIndex.ts";
import { expandFolders, preferences } from "../../State/Preferences.ts";
import FolderTreeItem from "./FolderTreeItem.vue";
import PinnedDocuments from "./PinnedDocuments.vue";

defineOptions({ name: "DocumentSidebar" });

const { t } = useI18n();
const route = useRoute();
const filterText = ref("");

const isFiltering = computed(() => filterText.value.trim() !== "");
const tree = computed(() => (isFiltering.value ? buildFileTree(filterGroups(documentGroups.value, filterText.value)) : documentTree.value));

const activeKey = computed(() => {
  const segments = route.name === "document" ? route.params.segments : undefined;
  return Array.isArray(segments) ? groupKeyOfPath(segments.join("/")) : "";
});

watch(
  activeKey,
  (key) => {
    if (key !== "") {
      expandFolders(ancestorFolders(key));
    }
  },
  { immediate: true },
);
</script>

<style scoped>
.sidebar {
  display: flex;
  flex-direction: column;
  border-right: 1px solid var(--border);
  background: var(--bg-sidebar);
}

.sidebar-tools {
  display: flex;
  gap: 4px;
  padding: 10px 10px 4px;
}

.sidebar-count {
  padding: 0 14px 6px;
  font-size: 12px;
}

.sidebar-tree {
  flex: 1;
  overflow: auto;
  padding: 0 6px 24px;
}

.sidebar-message {
  margin: 8px 14px;
}
</style>
