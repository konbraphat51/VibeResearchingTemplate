<template>
  <RouterLink ref="linkComponent" class="tree-document" :class="{ active }" :style="{ paddingLeft: `${21 + depth * 14}px` }" :to="documentRoute(pickVariantPath(group, preferences.documentLanguage))" :title="group.key">
    <span class="document-name">{{ group.title }}</span>
    <span v-if="badge" class="language-badge">{{ badge }}</span>
  </RouterLink>
</template>

<script setup lang="ts">
// One document of the sidebar tree; opens the preferred language variant and marks bilingual documents.
import { computed, nextTick, useTemplateRef, watch, type ComponentPublicInstance } from "vue";

import { isBilingual, pickVariantPath, type DocumentGroup } from "../../Documents/LanguageVariants.ts";
import { documentRoute } from "../../RouteLocations.ts";
import { preferences } from "../../State/Preferences.ts";

defineOptions({ name: "DocumentTreeItem" });

const props = defineProps<{
  /** The document (or English/Japanese pair). */
  group: DocumentGroup;
  /** Nesting depth, for indentation. */
  depth: number;
  /** True when this document is open. */
  active: boolean;
}>();

const linkComponent = useTemplateRef<ComponentPublicInstance>("linkComponent");

const badge = computed(() => (isBilingual(props.group) ? "EN/JA" : props.group.variants.en === undefined ? "JA" : ""));

watch(
  () => props.active,
  async (active) => {
    if (active) {
      await nextTick();
      (linkComponent.value?.$el as HTMLElement | undefined)?.scrollIntoView({ block: "nearest" });
    }
  },
  { immediate: true },
);
</script>

<style scoped>
.tree-document {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 3px 8px;
  border-radius: 6px;
  color: var(--text);
}

.tree-document:hover {
  background: var(--bg-hover);
  text-decoration: none;
}

.tree-document.active {
  background: var(--accent-soft);
  color: var(--accent);
  font-weight: 600;
}

.document-name {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.language-badge {
  flex: none;
  padding: 0 4px;
  border: 1px solid var(--border);
  border-radius: 4px;
  color: var(--text-muted);
  font-size: 10px;
  font-weight: 400;
}
</style>
