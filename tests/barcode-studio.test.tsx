import fs from "node:fs";
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { App } from "../playground/src/App.tsx";
import { BARCODE_DEFAULTS, BarcodeDemo, toBarcodeProps } from "../playground/src/demos/barcode.tsx";
import * as dataModule from "../playground/src/demos/data.tsx";
import * as qrModule from "../playground/src/demos/qr-code.tsx";
import { DEMO_COMPONENTS } from "../playground/src/lib/demoComponents.ts";
import { GROUPS, resolveRoute } from "../playground/src/lib/demos.ts";
import { EN } from "../playground/src/lib/i18n/en.ts";
import { I18nProvider } from "../playground/src/lib/i18n.tsx";
import {
  proportionalExportSize,
  rasterizeSvgToPngBlob,
  serializeSvgForExport,
  triggerBlobDownload,
} from "../playground/src/workbench/exportSvg.ts";
import { type BarcodeFormat, encodeBarcode } from "../src/elements/Barcode/barcodeEncoders.ts";
import { MotionProvider } from "../src/elements/MotionProvider/MotionProvider.tsx";
import { getRegistryRoutes } from "./playgroundInventory.ts";

const FORMAT_LABELS: Record<BarcodeFormat, string> = {
  code128: "Code 128",
  code39: "Code 39",
  ean13: "EAN-13",
  ean8: "EAN-8",
  upca: "UPC-A",
};

const EXPECTED_FORMAT_DEFAULTS: Record<BarcodeFormat, string> = {
  code128: "ZJDesign-2026",
  code39: "ZJ-DESIGN-2026",
  ean13: "5901234123457",
  ean8: "96385074",
  upca: "036000291452",
};

function renderDemo() {
  return render(
    <I18nProvider>
      <MotionProvider enabled>
        <BarcodeDemo />
      </MotionProvider>
    </I18nProvider>,
  );
}

function inspectorRoot(): HTMLElement {
  return screen.getByText(EN["workbench.inspectorLabel"]).closest("[data-workbench-chrome]") as HTMLElement;
}

function valueInput(): HTMLInputElement {
  return screen.getByRole("textbox", { name: EN["demo.data.barcodeValueLabel"] }) as HTMLInputElement;
}

function codeText(): string {
  const codeBox = screen.getByText("Barcode.tsx").closest("[data-workbench-chrome]") as HTMLElement;
  return codeBox.querySelector("pre")?.textContent ?? "";
}

function payloadCard(): HTMLElement {
  const label = screen.getByText(EN["demo.data.barcodePayloadLabel"]);
  return label.closest("div")?.parentElement as HTMLElement;
}

function payloadText(): string {
  return payloadCard().querySelector("pre")?.textContent ?? "";
}

function payloadCopyButton(): HTMLButtonElement {
  return payloadCard().querySelector("button") as HTMLButtonElement;
}

function codeCopyButton(): HTMLButtonElement {
  const codeBox = screen.getByText("Barcode.tsx").closest("[data-workbench-chrome]") as HTMLElement;
  return codeBox.querySelector("button") as HTMLButtonElement;
}

const DEFAULT_BARCODE_SNIPPET = [
  'import { Barcode } from "@hezhijie0327/zjdesign";',
  "",
  '<div className="w-full">',
  "  <Barcode",
  '    value="ZJDesign-2026"',
  '    className="w-full"',
  "    showText",
  "    lightbox",
  "  />",
  "</div>",
].join("\n");

function inheritButtonFor(label: string): HTMLButtonElement {
  let el: HTMLElement | null = screen.getByRole("button", { name: label });
  while (el) {
    const buttons = within(el).queryAllByRole("button", { name: EN["workbench.inheritColor"] });
    if (buttons.length === 1) return buttons[0] as HTMLButtonElement;
    el = el.parentElement;
  }
  throw new Error(`No inherit button found for ${label}`);
}

function downloadButtons() {
  const png = screen.getByRole("button", { name: EN["demo.data.barcodeDownloadPng"] }) as HTMLButtonElement;
  const svg = screen.getByRole("button", { name: EN["demo.data.barcodeDownloadSvg"] }) as HTMLButtonElement;
  return { png, svg };
}

