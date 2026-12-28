import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { buttonExamples } from "../playground/src/demos/docs/buttonExamples.tsx";
import {
  checkboxDocData,
  colorPickerDocData,
  colorSwatchesDocData,
  comboboxDocData,
  datePickerDocData,
  fieldDocData,
  inputDocData,
  radioDocData,
  rateDocData,
  selectDocData,
  textareaDocData,
  toggleGroupDocData,
  uploadDocData,
} from "../playground/src/demos/docs/docsDFormsDocData.ts";
import * as formExamplesModule from "../playground/src/demos/docs/docsDFormsExamples.tsx";
import {
  checkboxDocExamples,
  colorPickerDocExamples,
  colorSwatchesDocExamples,
  comboboxDocExamples,
  datePickerDocExamples,
  fieldDocExamples,
  inputDocExamples,
  radioDocExamples,
  rateDocExamples,
  selectDocExamples,
  textareaDocExamples,
  toggleGroupDocExamples,
  uploadDocExamples,
} from "../playground/src/demos/docs/docsDFormsExamples.tsx";
import { iconButtonExamples } from "../playground/src/demos/docs/iconButtonExamples.tsx";
import { qrCodeExamples } from "../playground/src/demos/docs/qrCodeExamples.tsx";
import { switchExamples } from "../playground/src/demos/docs/switchExamples.tsx";
import { CheckboxDemo, InputDemo } from "../playground/src/demos/forms.tsx";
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

const DOCS = [
  checkboxDocData,
  radioDocData,
  inputDocData,
  textareaDocData,
  selectDocData,
  comboboxDocData,
  datePickerDocData,
  colorSwatchesDocData,
  colorPickerDocData,
  toggleGroupDocData,
  rateDocData,
  uploadDocData,
  fieldDocData,
] as const;

const EXAMPLES_BY_ROUTE: Record<string, typeof inputDocExamples> = {
  "controls/checkbox": checkboxDocExamples,
  "controls/radio": radioDocExamples,
  "controls/input": inputDocExamples,
  "controls/textarea": textareaDocExamples,
  "controls/select": selectDocExamples,
  "controls/combobox": comboboxDocExamples,
  "controls/date-picker": datePickerDocExamples,
  "controls/color-swatches": colorSwatchesDocExamples,
  "controls/color-picker": colorPickerDocExamples,
  "controls/toggle-group": toggleGroupDocExamples,
  "controls/rate": rateDocExamples,
  "controls/upload": uploadDocExamples,
  "controls/field": fieldDocExamples,
};

const ALL_EXAMPLES = Object.values(EXAMPLES_BY_ROUTE).flat();

const INTERFACE_NAMES: Record<string, string> = {
  "controls/checkbox": "CheckboxProps",
  "controls/radio": "RadioGroupProps",
  "controls/input": "InputProps",
  "controls/textarea": "TextareaProps",
  "controls/select": "SelectProps",
  "controls/combobox": "ComboboxProps",
  "controls/date-picker": "DatePickerProps",
  "controls/color-swatches": "ColorSwatchesProps",
  "controls/color-picker": "ColorPickerProps",
  "controls/toggle-group": "ToggleGroupProps",
  "controls/rate": "RateProps",
  "controls/upload": "UploadProps",
  "controls/field": "FieldProps",
};

const DOM_SPREAD_INTERFACES = new Set(["controls/checkbox", "controls/input", "controls/textarea"]);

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

