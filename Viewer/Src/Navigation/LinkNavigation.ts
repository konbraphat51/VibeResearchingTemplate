/** Decides what a link inside a document does: open another document, a heading, a folder, a raw file or an external page. */
import type { RouteLocationRaw } from "vue-router";

import { pickVariantPath } from "../Documents/LanguageVariants.ts";
import { rawFileUrl, resolveLink } from "../Markdown/LinkResolver.ts";
import { documentRoute } from "../RouteLocations.ts";
import { findFolderReadme, isDocumentFolder } from "../State/DocumentIndex.ts";
import { preferences } from "../State/Preferences.ts";

/** What following a link does. */
export type LinkAction =
  /** Navigate inside the viewer. */
  | { kind: "route"; route: RouteLocationRaw }
  /** Open in a new browser tab (external pages and non-Markdown repository files). */
  | { kind: "newTab"; href: string }
  /** Reveal a folder without a README in the sidebar. */
  | { kind: "revealFolder"; folder: string };

/**
 * Plans the action of a link written in a document.
 *
 * @param documentPath - Repository-relative path of the document containing the link.
 * @param href - The link target as written.
 */
export function planLinkAction(documentPath: string, href: string): LinkAction {
  const target = resolveLink(documentPath, href);
  if (target.kind === "external") {
    return { kind: "newTab", href: target.href };
  }
  if (target.kind === "anchor") {
    return { kind: "route", route: documentRoute(documentPath, { h: target.anchor }) };
  }
  if (target.path.toLowerCase().endsWith(".md")) {
    return { kind: "route", route: documentRoute(target.path, { h: target.anchor }) };
  }
  if (isDocumentFolder(target.path)) {
    const readme = findFolderReadme(target.path);
    return readme === undefined ? { kind: "revealFolder", folder: target.path } : { kind: "route", route: documentRoute(pickVariantPath(readme, preferences.documentLanguage)) };
  }
  return { kind: "newTab", href: rawFileUrl(target.path) };
}
