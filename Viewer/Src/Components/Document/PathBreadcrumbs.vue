<template>
  <nav class="breadcrumbs" :aria-label="path">
    <template v-for="(folder, index) in folders" :key="folder.path">
      <button type="button" class="crumb" :title="folder.path" @click="revealFolder(folder.path)">{{ folder.name }}</button>
      <span class="separator" aria-hidden="true">/</span>
      <wbr v-if="index < folders.length - 1" />
    </template>
    <span class="file-name">{{ fileName }}</span>
  </nav>
</template>

<script setup lang="ts">
// Path of the open document; each folder reveals itself in the sidebar when clicked.
import { computed } from "vue";

import { revealFolder } from "../../State/SidebarFocus.ts";

defineOptions({ name: "PathBreadcrumbs" });

const props = defineProps<{
  /** Repository-relative document path. */
  path: string;
}>();

const folders = computed(() => {
  const parts = props.path.split("/").slice(0, -1);
  return parts.map((name, index) => ({ name, path: parts.slice(0, index + 1).join("/") }));
});

const fileName = computed(() => props.path.split("/").pop() ?? props.path);
</script>

<style scoped>
.breadcrumbs {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 2px;
  min-width: 0;
}

.crumb {
  padding: 0 3px;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--text-muted);
  cursor: pointer;
}

.crumb:hover {
  background: var(--bg-hover);
  color: var(--accent);
}

.separator {
  color: var(--text-muted);
}

.file-name {
  padding: 0 3px;
  font-weight: 600;
  word-break: break-all;
}
</style>
