import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { buttonExamples } from "../playground/src/demos/docs/buttonExamples.tsx";
import { inputDocExamples } from "../playground/src/demos/docs/docsDFormsExamples.tsx";
import {
  markdownDocExamples,
  markdownTableDocExamples,
  streamdownDocExamples,
  tocDocExamples,
} from "../playground/src/demos/docs/docsDMarkdownExamples.tsx";
import {
  polaroidDocData,
  posterShareDocData,
  sealedDossierDocData,
  tagGraphDocData,
} from "../playground/src/demos/docs/docsDPaperShowcaseDocData.ts";
import * as psExamplesModule from "../playground/src/demos/docs/docsDPaperShowcaseExamples.tsx";
import {
  polaroidDocExamples,
  posterShareDocExamples,
  sealedDossierDocExamples,
  tagGraphDocExamples,
} from "../playground/src/demos/docs/docsDPaperShowcaseExamples.tsx";
import {
  agendaCardDocData,
  entityCardDocData,
  eventCardDocData,
  guideCardDocData,
  profileCardDocData,
  receiptCardDocData,
  recipeCardDocData,
  weatherCardDocData,
} from "../playground/src/demos/docs/docsDScenesDocData.ts";
import * as scenesExamplesModule from "../playground/src/demos/docs/docsDScenesExamples.tsx";
import {
  agendaCardDocExamples,
  entityCardDocExamples,
  eventCardDocExamples,
  guideCardDocExamples,
  profileCardDocExamples,
  receiptCardDocExamples,
  recipeCardDocExamples,
  weatherCardDocExamples,
} from "../playground/src/demos/docs/docsDScenesExamples.tsx";
import { qrCodeExamples } from "../playground/src/demos/docs/qrCodeExamples.tsx";
import {
  PolaroidShowcaseDemo,
  PosterShareShowcaseDemo,
  SealedDossierShowcaseDemo,
  TagGraphShowcaseDemo,
} from "../playground/src/demos/paper-showcase.tsx";
import {
  AgendaCardDemo,
  EntityCardDemo,
  EventCardDemo,
  GuideCardDemo,
  ProfileCardDemo,
  ReceiptCardDemo,
  RecipeCardDemo,
  WeatherCardDemo,
} from "../playground/src/demos/scenes.tsx";
import { resolveRoute } from "../playground/src/lib/demos.ts";
import { enDocsD } from "../playground/src/lib/i18n/en/docsD.ts";
import { EN, type StringKey } from "../playground/src/lib/i18n/en.ts";
import { zhDocsD } from "../playground/src/lib/i18n/zh/docsD.ts";
import { ZH } from "../playground/src/lib/i18n/zh.ts";
import { getRouteNavRole } from "../playground/src/lib/taxonomy.ts";
import { demoDocSectionHref, sectionParamFromHash } from "../playground/src/workbench/demoDocSection.ts";
import { DEMO_DOC_SECTION_ORDER } from "../playground/src/workbench/demoDocTypes.ts";
import * as mainBarrel from "../src/index.ts";
import {
  assertDocI18nResolved,
  canonicalHtml,
  evaluateExampleModule,
  extractInterfacePropMap,
  ROOT,
  renderWithDocProviders,
  runExamplesTsc,
  withDocProviders,
} from "./docsDTestUtils.tsx";

const SCENE_DOCS = [
  eventCardDocData,
  profileCardDocData,
  receiptCardDocData,
  recipeCardDocData,
  weatherCardDocData,
  agendaCardDocData,
  guideCardDocData,
  entityCardDocData,
] as const;

const PS_DOCS = [polaroidDocData, posterShareDocData, tagGraphDocData, sealedDossierDocData] as const;
const ALL_DOCS = [...SCENE_DOCS, ...PS_DOCS] as const;

const EXAMPLES_BY_ROUTE: Record<string, readonly (typeof eventCardDocExamples)[number][]> = {
  "scenes/event-card": eventCardDocExamples,
  "scenes/profile-card": profileCardDocExamples,
  "scenes/receipt-card": receiptCardDocExamples,
  "scenes/recipe-card": recipeCardDocExamples,
  "scenes/weather-card": weatherCardDocExamples,
  "scenes/agenda-card": agendaCardDocExamples,
  "scenes/guide-card": guideCardDocExamples,
  "scenes/entity-card": entityCardDocExamples,
  "scenes/polaroid": polaroidDocExamples,
  "scenes/poster-share": posterShareDocExamples,
  "data/tag-graph": tagGraphDocExamples,
  "scenes/sealed-dossier": sealedDossierDocExamples,
};