describe("Forms DemoDoc metadata, source-truth props and pure-data boundaries", () => {
  it("documents exactly the 13 component-role forms routes with zero skill/design-token routes", () => {
    expect(DOCS.map((d) => d.routeKey).sort()).toEqual(
      [
        "controls/checkbox",
        "controls/color-picker",
        "controls/color-swatches",
        "controls/combobox",
        "controls/date-picker",
        "controls/field",
        "controls/input",
        "controls/radio",
        "controls/rate",
        "controls/select",
        "controls/textarea",
        "controls/toggle-group",
        "controls/upload",
      ].sort(),
    );
    for (const doc of DOCS) {
      expect(getRouteNavRole(doc.routeKey)).toBe("component");
      expect(resolveRoute(doc.routeKey)).not.toBeNull();
    }
  });

  it("matches every curated prop name/required flag to its real Props interface and exact source defaults", () => {
    for (const doc of DOCS) {
      expect(doc.sourcePath, `${doc.routeKey} sourcePath`).toBeTruthy();
      expect(fs.existsSync(path.join(ROOT, doc.sourcePath!))).toBe(true);
      const declared = extractInterfacePropMap(doc.sourcePath!, INTERFACE_NAMES[doc.routeKey]!);
      const curatedNames = doc.api!.props.map((p) => p.name);
      const expectedNames = [...declared.keys()].filter(
        (n) => !(n === "className" && !DOM_SPREAD_INTERFACES.has(doc.routeKey)),
      );

      expect(curatedNames.sort(), `${doc.routeKey} curated prop names`).toEqual(expectedNames.sort());
      for (const prop of doc.api!.props) {
        const decl = declared.get(prop.name)!;
        expect(prop.required ?? false, `${doc.routeKey}.${prop.name} required`).toBe(!decl.optional);
        expect(prop.defaultValue.trim().length).toBeGreaterThan(0);
        expect(prop.type.trim().length).toBeGreaterThan(0);
      }
      // Source default spot checks (never invent values for optional un-defaulted props)
      for (const prop of doc.api!.props) {
        if (prop.required) expect(prop.defaultValue).toBe("—");
      }
      const inheritanceText = doc.api!.inheritanceKeys?.map((k) => EN[k]).join(" ") ?? "";
      expect(inheritanceText).toContain("className");

      const dataSrc = fs.readFileSync(path.join(ROOT, doc.sourcePath!), "utf8");
      for (const typeDoc of doc.api!.types ?? []) {
        expect(typeDoc.definition.length).toBeGreaterThan(3);
        expect(typeDoc.name).not.toContain("EntityCard");
      }
      expect(dataSrc).toContain(`interface ${INTERFACE_NAMES[doc.routeKey]}`);
    }

    expect(inputDocData.api!.props.map((p) => p.defaultValue)).toEqual([
      "undefined",
      "undefined",
      "undefined",
      "undefined",
    ]);
    expect(rateDocData.api!.props.find((p) => p.name === "count")?.defaultValue).toBe("5");
    expect(rateDocData.api!.props.find((p) => p.name === "defaultValue")?.defaultValue).toBe("0");
    expect(toggleGroupDocData.api!.props.find((p) => p.name === "multiple")?.defaultValue).toBe("undefined");
  });

  it("verifies fragments, related component-role routes, runtime imports and zero retired component names", () => {
    const fragmentsSrc = fs.readFileSync("src/styles/fragments.ts", "utf8");
    for (const doc of DOCS) {
      for (const frag of doc.materials?.fragments ?? []) {
        expect(fragmentsSrc).toContain(`export const ${frag} =`);
      }
      const relRoutes = doc.related!.map((r) => r.route);
      expect(new Set(relRoutes).size).toBe(relRoutes.length);
      expect(relRoutes).not.toContain(doc.routeKey);
      for (const rel of doc.related!) {
        const resolved = resolveRoute(rel.route);
        expect(resolved, `related route ${rel.route}`).not.toBeNull();
        expect(getRouteNavRole(rel.route), `related route ${rel.route} must stay in component navRole`).toBe(
          "component",
        );
        expect(resolved!.entry.title).toBe(rel.label);
      }

      const barrel = mainBarrel as unknown as Record<string, unknown>;
      expect(barrel[doc.componentName], `${doc.componentName} exported from ${doc.importFrom}`).toBeTruthy();

      const retired = ["EntityCard", "FallbackImage", "AutoGrowTextarea"];
      for (const name of retired) {
        expect(doc.componentName).not.toBe(name);
        for (const ex of EXAMPLES_BY_ROUTE[doc.routeKey]!) {
          expect(ex.code).not.toContain(`<${name}`);
          expect(ex.code).not.toMatch(new RegExp(`import\\s*\\{[^}]*\\b${name}\\b`));
        }
      }
    }
  });

  it("is pure JSON-serializable data with type-only imports, direct Node 24 import and no orphan docsD keys", () => {
    const dataFile = "playground/src/demos/docs/docsDFormsDocData.ts";
    const src = fs.readFileSync(dataFile, "utf8");
    for (const m of src.matchAll(/^\s*import\s+(?!type\b)/gm)) {
      throw new Error(`Runtime import found in pure data: ${m[0]}`);
    }
    expect(src).not.toContain("Examples");
    expect(src).not.toContain('from "react"');
    for (const doc of DOCS) expect(JSON.parse(JSON.stringify(doc))).toEqual(doc);

    const r = spawnSync(
      process.execPath,
      [
        "--input-type=module",
        "-e",
        `import("./playground/src/demos/docs/docsDFormsDocData.ts").then(m => { const docs = Object.values(m).filter(v => v && typeof v === "object" && "routeKey" in v); process.stdout.write(String(docs.length)); })`,
      ],
      { cwd: ROOT, encoding: "utf8" },
    );
    expect(r.status, r.stderr).toBe(0);
    expect(r.stdout).toBe("13");

    expect(fs.existsSync("playground/src/demos/docs/index.ts")).toBe(false);
    expect(Object.keys(EN).sort()).toEqual(Object.keys(ZH).sort());
    expect(Object.keys(zhDocsD).sort()).toEqual(Object.keys(enDocsD).sort());
    for (const [k, enVal] of Object.entries(enDocsD)) {
      expect(enVal.trim().length, `EN non-empty ${k}`).toBeGreaterThan(0);
      expect(ZH[k as StringKey]?.trim().length, `ZH non-empty ${k}`).toBeGreaterThan(0);
      expect(ZH[k as StringKey], `ZH translated ${k}`).toMatch(/[\u3400-\u9fff]/);
    }

    // Every enDocsD key is referenced by current forms docs/examples OR belongs to a later wave category (none yet in forms-only commit).
    const used = new Set<string>();
    for (const doc of DOCS) for (const k of assertDocI18nResolved(doc, EXAMPLES_BY_ROUTE[doc.routeKey]!)) used.add(k);
    const formPrefixes = [
      "demo.docsD.checkbox.",
      "demo.docsD.radio.",
      "demo.docsD.input.",
      "demo.docsD.textarea.",
      "demo.docsD.select.",
      "demo.docsD.combobox.",
      "demo.docsD.datePicker.",
      "demo.docsD.colorSwatches.",
      "demo.docsD.colorPicker.",
      "demo.docsD.toggle.",
      "demo.docsD.rate.",
      "demo.docsD.upload.",
      "demo.docsD.field.",
    ];
    for (const k of Object.keys(enDocsD)) {
      if (formPrefixes.some((p) => k.startsWith(p))) expect(used.has(k), `orphan forms key ${k}`).toBe(true);
    }
  });

  it("keeps examples in one lazy module imported only by forms.tsx, with unique non-component filenames", () => {
    const expectedExportNames = Object.keys(formExamplesModule);
    expect(expectedExportNames).toHaveLength(13);
    const walk = (dir: string): string[] =>
      fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
        const p = path.join(dir, entry.name);
        return entry.isDirectory() ? walk(p) : /\.tsx?$/.test(entry.name) ? [p.replaceAll("\\", "/")] : [];
      });
    const importers = walk("playground/src")
      .filter((f) => f !== "playground/src/demos/docs/docsDFormsExamples.tsx")
      .filter((f) => fs.readFileSync(f, "utf8").includes("docsDFormsExamples"));
    expect(importers, "docsDFormsExamples module importers").toEqual(["playground/src/demos/forms.tsx"]);
    const ownerSrc = fs.readFileSync("playground/src/demos/forms.tsx", "utf8");
    for (const exportName of expectedExportNames) {
      expect(ownerSrc.includes(exportName), `forms.tsx uses ${exportName}`).toBe(true);
    }

    const allFilenames = ALL_EXAMPLES.map((e) => e.filename);
    expect(new Set(allFilenames).size).toBe(allFilenames.length);
    expect(ALL_EXAMPLES.length).toBe(27);
    const pilotFilenames = new Set(
      [...buttonExamples, ...iconButtonExamples, ...qrCodeExamples, ...switchExamples].map((e) => e.filename),
    );
    for (const ex of ALL_EXAMPLES) {
      expect(ex.filename.endsWith(".tsx")).toBe(true);
      expect(pilotFilenames.has(ex.filename)).toBe(false);
      expect(
        [
          "Input.tsx",
          "Checkbox.tsx",
          "Textarea.tsx",
          "Select.tsx",
          "Combobox.tsx",
          "DatePicker.tsx",
          "Rate.tsx",
          "Upload.tsx",
          "Field.tsx",
        ].includes(ex.filename),
      ).toBe(false);

      // Import-complete, single export function, no external playground/relative imports
      expect(ex.code.match(/\bexport\s+function\s+\w+/g)).toHaveLength(1);
      expect(ex.code).not.toContain("--shiki-");
      const importLines = ex.code.split("\n").filter((l) => l.startsWith("import "));
      for (const l of importLines) {
        expect(l).toMatch(/^import \{[^}]+\} from "[^"]+";$/);
        expect(l).not.toContain('from "./');
        expect(l).not.toContain('from "../');
      }
      const importedNames = new Set<string>();
      for (const line of importLines) {
        for (const name of line.slice(line.indexOf("{") + 1, line.indexOf("}")).split(",")) {
          importedNames.add(name.trim());
        }
      }
      const jsxTags = new Set([...ex.code.matchAll(/<([A-Z][A-Za-z0-9]*)/g)].map((m) => m[1]!));
      for (const tag of jsxTags) expect(importedNames.has(tag), `${ex.filename} imports <${tag}>`).toBe(true);
    }
  });
});

