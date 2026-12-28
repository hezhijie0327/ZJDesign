import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { TableOfContents } from "@hezhijie0327/zjdesign/layout";
import { Markdown, Streamdown } from "@hezhijie0327/zjdesign/markdown";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { buttonExamples } from "../playground/src/demos/docs/buttonExamples.tsx";
import { inputDocExamples } from "../playground/src/demos/docs/docsDFormsExamples.tsx";
import {
  markdownDocData,
  markdownTableDocData,
  streamdownDocData,
  tocDocData,
} from "../playground/src/demos/docs/docsDMarkdownDocData.ts";
import * as mdExamplesModule from "../playground/src/demos/docs/docsDMarkdownExamples.tsx";
import {
  markdownDocExamples,
  markdownTableDocExamples,
  streamdownDocExamples,
  tocDocExamples,
} from "../playground/src/demos/docs/docsDMarkdownExamples.tsx";
import { blockIslandsDocData, streamingEngineDocData } from "../playground/src/demos/docs/docsDMarkdownExtraDocData.ts";
import * as mdExtraExamplesModule from "../playground/src/demos/docs/docsDMarkdownExtraExamples.tsx";
import {
  blockIslandsDocExamples,
  streamingEngineDocExamples,
} from "../playground/src/demos/docs/docsDMarkdownExtraExamples.tsx";
import {
  EditorDemo,
  InlineDemo,
  MarkdownDemo,
  ReaderDemo,
  StreamdownDemo,
  TocDemo,
} from "../playground/src/demos/markdown.tsx";
import { MarkdownBlocksDemo, StreamingMarkdownLabDemo } from "../playground/src/demos/markdown-extra.tsx";
import { resolveRoute } from "../playground/src/lib/demos.ts";
import { enDocsD } from "../playground/src/lib/i18n/en/docsD.ts";
import { EN, type StringKey } from "../playground/src/lib/i18n/en.ts";
import { zhDocsD } from "../playground/src/lib/i18n/zh/docsD.ts";
import { ZH } from "../playground/src/lib/i18n/zh.ts";
import { getRouteNavRole } from "../playground/src/lib/taxonomy.ts";
import {
  demoDocSectionHref,
  resolveDocSectionFromHash,
  sectionParamFromHash,
} from "../playground/src/workbench/demoDocSection.ts";
import { DEMO_DOC_SECTION_ORDER } from "../playground/src/workbench/demoDocTypes.ts";
import * as layoutBarrel from "../src/layout/index.ts";
import * as markdownBarrel from "../src/markdown/index.ts";
import {
  assertDocI18nResolved,
  canonicalHtml,
  evaluateExampleModule,
  extractInterfacePropMap,
  ROOT,
  renderWithDocProviders,
  runExamplesTsc,
} from "./docsDTestUtils.tsx";

const MD_DOCS = [markdownDocData, streamdownDocData, markdownTableDocData, tocDocData] as const;
const EXTRA_DOCS = [streamingEngineDocData, blockIslandsDocData] as const;
const ALL_DOCS = [...MD_DOCS, ...EXTRA_DOCS] as const;

const EXAMPLES_BY_ROUTE: Record<string, typeof markdownDocExamples> = {
  "markdown/markdown": markdownDocExamples,
  "markdown/streamdown": streamdownDocExamples,
  "markdown/tables": markdownTableDocExamples,
  "markdown/toc": tocDocExamples,
  "markdown/streaming-engine": streamingEngineDocExamples,
  "markdown/block-islands": blockIslandsDocExamples,
};

const ALL_EXAMPLES = [...Object.values(EXAMPLES_BY_ROUTE).flat()];

const PROP_META: Record<
  string,
  { file: string; interfaceName: string; omittedProps: string[]; barrel: Record<string, unknown> }