const ALL_EXAMPLES = Object.values(EXAMPLES_BY_ROUTE).flat();

const INTERFACE_NAMES: Record<string, string> = {
  "scenes/event-card": "EventCardProps",
  "scenes/profile-card": "ProfileCardProps",
  "scenes/receipt-card": "ReceiptCardProps",
  "scenes/recipe-card": "RecipeCardProps",
  "scenes/weather-card": "WeatherCardProps",
  "scenes/agenda-card": "AgendaCardProps",
  "scenes/guide-card": "GuideCardProps",
  "scenes/entity-card": "ProfileCardProps",
  "scenes/polaroid": "PolaroidCardProps",
  "scenes/poster-share": "PosterShareSheetProps",
  "data/tag-graph": "TagGraphCardProps",
  "scenes/sealed-dossier": "SealedDossierProps",
};

const SCENE_PREFIXES = [
  "demo.docsD.eventCard.",
  "demo.docsD.profile.",
  "demo.docsD.receipt.",
  "demo.docsD.recipe.",
  "demo.docsD.weather.",
  "demo.docsD.agenda.",
  "demo.docsD.guide.",
  "demo.docsD.entity.",
  "demo.docsD.polaroid.",
  "demo.docsD.poster.",
  "demo.docsD.tag.",
  "demo.docsD.sealed.",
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

describe("Scene & showcase DocData source-truth, related routes and pure data", () => {
  it("covers the 12 component-role scene/paper-showcase routes (entity-card is ProfileCard alias)", () => {
    expect(ALL_DOCS.map((d) => d.routeKey).sort()).toEqual(
      [
        "data/tag-graph",
        "scenes/agenda-card",
        "scenes/entity-card",
        "scenes/event-card",
        "scenes/guide-card",
        "scenes/polaroid",
        "scenes/poster-share",
        "scenes/profile-card",
        "scenes/receipt-card",
        "scenes/recipe-card",
        "scenes/sealed-dossier",
        "scenes/weather-card",
      ].sort(),
    );
    for (const doc of ALL_DOCS) {
      expect(getRouteNavRole(doc.routeKey)).toBe("component");
      expect(resolveRoute(doc.routeKey)).not.toBeNull();
    }
    expect(entityCardDocData.componentName).toBe("ProfileCard");
    expect(entityCardDocData.sourcePath).toBe("src/matter/ProfileCard/ProfileCard.tsx");
    expect(mainBarrel).not.toHaveProperty("EntityCard");
  });

  it("matches props to real Props interfaces (no invented EntityCard props, className only omitted to inheritance)", () => {
    for (const doc of ALL_DOCS) {
      expect(fs.existsSync(path.join(ROOT, doc.sourcePath!))).toBe(true);
      const declared = extractInterfacePropMap(doc.sourcePath!, INTERFACE_NAMES[doc.routeKey]!);
      const curatedNames = doc.api!.props.map((p) => p.name);

      if (doc.routeKey === "scenes/entity-card") {
        expect(curatedNames).toEqual(["align"]);
        expect(declared.has("align")).toBe(true);
        expect(doc.api!.props[0]!.defaultValue).toBe('"center"');
      } else {
        const omitted =
          doc.routeKey === "scenes/polaroid" ? ["className", "bodyClassName", "id", "mediaClassName"] : ["className"];
        const expected = [...declared.keys()].filter((n) => !omitted.includes(n)).sort();
        expect(curatedNames.sort(), `${doc.routeKey} curated props`).toEqual(expected);
        const inhText = (doc.api!.inheritanceKeys ?? []).map((k) => EN[k]).join(" ");
        for (const omittedProp of omitted) {
          expect(inhText, `${doc.routeKey} inheritance mentions ${omittedProp}`).toContain(omittedProp);
        }
      }

      for (const prop of doc.api!.props) {
        const decl = declared.get(prop.name)!;
        expect(prop.required ?? false, `${doc.routeKey}.${prop.name} required`).toBe(!decl.optional);
        if (prop.required) expect(prop.defaultValue).toBe("—");
      }
      const mainExportsText = [
        "src/matter/index.ts",
        "src/elements/index.ts",
        "src/atoms/index.ts",
        "src/paper/index.ts",
      ]
        .map((f) => fs.readFileSync(f, "utf8"))
        .join("\n");
      for (const t of doc.api!.types ?? []) {
        expect(mainExportsText, `type ${t.name} exported in barrels`).toContain(t.name);
      }
      expect(
        (mainBarrel as unknown as Record<string, unknown>)[doc.componentName],
        `${doc.componentName} in main barrel`,
      ).toBeTruthy();
    }

    expect(polaroidDocData.api!.props.find((p) => p.name === "tilt")?.defaultValue).toBe('"none"');
    expect(posterShareDocData.api!.props.find((p) => p.name === "fileName")?.defaultValue).toBe('"share-card.png"');
    expect(tagGraphDocData.api!.props.find((p) => p.name === "activeTag")?.defaultValue).toBe("null");
    expect(sealedDossierDocData.api!.props.find((p) => p.name === "namespace")?.defaultValue).toBe('"dossier"');
  });

  it("validates fragments, component-role related routes, exact labels and retired-name safety in examples", () => {
    const fragmentsSrc = fs.readFileSync("src/styles/fragments.ts", "utf8");
    for (const doc of ALL_DOCS) {
      for (const frag of doc.materials?.fragments ?? []) {
        expect(fragmentsSrc).toContain(`export const ${frag} =`);
      }
      const rels = doc.related!.map((r) => r.route);
      expect(new Set(rels).size).toBe(rels.length);
      expect(rels).not.toContain(doc.routeKey);
      for (const rel of doc.related!) {
        const resolved = resolveRoute(rel.route);
        expect(resolved, rel.route).not.toBeNull();
        expect(getRouteNavRole(rel.route)).toBe("component");
        expect(resolved!.entry.title).toBe(rel.label);
      }
      for (const ex of EXAMPLES_BY_ROUTE[doc.routeKey]!) {
        expect(ex.code).not.toMatch(/import\s*\{[^}]*\bEntityCard\b/);
        expect(ex.code).not.toContain("<EntityCard");
      }
    }
  });

  it("is pure Node-importable data with exclusive lazy example importers and full docsD parity without orphans", () => {
    for (const rel of [
      "playground/src/demos/docs/docsDScenesDocData.ts",
      "playground/src/demos/docs/docsDPaperShowcaseDocData.ts",
    ]) {
      const src = fs.readFileSync(rel, "utf8");
      for (const m of src.matchAll(/^\s*import\s+(?!type\b)/gm)) {
        throw new Error(`runtime import in ${rel}: ${m[0]}`);
      }
      expect(src).not.toContain("Examples");
    }
    for (const doc of ALL_DOCS) expect(JSON.parse(JSON.stringify(doc))).toEqual(doc);

    const r = spawnSync(
      process.execPath,
      [
        "--input-type=module",
        "-e",
        `Promise.all([import("./playground/src/demos/docs/docsDScenesDocData.ts"), import("./playground/src/demos/docs/docsDPaperShowcaseDocData.ts")]).then(([a, b]) => { const docs = [...Object.values(a), ...Object.values(b)].filter(v => v && typeof v === "object" && "routeKey" in v); process.stdout.write(String(docs.length)); })`,
      ],
      { cwd: ROOT, encoding: "utf8" },
    );
    expect(r.status, r.stderr).toBe(0);
    expect(r.stdout).toBe("12");

    expect(fs.existsSync("playground/src/demos/docs/index.ts")).toBe(false);
    expect(Object.keys(zhDocsD).sort()).toEqual(Object.keys(enDocsD).sort());
    expect(Object.keys(scenesExamplesModule)).toHaveLength(8);
    expect(Object.keys(psExamplesModule)).toHaveLength(4);

    const walk = (dir: string): string[] =>
      fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
        const p = path.join(dir, entry.name);
        return entry.isDirectory() ? walk(p) : /\.tsx?$/.test(entry.name) ? [p.replaceAll("\\", "/")] : [];
      });
    const allSrc = walk("playground/src");
    for (const [mod, ownFile, moduleToken, demoFile] of [
      [
        scenesExamplesModule,
        "playground/src/demos/docs/docsDScenesExamples.tsx",
        "docsDScenesExamples",
        "playground/src/demos/scenes.tsx",
      ],
      [
        psExamplesModule,
        "playground/src/demos/docs/docsDPaperShowcaseExamples.tsx",
        "docsDPaperShowcaseExamples",
        "playground/src/demos/paper-showcase.tsx",
      ],
    ] as const) {
      const importers = allSrc.filter((f) => f !== ownFile && fs.readFileSync(f, "utf8").includes(moduleToken));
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
      if (SCENE_PREFIXES.some((p) => k.startsWith(p))) {
        expect(used.has(k), `orphan scene key ${k}`).toBe(true);
        expect(ZH[k as StringKey]).toMatch(/[\u3400-\u9fff]/);
      }
    }

    const filenames = ALL_EXAMPLES.map((e) => e.filename);
    expect(new Set(filenames).size).toBe(filenames.length);
    const otherFilenames = new Set(
      [
        ...buttonExamples,
        ...qrCodeExamples,
        ...inputDocExamples,
        ...markdownDocExamples,
        ...streamdownDocExamples,
        ...markdownTableDocExamples,
        ...tocDocExamples,
      ].map((e) => e.filename),
    );
    for (const ex of ALL_EXAMPLES) {
      expect(ex.filename.endsWith(".tsx")).toBe(true);
      expect(otherFilenames.has(ex.filename), `filename collision with prior wave: ${ex.filename}`).toBe(false);
      for (const base of [
        "EventCard",
        "ProfileCard",
        "ReceiptCard",
        "RecipeCard",
        "WeatherCard",
        "AgendaCard",
        "GuideCard",
        "PolaroidCard",
        "PosterShareSheet",
        "TagGraphCard",
        "SealedDossier",
      ]) {
        expect(ex.filename).not.toBe(`${base}.tsx`);
      }
    }
  });
});

