/** Shared, reactive index of every document, refreshed on load and on live file changes. */
import { computed, reactive, shallowRef } from "vue";

import type { DocumentEntry } from "../../Shared/ApiTypes.ts";
import { fetchDocumentIndex } from "../Api/DocumentApi.ts";
import { buildFileTree } from "../Documents/FileTree.ts";
import { groupDocuments, type DocumentGroup } from "../Documents/LanguageVariants.ts";

/** Loading state of the index. */
export const indexState = reactive({ rootName: "", loading: false, error: "", loaded: false });

/** Every document file, sorted by path. */
export const documentEntries = shallowRef<DocumentEntry[]>([]);

/** Documents grouped into English/Japanese pairs. */
export const documentGroups = computed<DocumentGroup[]>(() => groupDocuments(documentEntries.value));

/** Folder tree of all groups. */
export const documentTree = computed(() => buildFileTree(documentGroups.value));

const groupsByPath = computed(() => {
  const map = new Map<string, DocumentGroup>();
  for (const group of documentGroups.value) {
    for (const path of Object.values(group.variants)) {
      map.set(path, group);
    }
  }
  return map;
});

const folderPaths = computed(() => {
  const folders = new Set<string>([""]);
  for (const group of documentGroups.value) {
    const parts = group.folder === "" ? [] : group.folder.split("/");
    parts.forEach((_, index) => folders.add(parts.slice(0, index + 1).join("/")));
  }
  return folders;
});

/** Returns the group containing a document file, if indexed. */
export function findGroupOfPath(path: string): DocumentGroup | undefined {
  return groupsByPath.value.get(path);
}

/** Returns true when the path is a folder that contains documents. */
export function isDocumentFolder(path: string): boolean {
  return folderPaths.value.has(path);
}

/** Returns the README group directly inside a folder, if any. */
export function findFolderReadme(folder: string): DocumentGroup | undefined {
  return documentGroups.value.find((group) => group.folder === folder && group.title.toUpperCase() === "README");
}

/** Reloads the index from the server. */
export async function refreshDocumentIndex(): Promise<void> {
  indexState.loading = true;
  try {
    const response = await fetchDocumentIndex();
    indexState.rootName = response.rootName;
    documentEntries.value = response.documents;
    indexState.error = "";
  } catch (error) {
    indexState.error = String(error);
  } finally {
    indexState.loading = false;
    indexState.loaded = true;
  }
}
