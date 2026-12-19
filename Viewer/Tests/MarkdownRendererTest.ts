// Tests of Markdown rendering: line markers, heading slugs, front matter, fences, tables, tasks and images.
import { describe, expect, it } from "vitest";

import { renderMarkdown, splitFrontMatter } from "../Src/Markdown/MarkdownRenderer.ts";

describe("splitFrontMatter", () => {
  it("parses YAML and counts removed lines", () => {
    const split = splitFrontMatter("---\nname: rq-reviewer\ntools: Read, Grep\n---\n\nBody");
    expect(split.frontMatter).toEqual({ name: "rq-reviewer", tools: "Read, Grep" });
    expect(split.lineOffset).toBe(4);
    expect(split.body).toBe("\nBody");
  });

  it("leaves documents without front matter alone", () => {
    expect(splitFrontMatter("# Title\n---\n").frontMatter).toBeNull();
  });

  it("reports invalid YAML without failing", () => {
    const split = splitFrontMatter("---\na: [\n---\nBody");
    expect(split.frontMatter).toBeNull();
    expect(split.frontMatterError).not.toBeNull();
    expect(split.body).toBe("Body");
  });
});

describe("renderMarkdown", () => {
  it("gives GitHub-compatible, de-duplicated heading slugs with source lines", () => {
    const rendered = renderMarkdown("# Title\n\n## Python package `Src/ResearchKit`\n\n## Title\n", "README.md");
    expect(rendered.headings).toEqual([
      { level: 1, text: "Title", slug: "title", line: 1 },
      { level: 2, text: "Python package Src/ResearchKit", slug: "python-package-srcresearchkit", line: 3 },
      { level: 2, text: "Title", slug: "title-1", line: 5 },
    ]);
    expect(rendered.html).toContain('<h1 data-line="1" data-heading="title">');
  });

  it("slugs Japanese headings like GitHub", () => {
    expect(renderMarkdown("## リポジトリ の構成", "A.md").headings[0]?.slug).toBe("リポジトリ-の構成");
  });

  it("shifts line markers past front matter", () => {
    const rendered = renderMarkdown("---\nname: x\n---\n# Heading\n", "A.md");
    expect(rendered.headings[0]?.line).toBe(4);
    expect(rendered.frontMatter).toEqual({ name: "x" });
  });

  it("renders mermaid fences as placeholders and highlights code", () => {
    const html = renderMarkdown("```mermaid\nflowchart LR\n  A --> B\n```\n\n```python:sample.py\ndef f(): pass\n```\n", "A.md").html;
    expect(html).toContain('<pre class="mermaid-source">flowchart LR\n  A --&gt; B\n</pre>');
    expect(html).toContain('<span class="code-label">python:sample.py</span>');
    expect(html).toContain('<span class="hljs-keyword">def</span>');
  });

  it("wraps tables and renders task lists", () => {
    const html = renderMarkdown("| a |\n| - |\n| 1 |\n\n- [x] done\n- [ ] open\n", "A.md").html;
    expect(html).toContain('<div class="table-wrapper"><table data-line="1">');
    expect(html).toContain('<input type="checkbox" disabled checked> done');
    expect(html).toContain('<input type="checkbox" disabled> open');
    expect(html).toContain('class="task-list-item"');
  });

  it("serves relative images through the raw API", () => {
    const html = renderMarkdown("![fig](../Figures/a%20b.png) ![x](https://e.com/x.png)", "Docs/A.md").html;
    expect(html).toContain('src="/api/raw?path=Figures%2Fa%20b.png"');
    expect(html).toContain('src="https://e.com/x.png"');
  });
});
