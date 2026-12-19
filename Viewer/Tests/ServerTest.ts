// Tests of the server-side path guard, document listing and search.
import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { listDocuments } from "../Server/DocumentLister.ts";
import { searchDocuments } from "../Server/DocumentSearcher.ts";
import { resolveRepositoryPath } from "../Server/PathGuard.ts";
import { parseSearchTerms } from "../Shared/SearchTerms.ts";

describe("resolveRepositoryPath", () => {
  const root = path.resolve("/repo");

  it("accepts paths inside the root", () => {
    expect(resolveRepositoryPath(root, "Docs/Architecture.md")).toBe(path.join(root, "Docs", "Architecture.md"));
  });

  it("refuses traversal, absolute paths and the root itself", () => {
    expect(resolveRepositoryPath(root, "../secret.md")).toBeNull();
    expect(resolveRepositoryPath(root, "Docs/../../secret.md")).toBeNull();
    expect(resolveRepositoryPath(root, path.resolve("/other/file.md"))).toBeNull();
    expect(resolveRepositoryPath(root, "")).toBeNull();
    expect(resolveRepositoryPath(root, ".")).toBeNull();
  });

  it("refuses secrets and blocked folders but allows .env.example", () => {
    expect(resolveRepositoryPath(root, ".env")).toBeNull();
    expect(resolveRepositoryPath(root, "Sub/.env.local")).toBeNull();
    expect(resolveRepositoryPath(root, ".git/config")).toBeNull();
    expect(resolveRepositoryPath(root, "Viewer/node_modules/x/README.md")).toBeNull();
    expect(resolveRepositoryPath(root, ".env.example")).toBe(path.join(root, ".env.example"));
  });
});

describe("searchDocuments", () => {
  const texts: Record<string, string> = {
    "A.md": "# Title\nThe slot lock\nnothing here\nSLOT and Lock again",
    "B.md": "slot only\n",
  };
  const read = (relativePath: string): Promise<string> => Promise.resolve(texts[relativePath] ?? "");

  it("parses quoted phrases as one term", () => {
    expect(parseSearchTerms('Slot "paper theme"  x')).toEqual(["slot", "paper theme", "x"]);
  });

  it("returns lines containing every term, case-insensitively, in order", async () => {
    const result = await searchDocuments(["A.md", "B.md"], "lock slot", read);
    expect(result.hits).toEqual([
      { path: "A.md", line: 2, text: "The slot lock" },
      { path: "A.md", line: 4, text: "SLOT and Lock again" },
    ]);
    expect(result.truncated).toBe(false);
  });

  it("stops at the limit and reports truncation", async () => {
    const result = await searchDocuments(["A.md", "B.md"], "slot", read, 2);
    expect(result.hits).toHaveLength(2);
    expect(result.truncated).toBe(true);
  });

  it("returns nothing for an empty query", async () => {
    expect((await searchDocuments(["A.md"], "   ", read)).hits).toEqual([]);
  });
});

describe("listDocuments", () => {
  let root = "";

  beforeAll(async () => {
    // A folder outside any git repository exercises the fallback walk.
    root = await mkdtemp(path.join(os.tmpdir(), "viewer-test-"));
    await mkdir(path.join(root, "Docs"));
    await mkdir(path.join(root, "node_modules", "pkg"), { recursive: true });
    await writeFile(path.join(root, "README.md"), "# Root");
    await writeFile(path.join(root, "Docs", "Guide.ja.md"), "# ガイド");
    await writeFile(path.join(root, "Docs", "Code.py"), "print()");
    await writeFile(path.join(root, "node_modules", "pkg", "README.md"), "# Ignored");
  });

  afterAll(async () => {
    await rm(root, { recursive: true, force: true });
  });

  it("lists Markdown files only and skips dependency folders", async () => {
    const documents = await listDocuments(root);
    expect(documents.map((entry) => entry.path)).toEqual(["Docs/Guide.ja.md", "README.md"]);
    expect(documents[0]?.size).toBeGreaterThan(0);
  });
});