function pickColorSwatch(label: string, swatchName: string) {
  const trigger = screen.getByRole("button", { name: label }) as HTMLButtonElement;
  if (trigger.getAttribute("aria-expanded") !== "true") fireEvent.click(trigger);
  const panels = [...document.querySelectorAll('[role="dialog"]')].filter(
    (el) => el.getAttribute("aria-label") === label && !el.closest("[inert]"),
  );
  const panel = panels.at(-1) as HTMLElement | undefined;
  expect(panel, `open color panel for ${label}`).toBeTruthy();
  fireEvent.click(within(panel!).getByRole("radio", { name: swatchName }));
  if (trigger.getAttribute("aria-expanded") === "true") fireEvent.click(trigger);
}

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem("zj-design-lang", "en");
  localStorage.setItem("zj-theme", "light");
  window.location.hash = "";
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.useRealTimers();
  vi.unstubAllGlobals();
  window.location.hash = "";
});

describe("Barcode route extraction and registry integrity", () => {
  it("keeps 268 routes, canonical ['Barcode'] mapping and data/barcode ids while moving lazy module", () => {
    expect(GROUPS.reduce((n, g) => n + g.demos.length, 0)).toBe(268);
    expect(DEMO_COMPONENTS["data/barcode"]).toEqual(["Barcode"]);
    expect(resolveRoute("data/barcode")?.entry.title).toBe("Barcode");
    expect(resolveRoute("#/data/barcode")?.entry.id).toBe("barcode");
    const routes = getRegistryRoutes();
    expect(routes).toHaveLength(268);
    expect(routes.find((r) => r.routeKey === "data/barcode")).toMatchObject({
      file: "barcode",
      exportName: "BarcodeDemo",
    });

    expect("BarcodeDemo" in dataModule).toBe(false);
    expect("QRCodeDemo" in dataModule).toBe(false);
    expect(typeof qrModule.QRCodeDemo).toBe("function");
    expect(typeof dataModule.AccordionDemo).toBe("function");

    const dataSrc = fs.readFileSync("playground/src/demos/data.tsx", "utf8");
    expect(dataSrc).not.toContain("BarcodeDemo");
    expect(dataSrc).not.toContain("encodeBarcode");
    expect(dataSrc).not.toContain("QRCodeDemo");
    expect(dataSrc).toContain("export function MathFormulaDemo()");
  });

  it("barcode.tsx has no KaTeX, markdown/CodeCard, Shiki, QR/simple-icons, TipTap or data.tsx dependency", () => {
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
      expect(src.includes(forbidden), `barcode.tsx should not reference ${forbidden}`).toBe(false);
    }
    const specifiers = [...src.matchAll(/from\s+"([^"]+)"/g)].map((m) => m[1]!);
    expect(specifiers.length).toBeGreaterThan(5);
    for (const spec of specifiers) {
      const allowed =
        spec === "@hezhijie0327/zjdesign" ||
        spec === "@hezhijie0327/zjdesign/styles" ||
        spec === "lucide-react" ||
        spec === "react" ||
        spec === "../lib/i18n.tsx" ||
        spec === "../lib/i18n/en.ts" ||
        spec.startsWith("../workbench/");
      expect(allowed, `unexpected import specifier ${spec}`).toBe(true);
    }
    expect(src).toContain('codeFilename="Barcode.tsx"');
  });
});

