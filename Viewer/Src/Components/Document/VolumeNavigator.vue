<template>
  <nav class="volume-navigator" :aria-label="t('volume.label')">
    <RouterLink v-if="previous !== null" class="volume-link" :to="previous.to" :title="t('volume.previous')">← {{ previous.title }}</RouterLink>
    <span v-else class="volume-link disabled">←</span>
    <span class="volume-hint">{{ t("volume.keys") }}</span>
    <RouterLink v-if="next !== null" class="volume-link" :to="next.to" :title="t('volume.next')">{{ next.title }} →</RouterLink>
    <span v-else class="volume-link disabled">→</span>
  </nav>
</template>

<script setup lang="ts">
// Links to the previous and next RQ volume of the one being read.
import { useI18n } from "vue-i18n";
import type { RouteLocationRaw } from "vue-router";

defineOptions({ name: "VolumeNavigator" });

/** A neighbouring volume: its title and where it opens. */
export interface VolumeLink {
  title: string;
  to: RouteLocationRaw;
}

defineProps<{ previous: VolumeLink | null; next: VolumeLink | null }>();

const { t } = useI18n();
</script>

<style scoped>
.volume-navigator {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin: 0 0 16px;
  font-size: 13px;
}

.volume-link {
  min-width: 24px;
  padding: 4px 10px;
  border: 1px solid var(--border);
  border-radius: 6px;
  color: var(--accent);
  text-decoration: none;
}

.volume-link:hover:not(.disabled) {
  background: var(--accent-soft);
}

.volume-link.disabled {
  opacity: 0.4;
  text-align: center;
}

.volume-hint {
  flex: 1;
  color: var(--text-muted);
  text-align: center;
}
</style>
