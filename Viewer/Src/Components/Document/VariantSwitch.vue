<template>
  <div class="variant-switch" role="group">
    <button v-for="language in LANGUAGES" :key="language" type="button" class="variant" :class="{ selected: language === current }" :aria-pressed="language === current" @click="emit('select', language)">
      {{ t(`language.${language}`) }}
    </button>
  </div>
</template>

<script setup lang="ts">
// Switches between the English and Japanese files of a bilingual document.
import { useI18n } from "vue-i18n";

import type { DocumentLanguage } from "../../Documents/LanguageVariants.ts";

defineOptions({ name: "VariantSwitch" });

defineProps<{
  /** Language of the file shown now. */
  current: DocumentLanguage;
}>();

const emit = defineEmits<{
  /** The reader picked a language. */
  select: [language: DocumentLanguage];
}>();

const LANGUAGES: DocumentLanguage[] = ["en", "ja"];

const { t } = useI18n();
</script>

<style scoped>
.variant-switch {
  display: inline-flex;
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: 6px;
}

.variant {
  padding: 2px 10px;
  border: 0;
  background: var(--bg);
  color: var(--text-muted);
  font-size: 12px;
  cursor: pointer;
}

.variant + .variant {
  border-left: 1px solid var(--border);
}

.variant.selected {
  background: var(--accent-soft);
  color: var(--accent);
  font-weight: 600;
}
</style>
