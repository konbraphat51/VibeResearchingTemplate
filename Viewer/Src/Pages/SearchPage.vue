<template>
  <div class="page-scroll">
    <div class="page-content">
      <h1 class="search-title">
        {{ t("search.title") }}<span v-if="query" class="search-query">: {{ query }}</span>
      </h1>
      <p class="muted">{{ t("search.hint") }}</p>
      <p v-if="errorMessage" class="error-text">{{ errorMessage }}</p>
      <p v-else-if="searching && result === null" class="muted">{{ t("search.searching") }}</p>
      <template v-else-if="result !== null && query !== ''">
        <p class="search-summary">{{ t("search.summary", { lines: result.hits.length, files: groupedHits.length }) }}</p>
        <p v-if="result.truncated" class="muted">{{ t("search.truncated", { count: result.hits.length }) }}</p>
        <p v-if="result.hits.length === 0" class="muted">{{ t("search.noMatch") }}</p>
        <SearchResultGroup v-for="group in groupedHits" :key="group.path" :path="group.path" :hits="group.hits" :query="query" :terms="terms" />
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
// Full-text search results, grouped by document; follows the `q` query and re-runs when files change.
import { computed, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import { useRoute } from "vue-router";

import type { SearchHit, SearchResponse } from "../../Shared/ApiTypes.ts";
import { parseSearchTerms } from "../../Shared/SearchTerms.ts";
import { fetchSearch } from "../Api/DocumentApi.ts";
import SearchResultGroup from "../Components/Search/SearchResultGroup.vue";
import { lastDocumentChange } from "../State/LiveUpdates.ts";

defineOptions({ name: "SearchPage" });

const { t } = useI18n();
const route = useRoute();
const result = ref<SearchResponse | null>(null);
const searching = ref(false);
const errorMessage = ref("");
let searchSerial = 0;

const query = computed(() => (typeof route.query.q === "string" ? route.query.q.trim() : ""));
const terms = computed(() => parseSearchTerms(query.value));

const groupedHits = computed(() => {
  const groups = new Map<string, SearchHit[]>();
  for (const hit of result.value?.hits ?? []) {
    groups.set(hit.path, [...(groups.get(hit.path) ?? []), hit]);
  }
  return [...groups].map(([path, hits]) => ({ path, hits }));
});

async function search(): Promise<void> {
  const serial = ++searchSerial;
  if (query.value === "") {
    result.value = null;
    return;
  }
  searching.value = true;
  try {
    const response = await fetchSearch(query.value);
    if (serial === searchSerial) {
      result.value = response;
      errorMessage.value = "";
    }
  } catch (error) {
    if (serial === searchSerial) {
      errorMessage.value = String(error);
    }
  } finally {
    if (serial === searchSerial) {
      searching.value = false;
    }
  }
}

watch(query, () => void search(), { immediate: true });
watch(lastDocumentChange, () => void search());
watch(
  query,
  (value) => {
    document.title = `${t("search.title")}${value ? `: ${value}` : ""}`;
  },
  { immediate: true },
);
</script>

<style scoped>
.search-title {
  margin: 0 0 4px;
  font-size: 1.6em;
}

.search-query {
  color: var(--text-muted);
  font-weight: 400;
}

.search-summary {
  font-weight: 600;
}
</style>
