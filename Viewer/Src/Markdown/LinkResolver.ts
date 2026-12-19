/** Resolves links and image sources written in a document relative to that document's location. */

/** Where a link in a document points. */
export type LinkTarget =
  /** A URL with a scheme (https:, mailto:) or protocol-relative. */
  | { kind: "external"; href: string }
  /** A heading of the same document. */
  | { kind: "anchor"; anchor: string }
  /** A file or folder of the repository; `path` is repository-relative, `""` for the root. */
  | { kind: "repository"; path: string; anchor: string };

const SCHEME = /^([a-z][a-z0-9+.-]*:|\/\/)/i;

/** Returns true when a link carries its own scheme and leaves the repository. */
export function isExternalHref(href: string): boolean {
  return SCHEME.test(href);
}

/**
 * Resolves a path written in a document to a repository-relative path.
 *
 * @param documentPath - Repository-relative path of the document containing the link.
 * @param relative - The written path; a leading `/` means the repository root.
 */
export function resolveRelativePath(documentPath: string, relative: string): string {
  const base = relative.startsWith("/") ? [] : documentPath.split("/").slice(0, -1);
  const parts = [...base];
  for (const part of relative.split(/[\\/]/)) {
    if (part === "" || part === ".") {
      continue;
    }
    if (part === "..") {
      parts.pop();
    } else {
      parts.push(part);
    }
  }
  return parts.join("/");
}

/**
 * Classifies a link of a document.
 *
 * @param documentPath - Repository-relative path of the document containing the link.
 * @param href - The link target as written.
 */
export function resolveLink(documentPath: string, href: string): LinkTarget {
  const trimmed = href.trim();
  if (isExternalHref(trimmed)) {
    return { kind: "external", href: trimmed };
  }
  const hashIndex = trimmed.indexOf("#");
  const pathPart = hashIndex < 0 ? trimmed : trimmed.slice(0, hashIndex);
  const anchor = hashIndex < 0 ? "" : safeDecode(trimmed.slice(hashIndex + 1));
  const withoutQuery = pathPart.split("?")[0] ?? "";
  if (withoutQuery === "") {
    return { kind: "anchor", anchor };
  }
  return { kind: "repository", path: resolveRelativePath(documentPath, safeDecode(withoutQuery)), anchor };
}

function safeDecode(text: string): string {
  try {
    return decodeURIComponent(text);
  } catch {
    return text;
  }
}

/** Returns the API URL serving a repository file as raw bytes. */
export function rawFileUrl(path: string): string {
  return `/api/raw?path=${encodeURIComponent(path)}`;
}
