import { spawnSync } from "node:child_process";
import fs from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { act, cleanup, fireEvent, render } from "@testing-library/react";
import * as lucide from "lucide-react";
import * as React from "react";
import { transformWithOxc } from "vite";
import { expect, vi } from "vitest";
import { resolveRoute as resolveDemoRoute } from "../playground/src/lib/demos.ts";
import { enDocsB } from "../playground/src/lib/i18n/en/docsB.ts";
import { EN, type StringKey } from "../playground/src/lib/i18n/en.ts";
import { zhDocsB } from "../playground/src/lib/i18n/zh/docsB.ts";
import { ZH } from "../playground/src/lib/i18n/zh.ts";
import { I18nProvider } from "../playground/src/lib/i18n.tsx";
import { getRouteNavRole } from "../playground/src/lib/taxonomy.ts";
import { demoDocSectionHref, sectionParamFromHash } from "../playground/src/workbench/demoDocSection.ts";
import {
  DEMO_DOC_SECTION_ORDER,
  type DemoDocData,
  type DemoDocExample,
  type DemoDocSectionId,
} from "../playground/src/workbench/demoDocTypes.ts";
import { MotionProvider } from "../src/elements/MotionProvider/MotionProvider.tsx";
import * as mainBarrel from "../src/index.ts";

export const ROOT = process.cwd();

const subpathBarrels = import.meta.glob("../src/*/index.ts", { eager: true }) as Record<
  string,
  Record<string, unknown>
>;

const extraPackages: Record<string, Record<string, unknown>> = {
  react: React as unknown as Record<string, unknown>,
  "lucide-react": lucide as unknown as Record<string, unknown>,
};

function moduleForPackage(specifier: string): Record<string, unknown> | undefined {
  if (extraPackages[specifier]) return extraPackages[specifier];
  if (specifier === "@hezhijie0327/zjdesign") return mainBarrel as unknown as Record<string, unknown>;
  const m = /^@hezhijie0327\/zjdesign\/([a-z-]+)$/.exec(specifier);
  if (m) return subpathBarrels[`../src/${m[1]}/index.ts`];
  return undefined;
}

