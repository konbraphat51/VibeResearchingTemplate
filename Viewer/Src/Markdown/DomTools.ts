/** DOM helpers for rendered documents: locating headings and source lines, scrolling, and marking search terms. */

/** Returns the rendered heading with the given anchor slug. */
export function findHeadingElement(root: HTMLElement, slug: string): HTMLElement | null {
  return root.querySelector<HTMLElement>(`[data-heading="${CSS.escape(slug)}"]`);
}

/** Returns the innermost rendered block whose source starts at or before the given 1-based line. */
export function findBlockForLine(root: HTMLElement, line: number): HTMLElement | null {
  let best: HTMLElement | null = null;
  let bestLine = -1;
  for (const element of root.querySelectorAll<HTMLElement>("[data-line]")) {
    const start = Number(element.dataset.line);
    // Later elements in document order are nested or following blocks, so ">=" keeps the innermost.
    if (start <= line && start >= bestLine) {
      best = element;
      bestLine = start;
    }
  }
  return best;
}

/** Scrolls a container so that the element sits near its top. */
export function scrollToElement(container: HTMLElement, element: HTMLElement, offset = 12): void {
  const top = element.getBoundingClientRect().top - container.getBoundingClientRect().top + container.scrollTop - offset;
  container.scrollTo({ top: Math.max(top, 0) });
}

/** Briefly highlights an element to show where navigation landed. */
export function flashElement(element: HTMLElement): void {
  element.classList.remove("flash");
  void element.offsetWidth;
  element.classList.add("flash");
}

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Wraps every case-insensitive occurrence of the terms in `<mark class="search-mark">`.
 *
 * @returns The number of marks added.
 */
export function markTerms(root: HTMLElement, terms: string[]): number {
  const usable = terms.filter((term) => term.length > 0);
  if (usable.length === 0) {
    return 0;
  }
  const pattern = new RegExp(usable.map(escapeRegExp).join("|"), "gi");
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: (node) => (node.parentElement?.closest(".mermaid-block, mark, button") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
  });
  const textNodes: Text[] = [];
  while (walker.nextNode()) {
    textNodes.push(walker.currentNode as Text);
  }
  let count = 0;
  for (const node of textNodes) {
    const text = node.data;
    const matches = [...text.matchAll(pattern)];
    if (matches.length === 0) {
      continue;
    }
    const fragment = document.createDocumentFragment();
    let position = 0;
    for (const match of matches) {
      fragment.append(text.slice(position, match.index));
      const mark = document.createElement("mark");
      mark.className = "search-mark";
      mark.textContent = match[0];
      fragment.append(mark);
      position = match.index + match[0].length;
      count += 1;
    }
    fragment.append(text.slice(position));
    node.replaceWith(fragment);
  }
  return count;
}
