<template>
  <div class="document-page" :class="{ 'outline-hidden': !preferences.outlineOpen }">
    <div ref="scrollElement" class="document-scroll" @scroll.passive="scheduleActiveHeadingUpdate" @wheel.passive="userInteracted = true" @pointerdown="userInteracted = true" @keydown="userInteracted = true">
      <DocumentHeader ref="headerComponent" :path="path" :group="group" :modified-at="modifiedAt" @select-language="switchLanguage" />
      <article class="document-article">
        <VolumeNavigator v-if="volumes !== null" :previous="volumeLink(volumes.previous)" :next="volumeLink(volumes.next)" />
        <p v-if="reloadNotice" class="reload-notice">{{ t("document.reloaded") }}</p>
        <p v-if="errorMessage" class="error-text">{{ errorMessage }}</p>
        <p v-else-if="rendered === null" class="muted">{{ t("document.loading") }}</p>
        <template v-if="rendered !== null && errorMessage === ''">
          <FrontMatterTable v-if="rendered.frontMatter !== null || rendered.frontMatterError !== null" :front-matter="rendered.frontMatter" :error="rendered.frontMatterError" />
          <MarkdownContent :html="rendered.html" :document-path="loadedPath" :terms="searchTerms" @rendered="onRendered" @settled="onSettled" @same-location="applyScroll({ kind: 'route' })" />
        </template>
      </article>
    </div>
    <OutlinePanel v-if="preferences.outlineOpen" class="document-outline" :headings="rendered?.headings ?? []" :active-slug="activeSlug" @select="goToHeading" />
  </div>
</template>

<script setup lang="ts">
// One document: loads and renders it, keeps the outline in step with scrolling, and opens it at a heading or line.
import { computed, nextTick, onBeforeUnmount, ref, useTemplateRef, watch, type ComponentPublicInstance } from "vue";
import { useI18n } from "vue-i18n";
import { isNavigationFailure, NavigationFailureType, useRoute, useRouter } from "vue-router";

import { parseSearchTerms } from "../../Shared/SearchTerms.ts";
import { ApiError, fetchDocument } from "../Api/DocumentApi.ts";
import DocumentHeader from "../Components/Document/DocumentHeader.vue";
import FrontMatterTable from "../Components/Document/FrontMatterTable.vue";
import MarkdownContent from "../Components/Document/MarkdownContent.vue";
import OutlinePanel from "../Components/Document/OutlinePanel.vue";
import VolumeNavigator, { type VolumeLink } from "../Components/Document/VolumeNavigator.vue";
import type { DocumentGroup, DocumentLanguage } from "../Documents/LanguageVariants.ts";
import { findAdjacentVolumes, volumePath } from "../Documents/RqVolumes.ts";
import { findBlockForLine, findHeadingElement, flashElement, scrollToElement } from "../Markdown/DomTools.ts";
import { renderMarkdown } from "../Markdown/MarkdownRenderer.ts";
import { documentRoute } from "../RouteLocations.ts";
import { documentGroups, findGroupOfPath, indexState } from "../State/DocumentIndex.ts";
import { lastDocumentChange } from "../State/LiveUpdates.ts";
import { preferences } from "../State/Preferences.ts";

defineOptions({ name: "DocumentPage" });

/** How to position the document after the next render: at the route's target, or back where the reader was. */
type ScrollPlan = { kind: "route" } | { kind: "restore"; top: number };

const { t } = useI18n();
const route = useRoute();
const router = useRouter();
const scrollElement = useTemplateRef<HTMLDivElement>("scrollElement");
const headerComponent = useTemplateRef<ComponentPublicInstance>("headerComponent");

const path = computed(() => {
  const segments = route.params.segments;
  return Array.isArray(segments) ? segments.join("/") : (segments ?? "");
});
const loadedPath = ref("");
const content = ref<string | null>(null);
const modifiedAt = ref(0);
const errorMessage = ref("");
const reloadNotice = ref(false);
const activeSlug = ref("");
const userInteracted = ref(false);

const group = computed(() => findGroupOfPath(path.value));
const volumes = computed(() => (group.value === undefined ? null : findAdjacentVolumes(documentGroups.value, group.value)));
const rendered = computed(() => (content.value === null ? null : renderMarkdown(content.value, loadedPath.value)));
const searchTerms = computed(() => (typeof route.query.q === "string" ? parseSearchTerms(route.query.q) : []));

let pendingScroll: ScrollPlan | null = null;
let lastScroll: ScrollPlan | null = null;
let contentRoot: HTMLElement | null = null;
let headingElements: HTMLElement[] = [];
let loadSerial = 0;
let noticeTimer: ReturnType<typeof setTimeout> | undefined;
let frameRequest = 0;

async function load(mode: "navigate" | "reload"): Promise<void> {
  const serial = ++loadSerial;
  const target = path.value;
  if (mode === "navigate") {
    errorMessage.value = "";
  }
  try {
    const document = await fetchDocument(target);
    if (serial !== loadSerial) {
      return;
    }
    modifiedAt.value = document.modifiedAt;
    if (mode === "reload" && document.content === content.value) {
      return;
    }
    pendingScroll = mode === "navigate" ? { kind: "route" } : { kind: "restore", top: scrollElement.value?.scrollTop ?? 0 };
    loadedPath.value = target;
    content.value = document.content;
    errorMessage.value = "";
  } catch (error) {
    if (serial !== loadSerial) {
      return;
    }
    content.value = null;
    modifiedAt.value = 0;
    errorMessage.value = error instanceof ApiError && error.status === 404 ? t("document.notFound", { path: target }) : t("document.loadError", { message: String(error) });
  }
}