> = {
  "markdown/markdown": {
    file: "src/markdown/Markdown.tsx",
    interfaceName: "MarkdownProps",
    omittedProps: ["className"],
    barrel: markdownBarrel as unknown as Record<string, unknown>,
  },
  "markdown/streamdown": {
    file: "src/markdown/StreamingMarkdown.tsx",
    interfaceName: "StreamingMarkdownProps",
    omittedProps: ["className", "normalize"],
    barrel: markdownBarrel as unknown as Record<string, unknown>,
  },
  "markdown/tables": {
    file: "src/markdown/MarkdownTable/MarkdownTable.tsx",
    interfaceName: "MarkdownTableProps",
    omittedProps: ["className", "style"],
    barrel: markdownBarrel as unknown as Record<string, unknown>,
  },
  "markdown/toc": {
    file: "src/layout/TableOfContents.tsx",
    interfaceName: "TableOfContentsProps",
    omittedProps: ["className"],
    barrel: layoutBarrel as unknown as Record<string, unknown>,
  },
  "markdown/streaming-engine": {
    file: "src/markdown/StreamingMarkdown.tsx",
    interfaceName: "StreamingMarkdownProps",
    omittedProps: ["className"],
    barrel: markdownBarrel as unknown as Record<string, unknown>,
  },
  "markdown/block-islands": {
    file: "src/markdown/CodeCard.tsx",
    interfaceName: "CodeCardProps",
    omittedProps: ["className"],
    barrel: markdownBarrel as unknown as Record<string, unknown>,
  },
};

const MARKDOWN_KEY_PREFIXES = [
  "demo.docsD.markdown.",
  "demo.docsD.streamdown.",
  "demo.docsD.table.",
  "demo.docsD.toc.",
  "demo.docsD.engine.",
  "demo.docsD.islands.",
];

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem("zj-design-lang", "en");
  localStorage.setItem("zj-theme", "light");
  window.location.hash = "";
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
  window.location.hash = "";
});

