/** Pairs English `X.md` and Japanese `X.ja.md` documents into one group with language variants. */
import type { DocumentEntry } from "../../Shared/ApiTypes.ts";

/** Language of a document variant: `X.md` is English (primary), `X.ja.md` Japanese. */
export type DocumentLanguage = "en" | "ja";

/** One logical document: a single file, or an English/Japanese pair. */
export interface DocumentGroup {
  /** Path of the English (primary) file name, also used for pairs that lack it, e.g. `Docs/Architecture.md`. */
  key: string;
  /** Folder path without trailing slash; `""` for the repository root. */
  folder: string;
  /** File name without `.md` / `.ja.md`, e.g. `Architecture`. */
  title: string;
  /** Existing files per language. */
  variants: Partial<Record<DocumentLanguage, string>>;
  /** Latest modification time of the variants (epoch ms). */
  modifiedAt: number;
}

const JAPANESE_SUFFIX = ".ja.md";

/** Returns the language a file name marks: `.ja.md` is Japanese, anything else English. */
export function languageOfPath(path: string): DocumentLanguage {
  return path.toLowerCase().endsWith(JAPANESE_SUFFIX) ? "ja" : "en";
}

/** Returns the group key of a path: the English file name of the pair. */
export function groupKeyOfPath(path: string): string {
  return languageOfPath(path) === "ja" ? `${path.slice(0, -JAPANESE_SUFFIX.length)}.md` : path;
}

/** Groups document entries by language pair, keeping the input order of first appearance. */
export function groupDocuments(entries: DocumentEntry[]): DocumentGroup[] {
  const groups = new Map<string, DocumentGroup>();
  for (const entry of entries) {
    const key = groupKeyOfPath(entry.path);
    const slash = key.lastIndexOf("/");
    const group = groups.get(key) ?? { key, folder: slash < 0 ? "" : key.slice(0, slash), title: key.slice(slash + 1).replace(/\.md$/i, ""), variants: {}, modifiedAt: 0 };
    group.variants[languageOfPath(entry.path)] = entry.path;
    group.modifiedAt = Math.max(group.modifiedAt, entry.modifiedAt);
    groups.set(key, group);
  }
  return [...groups.values()];
}

/** Returns true when the group has both an English and a Japanese file. */
export function isBilingual(group: DocumentGroup): boolean {
  return group.variants.en !== undefined && group.variants.ja !== undefined;
}

/** Returns the path of the preferred language variant, or the only existing one. */
export function pickVariantPath(group: DocumentGroup, preferred: DocumentLanguage): string {
  return group.variants[preferred] ?? group.variants.en ?? group.variants.ja ?? group.key;
}
