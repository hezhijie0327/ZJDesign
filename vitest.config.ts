import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

// Mirror playground/vite.config.ts: package subpath imports in tests MUST
// resolve to current ./src source (never stale dist/ via package.json exports).
const src = (p: string) => fileURLToPath(new URL(`./src/${p}`, import.meta.url));

const subpathAliases: Array<[string, string]> = [
  ["crypto/node", "crypto/node.ts"],
  ["results/map", "results/map/index.ts"],
  ["brand", "brand/index.ts"],
  ["comments", "comments/index.ts"],
  ["chat", "chat/index.ts"],
  ["i18n", "i18n/index.ts"],
  ["paper", "paper/index.ts"],
  ["styles", "styles/index.ts"],
  ["hooks", "hooks/index.ts"],
  ["layout", "layout/index.ts"],
  ["media", "media/index.ts"],
  ["markdown", "markdown/index.ts"],
  ["editor", "editor/index.ts"],
  ["deck", "deck/index.ts"],
  ["crypto", "crypto/index.ts"],
  ["print", "print/index.ts"],
  ["keyboard", "keyboard/index.ts"],
  ["touchpad", "touchpad/index.ts"],
  ["results", "results/index.ts"],
  ["ai", "ai/index.ts"],
];

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      { find: /^@hezhijie0327\/zjdesign\/tokens\/([^/]+\.css)$/, replacement: src("tokens/$1") },
      { find: /^@hezhijie0327\/zjdesign\/tokens$/, replacement: src("tokens/index.css") },
      { find: /^@hezhijie0327\/zjdesign\/comments\/([^/]+\.css)$/, replacement: src("comments/$1") },
      ...subpathAliases.map(([sub, rel]) => ({
        find: new RegExp(`^@hezhijie0327/zjdesign/${sub}$`),
        replacement: src(rel),
      })),
      { find: /^@hezhijie0327\/zjdesign$/, replacement: src("index.ts") },
    ],
  },
  test: {
    environment: "jsdom",
    include: ["tests/**/*.test.{ts,tsx}"],
    setupFiles: ["tests/setup.ts"],
    globals: true,
    // The registry-inventory tests import every demo barrel; on Windows file
    // systems they routinely need 6-8s, over the 5s default. 15s still catches
    // real hangs without punishing slow machines.
    testTimeout: 15_000,
    // 183 isolate workers starve the real-tsc harness spawns of CPU (they
    // blow past their 60s budgets under full-suite load). Cap the pool.
    maxWorkers: process.env.CI ? 4 : 8,
  },
});
