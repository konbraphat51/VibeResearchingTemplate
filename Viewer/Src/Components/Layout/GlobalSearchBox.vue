<template>
  <form class="search-box" role="search" @submit.prevent="submit">
    <input ref="inputElement" v-model="text" type="search" class="text-input" :placeholder="t('header.searchPlaceholder')" :aria-label="t('header.searchPlaceholder')" @input="searchWhileTyping" @keydown.esc="inputElement?.blur()" />
  </form>
</template>

<script setup lang="ts">
// Full-text search box: Enter opens the search page; on that page results follow the typing. "/" focuses it.
import { onBeforeUnmount, onMounted, ref, useTemplateRef, watch } from "vue";
import { useI18n } from "vue-i18n";
import { useRoute, useRouter } from "vue-router";

import { searchRoute } from "../../RouteLocations.ts";

defineOptions({ name: "GlobalSearchBox" });

const { t } = useI18n();
const route = useRoute();
const router = useRouter();
const inputElement = useTemplateRef<HTMLInputElement>("inputElement");
const text = ref("");
let typingTimer: ReturnType<typeof setTimeout> | undefined;

watch(
  () => (route.name === "search" ? route.query.q : undefined),
  (query) => {
    if (typeof query === "string" && query !== text.value) {
      text.value = query;
    }
  },
  { immediate: true },
);

function submit(): void {
  clearTimeout(typingTimer);
  if (text.value.trim() !== "") {
    void router.push(searchRoute(text.value.trim()));
  }
}

function searchWhileTyping(): void {
  if (route.name !== "search") {
    return;
  }
  clearTimeout(typingTimer);
  typingTimer = setTimeout(() => void router.replace(searchRoute(text.value.trim())), 300);
}

function focusOnSlash(event: KeyboardEvent): void {
  const target = event.target as HTMLElement | null;
  const typing = target !== null && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));
  if (event.key === "/" && !typing && !event.ctrlKey && !event.metaKey && !event.altKey) {
    event.preventDefault();
    inputElement.value?.focus();
    inputElement.value?.select();
  }
}

onMounted(() => window.addEventListener("keydown", focusOnSlash));
onBeforeUnmount(() => {
  window.removeEventListener("keydown", focusOnSlash);
  clearTimeout(typingTimer);
});
</script>

<style scoped>
.search-box {
  margin: 0;
}
</style>
