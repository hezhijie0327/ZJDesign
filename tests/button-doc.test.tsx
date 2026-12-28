import { spawnSync } from "node:child_process";
import fs from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import * as lucide from "lucide-react";
import * as React from "react";
import { transformWithOxc } from "vite";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { BUTTON_DEFAULTS, ButtonDemo } from "../playground/src/demos/actions.tsx";
import { buttonDocData } from "../playground/src/demos/docs/buttonDocData.ts";
import { buttonExamples } from "../playground/src/demos/docs/buttonExamples.tsx";
import { DEMO_COMPONENTS } from "../playground/src/lib/demoComponents.ts";
import { GROUPS, resolveRoute } from "../playground/src/lib/demos.ts";
import { EN, type StringKey } from "../playground/src/lib/i18n/en.ts";
import { ZH } from "../playground/src/lib/i18n/zh.ts";
import { I18nProvider } from "../playground/src/lib/i18n.tsx";
import { demoDocSectionHref, sectionParamFromHash } from "../playground/src/workbench/demoDocSection.ts";
import { DEMO_DOC_SECTION_ORDER } from "../playground/src/workbench/demoDocTypes.ts";
import { Button, type ButtonProps } from "../src/atoms/Button/Button.tsx";
import { MotionProvider } from "../src/elements/MotionProvider/MotionProvider.tsx";
import { getPublicComponents, getRegistryRoutes } from "./playgroundInventory.ts";
import { spawnTsc } from "./spawnTsc.ts";

const ROOT = process.cwd();

