// Vite config: the Vue app plus the document API over the repository root (the parent folder, or VIEWER_ROOT).
import path from "node:path";
import { fileURLToPath } from "node:url";

import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vitest/config";

import { createDocumentApiPlugin } from "./Server/DocumentApiPlugin.ts";

const viewerFolder = path.dirname(fileURLToPath(import.meta.url));
const repositoryRoot = path.resolve(process.env.VIEWER_ROOT ?? path.join(viewerFolder, ".."));

export default defineConfig({
  // The document API watches the whole repository, so it stays off under Vitest.
  plugins: process.env.VITEST ? [vue()] : [vue(), createDocumentApiPlugin(repositoryRoot)],
  // vue-i18n build flags: Composition API only, no devtools in production.
  define: { __VUE_I18N_FULL_INSTALL__: true, __VUE_I18N_LEGACY_API__: false, __INTLIFY_PROD_DEVTOOLS__: false },
  server: { host: "127.0.0.1", port: 5180 },
  preview: { host: "127.0.0.1", port: 5180 },
  test: { include: ["Tests/**/*Test.ts"], environment: "node" },
});