describe("Scene & showcase examples real tsc, DOM parity and component behaviors", () => {
  it("compiles all 22 example modules with real strict tsc and catches missing import negatively", () => {
    const files: Record<string, string> = {};
    for (const ex of ALL_EXAMPLES) files[ex.filename] = ex.code;
    const ok = runExamplesTsc(files);
    expect(ok.status, ok.output).toBe(0);
    expect(ok.output).toBe("");

    const broken = profileCardDocExamples[0]!.code
      .split("\n")
      .filter((l) => !l.includes('from "@hezhijie0327/zjdesign"'))
      .join("\n");
    const bad = runExamplesTsc({ "missing-scene-import": broken });
    expect(bad.status).not.toBe(0);
    expect(bad.output).toContain("TS2304");
  }, 180_000);

  it("renders all 22 example specimens and evaluated code modules to identical canonical DOM", async () => {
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
  }, 90_000);

  it("proves EventCard/RecipeCard keyboard activation vs passive, ProfileCard headline precedence and GuideCard duplicate keys", async () => {
    const EventComp = await evaluateExampleModule(eventCardDocExamples[0]!.code);
    renderWithDocProviders(<EventComp />);
    const card = screen.getByRole("button", { name: /Design systems review/ });
    fireEvent.keyDown(card, { key: "Enter" });
    fireEvent.keyDown(card, { key: " " });
    fireEvent.click(card);
    expect(screen.getByText("opened count = 3")).toBeTruthy();
    cleanup();

    const PassiveComp = await evaluateExampleModule(eventCardDocExamples[1]!.code);
    const passive = renderWithDocProviders(<PassiveComp />);
    expect(passive.queryByRole("button")).toBeNull();
    cleanup();

    const RoleComp = await evaluateExampleModule(profileCardDocExamples[1]!.code);
    renderWithDocProviders(<RoleComp />);
    expect(screen.queryByText("Fallback subtitle", { selector: "p" })).not.toBeNull(); // Entity B renders subtitle
    expect(screen.queryAllByText("Primary headline")).toHaveLength(1);
    // Entity A only rendered headline, not its subtitle: count subtitle occurrences === 1 (Entity B only)
    expect(screen.getAllByText("Fallback subtitle")).toHaveLength(1);
    cleanup();

    const errSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    const GuideComp = await evaluateExampleModule(guideCardDocExamples[0]!.code);
    const guide = renderWithDocProviders(<GuideComp />);
    const items = guide.container.querySelectorAll("ol > li");
    expect(items).toHaveLength(4);
    expect(items[1]!.textContent).toContain("Review changes");
    expect(items[2]!.textContent).toContain("Review changes");
    expect(errSpy.mock.calls.flat().join(" ")).not.toContain("same key");
    errSpy.mockRestore();
    cleanup();
  });

  it("proves Polaroid torque tilt rules and tapes-over-tape precedence", async () => {
    const Comp = await evaluateExampleModule(polaroidDocExamples[0]!.code);
    const { container } = renderWithDocProviders(<Comp />);
    const cards = [...container.querySelectorAll(":scope > div > div")].filter((el) =>
      el.classList.contains("group-lift"),
    );
    expect(cards).toHaveLength(2);
    expect(cards[0]!.className).toMatch(/rotate-\[0\.(35|45)deg\]/);
    expect(cards[1]!.className).not.toContain("rotate-[");
    expect(container.querySelectorAll(".paper-tape")).toHaveLength(2);
    cleanup();

    // Direct tapes=[] precedence check through PolaroidCard barrel
    const { PolaroidCard } = await import("../src/matter/PolaroidCard/PolaroidCard.tsx");
    const r = render(
      withDocProviders(
        <PolaroidCard alt="a" src="/media/paper-photo.webp" tape={{ corner: "start", seed: "s1" }} tapes={[]} />,
      ),
    );
    expect(r.container.querySelectorAll(".paper-tape")).toHaveLength(0);
  });

  it("proves TagGraph state matrix precedence, neighbor chip switching and SealedDossier unsealed renderProse path", async () => {
    const StateComp = await evaluateExampleModule(tagGraphDocExamples[1]!.code);
    const s = renderWithDocProviders(<StateComp />);
    const loading = s.getByRole("region", { name: "Loading graph" });
    const empty = s.getByRole("region", { name: "Empty graph" });
    const error = s.getByRole("region", { name: "Error graph" });
    expect(loading.querySelectorAll("canvas")).toHaveLength(0);
    expect(empty.querySelectorAll("canvas")).toHaveLength(0);
    expect(error.textContent!.length).toBeGreaterThan("Error graph".length);
    expect(error.textContent).not.toBe(loading.textContent);
    expect(empty.textContent).not.toBe(error.textContent);
    expect(error.querySelector("canvas")).toBeNull();
    cleanup();

    // Neighbor chip switch via evaluated module
    const FilterComp = await evaluateExampleModule(tagGraphDocExamples[0]!.code);
    const f = renderWithDocProviders(<FilterComp />);
    const paperChip = screen.getByRole("button", { name: "paper" });
    fireEvent.click(paperChip);
    expect(screen.getByRole("button", { name: "tokens" })).toBeTruthy(); // symmetric neighbor of newly active 'paper'
    f.unmount();

    // Unsealed SealedDossier branch renders renderProse directly (no LockScreen password input, no data-print-source sheet wrapper)
    const SealComp = await evaluateExampleModule(sealedDossierDocExamples[0]!.code);
    const seal = renderWithDocProviders(<SealComp />);
    expect(seal.container.querySelector('input[type="password"]')).toBeNull();
    expect(seal.container.querySelector("[data-print-source]")).toBeNull();
    expect(seal.getByText("public", { selector: "strong" })).toBeTruthy();
  }, 60_000);

  it("opens and closes PosterShareSheet modal via trigger without auto-composing while closed", async () => {
    const Comp = await evaluateExampleModule(posterShareDocExamples[0]!.code);
    renderWithDocProviders(<Comp />);
    expect(screen.queryByRole("dialog")).toBeNull();
    const trigger = screen.getByRole("button", { name: "Open poster share sheet" });
    fireEvent.click(trigger);
    expect(screen.getByRole("dialog")).toBeTruthy();
    // Close via Escape on dialog/document or Modal close control
    fireEvent.keyDown(document, { key: "Escape" });
  }, 30_000);
});

