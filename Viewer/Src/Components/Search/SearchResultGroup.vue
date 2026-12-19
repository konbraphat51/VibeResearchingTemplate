<template>
  <section class="result-group">
    <RouterLink :to="documentRoute(path, { q: query })" class="result-path">{{ path }}</RouterLink>
    <ul class="result-lines">
      <li v-for="hit in hits" :key="hit.line">
        <RouterLink :to="documentRoute(path, { line: hit.line, q: query })" class="result-line">
          <span class="line-number">{{ hit.line }}</span>
          <HighlightedText :text="hit.text" :terms="terms" class="line-text" />
        </RouterLink>
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
// The matching lines of one document; each line opens the document at that line with the terms marked.
import type { SearchHit } from "../../../Shared/ApiTypes.ts";
import { documentRoute } from "../../RouteLocations.ts";
import HighlightedText from "./HighlightedText.vue";

defineOptions({ name: "SearchResultGroup" });

defineProps<{
  /** Repository-relative document path. */
  path: string;
  /** Hits of this document, in line order. */
  hits: SearchHit[];
  /** The raw query, passed on so the document marks the terms. */
  query: string;
  /** Parsed lower-case terms. */
  terms: string[];
}>();
</script>

<style scoped>
.result-group {
  margin-bottom: 18px;
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: 8px;
}

.result-path {
  display: block;
  padding: 6px 14px;
  border-bottom: 1px solid var(--border);
  background: var(--bg-soft);
  font-weight: 600;
}

.result-lines {
  margin: 0;
  padding: 0;
  list-style: none;
}

.result-lines li + li {
  border-top: 1px solid var(--border);
}

.result-line {
  display: flex;
  gap: 12px;
  padding: 5px 14px;
  color: var(--text);
  font-size: 13px;
}

.result-line:hover {
  background: var(--bg-hover);
  text-decoration: none;
}

.line-number {
  flex: none;
  min-width: 3em;
  color: var(--text-muted);
  font-family: "Cascadia Code", Consolas, monospace;
  text-align: right;
}

.line-text {
  min-width: 0;
  overflow-wrap: anywhere;
}
</style>
