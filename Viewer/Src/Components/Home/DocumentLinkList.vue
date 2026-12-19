<template>
  <ul class="link-list">
    <li v-for="group in groups" :key="group.key">
      <RouterLink :to="documentRoute(pickVariantPath(group, preferences.documentLanguage))" class="link-item">
        <span class="link-title">{{ group.title }}</span>
        <span class="link-path muted">{{ group.folder || "/" }}</span>
        <span v-if="showTime" class="link-time muted" :title="formatDateTime(group.modifiedAt, locale)">{{ formatRelativeTime(group.modifiedAt, locale) }}</span>
      </RouterLink>
    </li>
  </ul>
</template>

<script setup lang="ts">
// A list of documents linking to their preferred language variant, optionally with modification times.
import { useI18n } from "vue-i18n";

import { pickVariantPath, type DocumentGroup } from "../../Documents/LanguageVariants.ts";
import { formatDateTime, formatRelativeTime } from "../../Formatting/TimeFormat.ts";
import { documentRoute } from "../../RouteLocations.ts";
import { preferences } from "../../State/Preferences.ts";

defineOptions({ name: "DocumentLinkList" });

defineProps<{
  /** Documents to list, in display order. */
  groups: DocumentGroup[];
  /** Shows the relative modification time of each document. */
  showTime?: boolean;
}>();

const { locale } = useI18n();
</script>

<style scoped>
.link-list {
  margin: 0;
  padding: 0;
  list-style: none;
  border: 1px solid var(--border);
  border-radius: 8px;
}

.link-list li + li {
  border-top: 1px solid var(--border);
}

.link-item {
  display: flex;
  align-items: baseline;
  gap: 12px;
  padding: 8px 14px;
  color: var(--text);
}

.link-item:hover {
  background: var(--bg-hover);
  text-decoration: none;
}

.link-title {
  font-weight: 600;
}

.link-path {
  flex: 1;
  overflow: hidden;
  font-size: 12px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.link-time {
  font-size: 12px;
  white-space: nowrap;
}
</style>
