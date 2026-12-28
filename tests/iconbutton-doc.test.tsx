import { spawnSync } from "node:child_process";
import fs from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import * as lucide from "lucide-react";
import * as React from "react";
import { transformWithOxc } from "vite";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ICON_BUTTON_DEFAULTS, IconButtonDemo } from "../playground/src/demos/actions.tsx";
import { iconButtonDocData } from "../playground/src/demos/docs/iconButtonDocData.ts";
import { iconButtonExamples } from "../playground/src/demos/docs/iconButtonExamples.tsx";
import { DEMO_COMPONENTS } from "../playground/src/lib/demoComponents.ts";
import { GROUPS, resolveRoute } from "../playground/src/lib/demos.ts";
import { EN, type StringKey } from "../playground/src/lib/i18n/en.ts";
import { ZH } from "../playground/src/lib/i18n/zh.ts";
import { I18nProvider } from "../playground/src/lib/i18n.tsx";
import { DemoDoc } from "../playground/src/workbench/DemoDoc.tsx";
import { demoDocSectionHref, sectionParamFromHash } from "../playground/src/workbench/demoDocSection.ts";
import { DEMO_DOC_SECTION_ORDER, type DemoDocSectionId } from "../playground/src/workbench/demoDocTypes.ts";
import { IconButton, type IconButtonProps } from "../src/atoms/IconButton/IconButton.tsx";
import { MotionProvider } from "../src/elements/MotionProvider/MotionProvider.tsx";
import { getPublicComponents, getRegistryRoutes } from "./playgroundInventory.ts";

import { spawnTsc } from "./spawnTsc.ts";

const ROOT = process.cwd();
const EXPECTED_CUSTOM_PROPS = [
  "label",
  "variant",
  "size",
  "shape",
  "active",
  "expanded",
  "dot",
  "dotPulse",
  "disabled",
];

const EXPECTED_SECTION_IDS: readonly DemoDocSectionId[] = [
  "overview",
  "playground",
  "examples",
  "api",
  "behavior",
  "materials",
  "related",
];

function renderDoc() {
  return render(
    <I18nProvider>
      <MotionProvider enabled>
        <IconButtonDemo />
      </MotionProvider>
    </I18nProvider>,
  );
}

function canonicalHtml(root: Element): string {
  const ser = (node: Node): string => {
    if (node.nodeType === Node.TEXT_NODE) return node.nodeValue ?? "";
    if (node.nodeType !== Node.ELEMENT_NODE) return "";
    const el = node as Element;
    const attrs = [...el.attributes]
      .map((a) => ({ name: a.name, value: a.value }))
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((a) => ` ${a.name}=${JSON.stringify(a.value)}`)
      .join("");
    return `<${el.tagName.toLowerCase()}${attrs}>${[...el.childNodes].map(ser).join("")}</${el.tagName.toLowerCase()}>`;
  };
  return ser(root);
}

