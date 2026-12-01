import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));

// The playground consumes the library by name like every consumer, but
// resolves the subpaths straight to the SOURCE (not dist): a Cloudflare
// Builds run is a single `vite build` with no prior library compile, and the
// showcase always demos the current source. __APP_VERSION__ still reflects
// the package version.
const src = (p: string) => fileURLToPath(new URL(`../src/${p}`, import.meta.url));

export default defineConfig({
  build: { sourcemap: true },
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: [
      { find: "@hezhijie0327/zjdesign/brand", replacement: src("brand/index.ts") },
      { find: "@hezhijie0327/zjdesign/paper", replacement: src("paper/index.ts") },
      { find: "@hezhijie0327/zjdesign/styles", replacement: src("styles/index.ts") },
      { find: "@hezhijie0327/zjdesign/hooks", replacement: src("hooks/index.ts") },
      { find: "@hezhijie0327/zjdesign/layout", replacement: src("layout/index.ts") },
      { find: "@hezhijie0327/zjdesign/media", replacement: src("media/index.ts") },
      { find: "@hezhijie0327/zjdesign/markdown", replacement: src("markdown/index.ts") },
      { find: "@hezhijie0327/zjdesign", replacement: src("index.ts") },
    ],
  },
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version),
  },
});