export function runTscExamples(files: Record<string, string>): { status: number | null; output: string } {
  const dir = fs.mkdtempSync(join(tmpdir(), "zj-docsb-tsc-"));
  try {
    fs.symlinkSync(join(ROOT, "node_modules"), join(dir, "node_modules"), "junction");
    fs.mkdirSync(join(dir, "cases"), { recursive: true });
    for (const [name, code] of Object.entries(files)) {
      fs.writeFileSync(join(dir, "cases", `${name}.tsx`), code, "utf8");
    }
    const tsconfigPath = join(dir, "tsconfig.json");
    fs.writeFileSync(
      tsconfigPath,
      JSON.stringify(
        {
          extends: join(ROOT, "tsconfig.json"),
          compilerOptions: {
            paths: {
              "@hezhijie0327/zjdesign": [join(ROOT, "src/index.ts")],
              "@hezhijie0327/zjdesign/*": [join(ROOT, "src/*")],
              "mdast-util-mark": [join(ROOT, "src/types/mdast-util-mark.d.ts")],
            },
            noEmit: true,
          },
          include: ["./cases/*.tsx", join(ROOT, "src/types")],
        },
        null,
        2,
      ),
      "utf8",
    );
    const req = createRequire(join(ROOT, "package.json"));
    const tscBin = join(req.resolve("typescript/package.json"), "..", "bin", "tsc");
    const r = spawnSync(process.execPath, [tscBin, "-p", tsconfigPath, "--pretty", "false"], {
      cwd: ROOT,
      encoding: "utf8",
      maxBuffer: 32 * 1024 * 1024,
    });
    return { status: r.status, output: `${r.stdout ?? ""}${r.stderr ?? ""}` };
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

export function collectDocKeys(value: unknown, out: string[] = []): string[] {
  if (typeof value === "string") {
    if (value.startsWith("demo.") || value.startsWith("workbench.")) out.push(value);
    return out;
  }
  if (Array.isArray(value)) {
    for (const v of value) collectDocKeys(v, out);
    return out;
  }
  if (value && typeof value === "object") {
    for (const v of Object.values(value)) collectDocKeys(v, out);
  }
  return out;
}

const IDREF_ATTRS = new Set([
  "for",
  "aria-controls",
  "aria-labelledby",
  "aria-describedby",
  "aria-activedescendant",
  "aria-owns",
  "aria-errormessage",
  "aria-details",
]);

function canonicalHtml(root: Element): string {
  const idAliases = new Map<string, string>();
  const aliasFor = (id: string): string => {
    let alias = idAliases.get(id);
    if (!alias) {
      alias = `__doc_id_${idAliases.size}`;
      idAliases.set(id, alias);
    }
    return alias;
  };

  const ser = (node: Node): string => {
    if (node.nodeType === Node.TEXT_NODE) return node.nodeValue ?? "";
    if (node.nodeType !== Node.ELEMENT_NODE) return "";
    const el = node as Element;
    const tag = el.tagName.toLowerCase();
    const attrs = [...el.attributes].map((a) => {
      let value = a.value;
      if (a.name === "id" && value) value = aliasFor(value);
      else if (IDREF_ATTRS.has(a.name) && value) value = value.split(/\s+/).map(aliasFor).join(" ");
      else if (a.name === "href" && value.startsWith("#") && value.length > 1) value = `#${aliasFor(value.slice(1))}`;
      return { name: a.name, value };
    });
    attrs.sort((a, b) => a.name.localeCompare(b.name));
    const attrText = attrs.map((a) => ` ${a.name}=${JSON.stringify(a.value)}`).join("");
    return `<${tag}${attrText}>${[...el.childNodes].map(ser).join("")}</${tag}>`;
  };
  return ser(root);
}

export async function evaluateExampleModule(code: string): Promise<React.ComponentType> {
  const lines = code.split("\n");
  const importLines = lines.filter((l) => l.startsWith("import "));
  expect(importLines.length).toBeGreaterThan(0);
  const body = lines
    .filter((l) => !l.startsWith("import "))
    .join("\n")
    .replace(/\bexport\s+function\s+\w+/, "function Example");
  const bindings: Record<string, unknown> = {};
  for (const line of importLines) {
    const m = /^import \{([^}]+)\} from "([^"]+)";$/.exec(line.trim());
    expect(m, `named single-line import ${line}`).toBeTruthy();
    const pkg = moduleForPackage(m![2]!);
    expect(pkg, `runtime module ${m![2]}`).toBeTruthy();
    for (const rawName of m![1]!
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)) {
      const name = rawName.replace(/^type\s+/, "");
      if (rawName.startsWith("type ")) continue;
      expect(pkg![name], `export ${name} from ${m![2]}`).toBeTruthy();
      bindings[name] = pkg![name];
    }
  }
  const transformed = await transformWithOxc(body, "example.tsx", {
    lang: "tsx",
    jsx: { runtime: "classic", pragma: "React.createElement", pragmaFrag: "React.Fragment" },
  });
  const names = Object.keys(bindings);
  const fn = new Function("React", ...names, `"use strict";\n${transformed.code}\nreturn Example;`);
  return fn(React, ...names.map((n) => bindings[n])) as React.ComponentType;
}

export function assertExamplesRenderParity(examples: readonly DemoDocExample[]): Promise<void> {
  return (async () => {
    for (const ex of examples) {
      const Comp = await evaluateExampleModule(ex.code);
      const a = render(
        <I18nProvider>
          <MotionProvider enabled>{ex.specimen}</MotionProvider>
        </I18nProvider>,
      );
      const b = render(
        <I18nProvider>
          <MotionProvider enabled>
            <Comp />
          </MotionProvider>
        </I18nProvider>,
      );
      const htmlA = canonicalHtml(a.container);
      const htmlB = canonicalHtml(b.container);
      expect(htmlB, `render parity for ${ex.filename}`).toBe(htmlA);
      a.unmount();
      b.unmount();
    }
    cleanup();
  })();
}

export function collectAllDocsBExamplesModules(): string[] {
  const docsDir = join(ROOT, "playground/src/demos/docs");
  return (
    fs
      .readdirSync(docsDir)
      .filter((name) => name.endsWith("Examples.tsx"))
      // Normalize to forward slashes so `.endsWith("/name")` matching works on Windows too.
      .map((name) => join(docsDir, name).replaceAll("\\", "/"))
  );
}

