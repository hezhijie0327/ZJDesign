// Node/Vite-only entry (`@hezhijie0327/zjdesign/comments/vite`): serves and emits
// the package-owned giscus theme stylesheets so every host serves the exact
// bytes shipped by ZJDesign instead of keeping its own `public/` copies.
// NEVER re-export this file from `src/comments/index.ts` (browser graph).
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import type { Plugin } from "vite";

export const GISCUS_THEME_FILES = ["giscus-light.css", "giscus-dark.css", "giscus-black.css"] as const;

const HERE = dirname(fileURLToPath(import.meta.url));

function themeSource(fileName: string): string {
  // Resolves to src/comments/giscus-*.css from source and to
  // dist/comments/giscus-*.css in the published package (tsdown copy step).
  // String path via fileURLToPath also avoids bundler new URL(..., import.meta.url) rewrites.
  return readFileSync(join(HERE, fileName), "utf8");
}

/** Vite plugin for `GiscusComments` self-hosted themes (`/giscus-light.css`,
 *  `/giscus-dark.css`, `/giscus-black.css` — the default `themeFor` URLs):
 *  - dev: middleware serves all three CSS files straight from the package with
 *    `Access-Control-Allow-Origin: *` (the cross-origin `https://giscus.app`
 *    iframe loads them via `<link crossorigin="anonymous">`);
 *  - build: emits all three files at the client `outDir` root (SSR passes skipped).
 *
 *  Production hosts on Cloudflare Workers Static Assets must serve `ACAO` on
 *  those three paths (six lines in `public/_headers`, same as ZJBlog). */
export function giscusThemeAssets(): Plugin {
  let isSsrBuild = false;

  return {
    name: "zjdesign-giscus-theme-assets",
    configResolved(config) {
      isSsrBuild = Boolean(config.build.ssr);
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const pathname = (req.url ?? "").split("?")[0] ?? "";
        const fileName = pathname.startsWith("/") ? pathname.slice(1) : "";
        if (!(GISCUS_THEME_FILES as readonly string[]).includes(fileName)) {
          next();
          return;
        }
        res.setHeader("Access-Control-Allow-Origin", "*");
        if (req.method === "OPTIONS") {
          res.statusCode = 204;
          res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
          res.setHeader("Access-Control-Allow-Headers", "*");
          res.end();
          return;
        }
        if (req.method !== "GET" && req.method !== "HEAD") {
          next();
          return;
        }
        res.statusCode = 200;
        res.setHeader("Content-Type", "text/css; charset=utf-8");
        res.setHeader("Cache-Control", "no-cache");
        res.end(req.method === "HEAD" ? undefined : themeSource(fileName));
      });
    },
    buildStart() {
      if (isSsrBuild) return;
      for (const fileName of GISCUS_THEME_FILES) {
        this.emitFile({ type: "asset", fileName, source: themeSource(fileName) });
      }
    },
  };
}
