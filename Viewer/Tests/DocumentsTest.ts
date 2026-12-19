// Tests of language pairing, the sidebar tree and link resolution.
import { describe, expect, it } from "vitest";

import type { DocumentEntry } from "../Shared/ApiTypes.ts";
import { ancestorFolders, buildFileTree, filterGroups } from "../Src/Documents/FileTree.ts";
import { groupDocuments, isBilingual, pickVariantPath } from "../Src/Documents/LanguageVariants.ts";
import { resolveLink, resolveRelativePath } from "../Src/Markdown/LinkResolver.ts";

function entry(path: string, modifiedAt = 1): DocumentEntry {
  return { path, modifiedAt, size: 10 };
}

describe("groupDocuments", () => {
  const groups = groupDocuments([entry("Docs/Architecture.ja.md", 5), entry("Docs/Architecture.md", 3), entry("Docs/Only.ja.md"), entry("README.md")]);

  it("pairs X.md with X.ja.md under the English key", () => {
    const architecture = groups.find((group) => group.key === "Docs/Architecture.md");
    expect(architecture?.variants).toEqual({ en: "Docs/Architecture.md", ja: "Docs/Architecture.ja.md" });
    expect(architecture?.modifiedAt).toBe(5);
    expect(architecture?.title).toBe("Architecture");
    expect(architecture && isBilingual(architecture)).toBe(true);
  });

  it("falls back to the existing variant", () => {
    const only = groups.find((group) => group.key === "Docs/Only.md");
    expect(only && pickVariantPath(only, "en")).toBe("Docs/Only.ja.md");
    const readme = groups.find((group) => group.key === "README.md");
    expect(readme && pickVariantPath(readme, "ja")).toBe("README.md");
    expect(readme?.folder).toBe("");
  });
});

describe("buildFileTree", () => {
  const groups = groupDocuments([entry("Zeta.md"), entry("README.md"), entry(".claude/agents/A.md"), entry("Docs/B.md"), entry("Docs/Sub/C.md")]);
  const tree = buildFileTree(groups);

  it("puts README first, dot folders last and counts documents", () => {
    expect(tree.documents.map((group) => group.title)).toEqual(["README", "Zeta"]);
    expect(tree.folders.map((folder) => folder.name)).toEqual(["Docs", ".claude"]);
    expect(tree.documentCount).toBe(5);
    expect(tree.folders[0]?.documentCount).toBe(2);
    expect(tree.folders[0]?.folders[0]?.path).toBe("Docs/Sub");
  });

  it("filters by every term of the path", () => {
    expect(filterGroups(groups, "docs c.md").map((group) => group.key)).toEqual(["Docs/Sub/C.md"]);
    expect(filterGroups(groups, "  ")).toHaveLength(5);
  });

  it("lists ancestor folders", () => {
    expect(ancestorFolders("a/b/c.md")).toEqual(["a", "a/b"]);
    expect(ancestorFolders("c.md")).toEqual([]);
  });
});

describe("resolveLink", () => {
  it("resolves relative, parent and root paths", () => {
    expect(resolveRelativePath("Templates/Paper/README.md", "../RqEntry.md")).toBe("Templates/RqEntry.md");
    expect(resolveRelativePath("Templates/README.md", "./Paper/README.md")).toBe("Templates/Paper/README.md");
    expect(resolveRelativePath("Docs/A.md", "/README.md")).toBe("README.md");
    expect(resolveRelativePath("README.md", "Src/")).toBe("Src");
  });

  it("classifies external, anchor and repository links", () => {
    expect(resolveLink("README.md", "https://example.com/x")).toEqual({ kind: "external", href: "https://example.com/x" });
    expect(resolveLink("README.md", "mailto:a@b.c").kind).toBe("external");
    expect(resolveLink("README.md", "#self-containment")).toEqual({ kind: "anchor", anchor: "self-containment" });
    expect(resolveLink("CLAUDE.md", "Templates/README.md#labels")).toEqual({ kind: "repository", path: "Templates/README.md", anchor: "labels" });
    expect(resolveLink("Docs/A.md", "My%20Notes.md")).toEqual({ kind: "repository", path: "Docs/My Notes.md", anchor: "" });
  });
});
