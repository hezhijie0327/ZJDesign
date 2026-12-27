// Vite plugin serving and emitting ZJDesign agent docs (/llms.txt, /skills.md,
// /skills/<group>/<demo>.md guides and verbatim repo SKILL.md files).
// Modeled on giscusThemeAssets(): dev middleware for GET/HEAD/OPTIONS and
// buildStart emitFile into client outDir so static files precede SPA fallback.
// Node-only: never import from browser runtime code.

import fs from "node:fs";
import path from "node:path";
import type { Plugin, ViteDevServer } from "vite";
import { loadOptionalCuratedDocs } from "./curated.ts";
import { findRepoRoot, generateAgentDocs, parseDemoRegistry } from "./generate.ts";
import type { CuratedRouteDocData, GenerateAgentDocsOptions, GeneratedAgentFile } from "./types.ts";

export interface AgentDocsPluginOptions {
  /** Explicit repo root override (defaults to walking up from Vite root / cwd). */
  repoRoot?: string;
  /** Optional absolute origin for links (defaults to root-relative links). */
  origin?: string;
  /** Explicit pure-data curated module paths (defaults to auto-discovery of existing files). */
  curatedPaths?: readonly string[];
  /** Optional category overrides for grouping. */
  categories?: GenerateAgentDocsOptions["categories"];
}

function isAgentDocPath(fileName: string): boolean {
  return (
    fileName === "llms.txt" || fileName === "skills.md" || (fileName.startsWith("skills/") && fileName.endsWith(".md"))
  );
}

function createGenerator(repoRoot: string, options: AgentDocsPluginOptions) {
  return async (curatedDocs?: Readonly<Record<string, CuratedRouteDocData>>): Promise<GeneratedAgentFile[]> => {
    return generateAgentDocs({
      repoRoot,
      origin: options.origin,
      curatedDocs,
      categories: options.categories,
    });
  };
}

function watchedInputs(repoRoot: string): string[] {
  const list = [
    "package.json",
    "src/tokens/tokens.css",
    "src/tokens/optics.css",
    "src/styles/fragments.ts",
    "playground/src/lib/demos.ts",
    "playground/src/lib/demoComponents.ts",
  ];
  const enDir = path.join(repoRoot, "playground/src/lib/i18n/en");
  if (fs.existsSync(enDir)) {
    for (const name of fs.readdirSync(enDir)) {
      if (name.endsWith(".ts")) list.push(`playground/src/lib/i18n/en/${name}`);
    }
  }
  const skillsRoot = path.join(repoRoot, "skills");
  if (fs.existsSync(skillsRoot)) {
    for (const dir of fs.readdirSync(skillsRoot)) {
      list.push(`skills/${dir}/SKILL.md`);
    }
  }
  return list.map((rel) => path.join(repoRoot, rel));
}

function isWatchedAgentInput(repoRoot: string, file: string): boolean {
  const rel = path.relative(repoRoot, file).replaceAll("\\", "/");
  if (rel.startsWith("..")) return false;
  return (
    watchedInputs(repoRoot).some((input) => path.relative(repoRoot, input).replaceAll("\\", "/") === rel) ||
    (rel.startsWith("playground/src/demos/docs/") && (rel.endsWith("DocData.ts") || rel.endsWith("DocMeta.ts"))) ||
    rel === "playground/src/demos/iconButtonDocData.ts"
  );
}

