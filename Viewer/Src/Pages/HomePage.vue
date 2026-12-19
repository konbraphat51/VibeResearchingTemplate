<template>
  <div class="page-scroll">
    <div class="page-content">
      <h1 class="home-title">{{ indexState.rootName || t("app.title") }}</h1>
      <p class="muted">{{ t("home.intro") }}</p>
      <section class="home-section">
        <h2>{{ t("home.keyDocuments") }}</h2>
        <DocumentLinkList v-if="keyDocuments.length > 0" :groups="keyDocuments" />
        <p v-else-if="indexState.loaded" class="muted">{{ t("home.noKeyDocuments") }}</p>
      </section>
      <section class="home-section">
        <h2>{{ t("home.recentlyUpdated") }}</h2>
        <DocumentLinkList :groups="recentDocuments" show-time />
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
// Start page: the repository's key documents and the most recently updated ones.
import { computed, onMounted } from "vue";
import { useI18n } from "vue-i18n";

import DocumentLinkList from "../Components/Home/DocumentLinkList.vue";
import type { DocumentGroup } from "../Documents/LanguageVariants.ts";
import { documentGroups, indexState } from "../State/DocumentIndex.ts";

defineOptions({ name: "HomePage" });

/** Documents a reader usually wants first, in this order, shown when they exist. */
const KEY_DOCUMENT_PATHS = ["README.md", "ResearchNotes/ResearchOverview.md", "ResearchNotes/ResearchQuestions.md", "ResearchNotes/PaperThemes.md", "ResearchNotes/Literature.md", "ResearchNotes/DataSources.md", "ResearchNotes/PendingReruns.md", "CLAUDE.md", "CLAUDE.base.md", "Docs/Architecture.md", "Docs/AnalysisGotchas.md", "Templates/README.md"];

const RECENT_COUNT = 15;

const { t } = useI18n();

const keyDocuments = computed(() => {
  const byKey = new Map(documentGroups.value.map((group) => [group.key, group]));
  return KEY_DOCUMENT_PATHS.map((path) => byKey.get(path)).filter((group): group is DocumentGroup => group !== undefined);
});

const recentDocuments = computed(() => [...documentGroups.value].sort((a, b) => b.modifiedAt - a.modifiedAt).slice(0, RECENT_COUNT));

onMounted(() => {
  document.title = t("app.title");
});
</script>

<style scoped>
.home-title {
  margin: 0 0 4px;
  font-size: 1.8em;
}

.home-section {
  margin-top: 28px;
}

.home-section h2 {
  margin: 0 0 10px;
  font-size: 1.1em;
}
</style>
