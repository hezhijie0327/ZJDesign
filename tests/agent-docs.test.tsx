import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { cleanup, render, within } from "@testing-library/react";
import type { ViteDevServer } from "vite";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AGENT_DOC_CATEGORIES } from "../playground/agent-docs/categories.ts";
import {
  extractCuratedDocsFromModule,
  loadOptionalCuratedDocs,
  serializeCuratedSections,
} from "../playground/agent-docs/curated.ts";
import { generateAgentDocs, parseDemoRegistry } from "../playground/agent-docs/generate.ts";
import { agentDocsPlugin } from "../playground/agent-docs/plugin.ts";
import type { GeneratedAgentFile } from "../playground/agent-docs/types.ts";
import { HomePage } from "../playground/src/HomePage.tsx";
import { I18nProvider } from "../playground/src/lib/i18n.tsx";
import { getRegistryRoutes } from "./playgroundInventory.ts";

const ROOT = process.cwd();

type AsyncHook = (this: unknown, ...args: unknown[]) => unknown;

function hookHandler(hook: unknown): AsyncHook {
  if (typeof hook === "function") return hook as AsyncHook;
  if (hook && typeof hook === "object" && "handler" in hook) {
    return (hook as { handler: AsyncHook }).handler;
  }
  throw new Error("expected callable hook");
}

function routeFilesOf(files: GeneratedAgentFile[]): GeneratedAgentFile[] {
  return files.filter((f) => /^skills\/[^/]+\/[^/]+\.md$/.test(f.fileName) && !f.fileName.endsWith("/SKILL.md"));
}