function renderDemo() {
  return render(
    <I18nProvider>
      <MotionProvider enabled>
        <ButtonDemo />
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

async function evaluateExample(code: string): Promise<React.ComponentType> {
  const lines = code.split("\n");
  const importLines = lines.filter((l) => l.startsWith("import "));
  const body = lines
    .filter((l) => !l.startsWith("import "))
    .join("\n")
    .replace(/\bexport\s+function\s+\w+/, "function Example");
  const bindings: Record<string, unknown> = { Button };
  const modules: Record<string, Record<string, unknown>> = {
    "@hezhijie0327/zjdesign": { Button } as unknown as Record<string, unknown>,
    "lucide-react": lucide as unknown as Record<string, unknown>,
  };
  for (const line of importLines) {
    const m = /^import \{([^}]+)\} from "([^"]+)";$/.exec(line.trim());
    expect(m, `named import ${line}`).toBeTruthy();
    const pkg = modules[m![2]!];
    expect(pkg).toBeTruthy();
    for (const name of m![1]!
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)) {
      expect(pkg![name], `export ${name}`).toBeTruthy();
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

function runTsc(files: Record<string, string>): { status: number | null; output: string } {
  const dir = fs.mkdtempSync(join(tmpdir(), "zj-btn-doc-ex-"));
  try {
    fs.symlinkSync(join(ROOT, "node_modules"), join(dir, "node_modules"), "junction");
    fs.writeFileSync(
      join(dir, "shim.ts"),
      `export { Button } from "${join(ROOT, "src/atoms/Button/Button.tsx").replaceAll("\\", "/")}";\n`,
    );
    fs.mkdirSync(join(dir, "cases"), { recursive: true });
    for (const [name, code] of Object.entries(files)) fs.writeFileSync(join(dir, "cases", `${name}.tsx`), code);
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

function collectKeys(value: unknown, out: string[] = []): string[] {
  if (typeof value === "string") {
    if (value.startsWith("demo.") || value.startsWith("workbench.")) out.push(value);
    return out;
  }
  if (Array.isArray(value)) {
    for (const v of value) collectKeys(v, out);
    return out;
  }
  if (value && typeof value === "object") {
    for (const v of Object.values(value)) collectKeys(v, out);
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

describe("Button doc metadata, defaults and pure data", () => {
  it("curates exactly Button's custom props (variant/size) and covers native/ref inheritance separately", () => {
    const src = fs.readFileSync("src/atoms/Button/Button.tsx", "utf8");
    const ifaceMatch = /export interface ButtonProps[^{]*\{([\s\S]*?)\n\}/.exec(src);
    expect(ifaceMatch).toBeTruthy();
    const declared = [...ifaceMatch![1]!.matchAll(/^\s*(\w+)\??:/gm)].map((m) => m[1]!);
    expect(declared).toEqual(["variant", "size"]);

    const props = buttonDocData.api!.props;
    expect(props.map((p) => p.name)).toEqual(["variant", "size"]);
    expect(props.map((p) => p.defaultValue)).toEqual(['"outline"', '"md"']);
    expect(props.every((p) => !p.required)).toBe(true); // both optional
    expect(props.map((p) => p.type)).toEqual(["ButtonVariant", "ButtonSize"]);

    // No inherited DOM props dumped as custom rows
    for (const nativeProp of [
      "disabled",
      "type",
      "onClick",
      "className",
      "children",
      "style",
      "ref",
      "aria-disabled",
    ]) {
      expect(props.map((p) => p.name)).not.toContain(nativeProp);
    }
    const inheritanceText = buttonDocData.api!.inheritanceKeys!.map((k) => EN[k]).join(" ");
    for (const token of ["ButtonHTMLAttributes", "ref", "disabled", "type", "children", "className"]) {
      expect(inheritanceText).toContain(token);
    }

    for (const t of buttonDocData.api!.types!) {
      expect(src).toContain(`export type ${t.name} = ${t.definition};`);
    }
    expect(buttonDocData.routeKey).toBe("controls/button");
    expect(buttonDocData.sourcePath).toBe("src/atoms/Button/Button.tsx");
    expect(fs.existsSync(buttonDocData.sourcePath!)).toBe(true);
    for (const fragment of buttonDocData.materials!.fragments) {
      expect(fs.readFileSync("src/styles/fragments.ts", "utf8")).toContain(`export const ${fragment} =`);
    }
  });

  it("verifies real defaults, bare/field semantics, material classes and disabled behavior on rendered Button", () => {
    const cls = (props: Partial<ButtonProps> = {}) => {
      const r = render(<Button {...props}>Label</Button>);
      const c = r.container.querySelector("button")!;
      const clsName = c.className;
      r.unmount();
      return clsName;
    };

    expect(BUTTON_DEFAULTS.variant).toBe("outline");
    expect(BUTTON_DEFAULTS.size).toBe("md");
    expect(cls({})).toBe(cls({ variant: "outline", size: "md" }));
    expect(cls({ size: "md" })).toContain("h-10");
    expect(cls({ size: "md" })).toContain("px-5");
    expect(cls({ size: "sm" })).toContain("h-9");
    expect(cls({ size: "sm" })).toContain("px-4");
    expect(cls({ size: "xs" })).toContain("h-8");
    expect(cls({ size: "xs" })).toContain("px-3");
    expect(cls({ size: "xs" })).toContain("text-control");

    // field semantics: rounded-field INPUT shell, not pill rounded-full; sm/xs height only
    const fieldMd = cls({ variant: "field" });
    expect(fieldMd).toContain("field-optics");
    expect(fieldMd).toContain("rounded-field");
    expect(fieldMd).toContain("h-10");
    expect(fieldMd).not.toContain("rounded-full");
    const fieldSm = cls({ variant: "field", size: "sm" });
    expect(fieldSm).toContain("h-9");
    expect(fieldSm).toContain("px-3");
    expect(fieldSm).not.toContain("px-4");

    // bare ignores size geometry and motion/skin fragments
    const bareMd = cls({ variant: "bare" });
    expect(bareMd).toBe("disabled:pointer-events-none disabled:opacity-50");
    expect(cls({ variant: "bare", size: "xs" })).toBe(bareMd);
    expect(bareMd).not.toContain("press-motion");

    // Stamps are rounded-full pills and material-toned
    for (const v of ["primary", "outline", "ghost", "danger"] as const) {
      expect(cls({ variant: v })).toContain("rounded-full");
    }
    expect(cls({ variant: "primary" })).toContain("ink-stamp");
    expect(cls({ variant: "primary" })).toContain("bg-accent-strong");
    expect(cls({ variant: "outline" })).toContain("bg-surface");
    expect(cls({ variant: "ghost" })).not.toContain("border-line");
    expect(cls({ variant: "danger" })).toContain("bg-danger-soft");
    for (const v of ["outline", "ghost", "danger", "field", "bare"] as const) {
      expect(cls({ variant: v })).not.toContain("ink-stamp");
    }

    // Workbench default snippet omits variant/size via real defaults
    render(
      <I18nProvider>
        <MotionProvider enabled>
          <ButtonDemo />
        </MotionProvider>
      </I18nProvider>,
    );
    const wbCode =
      screen.getByText("Button.tsx").closest("[data-workbench-chrome]")?.querySelector("pre")?.textContent ?? "";
    expect(wbCode).not.toContain("variant=");
    expect(wbCode).not.toContain("size=");
    cleanup();

    // Disabled native vs aria-disabled behavior
    const disBtn = render(<Button disabled>Disabled label</Button>).container.querySelector("button")!;
    expect(disBtn.disabled).toBe(true);
    expect(disBtn.hasAttribute("disabled")).toBe(true);
    expect(disBtn.className).toContain("disabled:opacity-50");
    const ariaDis = render(<Button aria-disabled="true">Aria disabled</Button>).container.querySelector("button")!;
    expect(ariaDis.disabled).toBe(false); // native onClick still fires unless guarded — documented in behavior
    expect(cls({})).toContain("press-motion");
    expect(cls({ variant: "primary" })).toContain("hover:-translate-y-px");
    expect(cls({ variant: "outline" })).not.toContain("hover:-translate-y-px");

    // Doc text covers primary-only sheen and chromatic vs mechanical split
    const allNotes = collectKeys(buttonDocData)
      .map((k) => EN[k as StringKey])
      .join(" ");
    expect(allNotes).toContain('variant === "primary"');
    expect(allNotes).toContain("dur-fast");
    expect(allNotes).toContain("ease-spring");
    expect(allNotes).toContain("bare");
  });

  it("pins field INPUT transitions vs stamp PRESS classes and complete ariaDisabled sheen guard from source", () => {
    const btnSrc = fs.readFileSync("src/atoms/Button/Button.tsx", "utf8");
    const normalizedSrc = btnSrc.replace(/\s+/g, " ");
    // Exact source formula must keep both boolean and string ariaDisabled checks
    expect(normalizedSrc).toContain(
      'tracksSheen = variant === "primary" && !disabled && ariaDisabled !== true && ariaDisabled !== "true"',
    );

    // VARIANTS.field block composes INPUT/INPUT_FOCUS_WITHIN and never PRESS or active:scale
    const fieldBranchStart = btnSrc.indexOf("field: cn(");
    const fieldBranchEnd = btnSrc.indexOf("),", fieldBranchStart) + 2;
    expect(fieldBranchEnd).toBeGreaterThan(fieldBranchStart);
    const fieldBranch = btnSrc.slice(fieldBranchStart, fieldBranchEnd);
    expect(fieldBranch).toContain("INPUT");
    expect(fieldBranch).not.toContain("PRESS");
    expect(fieldBranch).not.toContain("active:scale");

    const renderClass = (props: Partial<ButtonProps>) => {
      const r = render(<Button {...props}>B</Button>);
      const clsName = r.container.querySelector("button")!.className;
      r.unmount();
      return clsName;
    };

    for (const variant of ["primary", "outline", "ghost", "danger"] as const) {
      const clsName = renderClass({ variant });
      expect(clsName, `${variant} has PRESS`).toContain("press-motion");
      expect(clsName, `${variant} has active scale`).toContain("active:scale-[0.975]");
    }

    const fieldCls = renderClass({ variant: "field" });
    expect(fieldCls).not.toContain("press-motion");
    expect(fieldCls).not.toContain("active:scale");
    expect(fieldCls).not.toContain("active:dur-press");
    expect(fieldCls).toContain("transition-colors"); // INPUT shell transitions colors, not press scale
    expect(fieldCls).toContain("field-optics");
    expect(fieldCls).toContain("focus:ring-2");

    const bareCls = renderClass({ variant: "bare" });
    expect(bareCls).not.toContain("press-motion");
    expect(bareCls).not.toContain("active:scale");

    // Prose matches source truth (EN and ZH)
    const enMotion = EN["demo.actions.buttonDocExMotionWhy"];
    expect(enMotion).toContain("field has no PRESS scale");
    expect(enMotion).toContain("INPUT");
    expect(enMotion).not.toContain("wash/ring and press scale");
    expect(enMotion).toMatch(/outline \(like ghost and danger\).*shares PRESS/);

    const zhMotion = ZH["demo.actions.buttonDocExMotionWhy"];
    expect(zhMotion).toContain("field 则没有 PRESS 缩放");
    expect(zhMotion).toContain("INPUT");
    expect(zhMotion).not.toContain("只靠底色/聚焦环与按压缩放");

    const enSheen = EN["demo.actions.buttonDocBehSheen"];
    expect(enSheen).toContain("ariaDisabled !== true");
    expect(enSheen).toContain('ariaDisabled !== "true"');
    expect(enSheen).toContain("!disabled");

    const zhSheen = ZH["demo.actions.buttonDocBehSheen"];
    expect(zhSheen).toContain('aria-disabled="true"');
    expect(zhSheen).toContain("aria-disabled={true}");

    // Both ARIA forms render as aria-disabled="true" attribute on primary button
    const strAria = render(
      <Button variant="primary" aria-disabled="true">
        x
      </Button>,
    ).container.querySelector("button")!;
    const boolAria = render(
      <Button variant="primary" aria-disabled={true}>
        x
      </Button>,
    ).container.querySelector("button")!;
    expect(strAria.getAttribute("aria-disabled")).toBe("true");
    expect(boolAria.getAttribute("aria-disabled")).toBe("true");
  });

  it("is pure JSON serializable, Node-importable and has exact EN/ZH StringKey resolution", () => {
    expect(JSON.parse(JSON.stringify(buttonDocData))).toEqual(buttonDocData);
    const src = fs.readFileSync("playground/src/demos/docs/buttonDocData.ts", "utf8");
    expect(src).not.toContain("<Button");
    expect(src).not.toContain("buttonExamples");
    for (const m of src.matchAll(/^\s*import\s+(?!type\b)/gm)) {
      throw new Error(`Unexpected runtime import: ${m[0]}`);
    }
    for (const key of collectKeys(buttonDocData)) {
      expect(EN[key as StringKey], `EN ${key}`).toBeTruthy();
      expect(ZH[key as StringKey], `ZH ${key}`).toBeTruthy();
    }
    const r = spawnSync(
      process.execPath,
      [
        "--input-type=module",
        "-e",
        `import("./playground/src/demos/docs/buttonDocData.ts").then(m => { process.stdout.write(String(m.buttonDocData.api.props.length) + ":" + m.buttonDocData.routeKey); })`,
      ],
      { cwd: ROOT, encoding: "utf8" },
    );
    expect(r.status, r.stderr).toBe(0);
    expect(r.stdout).toBe("2:controls/button");
  });

  it("validates related routes and preserves 267 routes / 390 components and canonical mapping", () => {
    expect(buttonDocData.related!.map((r) => r.route)).toEqual([
      "controls/icon-button",
      "controls/segmented",
      "controls/dropdown",
      "controls/copy-button",
    ]);
    for (const item of buttonDocData.related!) {
      const resolved = resolveRoute(item.route);
      expect(resolved).not.toBeNull();
      expect(resolved!.entry.title).toBe(item.label);
    }
    expect(GROUPS.reduce((n, g) => n + g.demos.length, 0)).toBe(267);
    expect(getRegistryRoutes()).toHaveLength(267);
    expect(getPublicComponents()).toHaveLength(390);
    expect(DEMO_COMPONENTS["controls/button"]).toEqual(["Button"]);
  });
});

describe("Button examples, tsc and render parity", () => {
  it("has unique non-Button.tsx filenames, complete imports and no barrel or non-lazy imports", () => {
    expect(fs.existsSync("playground/src/demos/docs/index.ts")).toBe(false);
    expect(buttonExamples.length).toBeGreaterThanOrEqual(3);
    const names = buttonExamples.map((e) => e.filename);
    expect(new Set(names).size).toBe(names.length);
    for (const name of names) {
      expect(name).not.toBe("Button.tsx");
      expect(name).not.toBe("IconButton.tsx");
      expect(name.endsWith(".tsx")).toBe(true);
    }

    for (const ex of buttonExamples) {
      expect(ex.code).toContain('import { Button } from "@hezhijie0327/zjdesign";');
      expect(ex.code).not.toContain("--shiki-");
      const jsxTags = new Set([...ex.code.matchAll(/<([A-Z][A-Za-z0-9]*)/g)].map((m) => m[1]!));
      const imported = new Set<string>();
      for (const m of ex.code.matchAll(/^import \{([^}]+)\} from "[^"]+";$/gm)) {
        for (const n of m[1]!
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean))
          imported.add(n);
      }
      for (const tag of jsxTags) expect(imported.has(tag), `${ex.filename} imports ${tag}`).toBe(true);
    }

    const walk = (dir: string): string[] =>
      fs
        .readdirSync(dir, { withFileTypes: true })
        .flatMap((e) =>
          e.isDirectory() ? walk(`${dir}/${e.name}`) : /\.tsx?$/.test(e.name) ? [`${dir}/${e.name}`] : [],
        );
    for (const file of walk("playground/src")) {
      if (file.endsWith("playground/src/demos/docs/buttonExamples.tsx")) continue;
      const content = fs.readFileSync(file, "utf8");
      if (content.includes("buttonExamples")) expect(file).toBe("playground/src/demos/actions.tsx");
    }
  });

  it("TypeScript-checks all Button example modules and catches missing icon imports negatively", () => {
    const files: Record<string, string> = {};
    for (const ex of buttonExamples) files[ex.filename.replace(".tsx", "")] = ex.code;
    const ok = runTsc(files);
    expect(ok.output).toBe("");
    expect(ok.status).toBe(0);

    const iconEx = buttonExamples.find((e) => e.code.includes("lucide-react"))!;
    const broken = iconEx.code
      .split("\n")
      .filter((l) => !l.includes("lucide-react"))
      .join("\n");
    const bad = runTsc({ "missing-btn-icon": broken });
    expect(bad.status).not.toBe(0);
    expect(bad.output).toMatch(/TS2304.*Cannot find name/);
  }, 60_000);

  it("render-compares evaluated examples with specimens and mounts live examples outside Workbench", async () => {
    for (const ex of buttonExamples) {
      const Comp = await evaluateExample(ex.code);
      const a = render(ex.specimen);
      const b = render(<Comp />);
      expect(canonicalHtml(b.container.firstElementChild!)).toBe(canonicalHtml(a.container.firstElementChild!));
      a.unmount();
      b.unmount();
    }

    renderDemo();
    expect(screen.getAllByText("Button.tsx")).toHaveLength(1);
    expect(document.querySelectorAll("[data-workbench]")).toHaveLength(1);
    expect(document.querySelectorAll("[data-workbench-stage] button")).toHaveLength(1);
    expect(document.querySelectorAll("[data-workbench-gallery] button")).toHaveLength(12);
    expect(document.querySelectorAll("[data-workbench-gallery] button:disabled")).toHaveLength(6);

    for (const ex of buttonExamples) {
      const card = document.querySelector(`[data-doc-example="${ex.id}"]`) as HTMLElement;
      expect(card.closest("[data-workbench]")).toBeNull();
      expect(screen.getByText(ex.filename)).toBeTruthy();
      const pre = card.querySelector("pre")!;
      expect(pre.textContent).toBe(ex.code);
      expect(pre.querySelectorAll("code span")).toHaveLength(0);
    }

    const rolesStage = document.querySelector('[data-doc-example-stage="material-action-roles"]') as HTMLElement;
    const roleBtns = [...rolesStage.querySelectorAll("button")];
    expect(roleBtns).toHaveLength(6);
    expect(roleBtns[5]!.className).toBe("disabled:pointer-events-none disabled:opacity-50"); // honest bare
    expect(roleBtns[4]!.className).toContain("field-optics");

    const rel = document.querySelector('[data-doc-section="related"]') as HTMLElement;
    expect([...rel.querySelectorAll("a")].map((a) => a.getAttribute("href"))).toEqual([
      "#/controls/icon-button",
      "#/controls/segmented",
      "#/controls/dropdown",
      "#/controls/copy-button",
    ]);
    expect(rel.querySelector("[data-doc-source-path]")?.textContent).toBe("src/atoms/Button/Button.tsx");
  });
});

describe("Button doc EN/ZH render and hash-safe TOC", () => {
  it("renders canonical sections and EN/ZH catalogs with unchanged language-neutral data", () => {
    const { unmount } = renderDemo();
    expect(
      [...document.querySelectorAll("[data-doc-section]")].map((el) => el.getAttribute("data-doc-section")),
    ).toEqual(DEMO_DOC_SECTION_ORDER);
    const enH2 = [...document.querySelectorAll("[data-doc-section] > h2")].map((h) => h.textContent);
    expect(enH2).toEqual([
      EN["workbench.docSectionOverview"],
      EN["workbench.docSectionPlayground"],
      EN["workbench.docSectionExamples"],
      EN["workbench.docSectionApi"],
      EN["workbench.docSectionBehavior"],
      EN["workbench.docSectionMaterials"],
      EN["workbench.docSectionRelated"],
    ]);
    unmount();

    localStorage.setItem("zj-design-lang", "zh");
    renderDemo();
    const zhH2 = [...document.querySelectorAll("[data-doc-section] > h2")].map((h) => h.textContent);
    expect(zhH2).toEqual([
      ZH["workbench.docSectionOverview"],
      ZH["workbench.docSectionPlayground"],
      ZH["workbench.docSectionExamples"],
      ZH["workbench.docSectionApi"],
      ZH["workbench.docSectionBehavior"],
      ZH["workbench.docSectionMaterials"],
      ZH["workbench.docSectionRelated"],
    ]);
    for (const h of zhH2) expect(/[\u3400-\u9fff]/.test(h ?? "")).toBe(true);
    for (const prop of buttonDocData.api!.props) {
      const row = document.querySelector(`[data-doc-prop="${prop.name}"]`) as HTMLElement;
      expect(row.querySelector("code")?.textContent).toBe(prop.name);
      expect(row.textContent).toContain(prop.defaultValue);
    }
    expect(screen.getByText(ZH["demo.actions.buttonDocExRolesTitle"]!)).toBeTruthy();
    expect(screen.getByText("Button.tsx")).toBeTruthy();
  });

  it("uses #/controls/button?section=<id> TOC hrefs, preserves hash on plain click and ignores modified clicks", () => {
    vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    const replaceSpy = vi.spyOn(window.history, "replaceState");
    renderDemo();
    const nav = screen.getByRole("navigation", { name: EN["workbench.docTocLabel"] });
    const links = [...nav.querySelectorAll("a")];
    expect(links.map((l) => l.getAttribute("href"))).toEqual(
      DEMO_DOC_SECTION_ORDER.map((id) => `#/controls/button?section=${id}`),
    );
    expect(demoDocSectionHref(buttonDocData.routeKey, "api")).toBe("#/controls/button?section=api");
    expect(sectionParamFromHash("#/controls/button?section=api")).toBe("api");

    const apiLink = links.find((l) => l.getAttribute("href") === "#/controls/button?section=api")!;
    expect(fireEvent.click(apiLink, { button: 0 })).toBe(false);
    expect(window.location.hash).toBe("#/controls/button?section=api");
    expect(replaceSpy).toHaveBeenCalledWith(null, "", "#/controls/button?section=api");
    expect(apiLink.getAttribute("aria-current")).toBe("location");

    replaceSpy.mockClear();
    window.location.hash = "#/controls/button";
    for (const init of [{ ctrlKey: true }, { metaKey: true }, { shiftKey: true }, { altKey: true }, { button: 1 }]) {
      expect(fireEvent.click(apiLink, init)).toBe(true); // not prevented
      expect(window.location.hash).toBe("#/controls/button");
    }
    expect(replaceSpy).not.toHaveBeenCalled();
  });

  it("scrolls to cold ?section=api section with bounded passes and cancels on unmount", () => {
    vi.useFakeTimers();
    window.location.hash = "#/controls/button?section=api";
    const ids: string[] = [];
    vi.spyOn(Element.prototype, "scrollIntoView").mockImplementation(function (this: Element) {
      ids.push(this.id);
    });
    const view = renderDemo();
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(ids.length).toBeGreaterThan(0);
    expect(ids.every((id) => id === "api")).toBe(true);
    expect(window.location.hash).toBe("#/controls/button?section=api");
    view.unmount();
    ids.length = 0;
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(ids).toHaveLength(0);
  });
});
