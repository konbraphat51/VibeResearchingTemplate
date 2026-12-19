<template>
  <div class="tree-folder">
    <button v-if="!root" ref="rowElement" type="button" class="tree-row" :style="{ paddingLeft: `${8 + depth * 14}px` }" :aria-expanded="expanded" :title="folder.path" @click="toggleFolder(folder.path)">
      <span class="chevron" :class="{ open: expanded }" aria-hidden="true" />
      <span class="folder-name">{{ folder.name }}</span>
      <span class="folder-count">{{ folder.documentCount }}</span>
    </button>
    <div v-if="root || expanded">
      <FolderTreeItem v-for="child in folder.folders" :key="child.path" :folder="child" :depth="childDepth" :force-expanded="forceExpanded" :active-key="activeKey" />
      <DocumentTreeItem v-for="group in folder.documents" :key="group.key" :group="group" :depth="childDepth" :active="group.key === activeKey" />
    </div>
  </div>
</template>

<script setup lang="ts">
// One folder of the sidebar tree with its subfolders and documents; the root folder shows no row of its own.
import { computed, useTemplateRef, watch } from "vue";

import type { FolderNode } from "../../Documents/FileTree.ts";
import { preferences, toggleFolder } from "../../State/Preferences.ts";
import { focusedFolder } from "../../State/SidebarFocus.ts";
import { flashElement } from "../../Markdown/DomTools.ts";
import DocumentTreeItem from "./DocumentTreeItem.vue";

defineOptions({ name: "FolderTreeItem" });

const props = defineProps<{
  /** The folder to show. */
  folder: FolderNode;
  /** Nesting depth, for indentation. */
  depth: number;
  /** Shows every folder open, e.g. while filtering. */
  forceExpanded: boolean;
  /** Group key of the open document. */
  activeKey: string;
  /** True for the invisible top-level folder. */
  root?: boolean;
}>();

const rowElement = useTemplateRef<HTMLButtonElement>("rowElement");
const expanded = computed(() => props.forceExpanded || preferences.expandedFolders.includes(props.folder.path));
const childDepth = computed(() => (props.root ? props.depth : props.depth + 1));

watch(focusedFolder, (focus) => {
  if (focus.path === props.folder.path && rowElement.value !== null) {
    rowElement.value.scrollIntoView({ block: "center" });
    flashElement(rowElement.value);
  }
});
</script>

<style scoped>
.tree-row {
  display: flex;
  align-items: center;
  gap: 6px;
  width: 100%;
  padding: 3px 8px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  text-align: left;
  cursor: pointer;
}

.tree-row:hover {
  background: var(--bg-hover);
}

.chevron {
  width: 0;
  height: 0;
  flex: none;
  border-top: 4px solid transparent;
  border-bottom: 4px solid transparent;
  border-left: 5px solid var(--text-muted);
  transition: transform 0.12s;
}

.chevron.open {
  transform: rotate(90deg);
}

.folder-name {
  flex: 1;
  overflow: hidden;
  font-weight: 500;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.folder-count {
  color: var(--text-muted);
  font-size: 11px;
}
</style>