describe("ZJDesign agent docs generator", () => {
  const generated = generateAgentDocs({ repoRoot: ROOT });
  const routeFiles = routeFilesOf(generated);
  const registry = parseDemoRegistry(fs.readFileSync(path.join(ROOT, "playground/src/lib/demos.ts"), "utf8"));

  it("parses exactly 267 routes matching getRegistryRoutes and covers all with static .md pages", () => {
    expect(registry.routes).toHaveLength(267);
    const parsedRouteKeys = new Set(registry.routes.map((r) => r.route));
    expect(parsedRouteKeys.size).toBe(267);
    const inventoryRoutes = getRegistryRoutes().map((r) => r.routeKey);
    expect([...parsedRouteKeys].sort()).toEqual([...inventoryRoutes].sort());

    expect(routeFiles).toHaveLength(267);
    expect(new Set(routeFiles.map((f) => f.fileName))).toEqual(
      new Set(registry.routes.map((r) => `skills/${r.route}.md`)),
    );
  });

  it("every route .md has non-empty title, description, metadata and real import statements", () => {
    for (const r of registry.routes) {
      const file = routeFiles.find((f) => f.fileName === `skills/${r.route}.md`);
      expect(file, `missing .md for ${r.route}`).toBeDefined();
      if (!file) continue;
      expect(file.contentType).toContain("text/markdown");
      expect(file.content.trim().length).toBeGreaterThan(100);
      expect(file.content).toMatch(/^# .+\n/);
      const blockquote = file.content.split("\n").find((l) => l.startsWith("> "));
      expect(blockquote && blockquote.length > 5, `missing description for ${r.route}`).toBeTruthy();
      expect(file.content).toContain(`- Route: \`${r.route}\``);
      expect(file.content).toContain("- Category:");
      expect(file.content).toContain("subpath");
      expect(file.content).toContain(`/#/${r.route}`);
      expect(file.content).toContain("```");
      expect(file.content).toMatch(
        /import .+ from "@hezhijie0327\/zjdesign|@import "@hezhijie0327\/zjdesign\/tokens";/,
      );
      // No placeholder markers
      expect(file.content.toLowerCase()).not.toContain("todo: fill");
      expect(file.content.toLowerCase()).not.toContain("placeholder coming soon");
    }
  });

  it("derives imports from DEMO_COMPONENTS token prefixes (main entry and subpath prefixes)", () => {
    const iconButtonMd = routeFiles.find((f) => f.fileName === "skills/controls/icon-button.md")?.content ?? "";
    expect(iconButtonMd).toContain('import { IconButton } from "@hezhijie0327/zjdesign";');

    // Find a route whose tokens span at least one non-main subpath prefix
    let subTokenRoute: string | undefined;
    for (const r of registry.routes) {
      const tokens = r.route ? (getTokenMap()[r.route] ?? []) : [];
      if (tokens.some((t) => t.includes(":"))) {
        subTokenRoute = r.route;
        break;
      }
    }
    expect(subTokenRoute).toBeTruthy();
    if (!subTokenRoute) return;
    const tokens = getTokenMap()[subTokenRoute] ?? [];
    const prefixed = tokens.find((t) => t.includes(":")) ?? "";
    const [sub, name] = prefixed.split(":");
    const md = routeFiles.find((f) => f.fileName === `skills/${subTokenRoute}.md`)?.content ?? "";
    expect(md).toContain(`from "@hezhijie0327/zjdesign/${sub}";`);
    expect(Boolean(name && md.includes(name))).toBe(true);
  });

  it("copies both real SKILL.md files byte-identically", () => {
    for (const rel of ["skills/zj-brand-deck/SKILL.md", "skills/zj-brand-favicon/SKILL.md"]) {
      const emitted = generated.find((f) => f.fileName === rel);
      expect(emitted, `missing emitted ${rel}`).toBeDefined();
      if (!emitted) continue;
      const original = fs.readFileSync(path.join(ROOT, rel));
      expect(Buffer.from(emitted.content, "utf8").equals(original)).toBe(true);
    }
  });

  it("emits non-empty guides and links all 267 routes + skills + tokens in /skills.md and /llms.txt", () => {
    expect(AGENT_DOC_CATEGORIES.reduce((sum, c) => sum + c.groups.length, 0)).toBe(20);

    const skillsMd = generated.find((f) => f.fileName === "skills.md");
    const llmsTxt = generated.find((f) => f.fileName === "llms.txt");
    expect(skillsMd).toBeDefined();
    expect(llmsTxt).toBeDefined();
    if (!skillsMd || !llmsTxt) return;

    expect(skillsMd.content).toMatch(/^---\nname: zjdesign\ndescription: "[^"]+"\n---/);
    expect(skillsMd.content).toContain("## Setup");
    expect(skillsMd.content).toContain("## Workflow");
    expect(llmsTxt.content).toContain("## Guides");
    expect(llmsTxt.content).toContain("## Design Tokens");
    expect(llmsTxt.content).toContain("## Agent Skills");

    for (const fileName of [
      "skills/design-tokens.md",
      "skills/setup-and-styling.md",
      "skills/zj-brand-deck/SKILL.md",
      "skills/zj-brand-favicon/SKILL.md",
    ]) {
      const guide = generated.find((f) => f.fileName === fileName);
      expect(guide, `missing ${fileName}`).toBeDefined();
      expect(guide?.content.trim().length ?? 0).toBeGreaterThan(500);
      expect(skillsMd.content).toContain(`/${fileName}`);
      expect(llmsTxt.content).toContain(`/${fileName}`);
    }

    for (const r of registry.routes) {
      expect(skillsMd.content).toContain(`(/skills/${r.route}.md)`);
      expect(skillsMd.content).toContain(`/#/${r.route}`);
      expect(llmsTxt.content).toContain(`(/skills/${r.route}.md)`);
      expect(llmsTxt.content).toContain(`/#/${r.route}`);
    }

    const componentsSection = skillsMd.content.split("\n## Components\n")[1] ?? "";
    expect(componentsSection.match(/\]\(\/skills\//g)?.length ?? 0).toBe(267);
  });

  it("supports optional origin prefix for absolute URLs", () => {
    const abs = generateAgentDocs({ repoRoot: ROOT, origin: "https://design.example.test/" });
    const llms = abs.find((f) => f.fileName === "llms.txt")?.content ?? "";
    expect(llms).toContain("https://design.example.test/skills/controls/icon-button.md");
    expect(llms).toContain("https://design.example.test/#/controls/icon-button");
    expect(llms).not.toContain("design.example.test//");
  });

  it("serializes curated DemoDoc data (props/defaults/notes) without executing JSX or leaking keys", () => {
    const fakeRender = vi.fn(() => {
      throw new Error("render must never be called in Node");
    });
    const spec = {
      props: [
        {
          name: "label",
          type: "string",
          required: true,
          descKey: "demo.actions.iconButtonLabelLabel",
        },
        {
          name: "variant",
          type: '"ghost" | "primary" | "glass" | "bare"',
          defaultValue: '"ghost"',
          descKey: "doc.nonexistent.unresolved.key",
          description: "Visual material variant.",
        },
      ],
      behaviorKeys: ["demo.actions.iconButtonLabelRequired", "dot is decorative and aria-hidden."],
      examples: [
        {
          title: "Toggle",
          description: "Persistent toggle example.",
          code: '<IconButton label="Camera" active={on} />',
          render: fakeRender,
        },
      ],
    } as unknown as Parameters<typeof serializeCuratedSections>[0];

    const out = serializeCuratedSections(spec);
    expect(out).toContain("## Props");
    expect(out).toContain("`label` (required)");
    expect(out).toContain("`string`");
    expect(out).toContain("Accessible label");
    expect(out).toContain("\\|");
    expect(out).toContain("Visual material variant.");
    expect(out).not.toContain("doc.nonexistent");
    expect(out).toContain("IconButton needs a non-empty accessible label.");
    expect(out).toContain('<IconButton label="Camera" active={on} />');
    expect(fakeRender).not.toHaveBeenCalled();

    const withCurated = generateAgentDocs({
      repoRoot: ROOT,
      curatedDocs: { "controls/icon-button": spec },
    });
    const md = withCurated.find((f) => f.fileName === "skills/controls/icon-button.md")?.content ?? "";
    expect(md).toContain("## Props");
    expect(md).toContain("## Accessibility and behavior");
    expect(fakeRender).not.toHaveBeenCalled();
  });

  it("extracts curated modules from named iconButtonDocData exports and route maps", () => {
    const valid = new Set(["controls/icon-button", "controls/button"]);
    const fromNamed = extractCuratedDocsFromModule(
      { iconButtonDocData: { props: [{ name: "label", type: "string" }] } },
      "playground/src/demos/docs/iconButtonDocData.ts",
      valid,
    );
    expect(fromNamed["controls/icon-button"]?.props).toHaveLength(1);

    const fromMap = extractCuratedDocsFromModule(
      { default: { "controls/button": { props: [{ name: "variant" }] } } },
      "whatever.ts",
      valid,
    );
    expect(fromMap["controls/button"]?.props?.[0]?.name).toBe("variant");
  });

  it("serializes GFM-safe tables and loads the parallel pilot iconButtonDocData.ts when present", async () => {
    const baseOut = serializeCuratedSections({
      api: {
        props: [
          {
            name: "variant",
            type: "IconButtonVariant",
            typeDetail: '"ghost" | "primary"',
            defaultValue: '"ghost"',
            required: false,
            noteKey: "demo.actions.iconButtonDocPropVariant",
          },
        ],
      },
    } as Parameters<typeof serializeCuratedSections>[0]);
    const tableRows = baseOut.split("\n").filter((l) => l.startsWith("| "));
    expect(tableRows.length).toBe(3);
    for (const row of tableRows) {
      // Split on unescaped pipes: 4 columns => 6 segments (leading/trailing empty)
      expect(row.split(/(?<!\\)\|/).length).toBe(6);
    }

    const docsDir = path.join(ROOT, "playground/src/demos/docs/iconButtonDocData.ts");
    if (!fs.existsSync(docsDir)) return; // parallel pilot file optional in isolation
    const validRoutes = new Set(registry.routes.map((r) => r.route));
    const loaded = await loadOptionalCuratedDocs(ROOT, validRoutes);
    expect(loaded["controls/icon-button"]).toBeDefined();
    const files = generateAgentDocs({ repoRoot: ROOT, curatedDocs: loaded });
    const md = files.find((f) => f.fileName === "skills/controls/icon-button.md")?.content ?? "";
    expect(md).toContain("## Props and API");
    expect(md).toContain("`dotPulse`");
    expect(md).toContain("`expanded`");
    expect(md).toContain("\\|");
    expect(md).toContain("## Accessibility and behavior");
    expect(md).toContain("## Materials and styling notes");
    expect(md).toContain("GLASS_ICON_BTN");
    expect(md).toContain("## Related components");
    for (const row of md.split("\n").filter((l) => l.startsWith("| "))) {
      const segments = row.split(/(?<!\\)\|/).length;
      expect(segments === 4 || segments === 6).toBe(true);
    }
  }, 30_000);

  it("loads optional pure-data curated .ts files from disk and tolerates missing ones", async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "zj-agent-docs-"));
    try {
      const missing = await loadOptionalCuratedDocs(ROOT, new Set(["controls/icon-button"]), {
        curatedPaths: [path.join(tmpDir, "does-not-exist.ts")],
      });
      expect(missing).toEqual({});

      const fixturePath = path.join(tmpDir, "iconButtonDocData.ts");
      fs.writeFileSync(
        fixturePath,
        `export interface Row { name: string; type: string }\nexport const iconButtonDocData: { route: string; props: Row[] } = {\n  route: "controls/icon-button",\n  props: [{ name: "dotPulse", type: "boolean" }],\n};\n`,
        "utf8",
      );
      const loaded = await loadOptionalCuratedDocs(ROOT, new Set(["controls/icon-button"]), {
        curatedPaths: [fixturePath],
      });
      expect(loaded["controls/icon-button"]?.props?.[0]?.name).toBe("dotPulse");
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });
});

let cachedTokenMap: Record<string, readonly string[]> | null = null;
function getTokenMap(): Record<string, readonly string[]> {
  if (!cachedTokenMap) {
    // Read via static import-free parse of demoComponents.ts
    const src = fs.readFileSync(path.join(ROOT, "playground/src/lib/demoComponents.ts"), "utf8");
    const map: Record<string, readonly string[]> = {};
    for (const m of src.matchAll(/"([a-z0-9-]+\/[a-zA-Z0-9-]+)"\s*:\s*\[([^\]]*)\]/g)) {
      if (m[1] && m[2] !== undefined) {
        map[m[1]] = [...m[2].matchAll(/"([^"]+)"/g)].map((x) => x[1] ?? "").filter(Boolean);
      }
    }
    cachedTokenMap = map;
  }
  return cachedTokenMap;
}

