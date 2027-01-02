import { defineConfig } from "tsdown";

// Multi-entry build (lobe-ui style): one ESM entry per public subpath, shared
// chunks extracted automatically; CSS ships verbatim under dist/tokens/.
export default defineConfig([
  {
    entry: [
      "src/index.ts",
      "src/ai/index.ts",
      "src/results/index.ts",
      "src/results/map/index.ts",
      "src/styles/index.ts",
      "src/hooks/index.ts",
      "src/i18n/index.ts",
      "src/chat/index.ts",
      "src/paper/index.ts",
      "src/brand/index.ts",
      "src/comments/index.ts",
      "src/comments/vite.ts",
      "src/markdown/index.ts",
      "src/editor/index.ts",
      "src/deck/index.ts",
      "src/layout/index.ts",
      "src/media/index.ts",
      "src/print/index.ts",
      "src/crypto/index.ts",
      "src/crypto/node.ts",
      "src/keyboard/index.ts",
      "src/touchpad/index.ts",
    ],
    outDir: "dist",
    format: "esm",
    dts: true,
    // emit .js / .d.ts (matches the package.json exports map)
    fixedExtension: true,
    clean: true,
    // peer deps stay external — the consumer provides react/lucide/tailwind;
    // the OPTIONAL peers (mermaid / three) stay external too — an app that
    // rides them installs them, the rest never pay the bytes
    deps: {
      neverBundle: [
        /^react(?:-dom)?(?:\/|$)/,
        /^lucide-react(?:\/|$)/,
        /^mermaid$/,
        /^three(?:\/|$)/,
        // OpenLayers is an optional peer: never bundle it into ./results chunks
        /^ol(?:\/|$)/,
        // Motion engine (anime.js) and icon geometry core stay external dependencies
        /^animejs(?:\/|$)/,
        /^morphicons(?:\/|$)/,
        /^@giscus\/react(?:\/|$)/,
        // ./comments/vite exports a Vite plugin type — keep "vite" external in JS and dts
        "vite",
      ],
    },
    copy: [
      // tsdown 0.23: `from` is a glob and copies flatten by default — a bare
      // directory `from` now nests the source folder UNDER `to` (dist/tokens/
      // tokens/...). Flat css lands flat in dist/tokens/; favicons keeps its
      // png/<app>/ structure (flatten: false).
      { from: "src/tokens/**", to: "dist/tokens" },
      { from: "src/comments/*.css", to: "dist/comments" },
      { from: "favicons/**", to: "dist/favicons", flatten: false },
    ],
  },
]);
