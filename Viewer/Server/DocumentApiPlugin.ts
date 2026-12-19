/** Vite plugin that serves the repository's documents to the viewer under `/api/*` and pushes live updates. */
import { readFile, stat } from "node:fs/promises";
import type { IncomingMessage, ServerResponse } from "node:http";
import path from "node:path";

import type { Connect, Plugin, PreviewServer, ViteDevServer } from "vite";

import { DOCUMENTS_CHANGED_EVENT, type DocumentContentResponse, type DocumentEntry, type DocumentIndexResponse, type DocumentsChangedPayload } from "../Shared/ApiTypes.ts";
import { isMarkdownPath, listDocuments } from "./DocumentLister.ts";
import { searchDocuments } from "./DocumentSearcher.ts";
import { watchDocuments } from "./DocumentWatcher.ts";
import { resolveRepositoryPath } from "./PathGuard.ts";

/** Content types of files served raw (images and plain text linked from documents). */
const RAW_CONTENT_TYPES: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".pdf": "application/pdf",
  ".md": "text/plain; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".py": "text/plain; charset=utf-8",
  ".ts": "text/plain; charset=utf-8",
  ".vue": "text/plain; charset=utf-8",
  ".json": "text/plain; charset=utf-8",
  ".toml": "text/plain; charset=utf-8",
  ".yaml": "text/plain; charset=utf-8",
  ".yml": "text/plain; charset=utf-8",
  ".csv": "text/plain; charset=utf-8",
  ".ipynb": "text/plain; charset=utf-8",
  ".example": "text/plain; charset=utf-8",
};

/** Serves the document index, document text, search and raw files of one repository root. */
export class DocumentApi {
  private index: Promise<DocumentEntry[]> | null = null;
  private readonly textCache = new Map<string, { modifiedAt: number; text: string }>();

  /** @param root - Absolute repository root. */
  constructor(private readonly root: string) {}

  /** Drops cached listings and texts of the given paths after a file change. */
  invalidate(paths: string[]): void {
    this.index = null;
    for (const changed of paths) {
      this.textCache.delete(changed);
    }
  }

  /** Connect middleware handling every `/api/*` request; other requests pass through. */
  readonly middleware: Connect.NextHandleFunction = (request, response, next) => {
    const url = new URL(request.url ?? "/", "http://localhost");
    if (!url.pathname.startsWith("/api/")) {
      next();
      return;
    }
    this.route(url, request, response).catch((error: unknown) => {
      sendJson(response, 500, { error: String(error) });
    });
  };

  private async route(url: URL, _request: IncomingMessage, response: ServerResponse): Promise<void> {
    const parameter = (name: string): string => url.searchParams.get(name) ?? "";
    switch (url.pathname) {
      case "/api/documents":
        return this.sendIndex(response);
      case "/api/document":
        return this.sendDocument(response, parameter("path"));
      case "/api/search":
        return this.sendSearch(response, parameter("q"));
      case "/api/raw":
        return this.sendRaw(response, parameter("path"));
      default:
        sendJson(response, 404, { error: "Unknown endpoint" });
    }
  }

  private listIndex(): Promise<DocumentEntry[]> {
    this.index ??= listDocuments(this.root);
    return this.index;
  }

  private async sendIndex(response: ServerResponse): Promise<void> {
    const body: DocumentIndexResponse = { rootName: path.basename(this.root), documents: await this.listIndex() };
    sendJson(response, 200, body);
  }

  private async sendDocument(response: ServerResponse, relativePath: string): Promise<void> {
    const absolute = resolveRepositoryPath(this.root, relativePath);
    if (absolute === null || !isMarkdownPath(relativePath)) {
      sendJson(response, 403, { error: "Path not allowed" });
      return;
    }
    try {
      const info = await stat(absolute);
      const body: DocumentContentResponse = { path: relativePath, content: await this.readText(relativePath), modifiedAt: info.mtimeMs };
      sendJson(response, 200, body);
    } catch {
      sendJson(response, 404, { error: "Document not found" });
    }
  }

  private async sendSearch(response: ServerResponse, query: string): Promise<void> {
    const paths = (await this.listIndex()).map((entry) => entry.path);
    sendJson(response, 200, await searchDocuments(paths, query, (relativePath) => this.readText(relativePath).catch(() => "")));
  }

  private async sendRaw(response: ServerResponse, relativePath: string): Promise<void> {
    const absolute = resolveRepositoryPath(this.root, relativePath);
    const contentType = RAW_CONTENT_TYPES[path.extname(relativePath).toLowerCase()];
    if (absolute === null || contentType === undefined) {
      sendJson(response, 403, { error: "File type not served" });
      return;
    }
    try {
      const bytes = await readFile(absolute);
      response.writeHead(200, { "Content-Type": contentType, "Cache-Control": "no-cache" });
      response.end(bytes);
    } catch {
      sendJson(response, 404, { error: "File not found" });
    }
  }

  private async readText(relativePath: string): Promise<string> {
    const absolute = resolveRepositoryPath(this.root, relativePath);
    if (absolute === null) {
      throw new Error(`Path not allowed: ${relativePath}`);
    }
    const modifiedAt = (await stat(absolute)).mtimeMs;
    const cached = this.textCache.get(relativePath);
    if (cached !== undefined && cached.modifiedAt === modifiedAt) {
      return cached.text;
    }
    const text = await readFile(absolute, "utf-8");
    this.textCache.set(relativePath, { modifiedAt, text });
    return text;
  }
}

function sendJson(response: ServerResponse, status: number, body: unknown): void {
  response.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-cache" });
  response.end(JSON.stringify(body));
}

/**
 * Creates the plugin.
 *
 * @param root - Absolute repository root whose documents are served.
 */
export function createDocumentApiPlugin(root: string): Plugin {
  const api = new DocumentApi(root);
  return {
    name: "research-viewer-document-api",
    configureServer(server: ViteDevServer) {
      server.middlewares.use(api.middleware);
      const stop = watchDocuments(root, (paths) => {
        api.invalidate(paths);
        const payload: DocumentsChangedPayload = { paths };
        server.ws.send({ type: "custom", event: DOCUMENTS_CHANGED_EVENT, data: payload });
      });
      server.httpServer?.once("close", stop);
    },
    configurePreviewServer(server: PreviewServer) {
      server.middlewares.use(api.middleware);
      const stop = watchDocuments(root, (paths) => api.invalidate(paths));
      server.httpServer.once("close", stop);
    },
  };
}
