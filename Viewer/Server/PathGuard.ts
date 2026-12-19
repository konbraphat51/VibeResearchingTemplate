/** Maps request paths to files inside the repository root and refuses anything outside it or secret. */
import path from "node:path";

/** Folder names whose files are never served. */
const BLOCKED_SEGMENTS = new Set([".git", "node_modules", ".venv"]);

/** `.env` and `.env.local` style files; `.env.example` is allowed below. */
const SECRET_FILE = /^\.env(\..+)?$/;

/**
 * Resolves a repository-relative path to an absolute path, or returns null when it is unsafe.
 *
 * @param root - Absolute repository root.
 * @param relativePath - Path from a request, with either slash style.
 */
export function resolveRepositoryPath(root: string, relativePath: string): string | null {
  if (relativePath.length === 0 || relativePath.includes("\0")) {
    return null;
  }
  const absolute = path.resolve(root, relativePath);
  const fromRoot = path.relative(root, absolute);
  if (fromRoot.length === 0 || fromRoot.startsWith("..") || path.isAbsolute(fromRoot)) {
    return null;
  }
  const segments = fromRoot.split(path.sep);
  if (segments.some((segment) => BLOCKED_SEGMENTS.has(segment))) {
    return null;
  }
  const fileName = segments[segments.length - 1] ?? "";
  if (SECRET_FILE.test(fileName) && fileName !== ".env.example") {
    return null;
  }
  return absolute;
}

/**
 * Converts an absolute path inside the root to the repository-relative form used by the API.
 *
 * @param root - Absolute repository root.
 * @param absolutePath - Absolute path inside the root.
 */
export function toRepositoryPath(root: string, absolutePath: string): string {
  return path.relative(root, absolutePath).split(path.sep).join("/");
}