export function assertDocsBDocDataBatch(docs: readonly DemoDocData[], expectedRouteKeys: readonly string[]): void {
  expect(docs.map((d) => d.routeKey)).toEqual(expectedRouteKeys);
  expect(new Set(docs.map((d) => d.routeKey)).size).toBe(docs.length);
  const enB = enDocsB as Record<string, string>;
  const zhB = zhDocsB as Record<string, string>;

  for (const doc of docs) {
    expect(JSON.parse(JSON.stringify(doc)), `JSON round-trip ${doc.routeKey}`).toEqual(doc);
    expect(resolveDemoRoute(doc.routeKey), `registry route ${doc.routeKey}`).not.toBeNull();
    expect(getRouteNavRole(doc.routeKey)).toBe("component");
    expect(doc.componentName.trim().length).toBeGreaterThan(0);
    expect(doc.importFrom).toMatch(/^@hezhijie0327\/zjdesign(\/[a-z-]+)?$/);
    if (doc.sourcePath) {
      expect(fs.existsSync(join(ROOT, doc.sourcePath)), `sourcePath ${doc.sourcePath}`).toBe(true);
    }
    if (doc.api) {
      const names = doc.api.props.map((p) => p.name);
      expect(new Set(names).size, `unique props on ${doc.routeKey}`).toBe(names.length);
      for (const p of doc.api.props) {
        expect(p.type.trim().length).toBeGreaterThan(0);
        expect(p.defaultValue.trim().length).toBeGreaterThan(0);
      }
      for (const t of doc.api.types ?? []) {
        expect(t.definition.trim().length).toBeGreaterThan(0);
      }
    }
    if (doc.materials) {
      expect(doc.materials.fragments.length, `non-empty fragments for ${doc.routeKey}`).toBeGreaterThan(0);
      const fragmentsSrc = fs.readFileSync(join(ROOT, "src/styles/fragments.ts"), "utf8");
      for (const fragment of doc.materials.fragments) {
        expect(fragmentsSrc, `${fragment} in fragments.ts`).toContain(`export const ${fragment} =`);
      }
    }
    const seenRelated = new Set<string>();
    for (const item of doc.related ?? []) {
      expect(item.route).not.toBe(doc.routeKey);
      expect(seenRelated.has(item.route)).toBe(false);
      seenRelated.add(item.route);
      expect(resolveDemoRoute(item.route), `related route ${item.route}`).not.toBeNull();
      expect(getRouteNavRole(item.route), `related ${item.route} stays in component domain`).toBe("component");
      expect(item.label.trim().length).toBeGreaterThan(0);
    }
    const keys = collectDocKeys(doc);
    expect(keys.length, `doc ${doc.routeKey} has i18n copy`).toBeGreaterThan(0);
    for (const key of keys) {
      expect(key.startsWith("demo.docsB."), `${key} prefixed demo.docsB.*`).toBe(true);
      expect(Object.hasOwn(enB, key), `enDocsB owns ${key}`).toBe(true);
      expect(Object.hasOwn(zhB, key), `zhDocsB owns ${key}`).toBe(true);
      expect(EN[key as StringKey]?.trim().length, `EN ${key}`).toBeGreaterThan(0);
      expect(ZH[key as StringKey]?.trim().length, `ZH ${key}`).toBeGreaterThan(0);
      expect(enB[key]!.includes(key)).toBe(false);
    }
  }
}