describe("Barcode Workbench studio behavior", () => {
  it("places live Barcode on Stage, 4 gallery specimens under gallery and mini thumbs only in chrome", () => {
    const { container } = renderDemo();
    const stage = container.querySelector("[data-workbench-stage]") as HTMLElement;
    const gallery = container.querySelector("[data-workbench-gallery]") as HTMLElement;
    const inspector = inspectorRoot();

    expect(stage.querySelectorAll('svg[role="img"]')).toHaveLength(1);
    expect(gallery.querySelectorAll('svg[role="img"]')).toHaveLength(4);
    expect(gallery.querySelectorAll("figure")).toHaveLength(4);
    expect(gallery.closest("[data-workbench-chrome]")).toBeNull();
    // 5 format thumbs + 2 barStyle thumbs, all inside chrome and NOT figures of the shared lightbox
    expect(inspector.querySelectorAll('svg[role="img"]')).toHaveLength(7);
    expect(inspector.closest("[data-workbench-chrome]")).toBe(inspector);
    expect(inspector.querySelectorAll("[data-zjs-figure]")).toHaveLength(0);
    expect(container.querySelectorAll("[data-zjs-figure]")).toHaveLength(5);

    expect(codeText()).toBe(DEFAULT_BARCODE_SNIPPET);
    expect(payloadText()).toBe("ZJDesign-2026");
    const { png, svg } = downloadButtons();
    expect(png.disabled).toBe(false);
    expect(svg.disabled).toBe(false);
    expect((screen.getByRole("button", { name: EN["workbench.reset"] }) as HTMLButtonElement).disabled).toBe(true);
    // Shiki-free plain code block (no .code-card shell)
    expect(container.querySelector("[data-workbench-chrome] .code-card")).toBeNull();
  });

  it("renders all 5 formats, keeps known-valid format defaults over dirty values and shows humanText payload", () => {
    renderDemo();
    const formats: BarcodeFormat[] = ["code128", "code39", "ean13", "ean8", "upca"];
    for (const format of formats) {
      fireEvent.change(valueInput(), { target: { value: "DIRTY" } });
      const tile = screen.getByRole("button", { name: FORMAT_LABELS[format] });
      fireEvent.click(tile);
      const expectedValue = EXPECTED_FORMAT_DEFAULTS[format];
      const symbol = encodeBarcode(format, expectedValue);
      expect(valueInput().value).toBe(expectedValue);
      expect(tile.getAttribute("aria-pressed")).toBe("true");
      expect(document.querySelector("[data-workbench-stage] svg[role='img']")).not.toBeNull();
      const stageSvg = document.querySelector("[data-workbench-stage] svg") as SVGSVGElement;
      expect(stageSvg.querySelector("text")?.textContent).toBe(symbol.text);
      expect(payloadText()).toBe(symbol.text);
      expect(document.body.textContent).toContain(`QZ ${symbol.quietZone}`);
      expect(valueInput().getAttribute("aria-invalid")).toBeNull();
      expect(downloadButtons().png.disabled).toBe(false);
    }
  });

  it("supports barStyle VisualChoice, showText and moduleWidth/height/extraMargin controls in sync", () => {
    renderDemo();
    const rounded = screen.getByRole("button", { name: EN["demo.data.barcodeBarStyleRounded"] });
    fireEvent.click(rounded);
    expect(document.querySelectorAll("[data-workbench-stage] g rect[rx]")).not.toHaveLength(0);
    expect(codeText()).toContain('barStyle="rounded"');

    const showText = screen.getByRole("switch", { name: EN["demo.data.barcodeShowText"] });
    fireEvent.click(showText);
    expect(document.querySelector("[data-workbench-stage] svg text")).toBeNull();
    expect(screen.queryByRole("button", { name: EN["demo.data.barcodeTextColorLabel"] })).toBeNull();
    expect(codeText()).not.toContain("showText");
    expect(codeText()).not.toContain("textColor");
    expect(payloadText()).toBe(encodeBarcode("code128", "ZJDesign-2026").text);
    fireEvent.click(showText);
    expect(document.querySelector("[data-workbench-stage] svg text")).not.toBeNull();
    expect(screen.getByRole("button", { name: EN["demo.data.barcodeTextColorLabel"] })).toBeTruthy();

    fireEvent.click(screen.getByRole("combobox", { name: EN["demo.data.barcodeModuleWidthLabel"] }));
    fireEvent.click(screen.getByRole("option", { name: "4px" }));
    fireEvent.click(screen.getByRole("combobox", { name: EN["demo.data.barcodeHeightLabel"] }));
    fireEvent.click(screen.getByRole("option", { name: "80px" }));
    fireEvent.click(screen.getByRole("combobox", { name: EN["demo.data.barcodeMarginLabel"] }));
    fireEvent.click(screen.getByRole("option", { name: "2" }));
    expect(codeText()).toContain("moduleWidth={4}");
    expect(codeText()).toContain("height={80}");
    expect(codeText()).toContain(`margin={${10 + 2}}`);
    expect(document.body.textContent).toContain("Code 128 · QZ 12 · 4px");

    fireEvent.click(screen.getByRole("button", { name: EN["workbench.reset"] }));
    expect(codeText()).toBe(DEFAULT_BARCODE_SNIPPET);
  });

  it("keeps conditional guardColor visibility and aligns inherited vs explicit textColor across Stage and snippet", () => {
    expect(BARCODE_DEFAULTS.textColor).toBeUndefined();
    expect("textColor" in toBarcodeProps(BARCODE_DEFAULTS)).toBe(false);

    renderDemo();
    const guardLabel = EN["demo.data.barcodeGuardColorLabel"];
    const textLabel = EN["demo.data.barcodeTextColorLabel"];
    const inkLabel = EN["demo.data.barcodeInkLabel"];
    expect(screen.queryByRole("button", { name: guardLabel })).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "EAN-13" }));
    expect(screen.getByRole("button", { name: guardLabel })).toBeTruthy();
    pickColorSwatch(guardLabel, "--danger");
    expect(codeText()).toContain('guardColor="var(--danger)"');
    expect(document.querySelector('[data-workbench-stage] rect[fill="var(--danger)"]')).not.toBeNull();

    // Switch away from retail hides guardColor and omits it from props/snippet, without losing choice
    fireEvent.click(screen.getByRole("button", { name: "Code 128" }));
    expect(screen.queryByRole("button", { name: guardLabel })).toBeNull();
    expect(codeText()).not.toContain("guardColor");
    fireEvent.click(screen.getByRole("button", { name: "EAN-13" }));
    expect(screen.getByRole("button", { name: guardLabel }).textContent).toContain("--danger");

    // Inherited textColor (undefined): Stage text fill follows bar ink AND snippet omits textColor
    const stageTextFill = () => document.querySelector("[data-workbench-stage] svg text")?.getAttribute("fill");
    expect(stageTextFill()).toBe("var(--ink)");
    expect(inheritButtonFor(textLabel).disabled).toBe(true);

    pickColorSwatch(inkLabel, "--accent");
    expect(stageTextFill()).toBe("var(--accent)");
    expect(codeText()).toContain('color="var(--accent)"');
    expect(codeText()).not.toContain("textColor");
    expect(toBarcodeProps({ ...BARCODE_DEFAULTS, color: "var(--accent)" }).textColor).toBeUndefined();

    // Explicit override stays independent of later bar ink changes on both Stage and snippet
    pickColorSwatch(textLabel, "--ok");
    expect(stageTextFill()).toBe("var(--ok)");
    expect(codeText()).toContain('color="var(--accent)"');
    expect(codeText()).toContain('textColor="var(--ok)"');
    expect(inheritButtonFor(textLabel).disabled).toBe(false);

    pickColorSwatch(inkLabel, "--danger");
    expect(stageTextFill()).toBe("var(--ok)");
    expect(codeText()).toContain('color="var(--danger)"');
    expect(codeText()).toContain('textColor="var(--ok)"');

    // Returning to inherit re-links text ink to bar color in Stage and omits textColor in snippet
    fireEvent.click(inheritButtonFor(textLabel));
    expect(stageTextFill()).toBe("var(--danger)");
    expect(codeText()).toContain('color="var(--danger)"');
    expect(codeText()).not.toContain("textColor");

    // Runnable snippet imports Barcode and carries Stage sizing class + lightbox
    expect(codeText()).toContain('import { Barcode } from "@hezhijie0327/zjdesign";');
    expect(codeText()).toContain('className="w-full"');
    expect(codeText()).toContain("lightbox");
    expect(codeText()).toContain("<Barcode");
  });

  it("handles invalid empty/non-ASCII/Code39 alphabet/EAN length+check digit without route errors and recovers", () => {
    const { container } = renderDemo();
    const cases: Array<{ format: BarcodeFormat; bad: string; specific: string }> = [
      { format: "code128", bad: "", specific: "must not be empty" },
      { format: "code128", bad: "中文", specific: "ASCII characters only" },
      { format: "code39", bad: "#", specific: 'cannot encode "#"' },
      { format: "ean13", bad: "12a45", specific: "accepts digits only" },
      { format: "ean13", bad: "12345", specific: "expects 12 or 13 digits" },
      { format: "ean8", bad: "96385075", specific: "check digit should be" },
      { format: "upca", bad: "036000291453", specific: "check digit should be" },
      { format: "ean13", bad: "5901234123458", specific: "check digit should be 7" },
    ];

    for (const { format, bad, specific } of cases) {
      fireEvent.click(screen.getByRole("button", { name: FORMAT_LABELS[format] }));
      fireEvent.change(valueInput(), { target: { value: bad } });
      expect(valueInput().getAttribute("aria-invalid")).toBe("true");
      expect(document.querySelector("[data-workbench-stage] svg[role='img']")).toBeNull();
      const stageBox = container.querySelector('[data-workbench-stage-error="validation"]');
      let rawEncoderMessage = "";
      try {
        encodeBarcode(format, bad);
      } catch (err) {
        rawEncoderMessage = err instanceof Error ? err.message.replace("Barcode: ", "") : "";
      }
      expect(rawEncoderMessage).toBeTruthy();
      expect(stageBox?.textContent).toContain(EN["demo.data.barcodeInvalid"]);
      expect(stageBox?.textContent).toContain(specific);
      expect(stageBox?.textContent).toContain(rawEncoderMessage);
      // Sanitized single-line reason — never a stack trace
      expect(stageBox?.textContent).not.toContain("\n");
      expect(stageBox?.textContent).not.toContain("    at ");
      expect(document.querySelector("[data-specimen-error]")).toBeNull();
      expect(downloadButtons().png.disabled).toBe(true);
      expect(downloadButtons().svg.disabled).toBe(true);
      expect(valueInput().isConnected).toBe(true);
      expect(codeText()).toContain("<Barcode");
      // Invalid payload preview retains raw text for diagnosis, but payload copy is disabled; code copy stays enabled
      expect(payloadText()).toBe(bad);
      expect(payloadCopyButton().disabled).toBe(true);
      expect(codeCopyButton().disabled).toBe(false);
    }

    // Recovery by editing value re-enables payload copy
    fireEvent.change(valueInput(), { target: { value: "590123412345" } });
    expect(valueInput().getAttribute("aria-invalid")).toBeNull();
    expect(payloadText()).toBe("5901234123457"); // 12 digits synthesizes valid check digit 7
    expect(codeText()).toContain('value="590123412345"');
    expect(document.querySelector("[data-workbench-stage] svg text")?.textContent).toBe("5901234123457");
    expect(downloadButtons().png.disabled).toBe(false);
    expect(payloadCopyButton().disabled).toBe(false);

    // Recovery by format switch (known-valid default)
    fireEvent.click(screen.getByRole("button", { name: "Code 39" }));
    fireEvent.change(valueInput(), { target: { value: "#" } });
    expect(downloadButtons().svg.disabled).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "UPC-A" }));
    expect(valueInput().value).toBe("036000291452");
    expect(downloadButtons().svg.disabled).toBe(false);

    // Code 39 lowercase input remains valid via uppercase humanText normalization
    fireEvent.click(screen.getByRole("button", { name: "Code 39" }));
    fireEvent.change(valueInput(), { target: { value: "ab" } });
    expect(valueInput().getAttribute("aria-invalid")).toBeNull();
    expect(payloadText()).toBe("AB");
  });

  it("applies presets over defaults and supports local Reset", () => {
    renderDemo();
    const amber = screen.getByRole("radio", { name: EN["demo.data.barcodeSpecimenAmberTitle"] });
    fireEvent.click(amber);
    expect(valueInput().value).toBe("5901234123457");
    expect(amber.getAttribute("aria-checked")).toBe("true");
    expect(codeText()).toContain('format="ean13"');
    expect(codeText()).toContain('barStyle="rounded"');

    // Dirty non-preset params then apply Retail preset -> non-preset leftovers revert to defaults
    fireEvent.click(screen.getByRole("combobox", { name: EN["demo.data.barcodeModuleWidthLabel"] }));
    fireEvent.click(screen.getByRole("option", { name: "4px" }));
    fireEvent.click(screen.getByRole("combobox", { name: EN["demo.data.barcodeMarginLabel"] }));
    fireEvent.click(screen.getByRole("option", { name: "3" }));
    fireEvent.click(screen.getByRole("radio", { name: EN["demo.data.barcodeSpecimenRetailTitle"] }));
    expect(valueInput().value).toBe("036000291452");
    expect(codeText()).not.toContain("moduleWidth");
    expect(codeText()).not.toContain("margin=");

    // Dirty non-preset value -> local Reset
    fireEvent.change(valueInput(), { target: { value: "036000291453" } });
    const localReset = screen.getByRole("button", { name: EN["workbench.reset"] }) as HTMLButtonElement;
    expect(localReset.disabled).toBe(false);
    fireEvent.click(localReset);
    expect(valueInput().value).toBe("ZJDesign-2026");
    expect(codeText()).toBe(DEFAULT_BARCODE_SNIPPET);
    expect(localReset.disabled).toBe(true);
  });

  it("shares one 5-item Lightbox gallery between live Stage and 4 gallery specimens", () => {
    const first = renderDemo();
    const stageFigure = document.querySelector("[data-workbench-stage] [data-zjs-figure]") as HTMLElement;
    expect(stageFigure).toBeTruthy();
    fireEvent.click(stageFigure.querySelector("svg") as SVGSVGElement);
    expect(document.querySelector("dialog[open]")).not.toBeNull();
    expect(screen.getByText("1 / 5")).toBeTruthy();
    first.unmount();

    renderDemo();
    const gallery = document.querySelector("[data-workbench-gallery]") as HTMLElement;
    const firstGallerySvg = gallery.querySelectorAll("[data-zjs-figure] svg")[0] as SVGSVGElement;
    fireEvent.click(firstGallerySvg);
    expect(document.querySelector("dialog[open]")).not.toBeNull();
    expect(screen.getByText("2 / 5")).toBeTruthy();
  });

  it("exports Stage SVG at 1024px proportional size and cleans download URL after timeout", async () => {
    vi.useFakeTimers();
    const createdBlobs: Blob[] = [];
    const clickedAnchors: HTMLAnchorElement[] = [];
    vi.spyOn(URL, "createObjectURL").mockImplementation((obj) => {
      createdBlobs.push(obj as Blob);
      return "blob:svg-download";
    });
    const revokeSpy = vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {});
    vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(function (this: HTMLAnchorElement) {
      clickedAnchors.push(this);
    });

    renderDemo();
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: EN["demo.data.barcodeDownloadSvg"] }));
    });
    expect(clickedAnchors).toHaveLength(1);
    expect(clickedAnchors[0]?.download).toBe("zj-barcode.svg");
    const blob = createdBlobs[0]!;
    const markup = await blob.text();
    const parsed = new DOMParser().parseFromString(markup, "image/svg+xml");
    const root = parsed.documentElement;
    expect(root.getAttribute("width")).toBe("1024");
    expect(Number(root.getAttribute("height"))).toBeGreaterThan(0);
    expect(root.getAttribute("xmlns")).toBe("http://www.w3.org/2000/svg");
    expect(root.getAttribute("class")).toBeNull();
    expect(revokeSpy).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1500);
    expect(revokeSpy).toHaveBeenCalledWith("blob:svg-download");
    vi.useRealTimers();
  });

  it("exports PNG via canvas rasterization and revokes temporary raster object URL", async () => {
    vi.spyOn(URL, "createObjectURL").mockReturnValueOnce("blob:raster-temp").mockReturnValueOnce("blob:png-download");
    const revokeSpy = vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {});
    const drawSpy = vi.fn();
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
      drawImage: drawSpy,
    } as unknown as CanvasRenderingContext2D);
    const pngBlob = new Blob(["png-bytes"], { type: "image/png" });
    vi.spyOn(HTMLCanvasElement.prototype, "toBlob").mockImplementation((cb) => cb(pngBlob));
    const clicked: HTMLAnchorElement[] = [];
    vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(function (this: HTMLAnchorElement) {
      clicked.push(this);
    });
    class FakeImage {
      src = "";
      async decode() {}
    }
    vi.stubGlobal("Image", FakeImage);

    renderDemo();
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: EN["demo.data.barcodeDownloadPng"] }));
    });
    await waitFor(() => expect(clicked.some((a) => a.download === "zj-barcode.png")).toBe(true));
    expect(drawSpy).toHaveBeenCalledTimes(1);
    expect(drawSpy.mock.calls[0]?.[3]).toBe(1024);
    expect(revokeSpy).toHaveBeenCalledWith("blob:raster-temp");
    expect(clicked.find((a) => a.download === "zj-barcode.png")?.getAttribute("href")).toBe("blob:png-download");
  });

  it("keeps App's route-wide boundary out of expected invalid inputs and resets via global bench Reset", async () => {
    window.location.hash = "#/data/barcode";
    render(
      <I18nProvider>
        <App />
      </I18nProvider>,
    );
    await screen.findByRole("heading", { level: 1, name: "Barcode" }, { timeout: 4000 });
    await waitFor(() => expect(document.querySelector("[data-workbench-stage] svg[role='img']")).not.toBeNull());

    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    fireEvent.change(valueInput(), { target: { value: "" } });
    expect(document.querySelector("[data-workbench-stage] svg[role='img']")).toBeNull();
    expect(document.querySelector('[data-workbench-stage-error="validation"]')).not.toBeNull();
    expect(document.querySelector("[data-specimen-error]")).toBeNull();
    expect(downloadButtons().png.disabled).toBe(true);
    expect(payloadCopyButton().disabled).toBe(true);

    // Adversarial payloads per format stay inside inline validation, never route boundary
    fireEvent.change(valueInput(), { target: { value: "中文" } });
    expect(document.querySelector('[data-workbench-stage-error="validation"]')).not.toBeNull();
    expect(payloadCopyButton().disabled).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "EAN-13" }));
    for (const bad of ["99999999999999999999", "abc", "12\n34"]) {
      fireEvent.change(valueInput(), { target: { value: bad } });
      expect(document.querySelector('[data-workbench-stage-error="validation"]')).not.toBeNull();
      expect(document.querySelector("[data-specimen-error]")).toBeNull();
      expect(payloadCopyButton().disabled).toBe(true);
    }
    fireEvent.change(valueInput(), { target: { value: "5901234123458" } });
    expect(document.querySelector('[data-workbench-stage-error="validation"]')?.textContent).toContain(
      "check digit should be 7",
    );

    fireEvent.click(screen.getByRole("button", { name: EN["ui.resetDemo"] }));
    await waitFor(() => expect(valueInput().value).toBe("ZJDesign-2026"));
    expect(document.querySelector("[data-workbench-stage] svg[role='img']")).not.toBeNull();
    expect(downloadButtons().png.disabled).toBe(false);
    expect(payloadCopyButton().disabled).toBe(false);
    expect(errorSpy).not.toHaveBeenCalled();
  });
});

