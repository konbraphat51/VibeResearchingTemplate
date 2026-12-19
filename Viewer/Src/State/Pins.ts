/** Pinned documents: the reader's shortlist for quick jumps, stored by group key in the preferences. */
import { groupKeyOfPath } from "../Documents/LanguageVariants.ts";
import { preferences } from "./Preferences.ts";

/** How many pinned documents the Alt+number shortcuts reach. */
export const PIN_SHORTCUT_COUNT = 9;

/** Returns true when the document (any language variant) is pinned. */
export function isPinned(path: string): boolean {
  return preferences.pinnedDocuments.includes(groupKeyOfPath(path));
}

/** Pins the document, or unpins it when already pinned. */
export function togglePin(path: string): void {
  const key = groupKeyOfPath(path);
  const index = preferences.pinnedDocuments.indexOf(key);
  if (index < 0) {
    preferences.pinnedDocuments.push(key);
  } else {
    preferences.pinnedDocuments.splice(index, 1);
  }
}