export function assertDocsBExamplesBatch(
  groups: ReadonlyArray<{
    examples: readonly DemoDocExample[];
    exportName: string;
    sourceFile: string;
    ownerDemoFile: string;
  }>,
  forbiddenFilenames: readonly string[],
): void {
  expect(fs.existsSync(join(ROOT, "playground/src/demos/docs/index.ts"))).toBe(false);
  const forbidden = new Set(forbiddenFilenames);
  const allIds: string[] = [];
  const allFilenames: string[] = [];

  // Literal filenames declared in any other *Examples.tsx file on disk (catches cross-agent collisions).
  const diskFiles = collectAllDocsBExamplesModules();
  const literalByFile = new Map<string, Set<string>>();
  for (const file of diskFiles) {
    const src = fs.readFileSync(file, "utf8");
    const set = new Set<string>();
    for (const m of src.matchAll(/filename:\s*"([^"]+)"/g)) set.add(m[1]!);
    literalByFile.set(file, set);
  }

  const walk = (dir: string): string[] =>
    fs
      .readdirSync(dir, { withFileTypes: true })
      .flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : /\.tsx?$/.test(e.name) ? [join(dir, e.name)] : []));

  const srcFiles = walk(join(ROOT, "playground/src")).map((f) => ({
    abs: f,
    rel: f.slice(ROOT.length + 1).replaceAll("\\", "/"),
    content: fs.readFileSync(f, "utf8"),
  }));

  for (const group of groups) {
    const relSource = group.sourceFile.replace(/^\.\//, "");
    const relOwner = group.ownerDemoFile.replace(/^\.\//, "");
    expect(group.examples.length).toBeGreaterThan(0);
    for (const f of srcFiles) {
      if (f.rel === relSource) continue;
      if (f.content.includes(group.exportName)) {
        expect(f.rel, `${group.exportName} imported only by ${relOwner}`).toBe(relOwner);
      }
    }

    const ownDiskFile = diskFiles.find((f) => f.endsWith(`/${relSource.split("/").pop()}`));
    const otherLiterals = new Set<string>();
    for (const [file, set] of literalByFile) {
      if (ownDiskFile && file === ownDiskFile) continue;
      for (const name of set) otherLiterals.add(name);
    }

    for (const ex of group.examples) {
      expect(ex.filename.endsWith(".tsx")).toBe(true);
      expect(forbidden.has(ex.filename), `${ex.filename} not a component/Workbench filename`).toBe(false);
      expect(otherLiterals.has(ex.filename), `${ex.filename} collides with another Examples file`).toBe(false);
      allIds.push(ex.id);
      allFilenames.push(ex.filename);

      for (const key of [ex.titleKey, ex.rationaleKey]) {
        expect(key.startsWith("demo.docsB.")).toBe(true);
        expect((enDocsB as Record<string, string>)[key]?.trim().length).toBeGreaterThan(0);
        expect((zhDocsB as Record<string, string>)[key]?.trim().length).toBeGreaterThan(0);
      }

      expect(ex.code).toContain('from "@hezhijie0327/zjdesign');
      expect(ex.code).toContain("export function ");
      expect(ex.code).not.toContain("--shiki-");
      expect(ex.code).not.toContain("data-workbench-stage");
      expect(ex.code).not.toContain("data-workbench-gallery");
      expect(ex.code).not.toContain("data-workbench-chrome");
      expect(ex.code).not.toContain("ai-answer-card");

      const jsxTags = new Set([...ex.code.matchAll(/<([A-Z][A-Za-z0-9]*)/g)].map((m) => m[1]!));
      const imported = new Set<string>();
      for (const m of ex.code.matchAll(/^import \{([^}]+)\} from "([^"]+)";$/gm)) {
        expect(m[2] === "react" || m[2] === "lucide-react" || m[2]!.startsWith("@hezhijie0327/zjdesign")).toBe(true);
        for (const n of m[1]!
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean))
          imported.add(n);
      }
      for (const tag of jsxTags) expect(imported.has(tag), `${ex.filename} imports JSX tag ${tag}`).toBe(true);
    }
  }

  expect(new Set(allIds).size, "unique example ids across batch").toBe(allIds.length);
  expect(new Set(allFilenames).size, "unique filenames across batch").toBe(allFilenames.length);
}

export function assertNodeImportsDocData(expectedByFile: Readonly<Record<string, Record<string, string>>>): void {
  const pairs: Array<{ rel: string; exportName: string; routeKey: string }> = [];
  for (const [rel, exports] of Object.entries(expectedByFile)) {
    for (const [exportName, routeKey] of Object.entries(exports)) {
      pairs.push({ rel, exportName, routeKey });
    }
  }
  const parts = Object.entries(expectedByFile).map(
    ([rel, exports]) =>
      `import(${JSON.stringify(`./${rel}`)}).then(m => { ${JSON.stringify(Object.keys(exports))}.forEach(k => { if (!m[k] || typeof m[k].routeKey !== "string") throw new Error("bad export " + k); out[k] = m[k].routeKey; }); })`,
  );
  const code = `const out = {}; Promise.all([${parts.join(",")}]).then(() => process.stdout.write(JSON.stringify(out))).catch(e => { process.stderr.write(String(e)); process.exit(1); });`;
  const r = spawnSync(process.execPath, ["--input-type=module", "-e", code], {
    cwd: ROOT,
    encoding: "utf8",
  });
  expect(r.status, r.stderr).toBe(0);
  const actual = JSON.parse(r.stdout) as Record<string, string>;
  for (const p of pairs) expect(actual[p.exportName]).toBe(p.routeKey);
}