interface MockResponse {
  statusCode: number;
  headers: Record<string, string>;
  body: string | undefined;
  setHeader: (name: string, value: string | number) => void;
  end: (body?: string) => void;
}

function makeMockRes(onEnd: () => void): MockResponse {
  const res: MockResponse = {
    statusCode: 0,
    headers: {},
    body: undefined,
    setHeader(name, value) {
      res.headers[name.toLowerCase()] = String(value);
    },
    end(body) {
      res.body = body;
      onEnd();
    },
  };
  return res;
}

describe("agentDocsPlugin Vite hooks (middleware GET/HEAD/OPTIONS and emitFile)", () => {
  function buildMockServer() {
    const handlers: ((req: unknown, res: unknown, next: (err?: unknown) => void) => void)[] = [];
    const watcherHandlers: Record<string, ((file?: string) => void)[]> = {};
    const server = {
      watcher: {
        on(event: string, cb: (file?: string) => void) {
          watcherHandlers[event] = [...(watcherHandlers[event] ?? []), cb];
        },
      },
      middlewares: {
        use(fn: (req: unknown, res: unknown, next: (err?: unknown) => void) => void) {
          handlers.push(fn);
        },
      },
      ssrLoadModule: vi.fn(async () => ({})),
    };
    return { server, handlers, watcherHandlers };
  }

  it("serves /llms.txt, /skills.md and route .md with correct content types on GET and HEAD", async () => {
    const plugin = agentDocsPlugin({ repoRoot: ROOT });
    hookHandler(plugin.configResolved).call(plugin, { build: { ssr: false }, root: ROOT });
    const mock = buildMockServer();
    hookHandler(plugin.configureServer).call(plugin, mock.server as unknown as ViteDevServer);

    const request = (url: string, method: string) =>
      new Promise<MockResponse & { nextCalled: boolean }>((resolve, reject) => {
        const timer = setTimeout(() => reject(new Error(`middleware timed out for ${method} ${url}`)), 10_000);
        const res = makeMockRes(() => {
          clearTimeout(timer);
          resolve(Object.assign(res, { nextCalled: false }));
        });
        const next = (err?: unknown) => {
          clearTimeout(timer);
          if (err) {
            reject(err);
            return;
          }
          resolve(Object.assign(res, { nextCalled: true }));
        };
        mock.handlers[0]?.({ url, method }, res, next);
      });

    const llmsGet = await request("/llms.txt", "GET");
    expect(llmsGet.statusCode).toBe(200);
    expect(llmsGet.headers["content-type"]).toContain("text/plain");
    expect(llmsGet.body).toContain("# ZJDesign");

    const skillsGet = await request("/skills.md", "GET");
    expect(skillsGet.statusCode).toBe(200);
    expect(skillsGet.headers["content-type"]).toContain("text/markdown");
    expect(skillsGet.body).toContain("name: zjdesign");

    const routeGet = await request("/skills/controls/icon-button.md", "GET");
    expect(routeGet.statusCode).toBe(200);
    expect(routeGet.headers["content-type"]).toContain("text/markdown");
    expect(routeGet.body).toContain("IconButton");

    const head = await request("/llms.txt", "HEAD");
    expect(head.statusCode).toBe(200);
    expect(head.headers["content-type"]).toContain("text/plain");
    expect(head.headers["content-length"]).toBe(String(Buffer.byteLength(llmsGet.body ?? "", "utf8")));
    expect(head.body).toBeUndefined();

    const options = await request("/skills.md", "OPTIONS");
    expect(options.statusCode).toBe(204);

    const asset = await request("/assets/index.js", "GET");
    expect(asset.nextCalled).toBe(true);

    // Cache invalidation listener keeps serving after change events
    for (const cb of mock.watcherHandlers.change ?? []) {
      cb(path.join(ROOT, "playground/src/lib/demos.ts"));
    }
    const again = await request("/llms.txt", "GET");
    expect(again.statusCode).toBe(200);
  }, 30_000);

  it("emits all agent files as relative static assets at buildStart only during build command", async () => {
    const plugin = agentDocsPlugin({ repoRoot: ROOT });
    hookHandler(plugin.configResolved).call(plugin, {
      command: "build",
      build: { ssr: false },
      root: path.join(ROOT, "playground"),
    });
    const emitted: { type: string; fileName: string; source: string }[] = [];
    const ctx = {
      emitFile(file: { type: string; fileName: string; source: string }) {
        emitted.push(file);
      },
    };
    await hookHandler(plugin.buildStart).call(ctx);

    const emittedRouteFiles = emitted.filter(
      (f) => /^skills\/[^/]+\/[^/]+\.md$/.test(f.fileName) && !f.fileName.endsWith("/SKILL.md"),
    );
    expect(emittedRouteFiles).toHaveLength(267);
    expect(emitted.some((f) => f.fileName === "llms.txt")).toBe(true);
    expect(emitted.some((f) => f.fileName === "skills.md")).toBe(true);
    for (const f of emitted) {
      expect(f.fileName.startsWith("/")).toBe(false);
      expect(f.fileName.startsWith("public/")).toBe(false);
      expect(String(f.source).trim().length).toBeGreaterThan(0);
    }
    expect(fs.existsSync(path.join(ROOT, "playground/public/llms.txt"))).toBe(false);

    // Serve mode must not call emitFile (Vite warns in serve mode); middleware serves dev.
    const servePlugin = agentDocsPlugin({ repoRoot: ROOT });
    hookHandler(servePlugin.configResolved).call(servePlugin, {
      command: "serve",
      build: { ssr: false },
      root: ROOT,
    });
    const serveEmit = vi.fn();
    await hookHandler(servePlugin.buildStart).call({ emitFile: serveEmit });
    expect(serveEmit).not.toHaveBeenCalled();
  }, 30_000);
});