describe("Markdown DemoDoc scope, source-truth props and pure-data contracts", () => {
  it("documents only the 6 component-role markdown routes, keeping skill guides and markdown/reader editorial/geometry scenes", () => {
    expect(ALL_DOCS.map((d) => d.routeKey).sort()).toEqual(
      [
        "markdown/block-islands",
        "markdown/markdown",
        "markdown/streamdown",
        "markdown/streaming-engine",
        "markdown/tables",
        "markdown/toc",
      ].sort(),
    );
    for (const doc of ALL_DOCS) {
      expect(getRouteNavRole(doc.routeKey)).toBe("component");
      expect(resolveRoute(doc.routeKey)).not.toBeNull();
    }

    const mdSrc = fs.readFileSync("playground/src/demos/markdown.tsx", "utf8");
    const skillExports = [
      "InlineDemo",
      "HeadingsDemo",
      "ListsDemo",
      "CodeDemo",
      "CalloutDemo",
      "DetailsDemo",
      "MathDemo",
      "MermaidDemo",
      "AppFencesDemo",
      "ImagesDemo",
      "EditorDemo",
      "ReaderDemo",
    ];
    for (const name of skillExports) {
      const start = mdSrc.indexOf(`export function ${name}() {`);
      expect(start, `${name} export exists`).toBeGreaterThanOrEqual(0);
      const body = mdSrc.slice(start, mdSrc.indexOf("\n}\n", start));
      expect(body, `${name} must stay without DemoDoc`).not.toContain("DemoDoc");
    }
  });

  it("matches curated props to source interfaces (Streamdown Omit mapped to StreamingMarkdownProps) and real defaults", () => {
    for (const doc of ALL_DOCS) {
      expect(fs.existsSync(path.join(ROOT, doc.sourcePath!))).toBe(true);
      const meta = PROP_META[doc.routeKey]!;
      const declared = extractInterfacePropMap(meta.file, meta.interfaceName);
      const expected = [...declared.keys()].filter((n) => !meta.omittedProps.includes(n)).sort();
      expect(doc.api!.props.map((p) => p.name).sort(), `${doc.routeKey} prop names`).toEqual(expected);

      for (const prop of doc.api!.props) {
        const decl = declared.get(prop.name)!;
        expect(prop.required ?? false, `${doc.routeKey}.${prop.name} required`).toBe(!decl.optional);
      }
      const inhText = (doc.api!.inheritanceKeys ?? []).map((k) => EN[k]).join(" ");
      for (const omitted of meta.omittedProps) {
        expect(inhText, `${doc.routeKey} inheritance covers ${omitted}`).toContain(omitted);
      }
      expect(meta.barrel[doc.componentName], `${doc.componentName} exported from ${doc.importFrom}`).toBeTruthy();
    }

    // Streamdown type-level Omit matches source definition verbatim
    const streamSrc = fs.readFileSync("src/markdown/Streamdown.tsx", "utf8");
    expect(streamSrc).toContain('export type StreamdownProps = Omit<StreamingMarkdownProps, "normalize">;');
    expect(streamSrc).toContain("<StreamingMarkdown {...props} normalize />");

    expect(markdownDocData.api!.props.find((p) => p.name === "htmlMode")?.defaultValue).toBe('"escape"');
    expect(streamdownDocData.api!.props.find((p) => p.name === "smoothing")?.defaultValue).toBe('"balanced"');
    expect(tocDocData.api!.props.find((p) => p.name === "variant")?.defaultValue).toBe('"rail"');
    expect(blockIslandsDocData.api!.props.find((p) => p.name === "highlight")?.defaultValue).toBe("true");
    expect(blockIslandsDocData.api!.props.find((p) => p.name === "wrap")?.defaultValue).toBe("false");
  });

  it("validates type names exported from barrels, fragments, related routes and exact titles", () => {
    const barrelAll: Record<string, unknown> = {
      ...(markdownBarrel as unknown as Record<string, unknown>),
      ...(layoutBarrel as unknown as Record<string, unknown>),
    };
    const typeNames: string[] = [];
    for (const doc of ALL_DOCS) {
      for (const t of doc.api!.types ?? []) {
        typeNames.push(t.name);
        expect(t.definition.trim().length).toBeGreaterThan(3);
      }
      for (const frag of doc.materials?.fragments ?? []) {
        expect(fs.readFileSync("src/styles/fragments.ts", "utf8")).toContain(`export const ${frag} =`);
      }
      const relRoutes = doc.related!.map((r) => r.route);
      expect(new Set(relRoutes).size).toBe(relRoutes.length);
      expect(relRoutes).not.toContain(doc.routeKey);
      for (const rel of doc.related!) {
        const resolved = resolveRoute(rel.route);
        expect(resolved, rel.route).not.toBeNull();
        expect(getRouteNavRole(rel.route)).toBe("component");
        expect(resolved!.entry.title).toBe(rel.label);
      }
    }
    // Verify exported type aliases/interfaces exist as exported type names in source barrel files
    const mdIndex = fs.readFileSync("src/markdown/index.ts", "utf8");
    const layoutIndex = fs.readFileSync("src/layout/index.ts", "utf8");
    for (const t of typeNames) {
      expect(`${mdIndex}\n${layoutIndex}`, `type ${t} exported`).toContain(t);
    }
    expect(barrelAll.Markdown).toBeTruthy();
  });

  it("is pure Node-importable JSON data, keeps examples in lazy owners only and has exact EN/ZH parity without orphans", () => {
    for (const rel of [
      "playground/src/demos/docs/docsDMarkdownDocData.ts",
      "playground/src/demos/docs/docsDMarkdownExtraDocData.ts",
    ]) {
      const src = fs.readFileSync(rel, "utf8");
      for (const m of src.matchAll(/^\s*import\s+(?!type\b)/gm)) {
        throw new Error(`runtime import in pure data ${rel}: ${m[0]}`);
      }
      expect(src).not.toContain("Examples");
    }
    for (const doc of ALL_DOCS) expect(JSON.parse(JSON.stringify(doc))).toEqual(doc);

    const r = spawnSync(
      process.execPath,
      [
        "--input-type=module",
        "-e",
        `Promise.all([import("./playground/src/demos/docs/docsDMarkdownDocData.ts"), import("./playground/src/demos/docs/docsDMarkdownExtraDocData.ts")]).then(([a, b]) => { const docs = [...Object.values(a), ...Object.values(b)].filter(v => v && typeof v === "object" && "routeKey" in v); process.stdout.write(String(docs.length)); })`,
      ],
      { cwd: ROOT, encoding: "utf8" },
    );
    expect(r.status, r.stderr).toBe(0);
    expect(r.stdout).toBe("6");

    expect(fs.existsSync("playground/src/demos/docs/index.ts")).toBe(false);
    expect(Object.keys(zhDocsD).sort()).toEqual(Object.keys(enDocsD).sort());

    const walk = (dir: string): string[] =>
      fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
        const p = path.join(dir, entry.name);
        return entry.isDirectory() ? walk(p) : /\.tsx?$/.test(entry.name) ? [p.replaceAll("\\", "/")] : [];
      });
    const allSrcFiles = walk("playground/src");

    for (const [mod, ownFile, moduleToken, demoFile] of [
      [
        mdExamplesModule,
        "playground/src/demos/docs/docsDMarkdownExamples.tsx",
        "docsDMarkdownExamples",
        "playground/src/demos/markdown.tsx",
      ],
      [
        mdExtraExamplesModule,
        "playground/src/demos/docs/docsDMarkdownExtraExamples.tsx",
        "docsDMarkdownExtraExamples",
        "playground/src/demos/markdown-extra.tsx",
      ],
    ] as const) {
      const importers = allSrcFiles
        .filter((f) => f !== ownFile)
        .filter((f) => fs.readFileSync(f, "utf8").includes(moduleToken));
      expect(importers, `importers of module ${moduleToken}`).toEqual([demoFile]);
      const ownerSrc = fs.readFileSync(demoFile, "utf8");
      for (const exportName of Object.keys(mod)) {
        expect(ownerSrc.includes(exportName), `${demoFile} uses ${exportName}`).toBe(true);
      }
    }

    const used = new Set<string>();
    for (const doc of ALL_DOCS)
      for (const k of assertDocI18nResolved(doc, EXAMPLES_BY_ROUTE[doc.routeKey]!)) used.add(k);
    for (const k of Object.keys(enDocsD)) {
      if (MARKDOWN_KEY_PREFIXES.some((p) => k.startsWith(p))) {
        expect(used.has(k), `orphan markdown key ${k}`).toBe(true);
        expect(ZH[k as StringKey]).toMatch(/[\u3400-\u9fff]/);
      }
    }

    const filenames = ALL_EXAMPLES.map((e) => e.filename);
    expect(new Set(filenames).size).toBe(filenames.length);
    const taken = new Set(
      [...buttonExamples, ...inputDocExamples, ...markdownDocExamples.slice(0, 0)].map((e) => e.filename),
    );
    for (const ex of ALL_EXAMPLES) {
      expect(ex.filename.endsWith(".tsx")).toBe(true);
      expect(ex.filename).not.toBe("Markdown.tsx");
      expect(ex.filename).not.toBe("Streamdown.tsx");
      expect(ex.filename).not.toBe("CodeCard.tsx");
      expect(ex.filename).not.toBe("TableOfContents.tsx");
      if (!ALL_EXAMPLES.includes(ex)) expect(taken.has(ex.filename)).toBe(false);
      for (const formEx of inputDocExamples) expect(formEx.filename).not.toBe(ex.filename);
    }
  });
});

