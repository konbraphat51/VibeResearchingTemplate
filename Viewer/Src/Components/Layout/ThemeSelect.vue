<template>
  <select v-model="preferences.theme" class="setting-select" :title="t('header.theme')" :aria-label="t('header.theme')">
    <option value="system">{{ t("header.themeSystem") }}</option>
    <option value="light">{{ t("header.themeLight") }}</option>
    <option value="dark">{{ t("header.themeDark") }}</option>
  </select>
</template>

<script setup lang="ts">
// Chooses the colour theme: follow the system, light or dark.
import { useI18n } from "vue-i18n";

import { preferences } from "../../State/Preferences.ts";

defineOptions({ name: "ThemeSelect" });

const { t } = useI18n();
</script>