async function evaluateExampleModule(code: string): Promise<React.ComponentType> {
  const lines = code.split("\n");
  const importLines = lines.filter((l) => l.startsWith("import "));
  const body = lines
    .filter((l) => !l.startsWith("import "))
    .join("\n")
    .replace(/\bexport\s+function\s+\w+/, "function Example");

  const bindings: Record<string, unknown> = { IconButton };
  const modules: Record<string, Record<string, unknown>> = {
    "@hezhijie0327/zjdesign": { IconButton } as unknown as Record<string, unknown>,
    "lucide-react": lucide as unknown as Record<string, unknown>,
  };
  for (const line of importLines) {
    const m = /^import \{([^}]+)\} from "([^"]+)";$/.exec(line.trim());
    expect(m, `valid named import line: ${line}`).toBeTruthy();
    const pkg = modules[m![2]!];
    expect(pkg, `known import package ${m![2]}`).toBeTruthy();
    for (const raw of m![1]!.split(",")) {
      const name = raw.trim();
      if (!name) continue;
      expect(pkg![name], `package ${m![2]} exports ${name}`).toBeTruthy();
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

function runExampleTsc(files: Record<string, string>): { status: number | null; output: string } {
  const dir = fs.mkdtempSync(join(tmpdir(), "zj-ib-doc-examples-"));
  try {
    fs.symlinkSync(join(ROOT, "node_modules"), join(dir, "node_modules"), "junction");
    fs.writeFileSync(
      join(dir, "shim.ts"),
      `export { IconButton } from "${join(ROOT, "src/atoms/IconButton/IconButton.tsx").replaceAll("\\", "/")}";\n`,
    );
    fs.mkdirSync(join(dir, "cases"), { recursive: true });
    for (const [name, code] of Object.entries(files)) {
      fs.writeFileSync(join(dir, "cases", `${name}.tsx`), code);
    }
    fs.writeFileSync(
      join(dir, "tsconfig.json"),
      JSON.stringify(
        {
          extends: join(ROOT, "tsconfig.json"),
          compilerOptions: { paths: { "@hezhijie0327/zjdesign": ["./shim.ts"] }, noEmit: true },
          include: ["./cases/*.tsx"],
        },
        null,
        2,
      ),
    );
    const r = spawnTsc(["-p", join(dir, "tsconfig.json"), "--pretty", "false"], {
      encoding: "utf8",
    });
    return { status: r.status, output: `${r.stdout ?? ""}${r.stderr ?? ""}` };
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

function collectStringKeys(value: unknown, out: string[] = []): string[] {
  if (typeof value === "string") {
    if (value.startsWith("demo.") || value.startsWith("workbench.")) out.push(value);
    return out;
  }
  if (Array.isArray(value)) {
    for (const item of value) collectStringKeys(item, out);
    return out;
  }
  if (value && typeof value === "object") {
    for (const v of Object.values(value)) collectStringKeys(v, out);
  }
  return out;
}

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

describe("IconButton doc metadata, pure data and prop exhaustiveness", () => {
  it("curates all 9 custom props exhaustively, matching IconButtonProps interface and signature", () => {
    const src = fs.readFileSync("src/atoms/IconButton/IconButton.tsx", "utf8");
    const ifaceMatch = /export interface IconButtonProps[^{]*\{([\s\S]*?)\n\}/.exec(src);
    expect(ifaceMatch).toBeTruthy();
    const declaredInInterface = [...ifaceMatch![1]!.matchAll(/^\s*(\w+)\??:/gm)].map((m) => m[1]!);
    expect(declaredInInterface).toContain("label");
    // Every explicit optional interface prop is curated (label required covered below)
    for (const name of declaredInInterface) {
      expect(EXPECTED_CUSTOM_PROPS).toContain(name);
    }
    expect(declaredInInterface).toHaveLength(8);

    const propNames = iconButtonDocData.api!.props.map((p) => p.name);
    expect(propNames).toEqual(EXPECTED_CUSTOM_PROPS);
    expect(new Set(propNames).size).toBe(9);
    expect(iconButtonDocData.api!.props[0]!.required).toBe(true); // label required

    // Native/inherited props are NOT auto-dumped as rows (handled in inheritance notes instead)
    for (const nativeProp of [
      "onClick",
      "style",
      "tabIndex",
      "form",
      "type",
      "children",
      "className",
      "onPointerMove",
      "onPointerLeave",
    ]) {
      expect(propNames).not.toContain(nativeProp);
    }
    expect(iconButtonDocData.api!.inheritanceKeys?.length).toBeGreaterThanOrEqual(4);
    const inheritanceText = iconButtonDocData.api!.inheritanceKeys!.map((k) => EN[k]).join(" ");
    expect(inheritanceText).toContain("ButtonHTMLAttributes");
    expect(inheritanceText).toContain("children");
    expect(inheritanceText).toContain("className");
  });

  it("documents real component defaults verified against rendered <IconButton>", () => {
    const defaultsMap = Object.fromEntries(iconButtonDocData.api!.props.map((p) => [p.name, p.defaultValue]));
    expect(defaultsMap).toEqual({
      label: "—",
      variant: '"ghost"',
      size: '"md"',
      shape: '"round"',
      active: "undefined",
      expanded: "undefined",
      dot: "undefined",
      dotPulse: "false",
      disabled: "undefined",
    });

    // Render actual component with zero optional props and compare against each default variant
    const bareDefault = render(<IconButton label="Test icon">x</IconButton>).container.querySelector("button")!;
    const classOf = (props: Partial<IconButtonProps>) => {
      const r = render(
        <IconButton label="Test icon" {...props}>
          x
        </IconButton>,
      );
      const cls = r.container.querySelector("button")!.className;
      r.unmount();
      return cls;
    };
    expect(bareDefault.className).toBe(classOf({ variant: "ghost" }));
    expect(bareDefault.className).toBe(classOf({ size: "md" }));
    expect(bareDefault.className).toBe(classOf({ shape: "round" }));
    expect(bareDefault.getAttribute("aria-pressed")).toBeNull(); // active undefined -> no aria-pressed
    expect(bareDefault.getAttribute("aria-expanded")).toBeNull();
    expect(bareDefault.disabled).toBe(false);
    expect(bareDefault.hasAttribute("disabled")).toBe(false);
    expect(bareDefault.querySelector('span[aria-hidden="true"]')).toBeNull(); // no dot by default
    expect(bareDefault.getAttribute("aria-label")).toBe("Test icon");
    expect(bareDefault.getAttribute("title")).toBe("Test icon");
    expect(bareDefault.getAttribute("type")).toBe("button");

    // Component default undefined vs Workbench model active=false nuance
    expect(ICON_BUTTON_DEFAULTS.active).toBe(false);
    const activePropDoc = iconButtonDocData.api!.props.find((p) => p.name === "active")!;
    expect(EN[activePropDoc.noteKey]).toContain("active={false}");
    expect(EN[activePropDoc.noteKey]).toContain("undefined");

    // Nuance: expanded suppresses aria-pressed even when active passed
    const expandedBtn = render(
      <IconButton label="Popup" expanded={true} active>
        x
      </IconButton>,
    ).container.querySelector("button")!;
    expect(expandedBtn.getAttribute("aria-expanded")).toBe("true");
    expect(expandedBtn.getAttribute("aria-pressed")).toBeNull();
    const falseExpandedBtn = render(
      <IconButton label="Popup2" expanded={false} active={true}>
        x
      </IconButton>,
    ).container.querySelector("button")!;
    expect(falseExpandedBtn.getAttribute("aria-pressed")).toBeNull();
    expect(
      render(
        <IconButton label="T" active={false}>
          x
        </IconButton>,
      )
        .container.querySelector("button")!
        .getAttribute("aria-pressed"),
    ).toBe("false");

    // Nuance: dotPulse only has an effect with dot
    const pulseNoDot = render(
      <IconButton label="NoDot" dotPulse>
        x
      </IconButton>,
    ).container.querySelector("button")!;
    expect(pulseNoDot.querySelector("span[aria-hidden='true']")).toBeNull();
    const pulseWithDot = render(
      <IconButton label="WithDot" dot="danger" dotPulse>
        x
      </IconButton>,
    ).container.querySelector("button")!;
    const dotSpan = pulseWithDot.querySelector("span[aria-hidden='true']") as HTMLElement;
    expect(dotSpan.className).toContain("bg-danger");
    expect(dotSpan.className).toContain("animate-pulse");

    // Nuance: square only applies to ghost and glass; primary and bare stay round
    for (const variant of ["ghost", "glass", "primary", "bare"] as const) {
      const sq = classOf({ variant, shape: "square" });
      if (variant === "ghost" || variant === "glass") {
        expect(sq, `${variant} square`).toContain("rounded-field");
      } else {
        expect(sq, `${variant} stays round`).toContain("rounded-full");
        expect(sq).not.toContain("rounded-field");
      }
    }

    // Material sheen classes: ink-stamp on primary, glass-disc-sheen + glass-optics on glass only
    expect(classOf({ variant: "primary" })).toContain("ink-stamp");
    expect(classOf({ variant: "glass" })).toContain("glass-disc-sheen");
    expect(classOf({ variant: "glass" })).toContain("backdrop-blur-glass");
    for (const v of ["ghost", "bare", "primary"] as const) {
      expect(classOf({ variant: v })).not.toContain("glass-disc-sheen");
    }
    for (const v of ["ghost", "bare", "glass"] as const) {
      expect(classOf({ variant: v })).not.toContain("ink-stamp");
    }

    // Curated type aliases match exported definitions from IconButton.tsx
    const src = fs.readFileSync("src/atoms/IconButton/IconButton.tsx", "utf8");
    for (const t of iconButtonDocData.api!.types!) {
      expect(src).toContain(`export type ${t.name} = ${t.definition};`);
    }
  });

  it("keeps pure doc data JSON-serializable with every StringKey resolving in EN and ZH, and fragments real", () => {
    expect(JSON.parse(JSON.stringify(iconButtonDocData))).toEqual(iconButtonDocData);

    const docSrc = fs.readFileSync("playground/src/demos/docs/iconButtonDocData.ts", "utf8");
    expect(docSrc).not.toContain("<IconButton");
    expect(docSrc).not.toContain('from "react"');
    expect(docSrc).not.toContain("iconButtonExamples");
    for (const m of docSrc.matchAll(/^\s*import\s+(?!type\b)/gm)) {
      throw new Error(`Runtime import found in pure iconButtonDocData.ts: ${m[0]}`);
    }

    const keys = collectStringKeys(iconButtonDocData);
    expect(keys.length).toBeGreaterThan(30);
    for (const key of keys) {
      expect(EN[key as StringKey], `EN has ${key}`).toBeTruthy();
      expect(ZH[key as StringKey], `ZH has ${key}`).toBeTruthy();
    }

    expect(iconButtonDocData.sourcePath).toBe("src/atoms/IconButton/IconButton.tsx");
    expect(fs.existsSync(iconButtonDocData.sourcePath!)).toBe(true);
    for (const fragment of iconButtonDocData.materials!.fragments) {
      const fragSrc = fs.readFileSync("src/styles/fragments.ts", "utf8");
      expect(fragSrc).toContain(`export const ${fragment} =`);
    }

    // Node ESM import smoke test via real node subprocess (proves generator can reuse without Vite)
    const r = spawnSync(
      process.execPath,
      [
        "--input-type=module",
        "-e",
        `import("./playground/src/demos/docs/iconButtonDocData.ts").then(m => { const d = m.iconButtonDocData; if (d.props === undefined && d.api.props.length !== 9) process.exit(2); process.stdout.write(String(d.api.props.length)); })`,
      ],
      { cwd: ROOT, encoding: "utf8" },
    );
    expect(r.status, r.stderr).toBe(0);
    expect(r.stdout).toBe("9");
  });

  it("validates all 5 related routes and preserves 267 routes / 390 components", () => {
    expect(iconButtonDocData.related!.map((r) => r.route)).toEqual([
      "controls/button",
      "controls/dropdown",
      "controls/tooltip",
      "controls/segmented",
      "controls/copy-button",
    ]);
    for (const item of iconButtonDocData.related!) {
      const resolved = resolveRoute(item.route);
      expect(resolved, `route ${item.route} resolves`).not.toBeNull();
      expect(resolved!.entry.title).toBe(item.label);
    }
    expect(GROUPS.reduce((n, g) => n + g.demos.length, 0)).toBe(267);
    expect(getRegistryRoutes()).toHaveLength(267);
    expect(getPublicComponents()).toHaveLength(390);
    expect(DEMO_COMPONENTS["controls/icon-button"]).toEqual(["IconButton"]);
  });

  it("keeps JSX examples separate with unique filenames and no docs barrel or central registry", () => {
    expect(fs.existsSync("playground/src/demos/docs/index.ts")).toBe(false);
    expect(iconButtonExamples).toHaveLength(4);
    const filenames = iconButtonExamples.map((e) => e.filename);
    expect(new Set(filenames).size).toBe(4);
    for (const f of filenames) {
      expect(f.endsWith(".tsx")).toBe(true);
      expect(f).not.toBe("IconButton.tsx");
    }
    expect(new Set(iconButtonExamples.map((e) => e.id)).size).toBe(4);

    const walk = (dir: string): string[] =>
      fs
        .readdirSync(dir, { withFileTypes: true })
        .flatMap((e) =>
          e.isDirectory() ? walk(`${dir}/${e.name}`) : /\.tsx?$/.test(e.name) ? [`${dir}/${e.name}`] : [],
        );
    for (const file of walk("playground/src")) {
      const src = fs.readFileSync(file, "utf8");
      if (file.endsWith("playground/src/demos/docs/iconButtonExamples.tsx")) continue;
      if (src.includes("iconButtonExamples")) {
        // Imported only by the lazy actions demo chunk — never App, HomePage or central registries
        expect(file).toBe("playground/src/demos/actions.tsx");
      }
    }
  });
});

describe("IconButton examples runnable code, parity and tsc", () => {
  it("emits import-complete Shiki-free code with every JSX identifier imported", () => {
    for (const ex of iconButtonExamples) {
      expect(ex.code).toContain('import { IconButton } from "@hezhijie0327/zjdesign";');
      expect(ex.code).toContain('from "lucide-react";');
      expect(ex.code).not.toContain("--shiki-");
      expect(ex.code).not.toContain('icon="');

      // Every PascalCase JSX tag in code (IconButton + icon names) must have a named import binding
      const jsxTags = new Set([...ex.code.matchAll(/<([A-Z][A-Za-z0-9]*)/g)].map((m) => m[1]!));
      const importedNames = new Set<string>();
      for (const m of ex.code.matchAll(/^import \{([^}]+)\} from "[^"]+";$/gm)) {
        for (const name of m[1]!
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean))
          importedNames.add(name);
      }
      for (const tag of jsxTags) {
        expect(importedNames.has(tag), `${ex.filename} imports <${tag}>`).toBe(true);
      }
    }
  });

  it("TypeScript-checks all 4 example modules with real tsc and catches missing icon imports negatively", () => {
    const files: Record<string, string> = {};
    for (const ex of iconButtonExamples) files[ex.filename.replace(".tsx", "")] = ex.code;
    const okRun = runExampleTsc(files);
    expect(okRun.output).toBe("");
    expect(okRun.status).toBe(0);

    const broken = iconButtonExamples[0]!.code
      .split("\n")
      .filter((l) => !l.includes("lucide-react"))
      .join("\n");
    const badRun = runExampleTsc({ "missing-icon-import": broken });
    expect(badRun.status).not.toBe(0);
    expect(badRun.output).toMatch(/TS2304.*Cannot find name/);
  }, 60_000);

  it("renders example specimens and evaluated code modules to identical DOM with documented nuances", async () => {
    for (const ex of iconButtonExamples) {
      const Comp = await evaluateExampleModule(ex.code);
      const a = render(ex.specimen);
      const b = render(<Comp />);
      expect(canonicalHtml(b.container.firstElementChild!), `parity for ${ex.id}`).toBe(
        canonicalHtml(a.container.firstElementChild!),
      );
      a.unmount();
      b.unmount();
    }

    renderDoc();
    // Toggle vs popup trigger example proves aria nuances on live specimens outside Workbench
    const toggleStage = document.querySelector('[data-doc-example-stage="toggle-vs-trigger"]') as HTMLElement;
    const toggleBtns = [...toggleStage.querySelectorAll("button")];
    expect(toggleBtns).toHaveLength(3);
    expect(toggleBtns[0]!.getAttribute("aria-pressed")).toBe("false");
    expect(toggleBtns[1]!.getAttribute("aria-pressed")).toBe("true");
    expect(toggleBtns[2]!.getAttribute("aria-expanded")).toBe("true");
    expect(toggleBtns[2]!.getAttribute("aria-pressed")).toBeNull(); // expanded suppresses aria-pressed

    // Toolbar example proves primary square stays round while ghost/glass square are rounded-field
    const toolbarStage = document.querySelector('[data-doc-example-stage="sizes-shapes-toolbar"]') as HTMLElement;
    const toolbarBtns = [...toolbarStage.querySelectorAll("button")];
    expect(toolbarBtns[0]!.className).toContain("rounded-field");
    expect(toolbarBtns[2]!.className).toContain("rounded-field");
    expect(toolbarBtns[3]!.className).toContain("rounded-full");
    expect(toolbarBtns[3]!.className).not.toContain("rounded-field");
  });
});

describe("DemoDoc rendering, EN/ZH parity, section model and hard contracts", () => {
  it("renders all 7 sections in canonical order with 1 Playground Workbench (Stage=1, gallery=12/4 disabled) and examples outside data-workbench", () => {
    const { container } = renderDoc();
    const sections = [...container.querySelectorAll("[data-doc-section]")].map((el) =>
      el.getAttribute("data-doc-section"),
    );
    expect(sections).toEqual(DEMO_DOC_SECTION_ORDER);
    expect(EXPECTED_SECTION_IDS).toEqual(DEMO_DOC_SECTION_ORDER);

    const headings = [...container.querySelectorAll("[data-doc-section] > h2")].map((h) => h.textContent);
    expect(headings).toEqual([
      EN["workbench.docSectionOverview"],
      EN["workbench.docSectionPlayground"],
      EN["workbench.docSectionExamples"],
      EN["workbench.docSectionApi"],
      EN["workbench.docSectionBehavior"],
      EN["workbench.docSectionMaterials"],
      EN["workbench.docSectionRelated"],
    ]);

    // Hard contracts preserved
    expect(container.querySelectorAll("[data-workbench]")).toHaveLength(1);
    const stage = container.querySelector("[data-workbench-stage]") as HTMLElement;
    const gallery = container.querySelector("[data-workbench-gallery]") as HTMLElement;
    expect(stage.querySelectorAll("button")).toHaveLength(1);
    expect(gallery.querySelectorAll("button")).toHaveLength(12);
    expect(gallery.querySelectorAll("button:disabled")).toHaveLength(4);
    expect(screen.getByText("IconButton.tsx")).toBeTruthy();

    // Playground section contains the one data-workbench
    expect(container.querySelector('[data-doc-section="playground"] [data-workbench]')).toBe(
      container.querySelector("[data-workbench]"),
    );

    // Examples live OUTSIDE data-workbench / stage / gallery and outside chrome for live specimens
    const examplesSection = container.querySelector('[data-doc-section="examples"]') as HTMLElement;
    expect(examplesSection.closest("[data-workbench]")).toBeNull();
    expect(examplesSection.querySelectorAll("[data-workbench]")).toHaveLength(0);
    for (const ex of iconButtonExamples) {
      const card = examplesSection.querySelector(`[data-doc-example="${ex.id}"]`) as HTMLElement;
      expect(card.closest("[data-workbench]")).toBeNull();
      expect(card.closest("[data-workbench-stage]")).toBeNull();
      expect(card.closest("[data-workbench-gallery]")).toBeNull();
      const stageBox = card.querySelector("[data-doc-example-stage]") as HTMLElement;
      expect(stageBox.querySelectorAll("button").length).toBeGreaterThan(0);
      expect(stageBox.closest("[data-workbench-chrome]")).toBeNull();
      const codePre = card.querySelector("pre")!;
      expect(codePre.textContent).toBe(ex.code);
      expect(codePre.querySelectorAll("code span").length).toBe(0); // Shiki-free plain code
      // Unique filename displayed once
      expect(screen.getByText(ex.filename).textContent).toBe(ex.filename);
    }

    // Related links + sourcePath
    const related = container.querySelector('[data-doc-section="related"]') as HTMLElement;
    const relLinks = [...related.querySelectorAll("a")];
    expect(relLinks.map((a) => a.getAttribute("href"))).toEqual([
      "#/controls/button",
      "#/controls/dropdown",
      "#/controls/tooltip",
      "#/controls/segmented",
      "#/controls/copy-button",
    ]);
    expect(related.querySelector("[data-doc-source-path]")?.textContent).toBe("src/atoms/IconButton/IconButton.tsx");
  });

  it("renders ZH catalog with exact EN/ZH parity and language-neutral type/default strings unchanged", () => {
    localStorage.setItem("zj-design-lang", "zh");
    renderDoc();
    const headings = [...document.querySelectorAll("[data-doc-section] > h2")].map((h) => h.textContent);
    expect(headings).toEqual([
      ZH["workbench.docSectionOverview"],
      ZH["workbench.docSectionPlayground"],
      ZH["workbench.docSectionExamples"],
      ZH["workbench.docSectionApi"],
      ZH["workbench.docSectionBehavior"],
      ZH["workbench.docSectionMaterials"],
      ZH["workbench.docSectionRelated"],
    ]);
    for (const h of headings) expect(/[\u3400-\u9fff]/.test(h ?? "")).toBe(true);

    // Every curated prop row present with identical language-neutral prop name / default literal
    for (const prop of iconButtonDocData.api!.props) {
      const row = document.querySelector(`[data-doc-prop="${prop.name}"]`) as HTMLElement;
      expect(row).toBeTruthy();
      expect(row.querySelector("code")?.textContent).toBe(prop.name);
      expect(row.textContent).toContain(prop.defaultValue);
    }
    expect(screen.getByText(ZH["demo.actions.iconButtonDocExampleMaterialsTitle"]!)).toBeTruthy();
    expect(screen.getByText(ZH["workbench.docTocLabel"]!)).toBeTruthy();
  });

  it("supports minimal section model where Playground is the only required section", () => {
    render(
      <I18nProvider>
        <DemoDoc
          data={{
            componentName: "Demo",
            routeKey: "controls/button",
            importFrom: "@hezhijie0327/zjdesign",
          }}
          playground={<div data-min-playground="">minimal playground</div>}
        />
      </I18nProvider>,
    );
    const sections = [...document.querySelectorAll("[data-doc-section]")].map((el) =>
      el.getAttribute("data-doc-section"),
    );
    expect(sections).toEqual(["playground"]);
    const links = [...screen.getByRole("navigation").querySelectorAll("a")];
    expect(links.map((l) => l.getAttribute("href"))).toEqual(["#/controls/button?section=playground"]);
    cleanup();

    render(
      <I18nProvider>
        <DemoDoc
          data={{
            componentName: "Demo",
            routeKey: "controls/button",
            sourcePath: "src/atoms/Button/Button.tsx",
            importFrom: "@hezhijie0327/zjdesign",
          }}
          playground={<div />}
        />
      </I18nProvider>,
    );
    expect(
      [...document.querySelectorAll("[data-doc-section]")].map((el) => el.getAttribute("data-doc-section")),
    ).toEqual(["playground", "related"]);
    expect(document.querySelector("[data-doc-source-path]")?.textContent).toBe("src/atoms/Button/Button.tsx");
  });
});

describe("Hash-safe TOC navigation and cold lazy-mount deep links", () => {
  it("builds and parses hash-safe section URLs without bare #hash fragments", () => {
    expect(demoDocSectionHref("controls/icon-button", "api")).toBe("#/controls/icon-button?section=api");
    expect(demoDocSectionHref("#/controls/icon-button", "behavior")).toBe("#/controls/icon-button?section=behavior");
    expect(demoDocSectionHref("controls/button?section=old", "examples")).toBe("#/controls/button?section=examples");
    expect(sectionParamFromHash("#/controls/icon-button?section=api")).toBe("api");
    expect(sectionParamFromHash("#/controls/icon-button?foo=1&section=materials")).toBe("materials");
    expect(sectionParamFromHash("#/controls/icon-button")).toBeNull();
    expect(sectionParamFromHash("#api")).toBeNull();
  });

  it("renders TOC links with full hash-safe hrefs, plain click scrolls via replaceState without remounting Workbench", () => {
    vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    const scrollIntoViewSpy = vi.fn();
    vi.spyOn(Element.prototype, "scrollIntoView").mockImplementation(scrollIntoViewSpy);
    const replaceSpy = vi.spyOn(window.history, "replaceState");

    renderDoc();
    const nav = screen.getByRole("navigation", { name: EN["workbench.docTocLabel"] });
    const links = [...nav.querySelectorAll("a")];
    expect(links.map((l) => l.getAttribute("href"))).toEqual(
      EXPECTED_SECTION_IDS.map((id) => `#/controls/icon-button?section=${id}`),
    );
    for (const l of links) expect(l.getAttribute("href")!.startsWith("#/")).toBe(true);

    // Interact with Stage first to prove route state survives TOC navigation without remount
    fireEvent.click(document.querySelector("[data-workbench-stage] button") as HTMLButtonElement);
    expect(document.querySelector("[data-icon-click-count]")?.getAttribute("data-icon-click-count")).toBe("1");

    const apiLink = links.find((l) => l.getAttribute("href") === "#/controls/icon-button?section=api")!;
    const notPrevented = fireEvent.click(apiLink, { button: 0 });
    expect(notPrevented).toBe(false); // preventDefault called
    expect(replaceSpy).toHaveBeenCalledWith(null, "", "#/controls/icon-button?section=api");
    expect(window.location.hash).toBe("#/controls/icon-button?section=api"); // never bare #api
    expect(apiLink.getAttribute("aria-current")).toBe("location");
    expect(document.activeElement?.getAttribute("data-doc-section")).toBe("api");
    // Stage interaction state preserved -> no remount of Workbench
    expect(document.querySelector("[data-icon-click-count]")?.getAttribute("data-icon-click-count")).toBe("1");
    expect(document.querySelectorAll("[data-workbench]")).toHaveLength(1);
  });

  it("leaves modified clicks un-prevented with valid href and does not call replaceState", () => {
    const replaceSpy = vi.spyOn(window.history, "replaceState");
    renderDoc();
    const nav = screen.getByRole("navigation", { name: EN["workbench.docTocLabel"] });
    const apiLink = nav.querySelector('a[href="#/controls/icon-button?section=api"]') as HTMLAnchorElement;
    window.location.hash = "#/controls/icon-button";

    for (const init of [{ ctrlKey: true }, { metaKey: true }, { shiftKey: true }, { altKey: true }, { button: 1 }]) {
      const notPrevented = fireEvent.click(apiLink, init);
      expect(notPrevented, `modified click ${JSON.stringify(init)} not prevented`).toBe(true);
      expect(apiLink.getAttribute("href")).toBe("#/controls/icon-button?section=api");
      expect(window.location.hash).toBe("#/controls/icon-button");
    }
    expect(replaceSpy).not.toHaveBeenCalled();
  });

  it("handles cold ?section=api mount after lazy render and cancels pending alignment passes on unmount", () => {
    vi.useFakeTimers();
    window.location.hash = "#/controls/icon-button?section=api";
    const calls: Array<{ id: string; opts?: ScrollIntoViewOptions }> = [];
    vi.spyOn(Element.prototype, "scrollIntoView").mockImplementation(function (
      this: Element,
      opts?: boolean | ScrollIntoViewOptions,
    ) {
      calls.push({
        id: this.id || this.getAttribute("data-doc-section") || "",
        opts: opts as ScrollIntoViewOptions | undefined,
      });
    });

    const view = renderDoc();
    expect(window.location.hash).toBe("#/controls/icon-button?section=api");
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(calls.length).toBeGreaterThanOrEqual(2); // multiple bounded passes ensure post-lazy alignment
    expect(calls.every((c) => c.id === "api")).toBe(true);
    expect(calls[0]!.opts).toEqual({ behavior: "instant", block: "start" });
    expect(window.location.hash).toBe("#/controls/icon-button?section=api");
    expect(document.getElementById("api")?.getAttribute("data-doc-section")).toBe("api");

    view.unmount();
    calls.length = 0;
    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(calls).toHaveLength(0); // cancelled cleanly on unmount
  });

  it("does not run section alignment on plain cold route without ?section and tracks external hashchange", () => {
    vi.useFakeTimers();
    window.location.hash = "#/controls/icon-button";
    const calls: string[] = [];
    vi.spyOn(Element.prototype, "scrollIntoView").mockImplementation(function (this: Element) {
      calls.push(this.id);
    });
    renderDoc();
    act(() => {
      vi.advanceTimersByTime(600);
    });
    expect(calls).toHaveLength(0); // plain route cold load leaves scroll to shell router

    act(() => {
      window.location.hash = "#/controls/icon-button?section=materials";
      window.dispatchEvent(new HashChangeEvent("hashchange"));
      vi.advanceTimersByTime(500);
    });
    expect(calls.length).toBeGreaterThan(0);
    expect(calls.every((id) => id === "materials")).toBe(true);
    const materialsLink = screen
      .getByRole("navigation", { name: EN["workbench.docTocLabel"] })
      .querySelector('a[href="#/controls/icon-button?section=materials"]');
    expect(materialsLink?.getAttribute("aria-current")).toBe("location");
  });
});