describe("Forms examples real tsc, runnable DOM parity and documented behaviors", () => {
  it("compiles all 27 example modules with real strict tsc and catches missing imports negatively", () => {
    const files: Record<string, string> = {};
    for (const ex of ALL_EXAMPLES) files[ex.filename] = ex.code;
    const ok = runExamplesTsc(files);
    expect(ok.status, ok.output).toBe(0);
    expect(ok.output).toBe("");

    const broken = inputDocExamples[0]!.code
      .split("\n")
      .filter((l) => !l.includes('from "lucide-react"'))
      .join("\n");
    const bad = runExamplesTsc({ "missing-icon-import": broken });
    expect(bad.status).not.toBe(0);
    expect(bad.output).toContain("TS2304");
  }, 180_000);

  it("renders each example specimen and evaluated code module to identical canonical DOM", async () => {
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

  it("proves documented Combobox IME guard, Enter behavior and blur-only allowFreeText commit", async () => {
    const Comp = await evaluateExampleModule(comboboxDocExamples[0]!.code);
    renderWithDocProviders(<Comp />);
    const input = screen.getByRole("combobox", { name: "Assignee" }) as HTMLInputElement;
    expect(input.value).toBe("Zhijie");

    fireEvent.change(input, { target: { value: "Custom Person" } });
    expect(input.value).toBe("Custom Person");
    // Enter with non-matching text does NOT commit allowFreeText value
    fireEvent.keyDown(input, { key: "Enter", keyCode: 229, nativeEvent: { isComposing: true } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(input.value).toBe("Custom Person");
    expect(document.querySelector("p.font-mono")?.textContent).toBe("zhijie");

    // Blur outside commits trimmed free text
    fireEvent.blur(input, { relatedTarget: document.body });
    expect(input.value).toBe("Custom Person");
    const mono = screen.getByText("Custom Person", { selector: "p" });
    expect(mono).toBeTruthy();
  });

  it("proves ToggleGroup single no-clear and Checkbox select-all behavior from evaluated example modules", async () => {
    const ToggleComp = await evaluateExampleModule(toggleGroupDocExamples[1]!.code);
    const t = renderWithDocProviders(<ToggleComp />);
    const leftBtn = screen.getByRole("button", { name: "Left" });
    expect(leftBtn.getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(leftBtn);
    expect(leftBtn.getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(screen.getByRole("button", { name: "Center" }));
    expect(screen.getByRole("button", { name: "Center" }).getAttribute("aria-pressed")).toBe("true");
    expect(leftBtn.getAttribute("aria-pressed")).toBe("false");
    t.unmount();

    const CbComp = await evaluateExampleModule(checkboxDocExamples[0]!.code);
    renderWithDocProviders(<CbComp />);
    const boxes = [...document.querySelectorAll('input[type="checkbox"]')] as HTMLInputElement[];
    expect(boxes).toHaveLength(4);
    expect(boxes[0]!.indeterminate).toBe(true);
    fireEvent.click(boxes[0]!);
    expect(boxes[0]!.checked).toBe(true);
    expect(boxes[0]!.indeterminate).toBe(false);
    for (const b of boxes.slice(1)) expect(b.checked).toBe(true);
  });

  it("proves Field error overrides hint and propagates explicit invalid only on Input", async () => {
    const FieldComp = await evaluateExampleModule(fieldDocExamples[0]!.code);
    renderWithDocProviders(<FieldComp />);
    expect(screen.getByRole("alert").textContent).toBe("Enter a valid email address");
    expect(screen.queryByText("Work email preferred")).toBeNull();
    expect(document.getElementById("field-doc-email")?.getAttribute("aria-invalid")).toBe("true");
  });
});

describe("Forms DemoDoc shell rendering, EN/ZH parity and hash-safe TOC deep links", () => {
  function expectedSections(doc: (typeof DOCS)[number]) {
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

  it("renders InputDemo with 1 Workbench inside Playground, examples outside stage/gallery/chrome and accurate API rows", async () => {
    const { container } = renderWithDocProviders(<InputDemo />);
    expect(container.querySelectorAll("[data-demo-doc]")).toHaveLength(1);
    expect(container.querySelectorAll("[data-workbench]")).toHaveLength(1);
    expect(container.querySelector('[data-doc-section="playground"] [data-workbench]')).toBe(
      container.querySelector("[data-workbench]"),
    );
    const stage = container.querySelector("[data-workbench-stage]") as HTMLElement;
    const gallery = container.querySelector("[data-workbench-gallery]") as HTMLElement;
    expect(stage.querySelectorAll("input").length).toBeGreaterThanOrEqual(1);
    expect(gallery.querySelectorAll("input").length).toBeGreaterThanOrEqual(4);
    expect(screen.getByText("Input.tsx")).toBeTruthy();

    const sections = [...container.querySelectorAll("[data-doc-section]")].map((el) =>
      el.getAttribute("data-doc-section"),
    );
    expect(sections).toEqual(expectedSections(inputDocData));

    const exSection = container.querySelector('[data-doc-section="examples"]') as HTMLElement;
    expect(exSection.closest("[data-workbench]")).toBeNull();
    for (const ex of inputDocExamples) {
      const card = exSection.querySelector(`[data-doc-example="${ex.id}"]`) as HTMLElement;
      expect(card).toBeTruthy();
      expect(card.closest("[data-workbench-stage]")).toBeNull();
      expect(card.closest("[data-workbench-gallery]")).toBeNull();
      expect(card.querySelector("[data-doc-example-stage]")).toBeTruthy();
      const pre = card.querySelector("pre") as HTMLElement;
      expect(pre.textContent).toBe(ex.code);
      expect(pre.querySelectorAll("code span")).toHaveLength(0);
    }

    const apiSection = container.querySelector('[data-doc-section="api"]') as HTMLElement;
    await waitFor(() => {
      for (const prop of inputDocData.api!.props) {
        const row = apiSection.querySelector(`[data-doc-prop="${prop.name}"]`) as HTMLElement;
        expect(row.textContent).toContain(prop.defaultValue);
        expect(row.textContent).toContain(EN[prop.noteKey]);
      }
    });

    const related = container.querySelector('[data-doc-section="related"]') as HTMLElement;
    expect([...related.querySelectorAll("a")].map((a) => a.getAttribute("href"))).toEqual(
      inputDocData.related!.map((r) => `#/${r.route}`),
    );
    expect(related.querySelector("[data-doc-source-path]")?.textContent).toBe("src/elements/Input/Input.tsx");
  });

  it("renders every other forms demo with 1 DemoDoc and preserved Workbench where applicable (spot set)", () => {
    const { container } = renderWithDocProviders(<CheckboxDemo />);
    // Checkbox intentionally omits a materials section — sections are never forced to be identical.
    expect(expectedSections(checkboxDocData)).not.toContain("materials");
    expect(
      [...container.querySelectorAll("[data-doc-section]")].map((el) => el.getAttribute("data-doc-section")),
    ).toEqual(expectedSections(checkboxDocData));
    expect(container.querySelectorAll("[data-workbench]")).toHaveLength(1);
    expect(screen.getByText("Checkbox.tsx")).toBeTruthy();
  });

  it("renders ZH catalog with full parity, CJK section headings and language-neutral literals unchanged", async () => {
    localStorage.setItem("zj-design-lang", "zh");
    const { container } = renderWithDocProviders(<InputDemo />);
    const headings = [...container.querySelectorAll("[data-doc-section] > h2")].map((h) => h.textContent);
    expect(headings).toEqual(
      expectedSections(inputDocData).map(
        (id) => ZH[`workbench.docSection${id[0]!.toUpperCase()}${id.slice(1)}` as StringKey],
      ),
    );
    for (const h of headings) expect(h).toMatch(/[\u3400-\u9fff]/);
    await waitFor(() => {
      for (const prop of inputDocData.api!.props) {
        const row = document.querySelector(`[data-doc-prop="${prop.name}"]`) as HTMLElement;
        expect(row.textContent).toContain(prop.defaultValue);
        expect(row.textContent).toContain(ZH[prop.noteKey]);
      }
      for (const ex of inputDocExamples) {
        expect(screen.getByText(ZH[ex.titleKey])).toBeTruthy();
        expect(screen.getByText(ZH[ex.rationaleKey])).toBeTruthy();
      }
    });
  });

  it("builds hash-safe ?section= links and navigates via replaceState without remounting Workbench model", () => {
    vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    vi.spyOn(Element.prototype, "scrollIntoView").mockImplementation(() => {});
    const replaceSpy = vi.spyOn(window.history, "replaceState");

    expect(demoDocSectionHref(inputDocData.routeKey, "api")).toBe("#/controls/input?section=api");
    expect(sectionParamFromHash("#/controls/input?section=api")).toBe("api");
    expect(sectionParamFromHash("#api")).toBeNull();
    expect(resolveDocSectionFromHash("#/controls/input?section=not-a-section", ["api"])).toBeNull();

    const { container } = renderWithDocProviders(<InputDemo />);
    const nav = screen.getByRole("navigation", { name: EN["workbench.docTocLabel"] });
    const links = [...nav.querySelectorAll("a")];
    expect(links.map((l) => l.getAttribute("href"))).toEqual(
      expectedSections(inputDocData).map((id) => `#/controls/input?section=${id}`),
    );
    for (const l of links) expect(l.getAttribute("href")).not.toMatch(/#\w/);

    const stageInput = container.querySelector("[data-workbench-stage] input") as HTMLInputElement;
    fireEvent.change(stageInput, { target: { value: "local-draft-kept" } });
    expect((container.querySelector("[data-workbench-stage] input") as HTMLInputElement).value).toBe(
      "local-draft-kept",
    );

    const apiLink = nav.querySelector('a[href="#/controls/input?section=api"]') as HTMLAnchorElement;
    const notPrevented = fireEvent.click(apiLink, { button: 0 });
    expect(notPrevented).toBe(false);
    expect(replaceSpy).toHaveBeenCalledWith(null, "", "#/controls/input?section=api");
    expect(window.location.hash).toBe("#/controls/input?section=api");
    expect(window.location.hash).not.toBe("#api");
    expect(apiLink.getAttribute("aria-current")).toBe("location");
    expect((container.querySelector("[data-workbench-stage] input") as HTMLInputElement).value).toBe(
      "local-draft-kept",
    );
    expect(document.querySelectorAll("[data-workbench]")).toHaveLength(1);
  });

  it("cold-mounts on #/controls/input?section=api with bounded alignment passes cancelled on unmount", () => {
    vi.useFakeTimers();
    window.location.hash = "#/controls/input?section=api";
    const calls: Array<{ id: string; opts?: ScrollIntoViewOptions }> = [];
    vi.spyOn(Element.prototype, "scrollIntoView").mockImplementation(function (
      this: Element,
      opts?: boolean | ScrollIntoViewOptions,
    ) {
      calls.push({ id: this.id, opts: opts as ScrollIntoViewOptions });
    });

    const view = render(withDocProviders(<InputDemo />));
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(calls.length).toBeGreaterThanOrEqual(3);
    expect(calls.every((c) => c.id === "api" && c.opts?.behavior === "instant" && c.opts?.block === "start")).toBe(
      true,
    );
    expect(window.location.hash).toBe("#/controls/input?section=api");

    view.unmount();
    calls.length = 0;
    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(calls).toHaveLength(0);
  });
});
