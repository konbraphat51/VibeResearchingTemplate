<template>
  <section v-if="pinned.length > 0" class="pinned">
    <h2 class="pinned-title">{{ t("pins.title") }}</h2>
    <div v-for="(group, index) in pinned" :key="group.key" class="pinned-row">
      <RouterLink class="pinned-link" :class="{ active: group.key === activeKey }" :to="documentRoute(pickVariantPath(group, preferences.documentLanguage))" :title="group.key">
        <span class="pinned-name">{{ group.title }}</span>
        <kbd v-if="index < PIN_SHORTCUT_COUNT" class="pinned-key">Alt+{{ index + 1 }}</kbd>
      </RouterLink>
      <button type="button" class="pinned-remove" :title="t('pins.unpin')" :aria-label="t('pins.unpin')" @click="togglePin(group.key)">×</button>
    </div>
  </section>
</template>

<script setup lang="ts">
// Sidebar list of pinned documents; Alt+1…9 jumps to the first nine.
import { computed, onBeforeUnmount } from "vue";
import { useI18n } from "vue-i18n";
import { useRoute, useRouter } from "vue-router";

import { groupKeyOfPath, pickVariantPath, type DocumentGroup } from "../../Documents/LanguageVariants.ts";
import { documentRoute } from "../../RouteLocations.ts";
import { documentGroups } from "../../State/DocumentIndex.ts";
import { PIN_SHORTCUT_COUNT, togglePin } from "../../State/Pins.ts";
import { preferences } from "../../State/Preferences.ts";

defineOptions({ name: "PinnedDocuments" });

const { t } = useI18n();
const route = useRoute();
const router = useRouter();

// Pins whose files no longer exist are hidden but kept, in case the file returns.
const pinned = computed(() => preferences.pinnedDocuments.map((key) => documentGroups.value.find((group) => group.key === key)).filter((group): group is DocumentGroup => group !== undefined));

const activeKey = computed(() => {
  const segments = route.name === "document" ? route.params.segments : undefined;
  return Array.isArray(segments) ? groupKeyOfPath(segments.join("/")) : "";
});

function onKeydown(event: KeyboardEvent): void {
  if (!event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || !/^[1-9]$/.test(event.key)) {
    return;
  }
  const group = pinned.value[Number(event.key) - 1];
  if (group !== undefined) {
    event.preventDefault();
    void router.push(documentRoute(pickVariantPath(group, preferences.documentLanguage)));
  }
}

window.addEventListener("keydown", onKeydown);
onBeforeUnmount(() => window.removeEventListener("keydown", onKeydown));
</script>

<style scoped>
.pinned {
  padding: 4px 6px 8px;
  border-bottom: 1px solid var(--border);
}

.pinned-title {
  margin: 4px 8px;
  color: var(--text-muted);
  font-size: 12px;
  font-weight: 600;
}

.pinned-row {
  display: flex;
  align-items: center;
}

.pinned-link {
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  min-width: 0;
  padding: 3px 8px;
  border-radius: 6px;
  color: var(--text);
}

.pinned-link:hover {
  background: var(--bg-hover);
  text-decoration: none;
}

.pinned-link.active {
  background: var(--accent-soft);
  color: var(--accent);
}

.pinned-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.pinned-key {
  color: var(--text-muted);
  font-size: 11px;
}

.pinned-remove {
  padding: 0 6px;
  border: 0;
  background: none;
  color: var(--text-muted);
  cursor: pointer;
  font-size: 16px;
}

.pinned-remove:hover {
  color: var(--danger);
}
</style>
