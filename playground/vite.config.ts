import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));

// The playground resolves the package subpaths to SOURCE, not dist. This
// keeps react-markdown / unified / the remark plugin chain on ONE
// dependency tree — resolving through dist would fork unified into two
// instances and crash the markdown pipeline ("empty preset").
// For Cloudflare Builds, the build command chains the library build first:
//   pnpm --filter @hezhijie0327/zjdesign run build && vite build
const src = (p: string) => fileURLToPath(new URL(`../src/${p}`, import.meta.url));

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: [
      { find: "@hezhijie0327/zjdesign/brand", replacement: src("brand/index.ts") },
      { find: "@hezhijie0327/zjdesign/comments", replacement: src("comments/index.ts") },
      { find: "@hezhijie0327/zjdesign/chat", replacement: src("chat/index.ts") },
      { find: "@hezhijie0327/zjdesign/i18n", replacement: src("i18n/index.ts") },
      { find: "@hezhijie0327/zjdesign/paper", replacement: src("paper/index.ts") },
      { find: "@hezhijie0327/zjdesign/styles", replacement: src("styles/index.ts") },
      { find: "@hezhijie0327/zjdesign/hooks", replacement: src("hooks/index.ts") },
      { find: "@hezhijie0327/zjdesign/layout", replacement: src("layout/index.ts") },
      { find: "@hezhijie0327/zjdesign/media", replacement: src("media/index.ts") },
      { find: "@hezhijie0327/zjdesign/markdown/geo", replacement: src("markdown/geo") },
      { find: "@hezhijie0327/zjdesign/markdown", replacement: src("markdown/index.ts") },
      { find: "@hezhijie0327/zjdesign/editor", replacement: src("editor/index.ts") },
      { find: "@hezhijie0327/zjdesign/deck", replacement: src("deck/index.ts") },
      { find: "@hezhijie0327/zjdesign/crypto", replacement: src("crypto/index.ts") },
      { find: "@hezhijie0327/zjdesign/print", replacement: src("print/index.ts") },
      { find: "@hezhijie0327/zjdesign/keyboard", replacement: src("keyboard/index.ts") },
      { find: "@hezhijie0327/zjdesign/touchpad", replacement: src("touchpad/index.ts") },
      { find: "@hezhijie0327/zjdesign", replacement: src("index.ts") },
    ],
  },
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version),
  },
});
