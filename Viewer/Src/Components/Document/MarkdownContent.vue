<template>
  <div ref="rootElement" class="markdown-body" @click="onClick" />
</template>

<script setup lang="ts">
// Inserts sanitized document HTML and wires it up: in-viewer links, code copy buttons, search marks and diagrams (click to zoom).
import DOMPurify from "dompurify";
import { onMounted, useTemplateRef, watch } from "vue";
import { useI18n } from "vue-i18n";
import { isNavigationFailure, NavigationFailureType, useRouter } from "vue-router";

import { markTerms } from "../../Markdown/DomTools.ts";
import { renderMermaidBlocks, toggleDiagramSize } from "../../Markdown/MermaidRenderer.ts";
import { planLinkAction } from "../../Navigation/LinkNavigation.ts";
import { documentGroups } from "../../State/DocumentIndex.ts";
import { resolvedTheme } from "../../State/Preferences.ts";
import { revealFolder } from "../../State/SidebarFocus.ts";

defineOptions({ name: "MarkdownContent" });

const props = defineProps<{
  /** Rendered, unsanitized HTML. */
  html: string;
  /** Repository-relative path of the document, for resolving links. */
  documentPath: string;
  /** Search terms to mark in the text. */
  terms: string[];
}>();

const emit = defineEmits<{
  /** The HTML is in the page (diagrams may still be drawing). */
  rendered: [root: HTMLElement];
  /** Diagrams have been drawn, so element positions are final. */
  settled: [root: HTMLElement];
  /** A link pointed at the location already shown. */
  sameLocation: [];
}>();

const { t, locale } = useI18n();
const router = useRouter();
const rootElement = useTemplateRef<HTMLDivElement>("rootElement");
let renderSerial = 0;

function render(): void {
  const root = rootElement.value;
  if (root === null) {
    return;
  }
  root.innerHTML = DOMPurify.sanitize(props.html);
  prepareLinks(root);
  labelCopyButtons(root);
  markTerms(root, props.terms);
  emit("rendered", root);
  const serial = ++renderSerial;
  void renderMermaidBlocks(root, resolvedTheme.value, t("document.mermaidError")).then(() => {
    if (serial === renderSerial) {
      emit("settled", root);
    }
  });
}

function prepareLinks(root: HTMLElement): void {
  for (const anchor of root.querySelectorAll<HTMLAnchorElement>("a[href]")) {
    // The written target is kept so that links can be re-planned when the index changes.
    anchor.dataset.href ??= anchor.getAttribute("href") ?? "";
    const action = planLinkAction(props.documentPath, anchor.dataset.href);
    anchor.removeAttribute("target");
    if (action.kind === "route") {
      anchor.href = router.resolve(action.route).href;
    } else if (action.kind === "newTab") {
      anchor.href = action.href;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
    } else {
      anchor.href = "#";
    }
  }
}

function labelCopyButtons(root: HTMLElement): void {
  root.querySelectorAll<HTMLButtonElement>("[data-copy-code]").forEach((button) => (button.textContent = t("document.copyCode")));
}

async function onClick(event: MouseEvent): Promise<void> {
  const target = event.target as HTMLElement;
  const copyButton = target.closest<HTMLButtonElement>("[data-copy-code]");
  if (copyButton !== null) {
    await navigator.clipboard.writeText(copyButton.parentElement?.querySelector("pre")?.textContent ?? "");
    copyButton.textContent = t("document.copied");
    setTimeout(() => (copyButton.textContent = t("document.copyCode")), 1500);
    return;
  }
  const diagram = target.closest<HTMLElement>(".mermaid-block:not(.mermaid-failed)");
  if (diagram !== null) {
    toggleDiagramSize(diagram);
    return;
  }
  const anchor = target.closest<HTMLAnchorElement>("a[data-href]");
  if (anchor === null || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
    return;
  }
  const action = planLinkAction(props.documentPath, anchor.dataset.href ?? "");
  if (action.kind === "route") {
    event.preventDefault();
    const failure = await router.push(action.route);
    if (isNavigationFailure(failure, NavigationFailureType.duplicated)) {
      emit("sameLocation");
    }
  } else if (action.kind === "revealFolder") {
    event.preventDefault();
    revealFolder(action.folder);
  }
}

onMounted(render);
watch(() => [props.html, props.documentPath, props.terms.join("\n")], render, { flush: "post" });
watch(documentGroups, () => rootElement.value && prepareLinks(rootElement.value));
watch(locale, () => rootElement.value && labelCopyButtons(rootElement.value));
watch(resolvedTheme, (theme) => rootElement.value && renderMermaidBlocks(rootElement.value, theme, t("document.mermaidError")));
</script>

<style scoped>
.markdown-body {
  min-height: 40vh;
}
</style>
