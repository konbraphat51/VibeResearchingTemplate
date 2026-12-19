/** Draws the `mermaid` code blocks of a rendered document; Mermaid itself is loaded only when a diagram exists. */
import type { Mermaid } from "mermaid";

let mermaidLoader: Promise<Mermaid> | null = null;
let diagramCounter = 0;

function loadMermaid(): Promise<Mermaid> {
  mermaidLoader ??= import("mermaid").then((module) => module.default);
  return mermaidLoader;
}

/**
 * Replaces every `.mermaid-block` under root with its diagram; safe to call again after a theme change.
 *
 * @param root - Rendered document.
 * @param theme - Colour theme of the page.
 * @param errorLabel - Text shown above the source when a diagram fails.
 */
export async function renderMermaidBlocks(root: HTMLElement, theme: "light" | "dark", errorLabel: string): Promise<void> {
  const blocks = [...root.querySelectorAll<HTMLElement>(".mermaid-block")];
  if (blocks.length === 0) {
    return;
  }
  const mermaid = await loadMermaid();
  mermaid.initialize({ startOnLoad: false, securityLevel: "strict", theme: theme === "dark" ? "dark" : "default" });
  for (const block of blocks) {
    // The source is kept on the element so that a theme change can redraw it.
    const source = block.dataset.source ?? block.querySelector(".mermaid-source")?.textContent ?? "";
    block.dataset.source = source;
    const id = `mermaid-diagram-${++diagramCounter}`;
    try {
      const { svg } = await mermaid.render(id, source);
      block.innerHTML = svg;
      block.classList.remove("mermaid-failed");
    } catch (error) {
      document.getElementById(`d${id}`)?.remove();
      const label = document.createElement("div");
      label.className = "mermaid-error";
      label.textContent = `${errorLabel}: ${String(error)}`;
      const pre = document.createElement("pre");
      pre.textContent = source;
      block.replaceChildren(label, pre);
      block.classList.add("mermaid-failed");
    }
  }
}

/** Switches a drawn diagram between fitting the page width and its natural size (scrollable). */
export function toggleDiagramSize(block: HTMLElement): void {
  const svg = block.querySelector<SVGSVGElement>("svg");
  if (svg === null) {
    return;
  }
  const natural = block.classList.toggle("natural-size");
  if (natural) {
    // Mermaid stores the natural width as the inline max-width.
    svg.dataset.fitMaxWidth = svg.style.maxWidth;
    svg.style.width = svg.style.maxWidth;
    svg.style.maxWidth = "none";
  } else {
    svg.style.maxWidth = svg.dataset.fitMaxWidth ?? "";
    svg.style.width = "";
  }
}
