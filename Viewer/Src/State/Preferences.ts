/** User preferences of the viewer (theme, languages, panel and folder state), persisted in localStorage. */
import { computed, reactive, ref, watch } from "vue";

import type { DocumentLanguage } from "../Documents/LanguageVariants.ts";

/** Colour theme choice; `system` follows the operating system. */
export type ThemeChoice = "system" | "light" | "dark";

/** Language of the viewer's own interface text. */
export type UiLocale = "en" | "ja";

/** Every persisted preference. */
export interface Preferences {
  theme: ThemeChoice;
  uiLocale: UiLocale;
  /** Preferred variant when a document exists as both `X.md` and `X.ja.md`. */
  documentLanguage: DocumentLanguage;
  /** Folder paths open in the sidebar tree. */
  expandedFolders: string[];
  sidebarOpen: boolean;
  outlineOpen: boolean;
  /** Group keys (English file path) of pinned documents, in pin order. */
  pinnedDocuments: string[];
}

const STORAGE_KEY = "research-viewer:preferences";

const DEFAULTS: Preferences = {
  theme: "system",
  uiLocale: "en",
  documentLanguage: "en",
  expandedFolders: ["Docs", "ResearchNotes"],
  sidebarOpen: true,
  outlineOpen: true,
  pinnedDocuments: [],
};

function loadPreferences(): Preferences {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}") as Partial<Preferences>;
    return { ...DEFAULTS, ...stored };
  } catch {
    return { ...DEFAULTS };
  }
}

/** The single reactive preferences object; changes are saved automatically. */
export const preferences = reactive<Preferences>(loadPreferences());

watch(preferences, (value) => localStorage.setItem(STORAGE_KEY, JSON.stringify(value)), { deep: true });

const systemPrefersDark = ref(window.matchMedia("(prefers-color-scheme: dark)").matches);
window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (event) => {
  systemPrefersDark.value = event.matches;
});

/** The theme actually shown, after resolving `system`. */
export const resolvedTheme = computed<"light" | "dark">(() => (preferences.theme === "system" ? (systemPrefersDark.value ? "dark" : "light") : preferences.theme));

watch(
  resolvedTheme,
  (theme) => {
    document.documentElement.dataset.theme = theme;
  },
  { immediate: true },
);

/** Opens the given folders in the sidebar tree, keeping those already open. */
export function expandFolders(paths: string[]): void {
  const missing = paths.filter((path) => !preferences.expandedFolders.includes(path));
  if (missing.length > 0) {
    preferences.expandedFolders.push(...missing);
  }
}

/** Opens or closes one folder of the sidebar tree. */
export function toggleFolder(path: string): void {
  const index = preferences.expandedFolders.indexOf(path);
  if (index < 0) {
    preferences.expandedFolders.push(path);
  } else {
    preferences.expandedFolders.splice(index, 1);
  }
}