describe("Markdown examples real tsc, DOM parity and source-truth behaviors", () => {
  it("compiles all 12 example modules with strict tsc and catches missing import negatively", () => {
    const files: Record<string, string> = {};
    for (const ex of ALL_EXAMPLES) files[ex.filename] = ex.code;
    const ok = runExamplesTsc(files);
    expect(ok.status, ok.output).toBe(0);
    expect(ok.output).toBe("");

    const broken = markdownDocExamples[0]!.code
      .split("\n")
      .filter((l) => !l.includes('from "@hezhijie0327/zjdesign/markdown"'))
      .join("\n");
    const bad = runExamplesTsc({ "missing-markdown-import": broken });
    expect(bad.status).not.toBe(0);
    expect(bad.output).toContain("TS2304");
  }, 180_000);

  it("renders all 12 example specimens and evaluated code modules to identical canonical DOM", async () => {
    for (const ex of ALL_EXAMPLES) {
      const Comp = await evaluateExampleModule(ex.code);
      const a = renderWithDocProviders(ex.specimen);
      const b = renderWithDocProviders(<Comp />);
      expect(canonicalHtml(b.container.firstElementChild), `DOM parity for ${ex.id}`).toBe(
        canonicalHtml(a.container.firstElementChild),
      );
      a.unmount();
      b.unmount();
    }
  }, 60_000);

  it("verifies Markdown htmlMode escape vs allow, open code fence plain shell and TableOfContents extractToc ID sync", async () => {
    const esc = renderWithDocProviders(<Markdown>{"Inline <u>under</u> text."}</Markdown>);
    expect(esc.container.textContent).toContain("<u>under</u>");
    expect(esc.container.querySelector("u")).toBeNull();
    esc.unmount();

    const allow = renderWithDocProviders(<Markdown htmlMode="allow">{"Inline <u>under</u> text."}</Markdown>);
    expect(allow.container.querySelector("u")?.textContent).toBe("under");
    allow.unmount();

    // Open-fence example renders plain CodeCard shell (highlight=false) and visible code + 1 caret
    const OpenComp = await evaluateExampleModule(streamingEngineDocExamples[0]!.code);
    const open = renderWithDocProviders(<OpenComp />);
    expect(open.container.querySelector(".code-card pre")?.textContent).toContain("export const budgetMs = 120;");
    expect(open.container.querySelectorAll(".zjs-inline-caret")).toHaveLength(1);
    open.unmount();

    // Streamdown settled has 0 carets; unsettled has 1
    const s1 = renderWithDocProviders(<Streamdown content="Hello **world" settled />);
    expect(s1.container.querySelectorAll(".zjs-inline-caret")).toHaveLength(0);
    s1.unmount();
    const s2 = renderWithDocProviders(<Streamdown content="Hello world" />);
    expect(s2.container.querySelectorAll(".zj-streaming-tail").length).toBeGreaterThanOrEqual(1);
    expect(s2.container.querySelectorAll(".zjs-inline-caret")).toHaveLength(0);
    s2.unmount();

    // extractToc + Markdown heading IDs match, depth-3 filter drops #### heading
    const TocComp = await evaluateExampleModule(tocDocExamples[1]!.code);
    const t = renderWithDocProviders(<TocComp />);
    const links = [...t.container.querySelectorAll('nav a[href^="#"]')] as HTMLAnchorElement[];
    expect(links.length).toBeGreaterThanOrEqual(3);
    for (const a of links) {
      const id = (a.getAttribute("href") ?? "").slice(1);
      expect(t.container.querySelector(`#${CSS.escape(id)}`), `heading id ${id} exists`).toBeTruthy();
    }
    expect(links.map((a) => a.textContent)).not.toContain("Implementation detail");
    t.unmount();

    // Empty TOC renders nothing at all
    const empty = render(<TableOfContents items={[]} />);
    expect(empty.container.innerHTML).toBe("");
  }, 60_000);
});