export function agentDocsPlugin(options: AgentDocsPluginOptions = {}): Plugin {
  let isSsrBuild = false;
  let isBuildCommand = false;
  let resolvedRoot = "";

  return {
    name: "zjdesign-agent-docs",
    configResolved(config) {
      isSsrBuild = Boolean(config.build.ssr);
      isBuildCommand = config.command === "build";
      resolvedRoot = config.root;
    },
    configureServer(server: ViteDevServer) {
      const findRoot = () => {
        if (options.repoRoot) return findRepoRoot(options.repoRoot);
        for (const candidate of [
          resolvedRoot,
          path.dirname(resolvedRoot),
          process.cwd(),
          path.dirname(process.cwd()),
        ]) {
          if (candidate && fs.existsSync(path.join(candidate, "playground/src/lib/demos.ts"))) {
            return candidate;
          }
        }
        return findRepoRoot();
      };

      let cachedMap: Promise<Map<string, GeneratedAgentFile>> | null = null;
      let cachedRepoRoot = "";

      const getMap = (repoRoot: string) => {
        if (repoRoot !== cachedRepoRoot) {
          cachedRepoRoot = repoRoot;
          cachedMap = null;
        }
        if (!cachedMap) {
          cachedMap = (async () => {
            const demosSource = fs.readFileSync(path.join(repoRoot, "playground/src/lib/demos.ts"), "utf8");
            const routes = parseDemoRegistry(demosSource).routes;
            const validRoutes = new Set(routes.map((r) => r.route));
            const curated = await loadOptionalCuratedDocs(repoRoot, validRoutes, {
              curatedPaths: options.curatedPaths,
              ssrLoadModule: async (filePath) => {
                return (await server.ssrLoadModule(filePath)) as Record<string, unknown>;
              },
            });
            const all = await createGenerator(repoRoot, options)(curated);
            return new Map(all.map((f) => [f.fileName, f]));
          })().catch((err) => {
            cachedMap = null;
            throw err;
          });
        }
        return cachedMap;
      };

      const invalidate = (file?: string) => {
        if (!file) {
          cachedMap = null;
          return;
        }
        const root = cachedRepoRoot || findRoot();
        if (isWatchedAgentInput(root, file)) cachedMap = null;
      };
      server.watcher.on("change", invalidate);
      server.watcher.on("add", invalidate);
      server.watcher.on("unlink", invalidate);
      server.middlewares.use((req, res, next) => {
        const rawPath = (req.url ?? "").split("?")[0] ?? "";
        let fileName = rawPath.startsWith("/") ? rawPath.slice(1) : rawPath;
        try {
          fileName = decodeURIComponent(fileName);
        } catch {
          // leave undecodable paths to next()
        }
        if (!isAgentDocPath(fileName)) {
          next();
          return;
        }
        if (req.method === "OPTIONS") {
          res.statusCode = 204;
          res.setHeader("Access-Control-Allow-Origin", "*");
          res.setHeader("Access-Control-Allow-Methods", "GET, HEAD, OPTIONS");
          res.setHeader("Access-Control-Allow-Headers", "*");
          res.end();
          return;
        }
        if (req.method !== "GET" && req.method !== "HEAD") {
          next();
          return;
        }
        const repoRoot = findRoot();
        getMap(repoRoot)
          .then((map) => {
            const found = map.get(fileName);
            if (!found) {
              next();
              return;
            }
            res.statusCode = 200;
            res.setHeader("Content-Type", found.contentType);
            res.setHeader("Cache-Control", "no-cache");
            res.setHeader("Access-Control-Allow-Origin", "*");
            res.setHeader("Content-Length", String(Buffer.byteLength(found.content, "utf8")));
            res.end(req.method === "HEAD" ? undefined : found.content);
          })
          .catch((err: unknown) => next(err));
      });
    },
    async buildStart() {
      if (isSsrBuild || !isBuildCommand) return;
      const repoRoot = options.repoRoot ? findRepoRoot(options.repoRoot) : findRepoRoot(undefined);
      const demosSource = fs.readFileSync(path.join(repoRoot, "playground/src/lib/demos.ts"), "utf8");
      const validRoutes = new Set(parseDemoRegistry(demosSource).routes.map((r) => r.route));
      const curated = await loadOptionalCuratedDocs(repoRoot, validRoutes, {
        curatedPaths: options.curatedPaths,
      });
      const files = await createGenerator(repoRoot, options)(curated);
      for (const file of files) {
        this.emitFile({ type: "asset", fileName: file.fileName, source: file.content });
      }
    },
  };
}
