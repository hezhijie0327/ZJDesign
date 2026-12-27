import fs from "node:fs";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { loadOptionalCuratedDocs, serializeCuratedSections } from "../playground/agent-docs/curated.ts";
import { generateAgentDocs, parseDemoRegistry } from "../playground/agent-docs/generate.ts";
import { BARCODE_DEFAULTS, BarcodeDemo, toBarcodeProps } from "../playground/src/demos/barcode.tsx";
import { barcodeDocData } from "../playground/src/demos/docs/barcodeDocData.ts";
import { barcodeExamples } from "../playground/src/demos/docs/barcodeExamples.tsx";
import { DEMO_COMPONENTS } from "../playground/src/lib/demoComponents.ts";
import { resolveRoute } from "../playground/src/lib/demos.ts";
import { EN, type StringKey } from "../playground/src/lib/i18n/en.ts";
import { ZH } from "../playground/src/lib/i18n/zh.ts";
import { Barcode } from "../src/elements/Barcode/Barcode.tsx";
import { encodeBarcode } from "../src/elements/Barcode/barcodeEncoders.ts";
import {
  assertColdSectionAlignment,
  assertDocShellRendered,
  assertDocsBDocDataBatch,
  assertDocsBExamplesBatch,
  assertExamplesRenderParity,
  assertNodeImportsDocData,
  assertPropsMatchInterface,
  assertPureDocDataSource,
  assertTocNavigationNoRemount,
  renderInDocProviders,
  runTscExamples,
} from "./docsBDocTestUtils.tsx";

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

