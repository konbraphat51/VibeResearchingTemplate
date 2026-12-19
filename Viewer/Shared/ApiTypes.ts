/** Types and constants shared by the viewer's API server plugin and its frontend. */

/** One Markdown document of the repository, as listed by the server. */
export interface DocumentEntry {
  /** Repository-relative path with forward slashes, e.g. `Docs/Architecture.md`. */
  path: string;
  /** Last modification time in epoch milliseconds. */
  modifiedAt: number;
  /** File size in bytes. */
  size: number;
}

/** Response of `GET /api/documents`. */
export interface DocumentIndexResponse {
  /** Folder name of the repository root, shown as the viewer title. */
  rootName: string;
  documents: DocumentEntry[];
}

/** Response of `GET /api/document?path=`. */
export interface DocumentContentResponse {
  path: string;
  content: string;
  modifiedAt: number;
}

/** One matching line of a full-text search. */
export interface SearchHit {
  path: string;
  /** 1-based line number. */
  line: number;
  /** The matching line, trimmed. */
  text: string;
}

/** Response of `GET /api/search?q=`. */
export interface SearchResponse {
  query: string;
  hits: SearchHit[];
  /** True when the hit limit cut the result short. */
  truncated: boolean;
}

/** Vite custom HMR event sent when Markdown files are added, changed or removed. */
export const DOCUMENTS_CHANGED_EVENT = "research-viewer:documents-changed";

/** Payload of {@link DOCUMENTS_CHANGED_EVENT}. */
export interface DocumentsChangedPayload {
  /** Repository-relative paths that changed. */
  paths: string[];
}