describe("HomePage #landing-skills & LCP/static-import guards", () => {
  beforeEach(() => {
    localStorage.clear();
    localStorage.setItem("zj-design-lang", "en");
    window.location.hash = "";
  });

  afterEach(() => {
    cleanup();
    window.location.hash = "";
  });

  it("renders real agent skills, origin-based prompt, /skills.md and /llms.txt links, and no fake skill cards", () => {
    render(
      <I18nProvider>
        <HomePage onOpenSearch={() => {}} />
      </I18nProvider>,
    );

    const section = document.getElementById("landing-skills");
    expect(section).not.toBeNull();
    if (!section) return;

    const expectedPrompt = `Read ${window.location.origin}/skills.md and follow it to build UI with @hezhijie0327/zjdesign.`;
    expect(section.textContent).toContain(expectedPrompt);

    expect(within(section).getByRole("link", { name: "/skills.md" }).getAttribute("href")).toBe("/skills.md");
    expect(within(section).getByRole("link", { name: "/llms.txt" }).getAttribute("href")).toBe("/llms.txt");

    for (const href of [
      "/skills/zj-brand-deck/SKILL.md",
      "/skills/zj-brand-favicon/SKILL.md",
      "#/brand/deck-template",
      "#/brand/favicons",
      "https://github.com/hezhijie0327/ZJDesign/blob/main/skills/zj-brand-deck/SKILL.md",
      "https://github.com/hezhijie0327/ZJDesign/blob/main/skills/zj-brand-favicon/SKILL.md",
    ]) {
      expect(section.querySelector(`a[href="${href}"]`), `missing link ${href}`).not.toBeNull();
    }

    expect(section.textContent).toContain("zj-brand-deck");
    expect(section.textContent).toContain("zj-brand-favicon");

    // Only the two real skills are presented with AgentSkillCard's SKILL.md usage badge;
    // ordinary demo cards never masquerade as skills.
    const articles = Array.from(document.querySelectorAll("article"));
    const skillCards = articles.filter((a) => a.textContent?.includes("SKILL.md"));
    expect(skillCards).toHaveLength(2);
    expect(skillCards.some((c) => c.textContent?.includes("zj-brand-deck"))).toBe(true);
    expect(skillCards.some((c) => c.textContent?.includes("zj-brand-favicon"))).toBe(true);

    // StoryBar includes #landing-skills and existing anchor hooks stay intact
    const storyLinks = Array.from(document.querySelectorAll('nav a[href^="#landing-"]')).map((a) =>
      a.getAttribute("href"),
    );
    expect(storyLinks).toContain("#landing-skills");
    expect(storyLinks).toContain("#landing-live");
    expect(storyLinks).toContain("#landing-featured");

    expect(document.querySelector("h1 .mark-highlight")).not.toBeNull();
    expect(document.querySelectorAll("[data-hero-orbit]")).toHaveLength(4);
    const live = document.getElementById("landing-live");
    expect(live).not.toBeNull();
    expect(live?.querySelectorAll("[data-local-theme]")).toHaveLength(3);
  }, 30_000);

  it("keeps HomePage static imports free of Shiki, Workbench, Doc and CommandPalette/SearchBox modules", () => {
    const src = fs.readFileSync(path.join(ROOT, "playground/src/HomePage.tsx"), "utf8");
    const staticImports = [...src.matchAll(/import\s+(?!type\b)([\s\S]*?)\s+from\s+"([^"]+)";/g)];
    for (const m of staticImports) {
      const names = m[1] ?? "";
      const spec = m[2] ?? "";
      expect(spec).not.toMatch(/shiki|markdown|CodeCard|CommandPalette|SearchBox|TipTap|workbench|DemoDoc|demos\//i);
      if (spec === "@hezhijie0327/zjdesign") {
        for (const forbidden of [
          "CommandPalette",
          "SearchBox",
          "CodeCard",
          "Markdown",
          "Streamdown",
          "Workbench",
          "TipTapEditor",
        ]) {
          expect(names.includes(forbidden), `Home must not import ${forbidden} from main barrel`).toBe(false);
        }
      }
    }
  });
});
