/** Full-text, line-based search over the repository's Markdown documents. */
import type { SearchHit, SearchResponse } from "../Shared/ApiTypes.ts";

/** Reads the text of one repository-relative document. */
export type DocumentReader = (relativePath: string) => Promise<string>;

/** Splits a query into lower-case terms; quoted parts stay one term. */
export function parseSearchTerms(query: string): string[] {
  const terms: string[] = [];
  for (const match of query.matchAll(/"([^"]+)"|(\S+)/g)) {
    const term = (match[1] ?? match[2] ?? "").trim().toLowerCase();
    if (term.length > 0) {
      terms.push(term);
    }
  }
  return terms;
}

/**
 * Finds lines that contain every term of the query, case-insensitively, in document order.
 *
 * @param paths - Documents to search, in the order hits should appear.
 * @param query - Raw query; whitespace separates terms, double quotes group a phrase.
 * @param readDocument - Reads a document's text.
 * @param limit - Maximum number of hits returned.
 */
export async function searchDocuments(paths: string[], query: string, readDocument: DocumentReader, limit = 500): Promise<SearchResponse> {
  const terms = parseSearchTerms(query);
  const hits: SearchHit[] = [];
  if (terms.length === 0) {
    return { query, hits, truncated: false };
  }
  for (const relativePath of paths) {
    const lines = (await readDocument(relativePath)).split(/\r?\n/);
    for (const [index, line] of lines.entries()) {
      const lower = line.toLowerCase();
      if (terms.every((term) => lower.includes(term))) {
        if (hits.length >= limit) {
          return { query, hits, truncated: true };
        }
        hits.push({ path: relativePath, line: index + 1, text: line.trim() });
      }
    }
  }
  return { query, hits, truncated: false };
}