describe("Workbench exportSvg helpers", () => {
  it("inlines computed fills/strokes/fonts and removes class on export", () => {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 200 100");
    svg.setAttribute("class", "w-full");
    const rect = document.createElementNS(ns, "rect");
    rect.setAttribute("x", "5");
    rect.setAttribute("y", "5");
    rect.setAttribute("width", "20");
    rect.setAttribute("height", "20");
    rect.setAttribute("fill", "rgb(10, 20, 30)");
    rect.setAttribute("stroke", "rgb(1, 2, 3)");
    rect.setAttribute("stroke-width", "2");
    const text = document.createElementNS(ns, "text");
    text.setAttribute("font-family", "monospace");
    text.setAttribute("font-size", "14");
    text.textContent = "Hi";
    svg.append(rect, text);
    document.body.appendChild(svg);
    try {
      const markup = serializeSvgForExport(svg, 1024, 512);
      const parsed = new DOMParser().parseFromString(markup, "image/svg+xml");
      const root = parsed.documentElement;
      expect(root.getAttribute("width")).toBe("1024");
      expect(root.getAttribute("height")).toBe("512");
      expect(root.hasAttribute("class")).toBe(false);
      const outRect = parsed.querySelector("rect")!;
      expect(outRect.getAttribute("fill")).toBe(window.getComputedStyle(rect).fill);
      expect(outRect.getAttribute("stroke")).toBe(window.getComputedStyle(rect).stroke);
      expect(outRect.getAttribute("stroke-width")).toBe(window.getComputedStyle(rect).strokeWidth);
      const outText = parsed.querySelector("text")!;
      expect(outText.getAttribute("font-family")).toBe(window.getComputedStyle(text).fontFamily);
      expect(outText.getAttribute("font-size")).toBe(window.getComputedStyle(text).fontSize);
      expect(outText.textContent).toBe("Hi");

      const size = proportionalExportSize(svg, 1024);
      expect(size).toEqual({ width: 1024, height: 512 });
    } finally {
      svg.remove();
    }

    const fallback = {
      viewBox: { baseVal: { width: 0, height: 0 } },
      getAttribute: (name: string) => (name === "width" ? "400" : "50"),
    } as unknown as SVGSVGElement;
    expect(proportionalExportSize(fallback, 1024)).toEqual({ width: 1024, height: 128 });
  });

  it("rasterizeSvgToPngBlob revokes its object URL on both decode success and decode failure", async () => {
    const createSpy = vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:temp-raster");
    const revokeSpy = vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {});
    const drawSpy = vi.fn();
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
      drawImage: drawSpy,
    } as unknown as CanvasRenderingContext2D);
    vi.spyOn(HTMLCanvasElement.prototype, "toBlob").mockImplementation((cb) =>
      cb(new Blob(["ok"], { type: "image/png" })),
    );

    class OkImage {
      src = "";
      async decode() {}
    }
    vi.stubGlobal("Image", OkImage);
    const blob = await rasterizeSvgToPngBlob("<svg/>", 1024, 640);
    expect(blob?.type).toBe("image/png");
    expect(revokeSpy).toHaveBeenCalledTimes(1);
    expect(revokeSpy).toHaveBeenCalledWith("blob:temp-raster");

    createSpy.mockReturnValue("blob:temp-fail");
    class BadImage {
      src = "";
      async decode(): Promise<void> {
        throw new Error("decode failed");
      }
    }
    vi.stubGlobal("Image", BadImage);
    await expect(rasterizeSvgToPngBlob("<svg/>", 1024, 640)).rejects.toThrow("decode failed");
    expect(revokeSpy).toHaveBeenCalledWith("blob:temp-fail");
    expect(revokeSpy).toHaveBeenCalledTimes(2);
    expect(drawSpy).toHaveBeenCalledTimes(1);
  });

  it("triggerBlobDownload revokes its object URL after the 1500ms cleanup delay", () => {
    vi.useFakeTimers();
    try {
      vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:dl-cleanup");
      const revokeSpy = vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {});
      const clickSpy = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
      triggerBlobDownload(new Blob(["x"]), "file.svg");
      expect(clickSpy).toHaveBeenCalledTimes(1);
      expect(revokeSpy).not.toHaveBeenCalled();
      expect(document.querySelector('a[download="file.svg"]')).toBeNull();
      vi.advanceTimersByTime(1499);
      expect(revokeSpy).not.toHaveBeenCalled();
      vi.advanceTimersByTime(1);
      expect(revokeSpy).toHaveBeenCalledWith("blob:dl-cleanup");
    } finally {
      vi.useRealTimers();
    }
  });
});
