/** Builds route locations of the viewer's pages; kept apart from the router so components can import it without cycles. */
import type { LocationQueryRaw, RouteLocationRaw } from "vue-router";

/** Query of a document route: heading slug `h`, heading index `hi`, source line `line`, search terms `q`. */
export interface DocumentQuery {
  h?: string;
  hi?: number;
  line?: number;
  q?: string;
}

/** Returns the route of a document, with an optional position to open at. */
export function documentRoute(path: string, query: DocumentQuery = {}): RouteLocationRaw {
  const cleanQuery: LocationQueryRaw = {};
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined && value !== "") {
      cleanQuery[key] = String(value);
    }
  }
  return { name: "document", params: { segments: path.split("/") }, query: cleanQuery };
}

/** Returns the route of the search page. */
export function searchRoute(query: string): RouteLocationRaw {
  return { name: "search", query: { q: query } };
}
