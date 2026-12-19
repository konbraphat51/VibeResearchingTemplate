<template>
  <span class="highlighted-text"
    ><template v-for="(segment, index) in segments" :key="index"
      ><mark v-if="segment.marked" class="search-mark">{{ segment.text }}</mark
      ><template v-else>{{ segment.text }}</template></template
    ></span
  >
</template>

<script setup lang="ts">
// Text with search terms marked; long lines are cut around the first match.
import { computed } from "vue";

defineOptions({ name: "HighlightedText" });

const props = defineProps<{
  /** The text to show. */
  text: string;
  /** Lower-case terms to mark. */
  terms: string[];
  /** Longest text shown before cutting. */
  maxLength?: number;
}>();

const segments = computed(() => {
  const maxLength = props.maxLength ?? 260;
  const lower = props.text.toLowerCase();
  const ranges: [number, number][] = [];
  for (const term of props.terms.filter((candidate) => candidate.length > 0)) {
    for (let start = lower.indexOf(term); start >= 0; start = lower.indexOf(term, start + term.length)) {
      ranges.push([start, start + term.length]);
    }
  }
  ranges.sort((a, b) => a[0] - b[0]);
  const firstMatch = ranges[0]?.[0] ?? 0;
  const windowStart = props.text.length > maxLength ? Math.max(0, Math.min(firstMatch - 60, props.text.length - maxLength)) : 0;
  const windowEnd = Math.min(props.text.length, windowStart + maxLength);
  const result: { text: string; marked: boolean }[] = [];
  let position = windowStart;
  for (const [start, end] of ranges) {
    if (start < position || start >= windowEnd) {
      continue;
    }
    result.push({ text: props.text.slice(position, start), marked: false });
    result.push({ text: props.text.slice(start, Math.min(end, windowEnd)), marked: true });
    position = Math.min(end, windowEnd);
  }
  result.push({ text: props.text.slice(position, windowEnd), marked: false });
  if (windowStart > 0) {
    result.unshift({ text: "…", marked: false });
  }
  if (windowEnd < props.text.length) {
    result.push({ text: "…", marked: false });
  }
  return result.filter((segment) => segment.text !== "");
});
</script>

<style scoped>
.search-mark {
  padding: 0 1px;
  border-radius: 3px;
  background: var(--mark);
  color: var(--mark-text);
}
</style>
