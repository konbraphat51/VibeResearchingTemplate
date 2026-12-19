/** Renders a Markdown document to HTML with source-line markers, heading anchors, front matter and resolved images. */
import GithubSlugger from "github-slugger";
import MarkdownIt, { type Token } from "markdown-it";
import { parse as parseYaml } from "yaml";

import { escapeHtml, highlightCode } from "./CodeHighlighter.ts";
import { rawFileUrl, resolveLink } from "./LinkResolver.ts";

/** One heading of a document, for the outline and in-page anchors. */
export interface HeadingInfo {
  /** 1 to 6. */
  level: number;
  text: string;
  /** GitHub-compatible anchor, e.g. `self-containment`. */
  slug: string;
  /** 1-based source line. */
  line: number;
}

/** Result of rendering one document. */
export interface RenderedDocument {
  /** Unsanitized HTML; sanitize before inserting into the page. */
  html: string;
  headings: HeadingInfo[];
  /** Parsed YAML front matter, or null when the document has none. */
  frontMatter: Record<string, unknown> | null;
  /** Parse error of the front matter, if any. */
  frontMatterError: string | null;
}

/** Front matter separated from the Markdown body. */
export interface FrontMatterSplit {
  frontMatter: Record<string, unknown> | null;
  frontMatterError: string | null;
  body: string;
  /** Number of source lines removed before the body. */
  lineOffset: number;
}

const FRONT_MATTER = /^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/;
const TASK_MARKER = /^\[([ xX])\]\s+/;
const LINE_MARKED_TYPES = new Set(["fence", "code_block", "hr"]);

/** Separates a leading `---` YAML block from the Markdown body. */
export function splitFrontMatter(source: string): FrontMatterSplit {
  const match = FRONT_MATTER.exec(source);
  if (match === null) {
    return { frontMatter: null, frontMatterError: null, body: source, lineOffset: 0 };
  }
  const lineOffset = match[0].split("\n").length - (match[0].endsWith("\n") ? 1 : 0);
  const body = source.slice(match[0].length);
  try {
    const parsed: unknown = parseYaml(match[1] ?? "");
    const frontMatter = typeof parsed === "object" && parsed !== null && !Array.isArray(parsed) ? (parsed as Record<string, unknown>) : null;
    return { frontMatter, frontMatterError: null, body, lineOffset };
  } catch (error) {
    return { frontMatter: null, frontMatterError: String(error), body, lineOffset };
  }
}

function createParser(): InstanceType<typeof MarkdownIt> {
  const parser = new MarkdownIt({ html: true, linkify: true, typographer: false });
  const renderToken = parser.renderer.renderToken.bind(parser.renderer);
  parser.renderer.rules.fence = (tokens, index) => renderFence(tokens[index] as Token);
  parser.renderer.rules.table_open = (tokens, index, options) => `<div class="table-wrapper">${renderToken(tokens, index, options)}`;
  parser.renderer.rules.table_close = (tokens, index, options) => `${renderToken(tokens, index, options)}</div>`;
  return parser;
}

function renderFence(token: Token): string {
  const info = token.info.trim();
  const language = (info.split(/[\s:{]/)[0] ?? "").toLowerCase();
  const line = escapeHtml(String(token.attrGet("data-line") ?? ""));
  if (language === "mermaid") {
    return `<div class="mermaid-block" data-line="${line}"><pre class="mermaid-source">${escapeHtml(token.content)}</pre></div>`;
  }
  const label = info === "" ? "" : `<span class="code-label">${escapeHtml(info)}</span>`;
  return `<div class="code-block" data-line="${line}">${label}<button type="button" class="code-copy" data-copy-code>Copy</button><pre><code class="hljs">${highlightCode(token.content, language)}</code></pre></div>`;
}

const parser = createParser();

/**
 * Renders a document.
 *
 * @param source - Markdown text, possibly with YAML front matter.
 * @param documentPath - Repository-relative path, used to resolve relative image sources.
 */
export function renderMarkdown(source: string, documentPath: string): RenderedDocument {
  const split = splitFrontMatter(source);
  const tokens = parser.parse(split.body, {});
  const headings = annotateTokens(tokens, documentPath, split.lineOffset);
  return { html: parser.renderer.render(tokens, parser.options, {}), headings, frontMatter: split.frontMatter, frontMatterError: split.frontMatterError };
}

function annotateTokens(tokens: Token[], documentPath: string, lineOffset: number): HeadingInfo[] {
  const slugger = new GithubSlugger();
  const headings: HeadingInfo[] = [];
  tokens.forEach((token, index) => {
    const line = token.map === null ? null : token.map[0] + 1 + lineOffset;
    if (line !== null && (token.nesting === 1 || LINE_MARKED_TYPES.has(token.type))) {
      token.attrSet("data-line", String(line));
    }
    if (token.type === "heading_open") {
      const text = plainText(tokens[index + 1]?.children ?? []);
      const slug = slugger.slug(text);
      token.attrSet("data-heading", slug);
      headings.push({ level: Number(token.tag.slice(1)), text, slug, line: line ?? 0 });
    }
    if (token.type === "inline") {
      markTaskItem(tokens, index);
      resolveImages(token.children ?? [], documentPath);
    }
  });
  return headings;
}

function plainText(children: Token[]): string {
  return children
    .map((child) => (child.type === "text" || child.type === "code_inline" ? child.content : child.type === "softbreak" ? " " : child.type === "image" ? plainText(child.children ?? []) : ""))
    .join("")
    .trim();
}

function markTaskItem(tokens: Token[], inlineIndex: number): void {
  const first = tokens[inlineIndex]?.children?.[0];
  const marker = first?.type === "text" ? TASK_MARKER.exec(first.content) : null;
  const listItem = tokens[inlineIndex - 2];
  if (first === undefined || marker === null || tokens[inlineIndex - 1]?.type !== "paragraph_open" || listItem?.type !== "list_item_open") {
    return;
  }
  // The leading text token becomes raw HTML: a checkbox followed by the escaped remainder.
  first.type = "html_inline";
  first.content = `<input type="checkbox" disabled${marker[1] === " " ? "" : " checked"}> ${escapeHtml(first.content.slice(marker[0].length))}`;
  listItem.attrJoin("class", "task-list-item");
}

function resolveImages(children: Token[], documentPath: string): void {
  for (const child of children) {
    const source = child.type === "image" ? String(child.attrGet("src") ?? "") : "";
    const target = source === "" || source.startsWith("data:") ? null : resolveLink(documentPath, source);
    if (target?.kind === "repository") {
      child.attrSet("src", rawFileUrl(target.path));
    }
  }
}