describe("Markdown DemoDoc integration, skill non-regression and hash TOC", () => {
  function expectedSections(doc: (typeof ALL_DOCS)[number]) {
    const has: Record<string, boolean> = {
      overview: Boolean(doc.overview),
      playground: true,
      examples: Boolean(EXAMPLES_BY_ROUTE[doc.routeKey]?.length),
      api: Boolean(doc.api),
      behavior: Boolean(doc.behavior?.length),
      materials: Boolean(doc.materials),
      related: Boolean(doc.related?.length || doc.sourcePath),
    };
    return DEMO_DOC_SECTION_ORDER.filter((id) => has[id]);
  }

  it("renders MarkdownDemo, TocDemo, MarkdownBlocksDemo with DemoDoc while ReaderDemo and skill demos stay non-DemoDoc", () => {
    const { container } = renderWithDocProviders(<MarkdownDemo />);
    expect(container.querySelectorAll("[data-demo-doc]")).toHaveLength(1);
    expect(
      [...container.querySelectorAll("[data-doc-section]")].map((e) => e.getAttribute("data-doc-section")),
    ).toEqual(expectedSections(markdownDocData));
    // No materials section forced on Markdown
    expect(container.querySelector('[data-doc-section="materials"]')).toBeNull();
    expect(container.querySelector('[data-doc-section="playground"] h2')).not.toBeNull();
    for (const ex of markdownDocExamples) {
      const card = container.querySelector(`[data-doc-example="${ex.id}"]`) as HTMLElement;
      expect(card).toBeTruthy();
      expect(card.closest("[data-workbench-stage]")).toBeNull();
      expect(card.closest("[data-workbench-gallery]")).toBeNull();
      expect(card.querySelector("pre")?.textContent).toBe(ex.code);
    }
    cleanup();

    const tocView = renderWithDocProviders(<TocDemo />);
    expect(tocView.container.querySelectorAll("[data-demo-doc]")).toHaveLength(1);
    expect(tocView.container.querySelectorAll("nav a").length).toBeGreaterThan(0);
    cleanup();

    const islView = renderWithDocProviders(<MarkdownBlocksDemo />);
    expect(islView.container.querySelectorAll("[data-demo-doc]")).toHaveLength(1);
    expect(islView.container.querySelectorAll("[data-doc-section]")).toHaveLength(
      expectedSections(blockIslandsDocData).length,
    );
    cleanup();

    const reader = renderWithDocProviders(<ReaderDemo />);
    expect(reader.container.querySelector("[data-demo-doc]")).toBeNull();
    // Reader's PageFrame root keeps direct-child relationship with its parent DOM container
    expect(reader.container.firstElementChild?.className).toContain("max-w-7xl");
    cleanup();

    const inline = renderWithDocProviders(<InlineDemo />);
    expect(inline.container.querySelector("[data-demo-doc]")).toBeNull();
    cleanup();

    // EditorDemo is a skill page (MarkdownEditor) — also must stay editorial
    const ed = renderWithDocProviders(<EditorDemo />);
    expect(ed.container.querySelector("[data-demo-doc]")).toBeNull();
  }, 60_000);

  it("renders ZH parity on StreamdownDemo and preserves non-remount TOC replaceState behavior", async () => {
    localStorage.setItem("zj-design-lang", "zh");
    const { container } = renderWithDocProviders(<StreamdownDemo />);
    const sections = expectedSections(streamdownDocData);
    expect([...container.querySelectorAll("[data-doc-section] > h2")].map((h) => h.textContent)).toEqual(
      sections.map((id) => ZH[`workbench.docSection${id[0]!.toUpperCase()}${id.slice(1)}` as StringKey]),
    );
    await waitFor(() => {
      for (const prop of streamdownDocData.api!.props) {
        expect(container.querySelector(`[data-doc-prop="${prop.name}"]`)?.textContent).toContain(ZH[prop.noteKey]);
      }
    });
    cleanup();

    localStorage.setItem("zj-design-lang", "en");
    vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    vi.spyOn(Element.prototype, "scrollIntoView").mockImplementation(() => {});
    const replaceSpy = vi.spyOn(window.history, "replaceState");
    const view = renderWithDocProviders(<MarkdownDemo />);
    const rootEl = view.container.querySelector("[data-demo-doc]") as HTMLElement;
    (rootEl as unknown as Record<string, unknown>).__dProbe = "kept";

    const nav = screen.getByRole("navigation", { name: EN["workbench.docTocLabel"] });
    const apiLink = nav.querySelector('a[href="#/markdown/markdown?section=api"]') as HTMLAnchorElement;
    expect(apiLink).toBeTruthy();
    expect(demoDocSectionHref("markdown/markdown", "api")).toBe("#/markdown/markdown?section=api");
    expect(sectionParamFromHash("#/markdown/markdown?section=api")).toBe("api");
    expect(resolveDocSectionFromHash("#/markdown/markdown?section=api", sections)).toBe("api");

    fireEvent.click(apiLink, { button: 0 });
    expect(replaceSpy).toHaveBeenCalledWith(null, "", "#/markdown/markdown?section=api");
    expect(window.location.hash).toBe("#/markdown/markdown?section=api");
    expect((rootEl as unknown as Record<string, unknown>).__dProbe).toBe("kept");
  });

  it("cold-loads #/markdown/streaming-engine?section=api with bounded alignment and cancels timers on unmount", () => {
    vi.useFakeTimers();
    window.location.hash = "#/markdown/streaming-engine?section=api";
    const calls: string[] = [];
    vi.spyOn(Element.prototype, "scrollIntoView").mockImplementation(function (this: Element) {
      calls.push(this.id);
    });
    const view = renderWithDocProviders(<StreamingMarkdownLabDemo />);
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(calls.length).toBeGreaterThanOrEqual(3);
    expect(calls.every((id) => id === "api")).toBe(true);
    expect(window.location.hash).toBe("#/markdown/streaming-engine?section=api");
    view.unmount();
    calls.length = 0;
    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(calls).toHaveLength(0);
  });
});
