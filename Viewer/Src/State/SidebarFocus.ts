/** Lets any page reveal a folder in the sidebar tree (open the sidebar, expand the folder, scroll to it). */
import { ref } from "vue";

import { ancestorFolders } from "../Documents/FileTree.ts";
import { expandFolders, preferences } from "./Preferences.ts";

/** The folder most recently revealed, with a counter so that revealing it again re-triggers watchers. */
export const focusedFolder = ref<{ path: string; serial: number }>({ path: "", serial: 0 });

/** Opens the sidebar and expands and scrolls to a folder. */
export function revealFolder(path: string): void {
  preferences.sidebarOpen = true;
  // Ancestors of a child path include the folder itself.
  expandFolders(ancestorFolders(`${path}/child`));
  focusedFolder.value = { path, serial: focusedFolder.value.serial + 1 };
}