export function expectedAvailableSections(
  data: DemoDocData,
  examples: readonly DemoDocExample[] | undefined,
): DemoDocSectionId[] {
  const has: Record<DemoDocSectionId, boolean> = {
    overview: Boolean(data.overview),
    playground: true,
    examples: Boolean(examples && examples.length > 0),
    api: Boolean(data.api),
    behavior: Boolean(data.behavior && data.behavior.length > 0),
    materials: Boolean(data.materials),
    related: Boolean((data.related && data.related.length > 0) || data.sourcePath),
  };
  return DEMO_DOC_SECTION_ORDER.filter((id) => has[id]);
}

export function renderInDocProviders(node: React.ReactElement) {
  return render(
    <I18nProvider>
      <MotionProvider enabled>{node}</MotionProvider>
    </I18nProvider>,
  );
}

/** Renders one DemoDoc route in EN and asserts canonical sections, TOC hrefs, examples outside Workbench and related links. */
export function assertDocShellRendered(
  data: DemoDocData,
  examples: readonly DemoDocExample[] | undefined,
): HTMLElement {
  expect(document.querySelectorAll("[data-demo-doc]")).toHaveLength(1);
  const ids = [...document.querySelectorAll("[data-doc-section]")].map((el) => el.getAttribute("data-doc-section"));
  expect(ids).toEqual(expectedAvailableSections(data, examples));

  const docRoot = document.querySelector("[data-demo-doc]") as HTMLElement;
  const nav = docRoot.querySelector(":scope > nav") as HTMLElement;
  expect(nav, "DemoDoc TOC nav direct child").not.toBeNull();
  expect(nav.getAttribute("aria-label")).toBe(EN["workbench.docTocLabel"]);
  const hrefs = [...nav.querySelectorAll("a")].map((a) => a.getAttribute("href"));
  expect(hrefs).toEqual(ids.map((id) => `#/${data.routeKey}?section=${id}`));
  for (const h of hrefs) expect(h).not.toMatch(/#(overview|playground|examples|api|behavior|materials|related)$/);

  const exSection = document.querySelector('[data-doc-section="examples"]') as HTMLElement | null;
  if (examples && examples.length > 0) {
    expect(exSection).not.toBeNull();
    expect(exSection!.closest("[data-workbench]")).toBeNull();
    for (const ex of examples) {
      const card = exSection!.querySelector(`[data-doc-example="${ex.id}"]`) as HTMLElement | null;
      expect(card, `example card ${ex.id}`).not.toBeNull();
      expect(card!.closest("[data-workbench-stage]")).toBeNull();
      expect(card!.closest("[data-workbench-gallery]")).toBeNull();
      expect(card!.closest("[data-workbench]")).toBeNull();
      const stage = card!.querySelector(`[data-doc-example-stage="${ex.id}"]`) as HTMLElement;
      expect(stage).not.toBeNull();
      const pre = card!.querySelector(":scope > [data-workbench-chrome] pre") as HTMLElement;
      expect(pre.textContent).toBe(ex.code);
      expect(pre.querySelectorAll("code span")).toHaveLength(0);
      expect(document.querySelectorAll(`[data-doc-example="${ex.id}"]`)).toHaveLength(1);
    }
  } else {
    expect(exSection).toBeNull();
  }

  const relSection = document.querySelector('[data-doc-section="related"]') as HTMLElement | null;
  if (data.related && data.related.length > 0) {
    expect(relSection).not.toBeNull();
    expect([...relSection!.querySelectorAll("a")].map((a) => a.getAttribute("href"))).toEqual(
      data.related.map((r) => `#/${r.route}`),
    );
  }
  return nav as HTMLElement;
}

/** Verifies TOC plain click uses hash-safe replaceState with NO DOM remount, and modified clicks stay native. */
export function assertTocNavigationNoRemount(nav: HTMLElement, routeKey: string): void {
  const replaceSpy = vi.spyOn(window.history, "replaceState");
  const playgroundBefore = document.querySelector('[data-doc-section="playground"]');
  expect(playgroundBefore).not.toBeNull();
  const targetId: DemoDocSectionId = document.getElementById("api") ? "api" : "related";
  const href = `#/${routeKey}?section=${targetId}`;
  const link = nav.querySelector(`a[href="${href}"]`) as HTMLAnchorElement | null;
  expect(link, `TOC link ${href}`).not.toBeNull();

  expect(fireEvent.click(link!, { button: 0 })).toBe(false);
  expect(replaceSpy).toHaveBeenCalledWith(null, "", href);
  expect(window.location.hash).toBe(href);
  expect(sectionParamFromHash(href)).toBe(targetId);
  expect(demoDocSectionHref(routeKey, targetId)).toBe(href);
  expect(link!.getAttribute("aria-current")).toBe("location");
  expect(document.querySelector('[data-doc-section="playground"]')).toBe(playgroundBefore);
  expect(document.activeElement?.getAttribute("data-doc-section")).toBe(targetId);

  replaceSpy.mockClear();
  for (const init of [{ ctrlKey: true }, { metaKey: true }, { shiftKey: true }, { altKey: true }, { button: 1 }]) {
    expect(fireEvent.click(link!, init)).toBe(true);
  }
  expect(replaceSpy).not.toHaveBeenCalled();
  replaceSpy.mockRestore();
}

/** Verifies bounded cold-mount alignment passes for a ?section=<id> hash and cleanup on unmount. */
export function assertColdSectionAlignment(node: React.ReactElement, routeKey: string, sectionId: string): void {
  vi.useFakeTimers();
  const scrolled: string[] = [];
  const spy = vi.spyOn(Element.prototype, "scrollIntoView").mockImplementation(function (this: Element) {
    scrolled.push(this.id);
  });
  window.location.hash = `#/${routeKey}?section=${sectionId}`;
  const view = renderInDocProviders(node);
  act(() => {
    vi.advanceTimersByTime(500);
  });
  expect(scrolled.length).toBeGreaterThan(0);
  expect(scrolled.every((id) => id === sectionId)).toBe(true);
  expect(window.location.hash).toBe(`#/${routeKey}?section=${sectionId}`);
  view.unmount();
  scrolled.length = 0;
  act(() => {
    vi.advanceTimersByTime(1000);
  });
  expect(scrolled).toHaveLength(0);
  spy.mockRestore();
  vi.useRealTimers();
  cleanup();
}

/** Standard pure-data + examples file hygiene: no runtime imports in *DocData.ts and JSON serializable. */
export function declaredInterfaceFields(
  relFile: string,
  interfaceName: string,
): Array<{ name: string; optional: boolean }> {
  const raw = fs.readFileSync(join(ROOT, relFile), "utf8");
  const clean = raw.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
  const re = new RegExp(`export interface ${interfaceName}(?:<[^>]*>)?[^{]*\\{([\\s\\S]*?)\\n\\}`, "m");
  const m = re.exec(clean);
  expect(m, `interface ${interfaceName} in ${relFile}`).toBeTruthy();
  return [...m![1]!.matchAll(/^\s*(\w+)(\?)?:/gm)].map((x) => ({ name: x[1]!, optional: x[2] === "?" }));
}

/** Checks curated props are a subset of real interface fields with matching required flags, and no native className dumped. */
export function assertPropsMatchInterface(
  doc: DemoDocData,
  relFile: string,
  interfaceName: string,
  expectedNames: readonly string[],
  extraInterfaces?: ReadonlyArray<{ relFile: string; interfaceName: string }>,
): void {
  expect(doc.api, `${doc.routeKey} has api`).toBeTruthy();
  const fields = [
    ...declaredInterfaceFields(relFile, interfaceName),
    ...(extraInterfaces ?? []).flatMap((x) => declaredInterfaceFields(x.relFile, x.interfaceName)),
  ];
  const fieldMap = new Map(fields.map((f) => [f.name, f]));
  const names = doc.api!.props.map((p) => p.name);
  expect(names).toEqual(expectedNames);
  expect(names).not.toContain("className");
  for (const p of doc.api!.props) {
    const f = fieldMap.get(p.name);
    expect(f, `${interfaceName} declares ${p.name} (no invented props)`).toBeTruthy();
    expect(Boolean(p.required), `required flag of ${p.name}`).toBe(!f!.optional);
  }
}

export function assertPureDocDataSource(relFile: string): void {
  const src = fs.readFileSync(join(ROOT, relFile), "utf8");
  for (const m of src.matchAll(/^\s*import\s+(?!type\b)/gm)) {
    throw new Error(`Unexpected runtime import in ${relFile}: ${m[0]}`);
  }
  expect(src).not.toContain("<div");
  expect(src).not.toContain('from "react"');
}
