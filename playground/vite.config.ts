import { fileURLToPath } from "node:url";
import { giscusThemeAssets } from "@hezhijie0327/zjdesign/comments/vite";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { agentDocsPlugin } from "./agent-docs/plugin.ts";

// The playground resolves the package subpaths to SOURCE, not dist. This
// keeps react-markdown / unified / the remark plugin chain on ONE
// dependency tree — resolving through dist would fork unified into two
// instances and crash the markdown pipeline ("empty preset").
// For Cloudflare Builds, the build command chains the library build first:
//   pnpm --filter @hezhijie0327/zjdesign run build && vite build
const src = (p: string) => fileURLToPath(new URL(`../src/${p}`, import.meta.url));

export default defineConfig({
  plugins: [react(), tailwindcss(), giscusThemeAssets(), agentDocsPlugin()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              // Keep TipTap/ProseMirror, its input wrappers and CommandPalette in
              // lazy chunks instead of colocating them with shared controls/icons
              // (Popover, ArrowUpRight) that the landing shell imports statically.
              name: "tiptap",
              test: /src[\\/]editor[\\/]|[\\/]SearchBox[\\/]|[\\/]InlineEdit[\\/]|src[\\/]matter[\\/]CommandPalette[\\/]|node_modules[\\/](?:@tiptap|prosemirror|tiptap-markdown)/,
              includeDependenciesRecursively: false,
              priority: 20,
            },
          ],
        },
      },
    },
  },
  resolve: {
    alias: [
      { find: "@hezhijie0327/zjdesign/brand", replacement: src("brand/index.ts") },
      // Note: giscusThemeAssets() imported in this config resolves via package
      // exports to dist/comments/vite.mjs (Node-side), so library `pnpm build`
      // must run before `vite build` (already chained in playground/package.json).
      { find: "@hezhijie0327/zjdesign/comments", replacement: src("comments/index.ts") },
      { find: "@hezhijie0327/zjdesign/chat", replacement: src("chat/index.ts") },
      { find: "@hezhijie0327/zjdesign/i18n", replacement: src("i18n/index.ts") },
      { find: "@hezhijie0327/zjdesign/paper", replacement: src("paper/index.ts") },
      { find: "@hezhijie0327/zjdesign/styles", replacement: src("styles/index.ts") },
      { find: "@hezhijie0327/zjdesign/hooks", replacement: src("hooks/index.ts") },
      { find: "@hezhijie0327/zjdesign/layout", replacement: src("layout/index.ts") },
      { find: "@hezhijie0327/zjdesign/media", replacement: src("media/index.ts") },
      { find: "@hezhijie0327/zjdesign/markdown", replacement: src("markdown/index.ts") },
      { find: "@hezhijie0327/zjdesign/editor", replacement: src("editor/index.ts") },
      { find: "@hezhijie0327/zjdesign/deck", replacement: src("deck/index.ts") },
      { find: "@hezhijie0327/zjdesign/crypto", replacement: src("crypto/index.ts") },
      { find: "@hezhijie0327/zjdesign/print", replacement: src("print/index.ts") },
      { find: "@hezhijie0327/zjdesign/keyboard", replacement: src("keyboard/index.ts") },
      { find: "@hezhijie0327/zjdesign/touchpad", replacement: src("touchpad/index.ts") },
      // the ai/results subpaths must map BEFORE the bare package entry:
      // a string find is a prefix match, so "zjdesign/ai" would otherwise
      // resolve to src/index.ts + "/ai" and fail to load
      { find: "@hezhijie0327/zjdesign/results/map", replacement: src("results/map/index.ts") },
      { find: "@hezhijie0327/zjdesign/results", replacement: src("results/index.ts") },
      { find: "@hezhijie0327/zjdesign/ai", replacement: src("ai/index.ts") },
      { find: "@hezhijie0327/zjdesign", replacement: src("index.ts") },
    ],
  },
});
