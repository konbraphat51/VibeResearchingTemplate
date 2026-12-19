/** Builds and filters the folder tree shown in the sidebar. */
import type { DocumentGroup } from "./LanguageVariants.ts";

/** One folder of the tree; the root has `path === ""`. */
export interface FolderNode {
  name: string;
  path: string;
  folders: FolderNode[];
  documents: DocumentGroup[];
  /** Number of documents in this folder and below. */
  documentCount: number;
}

/** File titles listed first in every folder, in this order. */
const LEADING_TITLES = ["README", "CLAUDE", "CLAUDE.base"];

/** Builds a sorted tree from document groups. */
export function buildFileTree(groups: DocumentGroup[]): FolderNode {
  const root: FolderNode = { name: "", path: "", folders: [], documents: [], documentCount: 0 };
  for (const group of groups) {
    let folder = root;
    folder.documentCount += 1;
    for (const name of group.folder === "" ? [] : group.folder.split("/")) {
      const path = folder.path === "" ? name : `${folder.path}/${name}`;
      let child = folder.folders.find((candidate) => candidate.name === name);
      if (child === undefined) {
        child = { name, path, folders: [], documents: [], documentCount: 0 };
        folder.folders.push(child);
      }
      child.documentCount += 1;
      folder = child;
    }
    folder.documents.push(group);
  }
  sortTree(root);
  return root;
}

function sortTree(folder: FolderNode): void {
  // Dot folders (.claude) go last: they hold tool configuration rather than research documents.
  folder.folders.sort((a, b) => Number(a.name.startsWith(".")) - Number(b.name.startsWith(".")) || a.name.localeCompare(b.name));
  folder.documents.sort((a, b) => leadingRank(a.title) - leadingRank(b.title) || a.title.localeCompare(b.title));
  folder.folders.forEach(sortTree);
}

function leadingRank(title: string): number {
  const index = LEADING_TITLES.indexOf(title);
  return index < 0 ? LEADING_TITLES.length : index;
}

/** Keeps groups whose path contains every whitespace-separated term of the filter, case-insensitively. */
export function filterGroups(groups: DocumentGroup[], filterText: string): DocumentGroup[] {
  const terms = filterText
    .toLowerCase()
    .split(/\s+/)
    .filter((term) => term.length > 0);
  if (terms.length === 0) {
    return groups;
  }
  return groups.filter((group) => {
    const haystack = [group.key, ...Object.values(group.variants)].join(" ").toLowerCase();
    return terms.every((term) => haystack.includes(term));
  });
}

/** Returns every ancestor folder path of a file or folder path, outermost first, e.g. `a`, `a/b`. */
export function ancestorFolders(path: string): string[] {
  const parts = path.split("/").slice(0, -1);
  return parts.map((_, index) => parts.slice(0, index + 1).join("/"));
}
