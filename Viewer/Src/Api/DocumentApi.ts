/** Typed client of the viewer's `/api/*` endpoints. */
import type { DocumentContentResponse, DocumentIndexResponse, SearchResponse } from "../../Shared/ApiTypes.ts";

/** Error carrying the HTTP status of a failed API call. */
export class ApiError extends Error {
  /** @param status - HTTP status code. */
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
  }
}

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) {
    const body = (await response.json().catch(() => ({}))) as { error?: string };
    throw new ApiError(body.error ?? response.statusText, response.status);
  }
  return (await response.json()) as T;
}

/** Fetches the list of every Markdown document. */
export function fetchDocumentIndex(): Promise<DocumentIndexResponse> {
  return fetchJson("/api/documents");
}

/** Fetches the text of one document by repository-relative path. */
export function fetchDocument(path: string): Promise<DocumentContentResponse> {
  return fetchJson(`/api/document?path=${encodeURIComponent(path)}`);
}

/** Runs a full-text search over every document. */
export function fetchSearch(query: string): Promise<SearchResponse> {
  return fetchJson(`/api/search?q=${encodeURIComponent(query)}`);
}