function stickyOffset(): number {
  return ((headerComponent.value?.$el as HTMLElement | undefined)?.offsetHeight ?? 0) + 8;
}

function routeTarget(root: HTMLElement): { element: HTMLElement | null; flash: boolean } {
  const { h, hi, line } = route.query;
  if (typeof h === "string" && h !== "") {
    return { element: findHeadingElement(root, h), flash: true };
  }
  if (typeof hi === "string" && hi !== "") {
    return { element: headingElements[Number(hi)] ?? null, flash: false };
  }
  if (typeof line === "string" && line !== "") {
    return { element: findBlockForLine(root, Number(line)), flash: true };
  }
  return { element: null, flash: false };
}

function applyScroll(plan: ScrollPlan, flash = true): void {
  const container = scrollElement.value;
  if (container === null || contentRoot === null) {
    return;
  }
  lastScroll = plan;
  if (plan.kind === "restore") {
    container.scrollTop = plan.top;
  } else {
    const target = routeTarget(contentRoot);
    if (target.element === null) {
      container.scrollTop = 0;
    } else {
      scrollToElement(container, target.element, stickyOffset());
      if (flash && target.flash) {
        flashElement(target.element);
      }
    }
  }
  updateActiveHeading();
}

function onRendered(root: HTMLElement): void {
  contentRoot = root;
  headingElements = [...root.querySelectorAll<HTMLElement>("[data-heading]")];
  userInteracted.value = false;
  applyScroll(pendingScroll ?? { kind: "route" });
  pendingScroll = null;
}

function onSettled(): void {
  // Diagrams change element heights, so the position is applied again unless the reader has moved.
  if (!userInteracted.value && lastScroll !== null) {
    applyScroll(lastScroll, false);
  }
}

function updateActiveHeading(): void {
  const container = scrollElement.value;
  if (container === null) {
    return;
  }
  const limit = container.getBoundingClientRect().top + stickyOffset() + 24;
  let active = headingElements[0]?.dataset.heading ?? "";
  for (const element of headingElements) {
    if (element.getBoundingClientRect().top > limit) {
      break;
    }
    active = element.dataset.heading ?? active;
  }
  activeSlug.value = active;
}

function scheduleActiveHeadingUpdate(): void {
  cancelAnimationFrame(frameRequest);
  frameRequest = requestAnimationFrame(updateActiveHeading);
}

async function goToHeading(slug: string): Promise<void> {
  const failure = await router.replace(documentRoute(path.value, { h: slug }));
  if (isNavigationFailure(failure, NavigationFailureType.duplicated)) {
    applyScroll({ kind: "route" });
  }
}

function switchLanguage(language: DocumentLanguage): void {
  preferences.documentLanguage = language;
  const target = group.value?.variants[language];
  if (target === undefined || target === path.value) {
    return;
  }
  // Translations share their heading structure, so the reader lands on the same section by index.
  const index = headingElements.findIndex((element) => element.dataset.heading === activeSlug.value);
  void router.push(documentRoute(target, { hi: index > 0 ? index : undefined }));
}

function volumeLink(volume: DocumentGroup | null): VolumeLink | null {
  return volume === null ? null : { title: volume.title, to: documentRoute(volumePath(volume, path.value, preferences.documentLanguage)) };
}

/** Opens the previous (-1) or next (1) RQ volume, if there is one. */
function openVolume(offset: -1 | 1): void {
  const link = volumeLink((offset < 0 ? volumes.value?.previous : volumes.value?.next) ?? null);
  if (link !== null) {
    void router.push(link.to);
  }
}

function onWindowKeydown(event: KeyboardEvent): void {
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) {
    return;
  }
  const target = event.target;
  if (target instanceof HTMLElement && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))) {
    return;
  }
  if (volumes.value !== null) {
    event.preventDefault();
    openVolume(event.key === "ArrowLeft" ? -1 : 1);
  }
}

window.addEventListener("keydown", onWindowKeydown);

watch(path, () => void load("navigate"), { immediate: true });

watch(
  () => [route.query.h, route.query.hi, route.query.line],
  async () => {
    if (loadedPath.value === path.value) {
      await nextTick();
      applyScroll({ kind: "route" });
    }
  },
);

watch(lastDocumentChange, (change) => {
  if (change?.paths.includes(path.value)) {
    void load("reload");
    reloadNotice.value = true;
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => (reloadNotice.value = false), 3000);
  }
});

watch(
  [() => group.value?.title, () => indexState.rootName],
  ([title, rootName]) => {
    document.title = [title ?? path.value, rootName].filter(Boolean).join(" — ");
  },
  { immediate: true },
);

onBeforeUnmount(() => {
  window.removeEventListener("keydown", onWindowKeydown);
  clearTimeout(noticeTimer);
  cancelAnimationFrame(frameRequest);
});
</script>

<style scoped>
.document-page {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 270px;
  height: 100%;
}

.document-page.outline-hidden {
  grid-template-columns: minmax(0, 1fr);
}

.document-scroll {
  height: 100%;
  overflow: auto;
}

.document-article {
  max-width: 1000px;
  margin: 0 auto;
  padding: 24px 32px 96px;
}

.document-outline {
  height: 100%;
}

.reload-notice {
  margin: 0 0 16px;
  padding: 6px 12px;
  border-radius: 6px;
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 13px;
}

@media (width <= 1100px) {
  .document-page {
    grid-template-columns: minmax(0, 1fr);
  }

  .document-outline {
    display: none;
  }
}
</style>