describe("Barcode DemoDoc metadata and physical component truth", () => {
  it("curates the exact 12 non-className BarcodeProps with real defaults and source types", () => {
    assertPureDocDataSource("playground/src/demos/docs/barcodeDocData.ts");
    assertDocsBDocDataBatch([barcodeDocData], ["data/barcode"]);
    assertPropsMatchInterface(barcodeDocData, "src/elements/Barcode/Barcode.tsx", "BarcodeProps", [
      "value",
      "format",
      "moduleWidth",
      "height",
      "margin",
      "color",
      "guardColor",
      "bg",
      "barStyle",
      "showText",
      "textColor",
      "lightbox",
    ]);

    expect(barcodeDocData.api!.props.find((p) => p.name === "value")!.required).toBe(true);
    const defaults = Object.fromEntries(barcodeDocData.api!.props.map((p) => [p.name, p.defaultValue]));
    expect(defaults).toMatchObject({
      format: '"code128"',
      moduleWidth: "2",
      height: "64",
      margin: "undefined",
      color: '"var(--ink)"',
      guardColor: '"var(--accent)"',
      bg: '"var(--paper)"',
      barStyle: '"square"',
      showText: "false",
      textColor: "undefined",
      lightbox: "false",
    });

    for (const t of barcodeDocData.api!.types!) {
      if (t.name === "BarcodeFormat") expect(t.definition).toBe('"code128" | "code39" | "ean13" | "ean8" | "upca"');
      if (t.name === "BarcodeBarStyle") expect(t.definition).toBe('"square" | "rounded"');
    }
    expect(DEMO_COMPONENTS["data/barcode"]).toEqual(["Barcode"]);
    expect(BARCODE_DEFAULTS.showText).toBe(true); // Workbench model default differs from component default false
    expect(toBarcodeProps(BARCODE_DEFAULTS).lightbox).toBe(true); // fixed in toBarcodeProps, not a model field
    expect(toBarcodeProps(BARCODE_DEFAULTS).margin).toBe(10); // ISO quietZone + extraMargin 0
  });

  it("verifies rendered defaults, quiet zones, guards, barStyle, throw-on-invalid and lightbox wrapper on real Barcode", () => {
    const a = render(<Barcode value="ZJDesign-2026" />);
    const b = render(
      <Barcode
        bg="var(--paper)"
        barStyle="square"
        color="var(--ink)"
        format="code128"
        guardColor="var(--accent)"
        height={64}
        lightbox={false}
        moduleWidth={2}
        showText={false}
        value="ZJDesign-2026"
      />,
    );
    expect(a.container.innerHTML).toBe(b.container.innerHTML);
    expect(a.container.querySelectorAll("svg text")).toHaveLength(0);
    expect(a.container.querySelector("svg")!.getAttribute("role")).toBe("img");
    a.unmount();
    b.unmount();

    const ean = render(<Barcode format="ean13" height={60} moduleWidth={2} showText value="590123412345" />);
    const svg = ean.container.querySelector("svg")!;
    const sym = encodeBarcode("ean13", "590123412345");
    expect(sym.quietZone).toBe(11);
    expect(sym.text).toBe("5901234123457");
    // Total modules = 95 + 2*11 = 117 -> svgWidth 234
    expect(svg.getAttribute("width")).toBe("234");
    // svgHeight = top quiet (22) + bars (60) + guard extend (10) + text gap (4) + textHeight (16) + bottom quiet (22) = 134
    expect(svg.getAttribute("viewBox")).toBe("0 0 234 134");
    expect(svg.querySelector("text")!.textContent).toBe("5901234123457");
    const accentRects = [...svg.querySelectorAll('rect[fill="var(--accent)"]')];
    expect(accentRects.length).toBeGreaterThan(0);
    expect(accentRects[0]!.getAttribute("height")).toBe(String(60 + 5 * 2));
    ean.unmount();

    const rounded = render(<Barcode barStyle="rounded" moduleWidth={2} value="TEST-1" />).container.querySelector(
      "svg",
    )!;
    expect(rounded.getAttribute("shape-rendering")).toBeNull();
    expect(rounded.querySelector("g")!.getAttribute("shape-rendering")).toBeNull();
    expect(rounded.querySelector("rect[rx]")).not.toBeNull();

    const lightbox = render(<Barcode lightbox value="ZJDesign-2026" />);
    const group = lightbox.container.querySelector("span[data-zjs-figure]")!;
    expect(group.getAttribute("role")).toBe("group");
    expect(group.getAttribute("aria-label")).toBe("ZJDesign-2026");
    expect(group.querySelector("svg")!.getAttribute("class")).toContain("block h-auto w-full");
    lightbox.unmount();

    expect(() => encodeBarcode("code128", "")).toThrow();
    expect(() => encodeBarcode("code128", "中文")).toThrow();
    expect(() => encodeBarcode("code39", "abc!")).toThrow();
    expect(() => encodeBarcode("ean13", "5901234123458")).toThrow(/check digit should be 7/);
    expect(encodeBarcode("code39", "abc").text).toBe("ABC");
    expect(encodeBarcode("ean8", "9638507").quietZone).toBe(7);
    expect(encodeBarcode("upca", "03600029145").quietZone).toBe(9);
  });

  it("imports pure data in Node and auto-discovers into agent-docs Markdown without leaking keys", async () => {
    assertNodeImportsDocData({
      "playground/src/demos/docs/barcodeDocData.ts": { barcodeDocData: "data/barcode" },
    });
    const validRoutes = new Set(
      parseDemoRegistry(fs.readFileSync("playground/src/lib/demos.ts", "utf8")).routes.map((r) => r.route),
    );
    const loaded = await loadOptionalCuratedDocs(process.cwd(), validRoutes);
    expect(loaded["data/barcode"]).toBeDefined();
    expect(loaded["data/barcode"]!.routeKey).toBe("data/barcode");
    const md = serializeCuratedSections(loaded["data/barcode"]!);
    expect(md).toContain("## Overview");
    expect(md).toContain("## Props and API");
    expect(md).toContain("## Accessibility and behavior");
    expect(md).toContain("## Related components");
    expect(md).not.toContain("demo.docsB.");
    for (const row of md.split("\n").filter((l) => l.startsWith("| "))) {
      const n = row.split(/(?<!\\)\|/).length;
      expect(n === 4 || n === 6).toBe(true);
    }
    const files = generateAgentDocs({ repoRoot: process.cwd(), curatedDocs: loaded });
    const routeMd = files.find((f) => f.fileName === "skills/data/barcode.md")!.content;
    expect(routeMd).toContain("Component source file: `src/elements/Barcode/Barcode.tsx`");
    expect(routeMd).toContain("## Props and API");
    expect(routeMd).toContain("[QRCode](/skills/data/qr-code.md)");
    expect(resolveRoute("data/barcode")!.entry.title).toBe("Barcode");
    for (const key of Object.keys(EN)) {
      if (key.startsWith("demo.docsB.bcCode")) expect(ZH[key as StringKey]).toBeTruthy();
    }
  }, 30_000);
});

