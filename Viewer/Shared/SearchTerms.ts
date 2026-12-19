/** Parsing of full-text search queries, shared by the server search and the client's term highlighting. */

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
