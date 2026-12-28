import { spawnSync } from "node:child_process";
import fs from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import * as lucide from "lucide-react";
import * as React from "react";
import { transformWithOxc } from "vite";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  defaultCuratedCandidates,
  loadOptionalCuratedDocs,
  serializeCuratedSections,
} from "../playground/agent-docs/curated.ts";
import { generateAgentDocs, parseDemoRegistry } from "../playground/agent-docs/generate.ts";
import { qrCodeDocData } from "../playground/src/demos/docs/qrCodeDocData.ts";
import { qrCodeExamples } from "../playground/src/demos/docs/qrCodeExamples.tsx";
import { inspectQrEncoding, QR_DEFAULTS, QRCodeDemo, toQrProps } from "../playground/src/demos/qr-code.tsx";
import { DEMO_COMPONENTS } from "../playground/src/lib/demoComponents.ts";
import { GROUPS, resolveRoute } from "../playground/src/lib/demos.ts";
import { EN, type StringKey } from "../playground/src/lib/i18n/en.ts";
import { ZH } from "../playground/src/lib/i18n/zh.ts";
import { I18nProvider } from "../playground/src/lib/i18n.tsx";
import { demoDocSectionHref, sectionParamFromHash } from "../playground/src/workbench/demoDocSection.ts";
import { DEMO_DOC_SECTION_ORDER } from "../playground/src/workbench/demoDocTypes.ts";
import { MotionProvider } from "../src/elements/MotionProvider/MotionProvider.tsx";
import { QRCODE_CORNER_POSITIONS, QRCode, type QRCodeProps } from "../src/elements/QRCode/QRCode.tsx";
import { dotStylePath, finderPathD, QRCODE_DOT_STYLES, QRCODE_EYE_STYLES } from "../src/elements/QRCode/qrShapes.ts";
import { wifiQrValue } from "../src/lib/wifiQr.ts";
import { LightboxRoot } from "../src/media/LightboxRoot.tsx";
import { getPublicComponents, getRegistryRoutes } from "./playgroundInventory.ts";

import { spawnTsc } from "./spawnTsc.ts";

const ROOT = process.cwd();
const URL_PAYLOAD = "https://www.zhijie.online";

const EXPECTED_PROPS = [
  "value",
  "size",
  "margin",
  "color",
  "bg",
  "ecc",
  "version",
  "dotStyle",
  "dotFusion",
  "eyeStyle",
  "eyeColor",
  "alignmentColor",
  "icon",
  "cornerIcon",
  "cornerPositions",
  "iconShape",
  "iconBadgeBg",
  "lightbox",
  "className",
];

const EXPECTED_DEFAULTS: Record<string, string> = {
  value: "—",
  size: "128",
  margin: "3",
  color: '"var(--ink)"',
  bg: '"var(--paper)"',
  ecc: "undefined",
  version: "undefined",
  dotStyle: '"square"',
  dotFusion: "true",
  eyeStyle: '"square"',
  eyeColor: '"var(--accent)"',
  alignmentColor: '"var(--ok)"',
  icon: "undefined",
  cornerIcon: "undefined",
  cornerPositions: "undefined",
  iconShape: '"circle"',
  iconBadgeBg: "undefined",
  lightbox: "false",
  className: "undefined",
};

