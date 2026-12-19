/** Lists the Markdown documents of the repository, honouring .gitignore when git is available. */
import { execFile } from "node:child_process";
import { readdir, stat } from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";

import type { DocumentEntry } from "../Shared/ApiTypes.ts";
import { resolveRepositoryPath, toRepositoryPath } from "./PathGuard.ts";

const runFile = promisify(execFile);

/** Folders skipped by the fallback walk when git is unavailable. */
const WALK_SKIPPED = new Set([".git", "node_modules", ".venv", "Data", "dist", ".mypy_cache", ".pytest_cache", ".ruff_cache"]);

/** Returns true when a repository-relative path names a Markdown file. */
export function isMarkdownPath(relativePath: string): boolean {
  return relativePath.toLowerCase().endsWith(".md");
}

/**
 * Lists tracked and untracked-but-not-ignored Markdown files with their size and modification time.
 *
 * @param root - Absolute repository root.
 */
export async function listDocuments(root: string): Promise<DocumentEntry[]> {
  const paths = (await listWithGit(root)) ?? (await listByWalking(root, root));
  const entries = await Promise.all(paths.filter(isMarkdownPath).map((relativePath) => describe(root, relativePath)));
  return entries.filter((entry): entry is DocumentEntry => entry !== null).sort((a, b) => a.path.localeCompare(b.path));
}

async function listWithGit(root: string): Promise<string[] | null> {
  try {
    const { stdout } = await runFile("git", ["-c", "core.quotepath=off", "ls-files", "--cached", "--others", "--exclude-standard", "-z", "--", "*.md", "*.MD"], { cwd: root, maxBuffer: 64 * 1024 * 1024 });
    return [...new Set(stdout.split("\0").filter((line) => line.length > 0))];
  } catch {
    return null;
  }
}

async function listByWalking(root: string, folder: string): Promise<string[]> {
  const found: string[] = [];
  for (const entry of await readdir(folder, { withFileTypes: true })) {
    const absolute = path.join(folder, entry.name);
    if (entry.isDirectory() && !WALK_SKIPPED.has(entry.name)) {
      found.push(...(await listByWalking(root, absolute)));
    } else if (entry.isFile()) {
      found.push(toRepositoryPath(root, absolute));
    }
  }
  return found;
}

async function describe(root: string, relativePath: string): Promise<DocumentEntry | null> {
  const absolute = resolveRepositoryPath(root, relativePath);
  if (absolute === null) {
    return null;
  }
  try {
    const info = await stat(absolute);
    return info.isFile() ? { path: relativePath, modifiedAt: info.mtimeMs, size: info.size } : null;
  } catch {
    // Listed by git but deleted from the working tree.
    return null;
  }
}
