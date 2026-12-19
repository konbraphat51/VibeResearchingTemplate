<template>
  <aside class="outline">
    <div class="outline-title">{{ t("outline.title") }}</div>
    <input v-if="headings.length > 12" v-model="filterText" type="search" class="text-input outline-filter" :placeholder="t('outline.filterPlaceholder')" :aria-label="t('outline.filterPlaceholder')" />
    <p v-if="headings.length === 0" class="outline-empty muted">{{ t("outline.empty") }}</p>
    <ul ref="listElement" class="outline-list">
      <li v-for="heading in visibleHeadings" :key="heading.slug">
        <button type="button" class="outline-item" :class="{ active: heading.slug === activeSlug }" :style="{ paddingLeft: `${8 + (heading.level - minimumLevel) * 12}px` }" :data-slug="heading.slug" :title="heading.text" @click="emit('select', heading.slug)">
          {{ heading.text }}
        </button>
      </li>
    </ul>
  </aside>
</template>

<script setup lang="ts">
// Right panel: the document's headings, with the one being read highlighted; long outlines can be filtered.
import { computed, nextTick, ref, useTemplateRef, watch } from "vue";
import { useI18n } from "vue-i18n";

import type { HeadingInfo } from "../../Markdown/MarkdownRenderer.ts";

defineOptions({ name: "OutlinePanel" });

const props = defineProps<{
  /** Headings in document order. */
  headings: HeadingInfo[];
  /** Slug of the heading at the top of the reading position. */
  activeSlug: string;
}>();

const emit = defineEmits<{
  /** The reader picked a heading. */
  select: [slug: string];
}>();

const { t } = useI18n();
const filterText = ref("");
const listElement = useTemplateRef<HTMLUListElement>("listElement");

const minimumLevel = computed(() => Math.min(6, ...props.headings.map((heading) => heading.level)));

const visibleHeadings = computed(() => {
  const filter = filterText.value.trim().toLowerCase();
  return filter === "" ? props.headings : props.headings.filter((heading) => heading.text.toLowerCase().includes(filter));
});

watch(
  () => props.activeSlug,
  async (slug) => {
    await nextTick();
    listElement.value?.querySelector<HTMLElement>(`[data-slug="${CSS.escape(slug)}"]`)?.scrollIntoView({ block: "nearest" });
  },
);
</script>

<style scoped>
.outline {
  display: flex;
  flex-direction: column;
  min-height: 0;
  padding: 16px 10px 16px 6px;
  border-left: 1px solid var(--border);
}

.outline-title {
  padding: 0 8px 8px;
  color: var(--text-muted);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.outline-filter {
  margin: 0 0 8px 4px;
  width: calc(100% - 4px);
}

.outline-empty {
  margin: 0 8px;
}

.outline-list {
  flex: 1;
  margin: 0;
  padding: 0;
  overflow: auto;
  list-style: none;
}

.outline-item {
  display: block;
  width: 100%;
  padding: 3px 8px;
  overflow: hidden;
  border: 0;
  border-left: 2px solid transparent;
  background: transparent;
  color: var(--text-muted);
  font-size: 13px;
  line-height: 1.4;
  text-align: left;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: pointer;
}

.outline-item:hover {
  color: var(--text);
  background: var(--bg-hover);
}

.outline-item.active {
  border-left-color: var(--accent);
  color: var(--accent);
  font-weight: 600;
}
</style>