function renderDoc() {
  return render(
    <I18nProvider>
      <MotionProvider enabled>
        <QRCodeDemo />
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

  const bindings: Record<string, unknown> = { QRCode, wifiQrValue };
  const modules: Record<string, Record<string, unknown>> = {
    "@hezhijie0327/zjdesign": { QRCode, wifiQrValue } as unknown as Record<string, unknown>,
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
  const dir = fs.mkdtempSync(join(tmpdir(), "zj-qr-doc-examples-"));
  try {
    fs.symlinkSync(join(ROOT, "node_modules"), join(dir, "node_modules"), "junction");
    fs.writeFileSync(
      join(dir, "shim.ts"),
      [
        `export { QRCode } from ${JSON.stringify(join(ROOT, "src/elements/QRCode/QRCode.tsx"))};`,
        `export { wifiQrValue } from ${JSON.stringify(join(ROOT, "src/lib/wifiQr.ts"))};`,
        "",
      ].join("\n"),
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

function collectProseKeys(data: typeof qrCodeDocData): StringKey[] {
  const keys: StringKey[] = [];
  const push = (k: string | undefined) => {
    if (k) keys.push(k as StringKey);
  };
  push(data.overview?.whenToUseKey);
  for (const item of data.overview?.variantGuide ?? []) push(item.noteKey);
  for (const prop of data.api?.props ?? []) push(prop.noteKey);
  for (const k of data.api?.inheritanceKeys ?? []) push(k);
  for (const k of data.behavior ?? []) push(k);
  push(data.materials?.summaryKey);
  for (const item of data.materials?.items ?? []) push(item.noteKey);
  push(data.materials?.fragmentsNoteKey);
  for (const item of data.related ?? []) push(item.noteKey);
  return keys;
}

function htmlOf(node: React.ReactElement): string {
  const { container, unmount } = render(node);
  const html = container.innerHTML;
  unmount();
  return html;
}

function modulePathDFromHtml(html: string): string {
  const doc = new DOMParser().parseFromString(html, "image/svg+xml");
  return doc.querySelector("svg > g > path")?.getAttribute("d") ?? "";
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

describe("QRCode doc metadata, pure data and curated conditional API", () => {
  it("curates all 19 QRCodeProps exhaustively in interface order with real defaults and exact route/source", () => {
    const src = fs.readFileSync("src/elements/QRCode/QRCode.tsx", "utf8");
    const ifaceMatch = /export interface QRCodeProps[^{]*\{([\s\S]*?)\n\}/.exec(src);
    expect(ifaceMatch).toBeTruthy();
    const declared = [...ifaceMatch![1]!.matchAll(/^\s*(\w+)\??:/gm)].map((m) => m[1]!);
    expect(declared).toHaveLength(19);
    expect(declared).toEqual(EXPECTED_PROPS);

    const propNames = qrCodeDocData.api!.props.map((p) => p.name);
    expect(propNames).toEqual(EXPECTED_PROPS);
    expect(new Set(propNames).size).toBe(19);
    expect(qrCodeDocData.api!.props.filter((p) => p.required).map((p) => p.name)).toEqual(["value"]);

    expect(Object.fromEntries(qrCodeDocData.api!.props.map((p) => [p.name, p.defaultValue]))).toEqual(
      EXPECTED_DEFAULTS,
    );
    expect(qrCodeDocData.routeKey).toBe("data/qr-code");
    expect(qrCodeDocData.componentName).toBe("QRCode");
    expect(qrCodeDocData.importFrom).toBe("@hezhijie0327/zjdesign");
    expect(qrCodeDocData.sourcePath).toBe("src/elements/QRCode/QRCode.tsx");
    expect(fs.existsSync(qrCodeDocData.sourcePath!)).toBe(true);

    // Type aliases match exported runtime constants / union members
    const literalUnion = (vals: readonly string[]) => vals.map((v) => JSON.stringify(v)).join(" | ");
    const typeMap = Object.fromEntries(qrCodeDocData.api!.types!.map((t) => [t.name, t.definition]));
    expect(typeMap).toEqual({
      QRCodeDotStyle: literalUnion(QRCODE_DOT_STYLES),
      QRCodeEyeStyle: literalUnion(QRCODE_EYE_STYLES),
      QRCodeCornerPosition: literalUnion(QRCODE_CORNER_POSITIONS),
    });
  });

  it("verifies documented defaults against the real <QRCode> render and className/lightbox carriers", () => {
    const bare = htmlOf(<QRCode value={URL_PAYLOAD} />);
    const explicitDefaults = htmlOf(
      <QRCode
        alignmentColor="var(--ok)"
        bg="var(--paper)"
        color="var(--ink)"
        dotFusion={true}
        dotStyle="square"
        eyeColor="var(--accent)"
        eyeStyle="square"
        iconShape="circle"
        lightbox={false}
        margin={3}
        size={128}
        value={URL_PAYLOAD}
      />,
    );
    expect(bare).toBe(explicitDefaults);

    const doc = new DOMParser().parseFromString(bare, "image/svg+xml");
    const svg = doc.querySelector('svg[role="img"]')!;
    expect(svg.getAttribute("width")).toBe("128");
    expect(svg.getAttribute("height")).toBe("128");
    expect(svg.getAttribute("viewBox")).toBe("0 0 33 33"); // V2 M (matrix 27) + margin 3*2 = 33
    expect(svg.getAttribute("class")).toContain("shrink-0");
    expect(doc.querySelector("svg > rect")?.getAttribute("fill")).toBe("var(--paper)");
    expect(doc.querySelector("svg > g > path")?.getAttribute("fill")).toBe("var(--ink)");
    expect(doc.querySelectorAll("path[shape-rendering]").length).toBe(3); // square eyes crispEdges
    for (const p of doc.querySelectorAll("path[shape-rendering]")) {
      expect(p.getAttribute("fill")).toBe("var(--accent)"); // eyeColor default
    }

    // className placement: lightbox=false on svg; lightbox=true on span wrapper and svg is block size-full
    const noLb = render(<QRCode className="size-full custom-cls" value={URL_PAYLOAD} />).container;
    expect(noLb.querySelector("[data-zjs-figure]")).toBeNull();
    expect(noLb.querySelector("svg")!.className.baseVal ?? noLb.querySelector("svg")!.getAttribute("class")).toContain(
      "size-full custom-cls",
    );
    cleanup();

    const lb = render(<QRCode className="size-40 custom-cls" lightbox value={URL_PAYLOAD} />).container;
    const span = lb.querySelector("span[data-zjs-figure]") as HTMLElement;
    expect(span).not.toBeNull();
    expect(span.getAttribute("role")).toBe("group");
    expect(span.getAttribute("aria-label")).toBe(URL_PAYLOAD);
    expect(span.className).toContain("size-40 custom-cls");
    const innerSvg = span.querySelector("svg")!;
    expect(innerSvg.getAttribute("class")).toBe("block size-full");
    expect(innerSvg.className.baseVal).not.toContain("custom-cls");
    cleanup();

    // Standalone interface: runtime does NOT spread unknown native DOM props onto svg
    const extraProps = { id: "should-not-forward", "data-extra": "no" } as Partial<QRCodeProps>;
    const r = render(<QRCode {...extraProps} value={URL_PAYLOAD} />);
    expect(r.container.querySelector("svg")!.getAttribute("id")).toBeNull();
    expect(r.container.querySelector("svg")!.getAttribute("data-extra")).toBeNull();
  });

  it("verifies auto M vs H with icon/cornerIcon, undefined vs null, and iconBadgeBg pocket/badge semantics", () => {
    // Auto ECC without icons = M
    expect(htmlOf(<QRCode value={URL_PAYLOAD} />)).toBe(htmlOf(<QRCode ecc="M" value={URL_PAYLOAD} />));

    // Center icon bumps auto ECC to H and reserves a pocket (differs from explicit M with icon)
    const withIconAuto = htmlOf(<QRCode icon={<lucide.Wifi />} value={URL_PAYLOAD} />);
    expect(withIconAuto).toBe(htmlOf(<QRCode ecc="H" icon={<lucide.Wifi />} value={URL_PAYLOAD} />));
    expect(withIconAuto).not.toBe(htmlOf(<QRCode ecc="M" icon={<lucide.Wifi />} value={URL_PAYLOAD} />));

    // Corner icon bumps auto ECC to H even when cornerPositions=[] draws zero corner glyphs
    const emptyCornersAuto = htmlOf(<QRCode cornerIcon={<lucide.Wifi />} cornerPositions={[]} value={URL_PAYLOAD} />);
    const emptyCornersH = htmlOf(
      <QRCode cornerIcon={<lucide.Wifi />} cornerPositions={[]} ecc="H" value={URL_PAYLOAD} />,
    );
    const explicitMEmptyCorners = htmlOf(
      <QRCode cornerIcon={<lucide.Wifi />} cornerPositions={[]} ecc="M" value={URL_PAYLOAD} />,
    );
    expect(emptyCornersAuto).toBe(emptyCornersH);
    expect(emptyCornersAuto).not.toBe(explicitMEmptyCorners);

    // icon={null} still satisfies !== undefined: same cleared module pocket and H size as real icon,
    // draws badge shape but NO inner glyph svg inside the badge group
    const nullIconHtml = htmlOf(<QRCode icon={null} value={URL_PAYLOAD} />);
    const realIconHtml = htmlOf(<QRCode icon={<lucide.Wifi />} value={URL_PAYLOAD} />);
    expect(modulePathDFromHtml(nullIconHtml)).toBe(modulePathDFromHtml(realIconHtml));
    expect(modulePathDFromHtml(nullIconHtml).length).toBeGreaterThan(0);
    expect(modulePathDFromHtml(nullIconHtml)).not.toBe(modulePathDFromHtml(htmlOf(<QRCode value={URL_PAYLOAD} />)));
    const nullDoc = new DOMParser().parseFromString(nullIconHtml, "image/svg+xml");
    const nullBadgeG = nullDoc.querySelector('svg g[color="var(--accent)"]')!;
    expect(nullBadgeG.querySelector("circle")).not.toBeNull(); // iconShape default circle
    expect(nullBadgeG.querySelectorAll("svg").length).toBe(0);
    const realDoc = new DOMParser().parseFromString(realIconHtml, "image/svg+xml");
    expect(realDoc.querySelector('svg g[color="var(--accent)"]')!.querySelectorAll("svg").length).toBe(1);

    // iconBadgeBg inherits bg by default; "transparent" skips badge fill but keeps IDENTICAL pocket clearing
    const paperHtml = htmlOf(<QRCode bg="var(--paper)" icon={<lucide.Wifi />} value={URL_PAYLOAD} />);
    const inheritBgHtml = htmlOf(<QRCode bg="var(--surface)" icon={<lucide.Wifi />} value={URL_PAYLOAD} />);
    const transparentBgHtml = htmlOf(
      <QRCode bg="var(--surface)" icon={<lucide.Wifi />} iconBadgeBg="transparent" value={URL_PAYLOAD} />,
    );
    const surfDoc = new DOMParser().parseFromString(inheritBgHtml, "image/svg+xml");
    expect(surfDoc.querySelector('g[color="var(--accent)"] > circle')?.getAttribute("fill")).toBe("var(--surface)");
    const transDoc = new DOMParser().parseFromString(transparentBgHtml, "image/svg+xml");
    expect(transDoc.querySelector('g[color="var(--accent)"] > circle')?.getAttribute("fill")).toBe("transparent");
    expect(modulePathDFromHtml(inheritBgHtml)).toBe(modulePathDFromHtml(transparentBgHtml));
    // Changing bg (and inherited badge fill) changes ground fill only, never module positions
    expect(modulePathDFromHtml(paperHtml)).toBe(modulePathDFromHtml(inheritBgHtml));
    expect(
      new DOMParser().parseFromString(paperHtml, "image/svg+xml").querySelector("svg > rect")?.getAttribute("fill"),
    ).toBe("var(--paper)");

    // iconShape roundedSquare renders golden squircle rect with rx instead of circle
    const sqHtml = htmlOf(<QRCode icon={<lucide.Wifi />} iconShape="roundedSquare" value={URL_PAYLOAD} />);
    const sqDoc = new DOMParser().parseFromString(sqHtml, "image/svg+xml");
    expect(sqDoc.querySelector("g[color='var(--accent)'] rect[rx]")).not.toBeNull();
    expect(sqDoc.querySelector("g[color='var(--accent)'] circle")).toBeNull();
  });

  it("verifies margin quiet-zone math, requested vs actual version fallback, eye/corner filters and LightboxRoot delegation", () => {
    // Quiet zone: uqr size = 19 + 4v; total viewBox = matrixSize + 2*margin; QZ = margin + 1
    const margin0 = new DOMParser().parseFromString(htmlOf(<QRCode margin={0} value={URL_PAYLOAD} />), "image/svg+xml");
    expect(margin0.querySelector("svg")!.getAttribute("viewBox")).toBe("0 0 27 27"); // matrix 27, margin 0 (QZ 1)
    const margin5 = new DOMParser().parseFromString(htmlOf(<QRCode margin={5} value={URL_PAYLOAD} />), "image/svg+xml");
    expect(margin5.querySelector("svg")!.getAttribute("viewBox")).toBe("0 0 37 37"); // 27 + 10 (QZ 6)

    // Requested version=1 overflows M for this URL -> falls back to auto M V2 (actual version 2)
    const forcedV1 = htmlOf(<QRCode value={URL_PAYLOAD} version={1} />);
    expect(forcedV1).toBe(htmlOf(<QRCode value={URL_PAYLOAD} />));
    // Requested version=10 fits -> renders exact V10
    const forcedV10Svg = new DOMParser()
      .parseFromString(htmlOf(<QRCode value={URL_PAYLOAD} version={10} />), "image/svg+xml")
      .querySelector("svg")!;
    expect(forcedV10Svg.getAttribute("viewBox")).toBe("0 0 65 65"); // 19 + 4*10 + 2*3 = 65

    // cornerPositions filters corner glyphs only; all 3 finder paths stay
    const twoCorners = new DOMParser().parseFromString(
      htmlOf(
        <QRCode
          cornerIcon={<lucide.Wifi color="var(--paper)" strokeWidth={3} />}
          cornerPositions={["topLeft", "bottomLeft"]}
          value={URL_PAYLOAD}
        />,
      ),
      "image/svg+xml",
    );
    const cornerGlyphGroups = [...twoCorners.querySelectorAll("svg > g")].filter((g) => g.querySelector("svg"));
    expect(cornerGlyphGroups).toHaveLength(2);
    expect(twoCorners.querySelectorAll("path[shape-rendering]").length).toBe(3);
    const cornerSvgEl = cornerGlyphGroups[0]!.querySelector("svg")!;
    expect(cornerSvgEl.getAttribute("stroke-width")).toBe("3");

    // alignmentColor default on larger version (V4 has alignment patterns)
    const alignDoc = new DOMParser().parseFromString(
      htmlOf(<QRCode icon={<lucide.Link2 />} value="https://www.zhijie.online/docs/qrcode" />),
      "image/svg+xml",
    );
    const alignG = alignDoc.querySelector("g[data-alignment]");
    expect(alignG).not.toBeNull();
    expect(alignG!.querySelector("path")?.getAttribute("fill")).toBe("var(--ok)");

    // square eyeStyle omits crispEdges when rounded/circle
    const roundEyeDoc = new DOMParser().parseFromString(
      htmlOf(<QRCode eyeStyle="rounded" value={URL_PAYLOAD} />),
      "image/svg+xml",
    );
    expect(roundEyeDoc.querySelectorAll("path[shape-rendering]").length).toBe(0);

    // Lightbox delegation opens dialog[open] only when wrapped in LightboxRoot
    const { container } = render(
      <LightboxRoot>
        <QRCode className="size-32" lightbox value={URL_PAYLOAD} />
      </LightboxRoot>,
    );
    fireEvent.click(container.querySelector("[data-zjs-figure] svg") as SVGSVGElement);
    expect(document.querySelector("dialog[open]")).not.toBeNull();
    cleanup();
  });

  it("keeps pure doc data JSON-serializable, EN/ZH StringKeys valid, Node-importable, and fragments real", () => {
    expect(JSON.parse(JSON.stringify(qrCodeDocData))).toEqual(qrCodeDocData);

    const docSrc = fs.readFileSync("playground/src/demos/docs/qrCodeDocData.ts", "utf8");
    expect(docSrc).not.toContain("<QRCode");
    expect(docSrc).not.toContain('from "react"');
    expect(docSrc).not.toContain("qrCodeExamples");
    for (const m of docSrc.matchAll(/^\s*import\s+(?!type\b)/gm)) {
      throw new Error(`Runtime import found in pure qrCodeDocData.ts: ${m[0]}`);
    }

    const keys = collectProseKeys(qrCodeDocData);
    expect(keys.length).toBe(47); // 7 overview + 19 props + 4 inherit + 7 behavior + 6 materials + 4 related
    expect(new Set(keys).size).toBe(keys.length);
    for (const ex of qrCodeExamples) {
      keys.push(ex.titleKey, ex.rationaleKey);
    }
    for (const key of keys) {
      expect(EN[key], `EN has ${key}`).toBeTruthy();
      expect(ZH[key], `ZH has ${key}`).toBeTruthy();
      expect(/[\u3400-\u9fff]/.test(ZH[key])).toBe(true);
      // Prose avoids raw markdown backticks (rendered in plain <p> and md tables)
      expect(EN[key]).not.toContain("`");
      expect(ZH[key]).not.toContain("`");
    }

    const fragSrc = fs.readFileSync("src/styles/fragments.ts", "utf8");
    for (const fragment of qrCodeDocData.materials!.fragments) {
      expect(fragSrc).toContain(`export const ${fragment} =`);
    }

    // Real Node ESM subprocess import (no Vite) proves pure data safety for agent-docs generator
    const r = spawnSync(
      process.execPath,
      [
        "--input-type=module",
        "-e",
        `import("./playground/src/demos/docs/qrCodeDocData.ts").then(m => { const d = m.qrCodeDocData; if (d.routeKey !== "data/qr-code" || d.api.props.length !== 19) process.exit(2); process.stdout.write(String(d.api.props.length)); })`,
      ],
      { cwd: ROOT, encoding: "utf8" },
    );
    expect(r.status, r.stderr).toBe(0);
    expect(r.stdout).toBe("19");
  });

  it("validates the 4 related routes and preserves 267 routes / 390 public components", () => {
    expect(qrCodeDocData.related!.map((r) => r.route)).toEqual([
      "data/barcode",
      "feedback/share-sheet",
      "scenes/poster-share",
      "controls/color-picker",
    ]);
    for (const item of qrCodeDocData.related!) {
      const resolved = resolveRoute(item.route);
      expect(resolved, `route ${item.route} resolves`).not.toBeNull();
      expect(resolved!.entry.title).toBe(item.label);
    }
    expect(GROUPS.reduce((n, g) => n + g.demos.length, 0)).toBe(267);
    expect(getRegistryRoutes()).toHaveLength(267);
    expect(getPublicComponents()).toHaveLength(390);
    expect(DEMO_COMPONENTS["data/qr-code"]).toEqual(["QRCode"]);
  });
});

describe("QRCode JSX examples, import metadata, real tsc and specimen parity", () => {
  it("keeps 5 examples with unique non-workbench filenames and lazy qr-code.tsx-only import boundary", () => {
    expect(fs.existsSync("playground/src/demos/docs/index.ts")).toBe(false);
    expect(qrCodeExamples).toHaveLength(5);
    const filenames = qrCodeExamples.map((e) => e.filename);
    expect(new Set(filenames).size).toBe(5);
    expect(new Set(qrCodeExamples.map((e) => e.id)).size).toBe(5);
    for (const f of filenames) {
      expect(f.endsWith(".tsx")).toBe(true);
      expect(f).not.toBe("QRCode.tsx");
      expect(f).not.toBe("IconButton.tsx");
    }

    const exSrc = fs.readFileSync("playground/src/demos/docs/qrCodeExamples.tsx", "utf8");
    // Respects qrcode-studio isolation: simple-icons and uqr stay ONLY in qr-code.tsx
    expect(exSrc.includes("@icons-pack/react-simple-icons")).toBe(false);
    expect(exSrc.includes('from "uqr"')).toBe(false);

    const walk = (dir: string): string[] =>
      fs
        .readdirSync(dir, { withFileTypes: true })
        .flatMap((e) =>
          e.isDirectory() ? walk(`${dir}/${e.name}`) : /\.tsx?$/.test(e.name) ? [`${dir}/${e.name}`] : [],
        );
    for (const file of walk("playground/src")) {
      const src = fs.readFileSync(file, "utf8");
      if (file.endsWith("playground/src/demos/docs/qrCodeExamples.tsx")) continue;
      if (src.includes("qrCodeExamples")) {
        expect(file).toBe("playground/src/demos/qr-code.tsx");
      }
      if (file.endsWith("playground/src/demos/docs/qrCodeDocData.ts")) continue;
      if (src.includes("qrCodeDocData")) {
        expect(file).toBe("playground/src/demos/qr-code.tsx");
      }
    }
  });

  it("emits import-complete Shiki-free code with exact icon and helper metadata", () => {
    for (const ex of qrCodeExamples) {
      expect(ex.code).not.toContain("--shiki-");
      expect(ex.code).not.toContain("data-zjs-figure");
      expect(ex.code).not.toContain("lightbox");
      expect(ex.code).not.toContain('from "uqr"');
      expect(ex.code).toMatch(/^import \{ QRCode(, wifiQrValue)? \} from "@hezhijie0327\/zjdesign";/m);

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
      // Every imported lucide icon is actually used in the JSX body
      for (const m of ex.code.matchAll(/^import \{([^}]+)\} from "lucide-react";$/gm)) {
        for (const raw of m[1]!.split(",")) {
          const name = raw.trim();
          if (name) expect(ex.code).toContain(`<${name}`);
        }
      }
    }
    const wifiEx = qrCodeExamples.find((e) => e.id === "wifi-payload")!;
    expect(wifiEx.code).toContain('import { QRCode, wifiQrValue } from "@hezhijie0327/zjdesign";');
    expect(wifiEx.code).toContain('wifiQrValue({ ssid: "ZJDesign", password: "ZJDesign", encryption: "WPA2/WPA3" })');
  });

  it("type-checks all 5 example modules with real tsc and catches missing imports and ecc='auto' negatively", () => {
    const files: Record<string, string> = {};
    for (const ex of qrCodeExamples) files[ex.filename.replace(".tsx", "")] = ex.code;
    const okRun = runExampleTsc(files);
    expect(okRun.output).toBe("");
    expect(okRun.status).toBe(0);

    const iconExample = qrCodeExamples.find((e) => e.id === "center-brand-icon")!;
    const missingIcon = iconExample.code
      .split("\n")
      .filter((l) => !l.includes("lucide-react"))
      .join("\n");
    const badEccAuto = qrCodeExamples[0]!.code.replace("<QRCode\n", '<QRCode\n          ecc="auto"\n');
    expect(badEccAuto).toContain('ecc="auto"');
    const badRun = runExampleTsc({ "missing-icon-import": missingIcon, "ecc-auto-string": badEccAuto });
    expect(badRun.status).not.toBe(0);
    expect(badRun.output).toMatch(/TS2304.*Cannot find name/);
    expect(badRun.output).toMatch(/TS2322/);
  }, 60_000);

  it("renders example specimens and evaluated code modules to identical DOM with real conditional nuances", async () => {
    for (const ex of qrCodeExamples) {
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
    // Center brand icon example: badge shape + transparent variant inherits accent currentColor on glyph
    const centerStage = document.querySelector('[data-doc-example-stage="center-brand-icon"]') as HTMLElement;
    const centerSvgs = centerStage.querySelectorAll('svg[role="img"]');
    expect(centerSvgs).toHaveLength(2);
    const badge0 = centerSvgs[0]!.querySelector('g[color="var(--accent)"]')!;
    expect(badge0.querySelector("rect[rx]")).not.toBeNull();
    expect(badge0.querySelector("rect[rx]")!.getAttribute("fill")).toBe("var(--paper)");
    const badge1 = centerSvgs[1]!.querySelector('g[color="var(--accent)"]')!;
    expect(badge1.querySelector("circle")!.getAttribute("fill")).toBe("transparent");
    const coffeeSvg = badge1.querySelector("svg")!;
    expect(coffeeSvg.getAttribute("stroke")).toBe("currentColor");
    expect(coffeeSvg.getAttribute("color")).toBeNull(); // inherits color from <g color="var(--accent)">

    // Corner icons example: 3 icons vs 1 icon, all 3 finder rings intact in both
    const cornerStage = document.querySelector('[data-doc-example-stage="corner-icons"]') as HTMLElement;
    const cornerSvgs = cornerStage.querySelectorAll('svg[role="img"]');
    expect(cornerSvgs).toHaveLength(2);
    for (const [idx, expectedGlyphs] of [
      [0, 3],
      [1, 1],
    ] as const) {
      const svg = cornerSvgs[idx]!;
      const glyphGroups = [...svg.children].filter((el) => el.tagName.toLowerCase() === "g" && el.querySelector("svg"));
      expect(glyphGroups).toHaveLength(expectedGlyphs);
      expect(svg.querySelectorAll("path[shape-rendering]")).toHaveLength(3);
    }

    // Wi-Fi example matches wifiQrValue strings and inspectQrEncoding auto H with center icon
    const wifiModel = { ...QR_DEFAULTS, mode: "wifi" as const, placement: "center" as const };
    const wifiValue = toQrProps(wifiModel).value;
    expect(wifiValue).toBe(wifiQrValue({ ssid: "ZJDesign", password: "ZJDesign", encryption: "WPA2/WPA3" }));
    expect(inspectQrEncoding(wifiModel).ecc).toBe("H");
  });
});

describe("QRCode DemoDoc sections, Workbench/Lightbox preservation and EN/ZH parity", () => {
  it("renders all 7 sections in order with Workbench verbatim and examples outside workbench / zero data-zjs-figure", async () => {
    const first = renderDoc();
    const container = first.container;
    const sections = [...container.querySelectorAll("[data-doc-section]")].map((el) =>
      el.getAttribute("data-doc-section"),
    );
    expect(sections).toEqual(DEMO_DOC_SECTION_ORDER);
    expect(sections).toHaveLength(7);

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

    // Complete Workbench preserved: 1 workbench, 1 stage QR, 4 gallery figures, 5-item shared lightbox
    expect(container.querySelectorAll("[data-workbench]")).toHaveLength(1);
    expect(container.querySelector('[data-doc-section="playground"] [data-workbench]')).toBe(
      container.querySelector("[data-workbench]"),
    );
    const stage = container.querySelector("[data-workbench-stage]") as HTMLElement;
    const gallery = container.querySelector("[data-workbench-gallery]") as HTMLElement;
    expect(stage.querySelectorAll('svg[role="img"]')).toHaveLength(1);
    expect(gallery.querySelectorAll("figure")).toHaveLength(4);
    expect(gallery.querySelectorAll('svg[role="img"]')).toHaveLength(4);
    expect(container.querySelectorAll("[data-zjs-figure]")).toHaveLength(5);
    expect(screen.getAllByText("QRCode.tsx")).toHaveLength(1);

    // 5-item lightbox opens in order 1/5 and 2/5 even with doc examples mounted
    fireEvent.click(stage.querySelector("[data-zjs-figure] svg") as SVGSVGElement);
    expect(document.querySelector("dialog[open]")).not.toBeNull();
    expect(screen.getByText("1 / 5")).toBeTruthy();
    await act(async () => {
      cleanup();
    });

    const second = renderDoc();
    fireEvent.click(
      second.container.querySelectorAll("[data-workbench-gallery] [data-zjs-figure] svg")[0] as SVGSVGElement,
    );
    expect(second.container.ownerDocument.querySelector("dialog[open]")).not.toBeNull();
    expect(screen.getByText("2 / 5")).toBeTruthy();
    await act(async () => {
      cleanup();
    });

    renderDoc();
    const exSection = document.querySelector('[data-doc-section="examples"]') as HTMLElement;
    expect(exSection.closest("[data-workbench]")).toBeNull();
    expect(exSection.querySelectorAll("[data-zjs-figure]")).toHaveLength(0);
    expect(exSection.querySelectorAll("[data-workbench]")).toHaveLength(0);
    for (const ex of qrCodeExamples) {
      const card = exSection.querySelector(`[data-doc-example="${ex.id}"]`) as HTMLElement;
      expect(card).toBeTruthy();
      expect(card.closest("[data-workbench-stage]")).toBeNull();
      expect(card.closest("[data-workbench-gallery]")).toBeNull();
      const stageBox = card.querySelector("[data-doc-example-stage]") as HTMLElement;
      expect(stageBox.querySelectorAll("button")).toHaveLength(0);
      expect(stageBox.closest("[data-workbench-chrome]")).toBeNull();
      const pre = card.querySelector("pre")!;
      expect(pre.textContent).toBe(ex.code);
      expect(pre.querySelectorAll("code span").length).toBe(0);
      expect(screen.getAllByText(ex.filename)).toHaveLength(1);
    }

    const apiSection = document.querySelector('[data-doc-section="api"]') as HTMLElement;
    expect(apiSection.querySelectorAll("[data-doc-prop]")).toHaveLength(19);
    for (const p of qrCodeDocData.api!.props) {
      const row = apiSection.querySelector(`[data-doc-prop="${p.name}"]`) as HTMLElement;
      expect(row.textContent).toContain(p.defaultValue);
      expect(row.textContent).toContain(EN[p.noteKey]);
    }

    const related = document.querySelector('[data-doc-section="related"]') as HTMLElement;
    expect([...related.querySelectorAll("a")].map((a) => a.getAttribute("href"))).toEqual([
      "#/data/barcode",
      "#/feedback/share-sheet",
      "#/scenes/poster-share",
      "#/controls/color-picker",
    ]);
    expect(related.querySelector("[data-doc-source-path]")?.textContent).toBe("src/elements/QRCode/QRCode.tsx");
    await act(async () => {
      cleanup();
    });
  });

  it("renders ZH catalog with full EN/ZH parity and language-neutral prop/default/type literals unchanged", () => {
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

    for (const prop of qrCodeDocData.api!.props) {
      const row = document.querySelector(`[data-doc-prop="${prop.name}"]`) as HTMLElement;
      expect(row).toBeTruthy();
      expect(row.textContent).toContain(prop.defaultValue);
      expect(row.textContent).toContain(ZH[prop.noteKey]);
    }
    for (const ex of qrCodeExamples) {
      expect(screen.getByText(ZH[ex.titleKey])).toBeTruthy();
      expect(screen.getByText(ZH[ex.rationaleKey])).toBeTruthy();
    }
    expect(screen.getByText(ZH["workbench.docTocLabel"])).toBeTruthy();
  });
});

describe("QRCode hash-safe TOC deep links and cold section alignment", () => {
  it("builds #/data/qr-code?section=... URLs and navigates via replaceState without remounting Workbench model", () => {
    vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    const scrollIntoViewSpy = vi.fn();
    vi.spyOn(Element.prototype, "scrollIntoView").mockImplementation(scrollIntoViewSpy);
    const replaceSpy = vi.spyOn(window.history, "replaceState");

    expect(demoDocSectionHref(qrCodeDocData.routeKey, "api")).toBe("#/data/qr-code?section=api");
    expect(sectionParamFromHash("#/data/qr-code?section=api")).toBe("api");
    expect(sectionParamFromHash("#api")).toBeNull();

    renderDoc();
    const nav = screen.getByRole("navigation", { name: EN["workbench.docTocLabel"] });
    const links = [...nav.querySelectorAll("a")];
    expect(links.map((l) => l.getAttribute("href"))).toEqual(
      DEMO_DOC_SECTION_ORDER.map((id) => `#/data/qr-code?section=${id}`),
    );

    // Dirty local Workbench text payload (kept out of URL) proves TOC navigation does not remount
    const input = screen.getByRole("textbox", { name: EN["demo.data.qrCodeTextLabel"] }) as HTMLInputElement;
    fireEvent.change(input, { target: { value: "https://example.com/local-only" } });
    expect(document.body.textContent).toContain("https://example.com/local-only");

    const apiLink = links.find((l) => l.getAttribute("href") === "#/data/qr-code?section=api")!;
    const notPrevented = fireEvent.click(apiLink, { button: 0 });
    expect(notPrevented).toBe(false);
    expect(replaceSpy).toHaveBeenCalledWith(null, "", "#/data/qr-code?section=api");
    expect(window.location.hash).toBe("#/data/qr-code?section=api");
    expect(apiLink.getAttribute("aria-current")).toBe("location");
    expect(document.activeElement?.getAttribute("data-doc-section")).toBe("api");
    expect(document.querySelectorAll("[data-workbench]")).toHaveLength(1);
    expect((screen.getByRole("textbox", { name: EN["demo.data.qrCodeTextLabel"] }) as HTMLInputElement).value).toBe(
      "https://example.com/local-only",
    );
  });

  it("leaves modified clicks un-prevented and cancels cold ?section=api alignment passes on unmount", () => {
    const replaceSpy = vi.spyOn(window.history, "replaceState");
    renderDoc();
    const nav = screen.getByRole("navigation", { name: EN["workbench.docTocLabel"] });
    const apiLink = nav.querySelector('a[href="#/data/qr-code?section=api"]') as HTMLAnchorElement;
    window.location.hash = "#/data/qr-code";
    for (const init of [{ ctrlKey: true }, { metaKey: true }, { shiftKey: true }, { altKey: true }, { button: 1 }]) {
      expect(fireEvent.click(apiLink, init)).toBe(true);
    }
    expect(replaceSpy).not.toHaveBeenCalled();
    cleanup();

    vi.useFakeTimers();
    window.location.hash = "#/data/qr-code?section=api";
    const calls: Array<{ id: string; opts?: ScrollIntoViewOptions }> = [];
    vi.spyOn(Element.prototype, "scrollIntoView").mockImplementation(function (
      this: Element,
      opts?: boolean | ScrollIntoViewOptions,
    ) {
      calls.push({ id: this.id, opts: opts as ScrollIntoViewOptions });
    });
    const view = renderDoc();
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(calls.length).toBeGreaterThanOrEqual(3);
    expect(calls.every((c) => c.id === "api" && c.opts?.behavior === "instant" && c.opts?.block === "start")).toBe(
      true,
    );
    expect(window.location.hash).toBe("#/data/qr-code?section=api");
    view.unmount();
    calls.length = 0;
    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(calls).toHaveLength(0);
  });

  it("does not scroll on plain cold #/data/qr-code mount without ?section", () => {
    vi.useFakeTimers();
    window.location.hash = "#/data/qr-code";
    const spy = vi.spyOn(Element.prototype, "scrollIntoView").mockImplementation(() => {});
    renderDoc();
    act(() => {
      vi.advanceTimersByTime(700);
    });
    expect(spy).not.toHaveBeenCalled();
  });
});

describe("Agent-docs auto-discovery for qrCodeDocData (pure Node data, GFM-safe tables)", () => {
  it("discovers qrCodeDocData.ts by convention alongside iconButtonDocData.ts and serializes data/qr-code.md", async () => {
    const relCandidates = defaultCuratedCandidates(ROOT).map((p) => p.slice(ROOT.length + 1));
    expect(relCandidates).toContain("playground/src/demos/docs/qrCodeDocData.ts");
    expect(relCandidates).toContain("playground/src/demos/docs/iconButtonDocData.ts");

    const demosSource = fs.readFileSync("playground/src/lib/demos.ts", "utf8");
    const validRoutes = new Set(parseDemoRegistry(demosSource).routes.map((r) => r.route));
    const loaded = await loadOptionalCuratedDocs(ROOT, validRoutes);
    expect(loaded["data/qr-code"]).toBeDefined();
    expect(loaded["controls/icon-button"]).toBeDefined(); // convention scan does not collide pilots

    const files = generateAgentDocs({ repoRoot: ROOT, curatedDocs: loaded });
    const md = files.find((f) => f.fileName === "skills/data/qr-code.md")?.content ?? "";
    expect(md).toBeTruthy();
    expect(md).toContain("Component source file: `src/elements/QRCode/QRCode.tsx`");
    expect(md).toContain("## Overview");
    expect(md).toContain("## Props and API");
    expect(md).toContain("## Accessibility and behavior");
    expect(md).toContain("## Materials and styling notes");
    expect(md).toContain("## Related components");

    const propRows = md
      .split("\n")
      .filter((l) => /^\| `(?:\w+)`(?: \(required\))? \|/.test(l) || l.startsWith("| `value` (required) |"));
    const names = propRows.map((row) => /^\| `([^`]+)`/.exec(row)?.[1] ?? "").filter((n) => EXPECTED_PROPS.includes(n));
    expect(names.sort()).toEqual([...EXPECTED_PROPS].sort());

    for (const t of qrCodeDocData.api!.types!) {
      expect(md).toContain(`\`${t.name}\``);
      expect(md).toContain("\\|");
    }
    expect(md).not.toContain("demo.data.qrCodeDoc");

    for (const row of md.split("\n").filter((l) => l.startsWith("| "))) {
      const segments = row.split(/(?<!\\)\|/).length;
      expect(segments === 4 || segments === 6).toBe(true);
    }

    const relatedSection = md.slice(md.indexOf("## Related components"));
    expect(relatedSection).toContain("[Barcode](/skills/data/barcode.md)");
    expect(relatedSection).toContain("[ShareSheet](/skills/feedback/share-sheet.md)");
    expect(relatedSection).toContain("[PosterShareSheet](/skills/scenes/poster-share.md)");
    expect(relatedSection).toContain("[ColorPicker](/skills/controls/color-picker.md)");
  }, 60_000);

  it("extracts qrCodeDocData by explicit routeKey without colliding the iconbutton special case", async () => {
    const { extractCuratedDocsFromModule } = await import("../playground/agent-docs/curated.ts");
    const out = extractCuratedDocsFromModule(
      { qrCodeDocData },
      "playground/src/demos/docs/qrCodeDocData.ts",
      new Set(["data/qr-code", "controls/icon-button"]),
    );
    expect(Object.keys(out)).toEqual(["data/qr-code"]);
    expect(out["data/qr-code"]?.api?.props).toHaveLength(19);
  });
});

describe("QRCode source-truth regression: bridge geometry, Wi-Fi fields and finder core sizes", () => {
  it("dotFusion: circle uses G1 droplet necks while square/rounded use DOT_SCALE rect bridges and 1x1 crossroads", () => {
    const phi = 1.61803398875;
    const side = 1 / Math.sqrt(phi); // DOT_SCALE = 1/√φ ≈ 0.786
    const inset = (1 - side) / 2;
    const fmt = (n: number) => Number(n.toFixed(3)).toString();
    const expectedHorizRect = `M0.5 ${fmt(inset)}h1v${fmt(side)}h-1Z`;
    expect(fmt(side)).toBe("0.786");

    // Pair of adjacent modules horizontally: dot subpaths are an exact prefix, bridge suffix is pure rect for square/rounded
    for (const style of ["square", "rounded"] as const) {
      const sep = dotStylePath(style, [[true, true]], 0, 0, false);
      const fused = dotStylePath(style, [[true, true]], 0, 0, true);
      expect(fused.startsWith(sep)).toBe(true);
      const bridgeSuffix = fused.slice(sep.length);
      expect(bridgeSuffix).toBe(expectedHorizRect); // rectD(x+0.5, y+inset, 1, DOT_SCALE)
      expect(bridgeSuffix).not.toMatch(/[Aa]/); // zero arc commands in rectangular bridges

      // All-dark 2x2 block: 4 dots + 4 rect bridges + ONE 1x1 crossroads square (no pinholes), still zero arcs in connectors
      const grid22 = [
        [true, true],
        [true, true],
      ];
      const sep22 = dotStylePath(style, grid22, 0, 0, false);
      const fused22 = dotStylePath(style, grid22, 0, 0, true);
      const connectors22 = fused22.slice(sep22.length);
      expect((fused22.match(/M/g) ?? []).length).toBe(9); // 4 dots + 4 bridges + 1 crossroads
      expect(connectors22).not.toMatch(/[Aa]/);
      expect(connectors22.split("M").filter(Boolean)).toContain("0.5 0.5h1v1h-1Z"); // 1×1 crossroads fill
    }

    // Circle: G1 droplet bridge with 1/φ² radius circle arcs and concave fillet arcs (sweep=0), waist half-width b = 1/(2φ)
    const circleDotRadius = 1 / (phi * phi);
    expect(fmt(circleDotRadius)).toBe("0.382");
    const circleSep = dotStylePath("circle", [[true, true]], 0, 0, false);
    const circleFused = dotStylePath("circle", [[true, true]], 0, 0, true);
    expect(circleFused.startsWith(circleSep)).toBe(true);
    const circleBridge = circleFused.slice(circleSep.length);
    expect(circleBridge).toContain(`A${fmt(circleDotRadius)} ${fmt(circleDotRadius)} 0 1 1`);
    expect(circleBridge).toMatch(/A0\.191 0\.191 0 0 0 /); // BRIDGE_FILLET = 1/(2φ²) concave fillets, sweep 0
    expect(circleBridge).toContain("L1.22 0.191"); // waist edge at my - b where b = 1/(2φ) ≈ 0.309 -> 0.5 - 0.309 = 0.191

    // Circle has NO 1×1 crossroads fill on 2×2 blocks (4 dots + 4 bridges = 8 subpaths)
    const grid22 = [
      [true, true],
      [true, true],
    ];
    const circle22 = dotStylePath("circle", grid22, 0, 0, true);
    expect((circle22.match(/M/g) ?? []).length).toBe(8);
    expect(circle22).not.toContain("h1v1h-1Z");

    // Separate mode never emits bridges or crossroads
    expect(dotStylePath("square", grid22, 0, 0, false)).not.toBe(dotStylePath("square", grid22, 0, 0, true));
    expect((dotStylePath("rounded", grid22, 0, 0, false).match(/M/g) ?? []).length).toBe(4);

    // Curated EN/ZH prose matches the two distinct bridge geometries (no universal droplet claim)
    const en = EN["demo.data.qrCodeDocPropDotFusion"];
    const zh = ZH["demo.data.qrCodeDocPropDotFusion"];
    expect(en).toContain("circleBridgeD");
    expect(en).toContain("rectD");
    expect(en).toContain("DOT_SCALE = 1/√φ");
    expect(en).toContain("1×1 crossroads square");
    expect(en).toContain("no concave fillets");
    expect(en).not.toContain("true liquid-fuses adjacent dots with G1-tangent concave droplet bridges");
    expect(zh).toContain("circleBridgeD");
    expect(zh).toContain("rectD");
    expect(zh).toContain("DOT_SCALE = 1/√φ");
    expect(zh).toContain("1×1 十字交汇处方块");
    expect(zh).toContain("没有凹圆角过渡");
  });

  it("wifiQrValue: R only for nonzero bitmap, WEP emits T:WEP, and enterprise/SAE fields are conditional on non-empty values", () => {
    // Default encryption (password given -> WPA2/WPA3; omitted password -> nopass)
    expect(wifiQrValue({ ssid: "Net", password: "pw", encryption: "WPA2/WPA3" })).toBe("WIFI:T:WPA;S:Net;P:pw;;");
    expect(wifiQrValue({ ssid: "Net", password: "pw" })).toBe("WIFI:T:WPA;S:Net;P:pw;;");
    expect(wifiQrValue({ ssid: "Net" })).toBe("WIFI:S:Net;;");

    // WPA3 keeps T:WPA and signals via R:1; default WPA2/WPA3 emits NO R
    expect(wifiQrValue({ ssid: "Net", password: "pw", encryption: "WPA3" })).toBe("WIFI:T:WPA;R:1;S:Net;P:pw;;");

    // Minimal enterprise: R only for WPA3-EAP (R:4), NOT WPA2-EAP; E/A/I/P/PH2/D all omitted when unset/empty
    expect(wifiQrValue({ ssid: "Net", encryption: "WPA3-EAP" })).toBe("WIFI:T:WPA3-EAP;R:4;S:Net;;");
    expect(wifiQrValue({ ssid: "Net", encryption: "WPA2-EAP" })).toBe("WIFI:T:WPA2-EAP;S:Net;;");
    expect(
      wifiQrValue({
        ssid: "Net",
        encryption: "WPA2-EAP",
        eapMethod: "",
        anonymousIdentity: "",
        identity: "",
        password: "",
        phase2Method: "",
        domain: "",
      }),
    ).toBe("WIFI:T:WPA2-EAP;S:Net;;");

    // Explicit transitionDisable bits OR with implicit bits, masked to 4 bits and uppercase hex
    expect(wifiQrValue({ ssid: "Net", password: "pw", encryption: "WPA2/WPA3", transitionDisable: 8 })).toContain(
      "R:8;",
    );
    expect(wifiQrValue({ ssid: "Net", password: "pw", encryption: "WPA2/WPA3", transitionDisable: 10 })).toContain(
      "R:A;",
    );
    expect(wifiQrValue({ ssid: "Net", password: "pw", encryption: "WPA3", transitionDisable: 2 })).toContain("R:3;");

    // WEP emits T:WEP and P when password non-empty; SAE I/K skipped for WEP; empty password omits P
    expect(
      wifiQrValue({
        ssid: "Net",
        password: "secret",
        encryption: "WEP",
        saePasswordIdentifier: "sae-id",
        saePkPublicKey: "pk",
      }),
    ).toBe("WIFI:T:WEP;S:Net;P:secret;;");
    expect(wifiQrValue({ ssid: "Net", password: "", encryption: "WEP" })).toBe("WIFI:T:WEP;S:Net;;");

    // Full enterprise field order E, A, I, P, PH2, D vs single non-empty option emitting only that field
    expect(
      wifiQrValue({
        encryption: "WPA2-EAP",
        ssid: "Corp",
        eapMethod: "PEAP",
        phase2Method: "MSCHAPV2",
        identity: "alice",
        anonymousIdentity: "anon",
        domain: "corp.example",
        password: "pw",
      }),
    ).toBe("WIFI:T:WPA2-EAP;S:Corp;E:PEAP;A:anon;I:alice;P:pw;PH2:MSCHAPV2;D:corp.example;;");
    expect(wifiQrValue({ encryption: "WPA2-EAP", ssid: "Corp", eapMethod: "PEAP" })).toBe(
      "WIFI:T:WPA2-EAP;S:Corp;E:PEAP;;",
    );

    // Personal SAE I/K require non-WEP, non-nopass and non-empty values; H:true works even on nopass
    expect(wifiQrValue({ ssid: "Net", password: "pw", encryption: "WPA2/WPA3", saePasswordIdentifier: "id1" })).toBe(
      "WIFI:T:WPA;S:Net;I:id1;P:pw;;",
    );
    expect(wifiQrValue({ encryption: "nopass", ssid: "Net", hidden: true })).toBe("WIFI:S:Net;H:true;;");

    // Curated EN/ZH prose states the conditional rules explicitly (no unconditional R / enterprise claims)
    const en = EN["demo.data.qrCodeDocBehWifi"];
    const zh = ZH["demo.data.qrCodeDocBehWifi"];
    expect(en).toContain("T:WEP");
    expect(en).toContain("R:1");
    expect(en).toContain("R:4");
    expect(en).toContain("default WPA2/WPA3 with no transitionDisable emits NO R field");
    expect(en).toContain("conditional on non-empty options");
    expect(en).toContain("omitted individually when their value is missing or empty");
    expect(en).not.toContain("enterprise *-EAP modes emit E, A, I, P, PH2 and D fields.");
    expect(zh).toContain("T:WEP");
    expect(zh).toContain("R:1");
    expect(zh).toContain("R:4");
    expect(zh).toContain("不输出任何 R 字段");
    expect(zh).toContain("分别取决于对应选项非空");
    expect(zh).not.toContain("企业 *-EAP 模式输出 E、A、I、P、PH2、D 字段。");
  });

  it("finder inner cores are 3x3 (square/rounded) and ~2.75 diameter (circle) while cornerIcon glyph box is uniform 2.3 over them", () => {
    const phi = 1.61803398875;
    const fmt = (n: number) => Number(n.toFixed(3)).toString();

    // square inner core = 3x3 rect at (2,2)
    expect(finderPathD("square")).toBe("M0 0H7V7H0V0ZM1 1H6V6H1V1ZM2 2H5V5H2V2Z");
    // rounded inner core = 3x3 rounded rect from (2,2) to (5,5) with r = 0.5 (CAPSULE_RADIUS)
    expect(finderPathD("rounded")).toContain("M2.5 2H4.5A0.5 0.5 0 0 1 5 2.5V4.5A0.5 0.5 0 0 1 4.5 5H2.5");
    expect(
      finderPathD("rounded").endsWith(
        "M2.5 2H4.5A0.5 0.5 0 0 1 5 2.5V4.5A0.5 0.5 0 0 1 4.5 5H2.5A0.5 0.5 0 0 1 2 4.5V2.5A0.5 0.5 0 0 1 2.5 2Z",
      ),
    ).toBe(true);

    // circle inner pupil radius = φ^(2/3) -> diameter = 2·φ^(2/3) ≈ 2.751 modules (about 2.75, NOT 2.3)
    const pupilR = Math.cbrt(phi * phi);
    expect(Math.abs(2 * pupilR - 2.75)).toBeLessThan(0.01); // 2.7565 is about 2.75 (within 0.007 module), never 2.3
    expect(2 * pupilR).toBeCloseTo(2.76, 2);
    const expectedPupil = `M${fmt(3.5 - pupilR)} 3.5a${fmt(pupilR)} ${fmt(pupilR)} 0 1 1 ${fmt(pupilR * 2)} 0a${fmt(pupilR)} ${fmt(pupilR)} 0 1 1 ${fmt(-pupilR * 2)} 0Z`;
    expect(finderPathD("circle").endsWith(expectedPupil)).toBe(true);

    // Rendered QRCode draws a uniform 2.3-module glyph box (scale(2.3/24) on a 24-unit icon) over every eyeStyle's core
    const expectedScale = `scale(${2.3 / 24})`;
    for (const eyeStyle of ["square", "rounded", "circle"] as const) {
      const { container, unmount } = render(
        <QRCode
          cornerIcon={<lucide.Wifi color="var(--paper)" strokeWidth={3} />}
          eyeStyle={eyeStyle}
          value={URL_PAYLOAD}
        />,
      );
      const rootSvg = container.querySelector('svg[role="img"]')!;
      const glyphGroups = [...rootSvg.children].filter(
        (el) => el.tagName.toLowerCase() === "g" && el.querySelector("svg"),
      );
      expect(glyphGroups).toHaveLength(3); // default cornerPositions = all 3 eyes
      for (const g of glyphGroups) {
        expect(g.getAttribute("transform")).toContain(expectedScale);
        expect(g.querySelector("svg")?.getAttribute("width")).toBe("24");
      }
      // Finder path data matches the selected eyeStyle unchanged (core NOT replaced by 2.3 box)
      const finderPaths = [...rootSvg.querySelectorAll("path")].filter(
        (p) => p.getAttribute("fill") === "var(--accent)",
      );
      expect(finderPaths).toHaveLength(3);
      expect(finderPaths[0]!.getAttribute("d")).toBe(finderPathD(eyeStyle));
      unmount();
    }

    const en = EN["demo.data.qrCodeDocExampleCornerIconsWhy"];
    const zh = ZH["demo.data.qrCodeDocExampleCornerIconsWhy"];
    expect(en).toContain("uniform 2.3-module glyph box OVER");
    expect(en).toContain("3×3 modules for square and rounded");
    expect(en).toContain("2.75 modules");
    expect(en).not.toContain("2.3-module inner core");
    expect(zh).toContain("2.3 模块的字形方盒");
    expect(zh).toContain("叠在定位眼内核之上");
    expect(zh).toContain("3×3 模块");
    expect(zh).toContain("2.75 模块");
    expect(zh).not.toContain("放在定位眼 2.3 模块内核中");
  });

  it("renders corrected EN and ZH strings on the live QRCodeDemo page", () => {
    localStorage.setItem("zj-design-lang", "en");
    renderDoc();
    expect(screen.getByText(EN["demo.data.qrCodeDocPropDotFusion"])).toBeTruthy();
    expect(screen.getByText(EN["demo.data.qrCodeDocBehWifi"])).toBeTruthy();
    expect(screen.getByText(EN["demo.data.qrCodeDocExampleCornerIconsWhy"])).toBeTruthy();
    cleanup();

    localStorage.setItem("zj-design-lang", "zh");
    renderDoc();
    expect(screen.getByText(ZH["demo.data.qrCodeDocPropDotFusion"])).toBeTruthy();
    expect(screen.getByText(ZH["demo.data.qrCodeDocBehWifi"])).toBeTruthy();
    expect(screen.getByText(ZH["demo.data.qrCodeDocExampleCornerIconsWhy"])).toBeTruthy();
  });

  it("updates generated static Markdown automatically via live EN resolution with no registry edits", async () => {
    const demosSource = fs.readFileSync("playground/src/lib/demos.ts", "utf8");
    const validRoutes = new Set(parseDemoRegistry(demosSource).routes.map((r) => r.route));
    const loaded = await loadOptionalCuratedDocs(ROOT, validRoutes);
    const spec = loaded["data/qr-code"];
    expect(spec).toBeDefined();

    // Direct curated serializer resolves noteKeys live from EN
    const sections = serializeCuratedSections(spec!);
    expect(sections).toContain("circleBridgeD");
    expect(sections).toContain("DOT_SCALE = 1/√φ");
    expect(sections).toContain("emits NO R field");
    expect(sections).toContain("T:WEP");
    expect(sections).not.toContain("true liquid-fuses adjacent dots with G1-tangent concave droplet bridges");
    expect(sections).not.toContain("personal WPA modes emit T:WPA plus WPA3 R:");

    // Full route Markdown generator also reflects updated strings automatically and keeps GFM table columns intact
    const files = generateAgentDocs({ repoRoot: ROOT, curatedDocs: loaded });
    const md = files.find((f) => f.fileName === "skills/data/qr-code.md")?.content ?? "";
    expect(md).toContain("circleBridgeD");
    expect(md).toContain("emits NO R field");
    expect(md).not.toContain("personal WPA modes emit T:WPA plus WPA3 R:");
    for (const row of md.split("\n").filter((l) => l.startsWith("| "))) {
      const segments = row.split(/(?<!\\)\|/).length;
      expect(segments === 4 || segments === 6).toBe(true);
    }
  }, 60_000);
});
