<template>
  <div class="document-header">
    <PathBreadcrumbs :path="path" class="header-path" />
    <div class="header-tools">
      <VariantSwitch v-if="group && isBilingual(group)" :current="languageOfPath(path)" @select="(language) => emit('selectLanguage', language)" />
      <span v-if="modifiedAt" class="updated muted" :title="formatDateTime(modifiedAt, locale)">{{ t("document.updated", { time: formatRelativeTime(modifiedAt, locale) }) }}</span>
      <button type="button" class="icon-button" :class="{ pressed: isPinned(path) }" :aria-pressed="isPinned(path)" :title="t('pins.toggle')" @click="togglePin(path)">
        {{ isPinned(path) ? t("pins.pinned") : t("pins.pin") }}
      </button>
      <button type="button" class="icon-button" :title="t('document.copyPath')" @click="copyPath">
        {{ copied ? t("document.copied") : t("document.copyPath") }}
      </button>
      <a class="icon-button" :href="rawFileUrl(path)" target="_blank" rel="noopener" :title="t('document.openRaw')">{{ t("document.openRaw") }}</a>
      <button type="button" class="icon-button" :class="{ pressed: preferences.outlineOpen }" :title="t('header.toggleOutline')" :aria-label="t('header.toggleOutline')" @click="preferences.outlineOpen = !preferences.outlineOpen">
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M2 3h2v1.5H2zm4 0h8v1.5H6zM4 7.25h2v1.5H4zm4 0h6v1.5H8zM4 11.5h2V13H4zm4 0h6V13H8z" /></svg>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
// Sticky bar above a document: path, language switch, modification time and actions.
import { ref } from "vue";
import { useI18n } from "vue-i18n";

import { isBilingual, languageOfPath, type DocumentGroup, type DocumentLanguage } from "../../Documents/LanguageVariants.ts";
import { formatDateTime, formatRelativeTime } from "../../Formatting/TimeFormat.ts";
import { rawFileUrl } from "../../Markdown/LinkResolver.ts";
import { isPinned, togglePin } from "../../State/Pins.ts";
import { preferences } from "../../State/Preferences.ts";
import PathBreadcrumbs from "./PathBreadcrumbs.vue";
import VariantSwitch from "./VariantSwitch.vue";

defineOptions({ name: "DocumentHeader" });

const props = defineProps<{
  /** Repository-relative path of the open file. */
  path: string;
  /** The document's language group, once the index is loaded. */
  group: DocumentGroup | undefined;
  /** Modification time in epoch ms, or 0 while unknown. */
  modifiedAt: number;
}>();

const emit = defineEmits<{
  /** The reader picked the other language file. */
  selectLanguage: [language: DocumentLanguage];
}>();

const { t, locale } = useI18n();
const copied = ref(false);

async function copyPath(): Promise<void> {
  await navigator.clipboard.writeText(props.path);
  copied.value = true;
  setTimeout(() => (copied.value = false), 1500);
}
</script>

<style scoped>
.document-header {
  position: sticky;
  top: 0;
  z-index: 2;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 12px;
  padding: 8px 32px;
  border-bottom: 1px solid var(--border);
  background: color-mix(in srgb, var(--bg) 92%, transparent);
  backdrop-filter: blur(6px);
}

.header-path {
  flex: 1 1 260px;
}

.header-tools {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
}

.updated {
  margin: 0 6px;
  font-size: 12px;
  white-space: nowrap;
}

a.icon-button:hover {
  text-decoration: none;
}
</style>
