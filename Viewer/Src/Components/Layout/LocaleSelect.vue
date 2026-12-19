<template>
  <select v-model="preferences.uiLocale" class="setting-select" :title="t('header.uiLanguage')" :aria-label="t('header.uiLanguage')">
    <option value="en">English</option>
    <option value="ja">日本語</option>
  </select>
</template>

<script setup lang="ts">
// Chooses the language of the viewer's interface text.
import { useI18n } from "vue-i18n";

import { preferences } from "../../State/Preferences.ts";

defineOptions({ name: "LocaleSelect" });

const { t } = useI18n();
</script>
