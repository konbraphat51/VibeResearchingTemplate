/** Watches the repository for Markdown changes and reports them in debounced batches. */
import { watch, type FSWatcher } from "node:fs";

import { isMarkdownPath } from "./DocumentLister.ts";

/** Path segments whose changes are ignored. */
const IGNORED_SEGMENTS = new Set([".git", "node_modules", ".venv"]);

/**
 * Starts a recursive watcher; returns a function that stops it.
 *
 * @param root - Absolute repository root.
 * @param onChange - Receives the repository-relative paths that changed since the last batch.
 * @param delayMs - Quiet time before a batch is reported.
 */
export function watchDocuments(root: string, onChange: (paths: string[]) => void, delayMs = 200): () => void {
  const pending = new Set<string>();
  let timer: ReturnType<typeof setTimeout> | undefined;
  let watcher: FSWatcher;
  try {
    watcher = watch(root, { recursive: true }, (_event, fileName) => {
      if (fileName === null) {
        return;
      }
      const relativePath = fileName.toString().split("\\").join("/");
      if (!isMarkdownPath(relativePath) || relativePath.split("/").some((segment) => IGNORED_SEGMENTS.has(segment))) {
        return;
      }
      pending.add(relativePath);
      clearTimeout(timer);
      timer = setTimeout(() => {
        const paths = [...pending];
        pending.clear();
        onChange(paths);
      }, delayMs);
    });
  } catch (error) {
    // Recursive watching is unsupported on some platforms; the viewer still works without live updates.
    console.warn("[viewer] live updates disabled:", error);
    return () => undefined;
  }
  return () => {
    clearTimeout(timer);
    watcher.close();
  };
}