describe("Barcode examples, live DemoDoc Workbench preservation and TOC", () => {
  it("compiles all 3 examples with real tsc and matches specimen rendering", async () => {
    assertDocsBExamplesBatch(
      [
        {
          examples: barcodeExamples,
          exportName: "barcodeExamples",
          sourceFile: "playground/src/demos/docs/barcodeExamples.tsx",
          ownerDemoFile: "playground/src/demos/barcode.tsx",
        },
      ],
      ["Barcode.tsx", "QRCode.tsx", "Button.tsx", "IconButton.tsx", "Switch.tsx", "Badge.tsx"],
    );
    const files = Object.fromEntries(barcodeExamples.map((e) => [e.filename.replace(".tsx", ""), e.code]));
    const ok = runTscExamples(files);
    expect(ok.output).toBe("");
    expect(ok.status).toBe(0);
    await assertExamplesRenderParity(barcodeExamples);
  }, 60_000);

  it("keeps Workbench hooks, 5-item lightbox gallery and probes intact inside DemoDoc", () => {
    const view = renderInDocProviders(<BarcodeDemo />);
    const nav = assertDocShellRendered(barcodeDocData, barcodeExamples);
    expect(document.querySelectorAll("[data-workbench]")).toHaveLength(1);
    expect(screen.getByText("Barcode.tsx")).toBeTruthy();
    expect(screen.getByText("BarcodeThreeSymbologies.tsx")).toBeTruthy();

    // 5 data-zjs-figure total (1 stage + 4 gallery), ZERO from examples!
    expect(document.querySelectorAll("[data-zjs-figure]")).toHaveLength(5);
    const stage = document.querySelector("[data-workbench-stage]")!;
    const gallery = document.querySelector("[data-workbench-gallery]")!;
    expect(stage.querySelectorAll('svg[role="img"]')).toHaveLength(1);
    expect(gallery.querySelectorAll('svg[role="img"]')).toHaveLength(4);
    expect(nav).toBeTruthy();
    view.unmount();

    // Shared lightbox group still 1/5 despite 3 doc examples rendering Barcode SVGs.
    const first = renderInDocProviders(<BarcodeDemo />);
    const stageFigure = document.querySelector("[data-workbench-stage] [data-zjs-figure]") as HTMLElement;
    fireEvent.click(stageFigure.querySelector("svg")!);
    expect(document.querySelector("dialog[open]")).not.toBeNull();
    expect(screen.getByText("1 / 5")).toBeTruthy();
    first.unmount();

    // Dirty local Workbench state and prove TOC navigation does not remount Workbench.
    const view2 = renderInDocProviders(<BarcodeDemo />);
    const input = screen.getByRole("textbox", { name: EN["demo.data.barcodeValueLabel"] }) as HTMLInputElement;
    fireEvent.change(input, { target: { value: "LOCAL-123" } });
    const nav2 = view2.container.querySelector("[data-demo-doc] > nav") as HTMLElement;
    assertTocNavigationNoRemount(nav2, "data/barcode");
    expect((screen.getByRole("textbox", { name: EN["demo.data.barcodeValueLabel"] }) as HTMLInputElement).value).toBe(
      "LOCAL-123",
    );
    expect(view2.container.querySelectorAll("[data-workbench]")).toHaveLength(1);
  });

  it("aligns cold ?section=api to api section without touching hash", () => {
    assertColdSectionAlignment(<BarcodeDemo />, "data/barcode", "api");
  });

  it("keeps Barcode.tsx free of forbidden stack strings and cross-imports", () => {
    const src = fs.readFileSync("playground/src/demos/barcode.tsx", "utf8");
    for (const forbidden of [
      "katex",
      "KaTeX",
      "markdown",
      "CodeCard",
      "shiki",
      "Shiki",
      "@icons-pack",
      "QRCode",
      "QRCODE",
      "uqr",
      "wifiQr",
      "tiptap",
      "TipTap",
      "./data",
      "demos/data",
    ]) {
      expect(src.includes(forbidden), `barcode.tsx must not contain ${forbidden}`).toBe(false);
    }
    const docDataSrc = fs.readFileSync("playground/src/demos/docs/barcodeDocData.ts", "utf8");
    expect(docDataSrc).not.toContain("import {");
  });
});