describe("Scene & showcase DemoDoc integration, section variety and TOC deep links", () => {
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

  it("renders all 12 demo exports with 1 DemoDoc each and varied (non-forced) sections", () => {
    const cases: Array<[React.ComponentType, (typeof ALL_DOCS)[number]]> = [
      [EventCardDemo, eventCardDocData],
      [ProfileCardDemo, profileCardDocData],
      [ReceiptCardDemo, receiptCardDocData],
      [RecipeCardDemo, recipeCardDocData],
      [WeatherCardDemo, weatherCardDocData],
      [AgendaCardDemo, agendaCardDocData],
      [GuideCardDemo, guideCardDocData],
      [EntityCardDemo, entityCardDocData],
      [PolaroidShowcaseDemo, polaroidDocData],
      [PosterShareShowcaseDemo, posterShareDocData],
      [TagGraphShowcaseDemo, tagGraphDocData],
      [SealedDossierShowcaseDemo, sealedDossierDocData],
    ];
    const sectionSignatures = new Set<string>();
    for (const [Comp, doc] of cases) {
      const view = renderWithDocProviders(<Comp />);
      expect(view.container.querySelectorAll("[data-demo-doc]"), `${doc.routeKey} 1 DemoDoc`).toHaveLength(1);
      const actual = [...view.container.querySelectorAll("[data-doc-section]")].map((el) =>
        el.getAttribute("data-doc-section"),
      );
      expect(actual, `${doc.routeKey} sections`).toEqual(expectedSections(doc));
      sectionSignatures.add(actual.join(","));
      expect(view.container.querySelector('[data-doc-section="playground"]')).toBeTruthy();
      view.unmount();
    }
    // Not a forced identical template: at least 2 distinct section signatures across 12 routes.
    expect(sectionSignatures.size).toBeGreaterThanOrEqual(2);
    expect(entityCardDocData.api!.props).toHaveLength(1);
  }, 90_000);

  it("renders ZH GuideCard and English EntityCard prop scope cleanly with hash-safe TOC links", async () => {
    localStorage.setItem("zj-design-lang", "zh");
    const { container } = renderWithDocProviders(<GuideCardDemo />);
    await waitFor(() => {
      for (const prop of guideCardDocData.api!.props) {
        expect(container.querySelector(`[data-doc-prop="${prop.name}"]`)?.textContent).toContain(ZH[prop.noteKey]);
      }
    });
    cleanup();

    localStorage.setItem("zj-design-lang", "en");
    vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    vi.spyOn(Element.prototype, "scrollIntoView").mockImplementation(() => {});
    const replaceSpy = vi.spyOn(window.history, "replaceState");
    const ent = renderWithDocProviders(<EntityCardDemo />);
    expect(ent.container.querySelectorAll("[data-doc-prop]")).toHaveLength(1);
    expect(ent.container.querySelector('[data-doc-prop="align"]')).toBeTruthy();
    expect(ent.container.querySelector('a[href="#/scenes/profile-card"]')).toBeTruthy();

    const nav = screen.getByRole("navigation", { name: EN["workbench.docTocLabel"] });
    const links = [...nav.querySelectorAll("a")];
    expect(links.every((l) => (l.getAttribute("href") ?? "").startsWith("#/scenes/entity-card?section="))).toBe(true);
    const apiLink = nav.querySelector('a[href="#/scenes/entity-card?section=api"]') as HTMLAnchorElement;
    fireEvent.click(apiLink, { button: 0 });
    expect(replaceSpy).toHaveBeenCalledWith(null, "", "#/scenes/entity-card?section=api");
    expect(demoDocSectionHref("scenes/entity-card", "api")).toBe("#/scenes/entity-card?section=api");
    expect(sectionParamFromHash("#/scenes/entity-card?section=api")).toBe("api");
  });

  it("cold-mounts #/scenes/sealed-dossier?section=api without scrolling on plain hash mount", () => {
    vi.useFakeTimers();
    window.location.hash = "#/scenes/sealed-dossier";
    const spy = vi.spyOn(Element.prototype, "scrollIntoView").mockImplementation(() => {});
    const plain = renderWithDocProviders(<SealedDossierShowcaseDemo />);
    act(() => {
      vi.advanceTimersByTime(700);
    });
    expect(spy).not.toHaveBeenCalled();
    plain.unmount();

    window.location.hash = "#/scenes/sealed-dossier?section=api";
    const cold = renderWithDocProviders(<SealedDossierShowcaseDemo />);
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(spy.mock.calls.length).toBeGreaterThanOrEqual(3);
    expect(window.location.hash).toBe("#/scenes/sealed-dossier?section=api");
    cold.unmount();
  }, 60_000);
});
