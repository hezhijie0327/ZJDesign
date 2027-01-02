import fs from "node:fs";
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { App } from "../playground/src/App.tsx";
import * as dataModule from "../playground/src/demos/data.tsx";
import {
  inspectQrEncoding,
  QR_DEFAULTS,
  QR_DEMO_ICONS,
  QRCodeDemo,
  type QRModel,
  qrIconImportLines,
  qrValueFor,
  toQrProps,
} from "../playground/src/demos/qr-code.tsx";
import { DEMO_COMPONENTS } from "../playground/src/lib/demoComponents.ts";
import { GROUPS, resolveRoute } from "../playground/src/lib/demos.ts";
import { EN, type StringKey } from "../playground/src/lib/i18n/en.ts";
import { I18nProvider } from "../playground/src/lib/i18n.tsx";
import { MotionProvider } from "../src/elements/MotionProvider/MotionProvider.tsx";
import { getRegistryRoutes } from "./playgroundInventory.ts";

function renderDemo() {
  return render(
    <I18nProvider>
      <MotionProvider enabled>
        <QRCodeDemo />
      </MotionProvider>
    </I18nProvider>,
  );
}

function stageEl(): HTMLElement {
  return document.querySelector("[data-workbench-stage]") as HTMLElement;
}

function modeRadio(label: string) {
  const rg = screen.getByRole("radiogroup", { name: EN["demo.data.qrCodeModeLabel"] });
  return within(rg).getByRole("radio", { name: label });
}

function presetRadio(label: string) {
  const rg = screen.getByRole("radiogroup", { name: EN["workbench.presetsLabel"] });
  return within(rg).getByRole("radio", { name: label });
}

function setMode(mode: "text" | "wifi") {
  fireEvent.click(modeRadio(mode === "text" ? EN["demo.data.qrCodeModeText"] : EN["demo.data.qrCodeModeWifi"]));
}

function selectOption(comboLabel: string, optionLabel: string) {
  fireEvent.click(screen.getByRole("combobox", { name: comboLabel }));
  const opts = screen.getAllByRole("option", { name: optionLabel }).filter((el) => !el.closest("[inert]"));
  expect(opts).toHaveLength(1);
  fireEvent.click(opts[0]!);
}

function setEncryption(optionLabel: string) {
  selectOption(EN["demo.data.qrCodeWifiEncryption"], optionLabel);
}

function textByLabel(labelKey: StringKey): HTMLInputElement {
  return screen.getByRole("textbox", { name: EN[labelKey] }) as HTMLInputElement;
}

function passwordInput(): HTMLInputElement {
  const group = screen.getByRole("group", { name: EN["demo.data.qrCodeWifiPassword"] });
  return group.querySelector("input") as HTMLInputElement;
}

function payloadCard(): HTMLElement {
  const label = screen.getByText(EN["demo.data.qrCodePayloadLabel"]);
  return label.closest("div")?.parentElement as HTMLElement;
}

function payloadText(): string {
  return payloadCard().querySelector("pre")?.textContent ?? "";
}

function payloadCopyButton(): HTMLButtonElement {
  return payloadCard().querySelector("button") as HTMLButtonElement;
}

function codeCopyButton(): HTMLButtonElement {
  const codeBox = screen.getByText("QRCode.tsx").closest("[data-workbench-chrome]") as HTMLElement;
  return codeBox.querySelector("button") as HTMLButtonElement;
}

function inheritButtonFor(label: string): HTMLButtonElement {
  let el: HTMLElement | null = screen.getByRole("button", { name: label });
  while (el) {
    const buttons = within(el).queryAllByRole("button", { name: EN["workbench.inheritColor"] });
    if (buttons.length === 1) return buttons[0] as HTMLButtonElement;
    el = el.parentElement;
  }
  throw new Error(`No inherit button found for ${label}`);
}

/** Derive actual rendered QR version independently from Stage SVG viewBox (total = matrixSize + 2*margin, matrixSize = 19 + 4v). */
function stageRenderedVersion(margin = 3): number {
  const svg = stageEl().querySelector("svg[role='img']") as SVGSVGElement;
  const vb = svg.getAttribute("viewBox")!.trim().split(/\s+/).map(Number);
  return (vb[2]! - 2 * margin - 19) / 4;
}

function footerStatusText(): string {
  return screen.getByText(/^ECC [LMQH] · QZ \d+ · V/).textContent ?? "";
}

function importLines(): string[] {
  return codeText()
    .split("\n")
    .filter((line) => line.startsWith("import "));
}

function stageBadgeFill(): string | null {
  const g = stageEl().querySelector('svg g[color="var(--accent)"]');
  return g?.querySelector("rect,circle")?.getAttribute("fill") ?? null;
}

const QR_IMPORT = 'import { QRCode } from "@hezhijie0327/zjdesign";';
const DEFAULT_QR_SNIPPET = [
  QR_IMPORT,
  'import { Link2 } from "lucide-react";',
  "",
  '<div className="aspect-square w-full max-w-72">',
  "  <QRCode",
  '    value="https://www.zhijie.online"',
  "    size={256}",
  '    className="size-full"',
  '    dotStyle="rounded"',
  '    eyeStyle="rounded"',
  '    icon={<Link2 color="var(--accent)" />}',
  '    iconShape="roundedSquare"',
  "    lightbox",
  "  />",
  "</div>",
].join("\n");

function codeText(): string {
  const codeBox = screen.getByText("QRCode.tsx").closest("[data-workbench-chrome]") as HTMLElement;
  return codeBox.querySelector("pre")?.textContent ?? "";
}

function stageValueProp(): string | null {
  return stageEl().querySelector("[data-zjs-figure]")?.getAttribute("aria-label") ?? null;
}

function downloadButtons() {
  const png = screen.getByRole("button", { name: EN["demo.data.qrCodeDownloadPng"] }) as HTMLButtonElement;
  const svg = screen.getByRole("button", { name: EN["demo.data.qrCodeDownloadSvg"] }) as HTMLButtonElement;
  return { png, svg };
}

function customGroup(label: string): HTMLElement {
  return screen.getByRole("group", { name: label }) as HTMLElement;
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

describe("QRCode extraction, registry and import boundaries", () => {
  it("keeps 268 routes, canonical ['QRCode'] and route metadata while moving to flat qr-code.tsx", () => {
    expect(GROUPS.reduce((n, g) => n + g.demos.length, 0)).toBe(268);
    expect(DEMO_COMPONENTS["data/qr-code"]).toEqual(["QRCode"]);
    expect(DEMO_COMPONENTS["data/barcode"]).toEqual(["Barcode"]);
    expect(resolveRoute("data/qr-code")?.entry.title).toBe("QRCode");
    const routes = getRegistryRoutes();
    expect(routes).toHaveLength(268);
    expect(routes.find((r) => r.routeKey === "data/qr-code")).toMatchObject({
      file: "qr-code",
      exportName: "QRCodeDemo",
    });

    expect("QRCodeDemo" in dataModule).toBe(false);
    expect("BarcodeDemo" in dataModule).toBe(false);
    expect(typeof dataModule.MathFormulaDemo).toBe("function");
    expect(typeof dataModule.HighlighterDemo).toBe("function");
    expect(typeof dataModule.GroupAvatarDemo).toBe("function");

    const dataSrc = fs.readFileSync("playground/src/demos/data.tsx", "utf8");
    expect(dataSrc).toContain('import "katex/dist/katex.min.css";');
    expect(dataSrc).toContain("MathFormula");
    expect(dataSrc).toContain("CodeCard"); // HighlighterDemo keeps CodeCard in data.tsx
    for (const gone of ["QRCode", "encode", "uqr", "wifiQrValue", "SiWechat", "finderPathD", "dotStylePath"]) {
      expect(dataSrc.includes(gone), `data.tsx must not keep ${gone}`).toBe(false);
    }
  });

  it("keeps uqr and simple-icons isolated to the QR demo module and keeps forbidden graphs out", () => {
    const qrSrc = fs.readFileSync("playground/src/demos/qr-code.tsx", "utf8");
    for (const forbidden of [
      "katex",
      "markdown",
      "CodeCard",
      "shiki",
      "Barcode",
      "barcodeEncoders",
      "tiptap",
      "./data",
    ]) {
      expect(qrSrc.includes(forbidden), `qr-code.tsx must not reference ${forbidden}`).toBe(false);
    }
    expect(qrSrc).toContain('from "uqr"');
    expect(qrSrc).toContain('from "@icons-pack/react-simple-icons"');

    const walk = (dir: string): string[] =>
      fs
        .readdirSync(dir, { withFileTypes: true })
        .flatMap((e) =>
          e.isDirectory() ? walk(`${dir}/${e.name}`) : /\.tsx?$/.test(e.name) ? [`${dir}/${e.name}`] : [],
        );
    for (const file of walk("playground/src")) {
      if (file.endsWith("playground/src/demos/qr-code.tsx")) continue;
      const s = fs.readFileSync(file, "utf8");
      expect(s.includes("@icons-pack/react-simple-icons"), `${file} imports simple-icons`).toBe(false);
      expect(s.includes('from "uqr"'), `${file} imports uqr`).toBe(false);
    }
  });
});

describe("QR Studio Stage/gallery/lightbox and initial props/code parity", () => {
  it("mounts live QR on Stage, 4 gallery items, zero QR figures in Inspector, and one 5-item lightbox", () => {
    const { container } = renderDemo();
    const gallery = container.querySelector("[data-workbench-gallery]") as HTMLElement;
    expect(stageEl().querySelectorAll('svg[role="img"]')).toHaveLength(1);
    expect(gallery.querySelectorAll("figure")).toHaveLength(4);
    expect(gallery.querySelectorAll('svg[role="img"]')).toHaveLength(4);

    const inspector = screen
      .getByText(EN["workbench.inspectorLabel"])
      .closest("[data-workbench-chrome]") as HTMLElement;
    expect(inspector.querySelectorAll('svg[role="img"]')).toHaveLength(0);
    expect(inspector.querySelectorAll("[data-zjs-figure]")).toHaveLength(0);
    expect(container.querySelectorAll("[data-zjs-figure]")).toHaveLength(5);
    expect(gallery.closest("[data-workbench-chrome]")).toBeNull();

    expect(codeText()).toBe(DEFAULT_QR_SNIPPET);
    const initialV = stageRenderedVersion(3);
    expect(initialV).toBe(4);
    expect(footerStatusText()).toBe(`ECC H · QZ 4 · V${initialV}`);
    expect(payloadCopyButton().disabled).toBe(false);
    expect(codeCopyButton().disabled).toBe(false);
    expect(document.body.textContent).toContain("Rounded · Rounded · Fused");
    expect(payloadText()).toBe("https://www.zhijie.online");
    expect(stageValueProp()).toBe("https://www.zhijie.online");
    expect(container.querySelector(".code-card")).toBeNull();
    expect(downloadButtons().png.disabled).toBe(false);

    // Shared gallery zoom: Stage first (1/5), first gallery second (2/5)
    fireEvent.click(stageEl().querySelector("[data-zjs-figure] svg") as SVGSVGElement);
    expect(document.querySelector("dialog[open]")).not.toBeNull();
    expect(screen.getByText("1 / 5")).toBeTruthy();
    cleanup();

    renderDemo();
    const galleryFigures = document.querySelectorAll("[data-workbench-gallery] [data-zjs-figure]");
    fireEvent.click(galleryFigures[0]!.querySelector("svg") as SVGSVGElement);
    expect(screen.getByText("2 / 5")).toBeTruthy();
  });

  it("pure toQrProps mapper is total on adversarial models and never throws", () => {
    const weird: Array<Partial<typeof QR_DEFAULTS>> = [
      { textValue: "" },
      { textValue: "a".repeat(5000) },
      { mode: "wifi", password: 'a"b;c\\d', ssid: "" },
      { version: "not-a-number" as unknown as string, margin: "bad" },
      { placement: "corners", cornerSelection: [] },
      { iconKey: "missing" as unknown as QRModel["iconKey"] },
    ];
    for (const w of weird) {
      const m = { ...QR_DEFAULTS, ...w };
      expect(() => toQrProps(m)).not.toThrow();
      expect(() => qrValueFor(m)).not.toThrow();
      expect(() => inspectQrEncoding(m)).not.toThrow();
      const enc = inspectQrEncoding(m);
      expect(typeof enc.valid).toBe("boolean");
      if (enc.valid) {
        expect(Number.isInteger(enc.actualVersion)).toBe(true);
        expect(enc.actualVersion!).toBeGreaterThanOrEqual(1);
        expect(enc.actualVersion!).toBeLessThanOrEqual(40);
        expect(enc.matrixSize).toBe(19 + 4 * enc.actualVersion!);
      }
      expect(typeof qrValueFor(m)).toBe("string");
      expect(Number.isFinite(toQrProps(m).margin)).toBe(true);
      expect(Number.isFinite(toQrProps(m).size)).toBe(true);
    }
    for (const extra of [
      { textValue: "x".repeat(20000), version: "40" },
      { textValue: "x".repeat(20000), version: "auto" },
      {
        mode: "wifi" as const,
        encryption: "WPA2/WPA3-Enterprise" as QRModel["encryption"],
        ssid: "s".repeat(5000),
      },
    ]) {
      const m: QRModel = { ...QR_DEFAULTS, ...extra };
      expect(() => inspectQrEncoding(m)).not.toThrow();
      expect(inspectQrEncoding(m).valid).toBe(false);
    }
    // Out-of-range version strings fall back to auto encode of a still-valid payload — valid stays true
    for (const v of ["0", "99", "bad"]) {
      const m: QRModel = { ...QR_DEFAULTS, version: v };
      expect(() => inspectQrEncoding(m)).not.toThrow();
      expect(inspectQrEncoding(m).valid).toBe(true);
      expect(inspectQrEncoding(m).actualVersion).toBeGreaterThanOrEqual(1);
    }
  });
});

describe("Text/Wi-Fi modes, state retention and Wi-Fi golden payloads", () => {
  it("retains text and Wi-Fi fields (and ephemeral password reveal state) across mode switches", () => {
    renderDemo();
    fireEvent.change(textByLabel("demo.data.qrCodeTextLabel"), { target: { value: "https://custom.example/path" } });
    fireEvent.click(screen.getByRole("button", { name: EN["demo.data.qrCodePresetWechat"] }));
    expect(textByLabel("demo.data.qrCodeTextLabel").value).toBe("wxp://f2f0TEvZy4xqQLu0w9-rNxAk0JtYbf5IEG4a");
    fireEvent.click(screen.getByRole("button", { name: EN["demo.data.qrCodePresetAlipay"] }));
    expect(textByLabel("demo.data.qrCodeTextLabel").value).toBe("https://qr.alipay.com/fkx19124qzdcw5pj0ee0h8a");
    fireEvent.click(screen.getByRole("button", { name: "zhijie.online" }));
    fireEvent.change(textByLabel("demo.data.qrCodeTextLabel"), { target: { value: "https://custom.example/path" } });

    setMode("wifi");
    expect(payloadText()).toBe("WIFI:T:WPA;S:ZJDesign;P:ZJDesign;;");
    expect(stageValueProp()).toBe("WIFI:T:WPA;S:ZJDesign;P:ZJDesign;;");
    expect(codeText()).toContain('value="WIFI:T:WPA;S:ZJDesign;P:ZJDesign;;"');
    expect(passwordInput().parentElement?.classList.contains("w-full")).toBe(true);
    fireEvent.change(textByLabel("demo.data.qrCodeWifiSsid"), { target: { value: "MyNet" } });
    fireEvent.change(passwordInput(), { target: { value: "pw-123" } });

    // Toggle password mask to hidden (type=password)
    fireEvent.click(screen.getByRole("button", { name: EN["demo.data.qrCodeWifiHidePassword"] }));
    expect(passwordInput().type).toBe("password");
    // Explicit current local payload still shows the password (unchanged in mechanical migration)
    expect(payloadText()).toContain("P:pw-123;");

    setMode("text");
    expect(textByLabel("demo.data.qrCodeTextLabel").value).toBe("https://custom.example/path");
    expect(stageValueProp()).toBe("https://custom.example/path");
    setMode("wifi");
    expect(textByLabel("demo.data.qrCodeWifiSsid").value).toBe("MyNet");
    expect(passwordInput().value).toBe("pw-123");
    expect(passwordInput().type).toBe("password");
    fireEvent.click(screen.getByRole("button", { name: EN["demo.data.qrCodeWifiShowPassword"] }));
    expect(passwordInput().type).toBe("text");
  });

  it("produces exact Wi-Fi goldens for nopass, WPA3, SAE-PK bitmap OR and field escaping/hidden", () => {
    renderDemo();
    setMode("wifi");

    // nopass omits T and P and disables both password input and reveal toggle
    setEncryption(EN["demo.data.qrCodeWifiOpen"]);
    expect(payloadText()).toBe("WIFI:S:ZJDesign;;");
    expect(payloadText()).not.toContain("T:");
    expect(payloadText()).not.toContain("P:");
    expect(passwordInput().disabled).toBe(true);
    expect(screen.getByRole("button", { name: EN["demo.data.qrCodeWifiHidePassword"] }).hasAttribute("disabled")).toBe(
      true,
    );
    expect(stageValueProp()).toBe("WIFI:S:ZJDesign;;");

    // WPA3 R:1
    setEncryption("WPA3-Personal only");
    expect(payloadText()).toBe("WIFI:T:WPA;R:1;S:ZJDesign;P:ZJDesign;;");

    // WPA3 (implicit R:1) OR transitionDisable 2 from SAE-PK -> R:3, plus SAE identifier and K order
    fireEvent.change(textByLabel("demo.data.qrCodeWifiSaeIdentifier"), { target: { value: "id1" } });
    fireEvent.change(textByLabel("demo.data.qrCodeWifiSaePkKey"), { target: { value: "KEY" } });
    expect(payloadText()).toBe("WIFI:T:WPA;R:3;S:ZJDesign;I:id1;P:ZJDesign;K:KEY;;");
    expect(stageValueProp()).toBe("WIFI:T:WPA;R:3;S:ZJDesign;I:id1;P:ZJDesign;K:KEY;;");

    // Clear SAE fields and test ZXing escaping + hidden flag
    fireEvent.change(textByLabel("demo.data.qrCodeWifiSaeIdentifier"), { target: { value: "" } });
    fireEvent.change(textByLabel("demo.data.qrCodeWifiSaePkKey"), { target: { value: "" } });
    setEncryption("WPA/WPA2/WPA3-Personal");
    fireEvent.change(textByLabel("demo.data.qrCodeWifiSsid"), { target: { value: 'a;b:c\\d,"e' } });
    fireEvent.click(screen.getByRole("switch", { name: EN["demo.data.qrCodeWifiHidden"] }));
    expect(payloadText()).toBe(String.raw`WIFI:T:WPA;S:a\;b\:c\\d\,\"e;H:true;P:ZJDesign;;`);
  });

  it("shows enterprise fields and note, disables/omits TLS Phase 2, and emits WPA3-EAP R:4", () => {
    renderDemo();
    setMode("wifi");
    setEncryption("WPA2/WPA3-Enterprise");

    expect(textByLabel("demo.data.qrCodeWifiIdentity").value).toBe("alice");
    expect(textByLabel("demo.data.qrCodeWifiAnonymousIdentity").value).toBe("anon");
    expect(textByLabel("demo.data.qrCodeWifiDomain").value).toBe("corp.example");
    expect(screen.queryByRole("textbox", { name: EN["demo.data.qrCodeWifiSaeIdentifier"] })).toBeNull();
    expect(screen.getByText(EN["demo.data.qrCodeWifiEnterpriseNote"])).toBeTruthy();
    expect(payloadText()).toBe(
      "WIFI:T:WPA2-EAP;S:ZJDesign;E:PEAP;A:anon;I:alice;P:ZJDesign;PH2:MSCHAPV2;D:corp.example;;",
    );

    selectOption(EN["demo.data.qrCodeWifiEapMethod"], "TLS");
    const phase2Trigger = screen.getByRole("combobox", {
      name: EN["demo.data.qrCodeWifiPhase2Method"],
    }) as HTMLButtonElement;
    expect(phase2Trigger.disabled).toBe(true);
    expect(payloadText()).toBe("WIFI:T:WPA2-EAP;S:ZJDesign;E:TLS;A:anon;I:alice;P:ZJDesign;D:corp.example;;");
    expect(payloadText()).not.toContain("PH2:");

    selectOption(EN["demo.data.qrCodeWifiEapMethod"], "PEAP");
    expect(phase2Trigger.disabled).toBe(false);
    expect(payloadText()).toContain("PH2:MSCHAPV2");

    setEncryption("WPA3-Enterprise");
    expect(payloadText()).toBe(
      "WIFI:T:WPA3-EAP;R:4;S:ZJDesign;E:PEAP;A:anon;I:alice;P:ZJDesign;PH2:MSCHAPV2;D:corp.example;;",
    );
  });
});

describe("Eye/dot geometry, dotAuto coupling, placement/icons/corners and colors/params", () => {
  it("renders real geometry tiles and preserves dotAuto follow, manual override and reset", () => {
    renderDemo();
    const eyeGroup = customGroup(EN["demo.data.qrCodeEyeLabel"]);
    const dotGroup = customGroup(EN["demo.data.qrCodeDotLabel"]);
    const eyePaths = within(eyeGroup)
      .getAllByRole("button")
      .map((b) => b.querySelector("path")?.getAttribute("d"));
    expect(eyePaths).toHaveLength(3);
    expect(new Set(eyePaths).size).toBe(3);
    for (const d of eyePaths) expect(d && d.length > 20).toBe(true);

    // Initial dotAuto=true: eye Circle also sets dot Circle
    fireEvent.click(within(eyeGroup).getByRole("button", { name: EN["demo.data.qrCodeEyeCircle"] }));
    expect(document.body.textContent).toContain("Circle · Circle · Fused");
    expect(codeText()).toContain('dotStyle="circle"');
    expect(codeText()).toContain('eyeStyle="circle"');
    expect(screen.queryByRole("button", { name: EN["demo.data.qrCodeDotAutoReset"] })).toBeNull();

    // Manual dot Square sets dotAuto=false -> reset button appears
    fireEvent.click(within(dotGroup).getByRole("button", { name: EN["demo.data.qrCodeDotSquare"] }));
    const resetFollow = screen.getByRole("button", { name: EN["demo.data.qrCodeDotAutoReset"] });
    expect(resetFollow).toBeTruthy();
    expect(codeText()).not.toContain('dotStyle="');

    // Eye Rounded while manual dot stays Square
    fireEvent.click(within(eyeGroup).getByRole("button", { name: EN["demo.data.qrCodeEyeRounded"] }));
    expect(codeText()).not.toContain('dotStyle="');
    expect(codeText()).toContain('eyeStyle="rounded"');

    // Reset dot to follow eye restores dotStyle=rounded and hides reset button
    fireEvent.click(resetFollow);
    expect(screen.queryByRole("button", { name: EN["demo.data.qrCodeDotAutoReset"] })).toBeNull();
    expect(codeText()).toContain('dotStyle="rounded"');

    // Dot previews react to fusion toggle, and snippet dotFusion={false} matches
    const samplePathBefore = within(dotGroup).getAllByRole("button")[0]?.querySelector("path")?.getAttribute("d");
    fireEvent.click(
      within(screen.getByRole("radiogroup", { name: EN["demo.data.qrCodeFusionLabel"] })).getByRole("radio", {
        name: EN["demo.data.qrCodeFusionSeparate"],
      }),
    );
    expect(codeText()).toContain("dotFusion={false}");
    const samplePathAfter = within(dotGroup).getAllByRole("button")[0]?.querySelector("path")?.getAttribute("d");
    expect(samplePathAfter).not.toBe(samplePathBefore);
    expect(document.body.textContent).toContain("Separate");
  });

  it("couples placement to iconColor and emits exact icon JSX + deduplicated imports for all 7 icons", () => {
    renderDemo();
    // Metadata contract: explicit names, import specifiers and stroke flags
    expect(Object.keys(QR_DEMO_ICONS)).toHaveLength(7);
    expect(QR_DEMO_ICONS.wechat.componentName).toBe("SiWechat");
    expect(QR_DEMO_ICONS.alipay.componentName).toBe("SiAlipay");
    expect(QR_DEMO_ICONS.wechat.importFrom).toBe("@icons-pack/react-simple-icons");
    expect(QR_DEMO_ICONS.link.importFrom).toBe("lucide-react");
    expect(QR_DEMO_ICONS.wechat.stroke).toBeFalsy();
    expect(QR_DEMO_ICONS.alipay.stroke).toBeFalsy();
    for (const k of ["wifi", "coffee", "link", "heart", "star"] as const) expect(QR_DEMO_ICONS[k].stroke).toBe(true);

    // Import helper deduplicates names and groups by package
    expect(qrIconImportLines([])).toEqual([]);
    expect(
      qrIconImportLines([
        QR_DEMO_ICONS.link,
        QR_DEMO_ICONS.wifi,
        QR_DEMO_ICONS.link,
        QR_DEMO_ICONS.wechat,
        QR_DEMO_ICONS.alipay,
      ]),
    ).toEqual([
      'import { Link2, Wifi } from "lucide-react";',
      'import { SiWechat, SiAlipay } from "@icons-pack/react-simple-icons";',
    ]);

    // Center placement: all 7 icons emit icon={<Name color="..." />} (no strokeWidth) and only their package import
    const placementRg = screen.getByRole("radiogroup", { name: EN["demo.data.qrCodeBadgePlacement"] });
    fireEvent.click(within(placementRg).getByRole("radio", { name: EN["demo.data.qrCodePlaceCenter"] }));
    for (const key of ["wechat", "alipay", "wifi", "coffee", "link", "heart", "star"] as const) {
      const spec = QR_DEMO_ICONS[key];
      fireEvent.click(screen.getByRole("button", { name: EN[spec.labelKey] }));
      expect(codeText()).toContain(`icon={<${spec.componentName} color="var(--accent)" />}`);
      expect(codeText()).not.toContain("cornerIcon");
      expect(codeText()).not.toContain("strokeWidth");
      expect(codeText()).not.toContain(`icon="${key}"`);
      expect(importLines()).toEqual([QR_IMPORT, `import { ${spec.componentName} } from "${spec.importFrom}";`]);
      // Stage actually renders an icon inside center badge group
      expect(stageEl().querySelector('svg g[color="var(--accent)"] svg')).not.toBeNull();
    }

    // Corners placement: iconColor switches to paper and stroke icons get strokeWidth={3} matching toQrProps
    fireEvent.click(within(placementRg).getByRole("radio", { name: EN["demo.data.qrCodePlaceCorners"] }));
    expect(codeText()).toContain('cornerIcon={<Star color="var(--paper)" strokeWidth={3} />}');
    expect(codeText()).not.toMatch(/^\s*icon=/m);
    expect(importLines()).toEqual([QR_IMPORT, 'import { Star } from "lucide-react";']);

    fireEvent.click(screen.getByRole("button", { name: EN["demo.data.qrCodeIconWechat"] }));
    expect(codeText()).toContain('cornerIcon={<SiWechat color="var(--paper)" />}');
    expect(codeText()).not.toContain("strokeWidth");
    expect(importLines()).toEqual([QR_IMPORT, 'import { SiWechat } from "@icons-pack/react-simple-icons";']);

    fireEvent.click(screen.getByRole("button", { name: EN["demo.data.qrCodeIconAlipay"] }));
    expect(codeText()).toContain('cornerIcon={<SiAlipay color="var(--paper)" />}');
    expect(importLines()).toEqual([QR_IMPORT, 'import { SiAlipay } from "@icons-pack/react-simple-icons";']);

    fireEvent.click(screen.getByRole("button", { name: EN["demo.data.qrCodeIconWifi"] }));
    expect(codeText()).toContain('cornerIcon={<Wifi color="var(--paper)" strokeWidth={3} />}');
    expect(importLines()).toEqual([QR_IMPORT, 'import { Wifi } from "lucide-react";']);

    // Pure mapper matches icon/cornerIcon elements and props
    const cornersProps = toQrProps({
      ...QR_DEFAULTS,
      placement: "corners",
      iconKey: "wifi",
      iconColor: "var(--paper)",
    });
    expect(cornersProps.cornerIcon).toBeTruthy();
    expect(cornersProps.icon).toBeUndefined();
    const noneProps = toQrProps({ ...QR_DEFAULTS, placement: "none" });
    expect(noneProps.cornerIcon).toBeUndefined();
    expect(noneProps.icon).toBeUndefined();

    // Placement none hides icon chips and iconColor picker and needs zero icon imports
    fireEvent.click(within(placementRg).getByRole("radio", { name: EN["demo.data.qrCodePlaceNone"] }));
    expect(screen.queryByRole("group", { name: EN["demo.data.qrCodeIconLabel"] })).toBeNull();
    expect(screen.queryByRole("button", { name: EN["demo.data.qrCodeIconColorLabel"] })).toBeNull();
    expect(codeText()).not.toMatch(/^\s*(icon|cornerIcon)=/m);
    expect(importLines()).toEqual([QR_IMPORT]);
  });

  it("supports spatial corners, canonical order, presets and enforces 1–3 selected corners (never 0)", () => {
    renderDemo();
    fireEvent.click(screen.getByRole("button", { name: "Star" }));
    fireEvent.click(
      within(screen.getByRole("radiogroup", { name: EN["demo.data.qrCodeBadgePlacement"] })).getByRole("radio", {
        name: EN["demo.data.qrCodePlaceCorners"],
      }),
    );
    const cg = customGroup(EN["demo.data.qrCodeCornerWhereLabel"]);
    const tl = () => within(cg).getByRole("button", { name: EN["demo.data.qrCodeCornerTL"] }) as HTMLButtonElement;
    const bl = () => within(cg).getByRole("button", { name: EN["demo.data.qrCodeCornerBL"] }) as HTMLButtonElement;
    const tr = () => within(cg).getByRole("button", { name: EN["demo.data.qrCodeCornerTR"] }) as HTMLButtonElement;
    expect(cg.textContent).toContain("3/3");
    expect(codeText()).not.toContain("cornerPositions");
    expect(tl().disabled).toBe(false);
    expect(bl().disabled).toBe(false);

    fireEvent.click(within(cg).getByRole("button", { name: EN["demo.data.qrCodeCornerPresetTopPair"] }));
    expect(cg.textContent).toContain("2/3");
    expect(codeText()).toContain('cornerPositions={["topLeft", "topRight"]}');
    expect(tl().disabled).toBe(false);
    expect(
      toQrProps({ ...QR_DEFAULTS, placement: "corners", cornerSelection: ["topLeft", "topRight"] }).cornerPositions,
    ).toEqual(["topLeft", "topRight"]);

    // 1/3 active corner cannot be deselected via UI: tile disabled and click is a no-op
    fireEvent.click(within(cg).getByRole("button", { name: EN["demo.data.qrCodeCornerPresetOne"] }));
    expect(cg.textContent).toContain("1/3");
    expect(codeText()).toContain('cornerPositions={["topLeft"]}');
    expect(tl().disabled).toBe(true);
    expect(tl().getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(tl());
    expect(cg.textContent).toContain("1/3");
    expect(tl().getAttribute("aria-pressed")).toBe("true");
    expect(codeText()).toContain("cornerIcon");
    expect(codeText()).toContain('cornerPositions={["topLeft"]}');

    // Canonical QRCODE_CORNER_POSITIONS ordering even when adding bottomLeft after topLeft; deselect guard moves to last one
    fireEvent.click(bl());
    expect(cg.textContent).toContain("2/3");
    expect(codeText()).toContain('cornerPositions={["topLeft", "bottomLeft"]}');
    expect(tl().disabled).toBe(false);
    fireEvent.click(tl());
    expect(cg.textContent).toContain("1/3");
    expect(bl().disabled).toBe(true);
    expect(codeText()).toContain('cornerPositions={["bottomLeft"]}');

    // Add TR back after BL -> canonical [topLeft, topRight, bottomLeft] order (TR before BL), then deselect BL -> single TR protected
    fireEvent.click(tr());
    expect(codeText()).toContain('cornerPositions={["topRight", "bottomLeft"]}');
    fireEvent.click(bl());
    expect(cg.textContent).toContain("1/3");
    expect(tr().disabled).toBe(true);

    // All three preset restores 3/3, enables tiles and omits cornerPositions again
    fireEvent.click(within(cg).getByRole("button", { name: EN["demo.data.qrCodeCornerPresetAll"] }));
    expect(cg.textContent).toContain("3/3");
    expect(codeText()).toContain("cornerIcon");
    expect(codeText()).not.toContain("cornerPositions");
    expect(tl().disabled).toBe(false);
    expect(bl().disabled).toBe(false);
    expect(tr().disabled).toBe(false);
  });

  it("aligns iconBadgeBg inheritance with bg on Stage and snippet and keeps explicit overrides independent", () => {
    expect(QR_DEFAULTS.iconBadgeBg).toBeUndefined();
    expect("iconBadgeBg" in toQrProps(QR_DEFAULTS)).toBe(false);

    renderDemo();
    expect(screen.getByText(EN["demo.data.qrCodeBadgeBgHint"])).toBeTruthy();
    expect(codeText()).not.toContain("iconBadgeBg");
    expect(inheritButtonFor(EN["demo.data.qrCodeBadgeBgLabel"]).disabled).toBe(true);

    // Inherited badge ground follows bg on both Stage badge fill and snippet (iconBadgeBg omitted -> component uses bg)
    pickColorSwatch(EN["demo.data.qrCodeBgLabel"], "--surface");
    expect(stageBadgeFill()).toBe("var(--surface)");
    expect(codeText()).toContain('bg="var(--surface)"');
    expect(codeText()).not.toContain("iconBadgeBg");

    // Explicit badge color stays independent when bg changes later
    pickColorSwatch(EN["demo.data.qrCodeBadgeBgLabel"], "--accent-soft");
    expect(stageBadgeFill()).toBe("var(--accent-soft)");
    expect(codeText()).toContain('iconBadgeBg="var(--accent-soft)"');
    expect(inheritButtonFor(EN["demo.data.qrCodeBadgeBgLabel"]).disabled).toBe(false);
    expect(toQrProps({ ...QR_DEFAULTS, iconBadgeBg: "var(--accent-soft)" }).iconBadgeBg).toBe("var(--accent-soft)");

    pickColorSwatch(EN["demo.data.qrCodeBgLabel"], "--bg");
    expect(stageBadgeFill()).toBe("var(--accent-soft)");
    expect(codeText()).toContain('bg="var(--bg)"');
    expect(codeText()).toContain('iconBadgeBg="var(--accent-soft)"');

    // Inherit button returns to following bg on Stage and snippet
    fireEvent.click(inheritButtonFor(EN["demo.data.qrCodeBadgeBgLabel"]));
    expect(stageBadgeFill()).toBe("var(--bg)");
    expect(codeText()).not.toContain("iconBadgeBg");
    expect(inheritButtonFor(EN["demo.data.qrCodeBadgeBgLabel"]).disabled).toBe(true);

    // iconShape default roundedSquare is emitted; Circle is omitted (component default circle)
    fireEvent.click(
      within(screen.getByRole("radiogroup", { name: EN["demo.data.qrCodeShapeLabel"] })).getByRole("radio", {
        name: EN["demo.data.qrCodeShapeCircle"],
      }),
    );
    expect(codeText()).not.toContain("iconShape=");
    expect(stageEl().querySelector('svg g[color="var(--accent)"] > circle')).not.toBeNull();
  });

  it("preserves token ColorPicker swatch sets and reports actual rendered version while snippet keeps forced version", () => {
    renderDemo();
    const swatchLists: Array<[string, string[]]> = [
      [EN["demo.data.qrCodeInkLabel"], ["--ink", "--accent", "--accent-hover", "--ok", "--danger", "--ink-2"]],
      [EN["demo.data.qrCodeEyeColorLabel"], ["--ink", "--accent", "--accent-hover", "--ok", "--danger", "--ink-2"]],
      [
        EN["demo.data.qrCodeAlignColorLabel"],
        ["--ink", "--accent", "--ok", "--chart-iris", "--chart-plum", "--danger", "--ink-2"],
      ],
      [EN["demo.data.qrCodeBgLabel"], ["--paper", "--surface", "--bg", "--accent-soft", "--surface-2"]],
      [EN["demo.data.qrCodeBadgeBgLabel"], ["--paper", "--surface", "--bg", "--accent-soft", "--surface-2"]],
      [
        EN["demo.data.qrCodeIconColorLabel"],
        ["--accent", "--accent-strong", "--accent-contrast", "--ink", "--paper", "--ok", "--danger"],
      ],
    ];
    for (const [label, expected] of swatchLists) {
      fireEvent.click(screen.getByRole("button", { name: label }));
      const panels = [...document.querySelectorAll('[role="dialog"]')].filter(
        (el) => el.getAttribute("aria-label") === label && !el.closest("[inert]"),
      );
      const panel = panels.at(-1) as HTMLElement;
      const names = within(panel)
        .getAllByRole("radio")
        .map((r) => r.getAttribute("aria-label"));
      expect(names).toEqual(expected);
    }

    selectOption(EN["demo.data.qrCodeMarginLabel"], "5");
    expect(codeText()).toContain("margin={5}");
    expect(footerStatusText()).toBe(`ECC H · QZ 6 · V${stageRenderedVersion(5)}`);
    expect(inspectQrEncoding({ ...QR_DEFAULTS, margin: "5" }).actualVersion).toBe(stageRenderedVersion(5));

    // Forced V1 overflows default URL at H -> QRCode falls back to larger auto version:
    // footer reports ACTUAL version from matrix while snippet preserves requested version={1}
    selectOption(EN["demo.data.qrCodeVersionLabel"], "1 (21×21)");
    expect(codeText()).toContain("version={1}");
    const fallbackV = stageRenderedVersion(5);
    expect(fallbackV).toBeGreaterThan(1);
    expect(footerStatusText()).toBe(`ECC H · QZ 6 · V${fallbackV}`);
    expect(footerStatusText()).not.toMatch(/· V1$/);
    const inspection = inspectQrEncoding({ ...QR_DEFAULTS, version: "1", margin: "5" });
    expect(inspection.valid).toBe(true);
    expect(inspection.requestedVersion).toBe(1);
    expect(inspection.actualVersion).toBe(fallbackV);
    expect(document.querySelector('[data-workbench-stage-error="validation"]')).toBeNull();

    // Forced version that DOES fit keeps that exact version on Stage and status
    const fitsModel: QRModel = { ...QR_DEFAULTS, textValue: "A", version: "10", margin: "5" };
    expect(inspectQrEncoding(fitsModel).actualVersion).toBe(10);
    expect(inspectQrEncoding(fitsModel).requestedVersion).toBe(10);

    // ECC L switch uses same fallback logic and reports actual version matching viewBox
    selectOption(EN["demo.data.qrCodeEccLabel"], "L (7%)");
    expect(codeText()).toContain('ecc="L"');
    expect(codeText()).toContain("version={1}");
    const vL = stageRenderedVersion(5);
    expect(footerStatusText()).toBe(`ECC L · QZ 6 · V${vL}`);
    expect(inspectQrEncoding({ ...QR_DEFAULTS, version: "1", margin: "5", ecc: "L" }).actualVersion).toBe(vL);

    // ECC back to auto: snippet omits ecc, keeps requested version={1}, footer still actual version
    selectOption(EN["demo.data.qrCodeEccLabel"], EN["demo.data.qrCodeAuto"]);
    expect(codeText()).not.toContain("ecc=");
    expect(codeText()).toContain("version={1}");
    const vAuto = stageRenderedVersion(5);
    expect(footerStatusText()).toBe(`ECC H · QZ 6 · V${vAuto}`);
    expect(inspectQrEncoding({ ...QR_DEFAULTS, version: "1", margin: "5", ecc: "auto" }).actualVersion).toBe(vAuto);
  });
});

describe("Presets, invalid/over-capacity containment, reset and local-only secrets", () => {
  it("provides 5 deterministic presets derived from gallery looks + Wi-Fi Join, always over defaults", () => {
    renderDemo();
    // Dirty SAE key on personal WPA, switch to enterprise, then apply Wi-Fi Join preset:
    // preset merges over defaults so non-preset keys (saePkPublicKey, placement, ecc overrides) reset to defaults.
    setMode("wifi");
    setEncryption("WPA3-Personal only");
    fireEvent.change(textByLabel("demo.data.qrCodeWifiSaePkKey"), { target: { value: "LEFT_OVER_KEY" } });
    expect(payloadText()).toContain("K:LEFT_OVER_KEY");
    setEncryption("WPA3-Enterprise");
    selectOption(EN["demo.data.qrCodeEccLabel"], "Q (25%)");

    fireEvent.click(presetRadio(EN["demo.data.qrCodeModeWifi"]));
    expect(modeRadio(EN["demo.data.qrCodeModeWifi"]).getAttribute("aria-checked")).toBe("true");
    expect(presetRadio(EN["demo.data.qrCodeModeWifi"]).getAttribute("aria-checked")).toBe("true");
    expect(textByLabel("demo.data.qrCodeWifiSaePkKey").value).toBe("");
    expect(textByLabel("demo.data.qrCodeWifiSsid").value).toBe("ZJDesign");
    expect(payloadText()).toBe("WIFI:T:WPA;S:ZJDesign;P:ZJDesign;;");
    expect(codeText()).not.toContain('ecc="');
    expect(footerStatusText()).toBe(`ECC M · QZ 4 · V${stageRenderedVersion(3)}`);

    // Four gallery-look presets produce matching snippet style props and reset dirty margin to default
    const expectations: Array<{
      label: string;
      dot: string | null;
      eye: string | null;
      separate: boolean;
      icon: "center" | "none";
    }> = [
      { label: EN["demo.data.qrCodeSpecimenTokenTitle"], dot: null, eye: null, separate: false, icon: "none" },
      {
        label: EN["demo.data.qrCodeSpecimenAmberTitle"],
        dot: "rounded",
        eye: "rounded",
        separate: false,
        icon: "none",
      },
      { label: EN["demo.data.qrCodeSpecimenDotTitle"], dot: "circle", eye: "circle", separate: true, icon: "none" },
      {
        label: EN["demo.data.qrCodeSpecimenBadgeTitle"],
        dot: "rounded",
        eye: "rounded",
        separate: false,
        icon: "center",
      },
    ];
    for (const e of expectations) {
      selectOption(EN["demo.data.qrCodeMarginLabel"], "5");
      fireEvent.click(presetRadio(e.label));
      expect(presetRadio(e.label).getAttribute("aria-checked")).toBe("true");
      expect(codeText()).not.toContain("margin=");
      if (e.dot) expect(codeText()).toContain(`dotStyle="${e.dot}"`);
      else expect(codeText()).not.toContain('dotStyle="');
      if (e.eye) expect(codeText()).toContain(`eyeStyle="${e.eye}"`);
      else expect(codeText()).not.toContain('eyeStyle="');
      if (e.separate) expect(codeText()).toContain("dotFusion={false}");
      else expect(codeText()).not.toContain("dotFusion");
      if (e.icon === "center") expect(codeText()).toContain("icon={<Link2");
      else expect(codeText()).not.toContain("icon={<");
    }
  });

  it("contains over-capacity errors inline without data-specimen-error, keeps local payload/code visible and recovers", () => {
    const { container } = renderDemo();
    const huge = "a".repeat(3200); // exceeds both H and L max capacities
    fireEvent.change(textByLabel("demo.data.qrCodeTextLabel"), { target: { value: huge } });

    expect(stageEl().querySelectorAll('svg[role="img"]')).toHaveLength(0);
    const box = container.querySelector('[data-workbench-stage-error="validation"]');
    expect(box?.textContent).toContain(EN["demo.data.qrCodeInvalid"]);
    expect(document.querySelector("[data-specimen-error]")).toBeNull();
    expect(downloadButtons().png.disabled).toBe(true);
    expect(downloadButtons().svg.disabled).toBe(true);
    expect(payloadText()).toBe(huge);
    expect(payloadCopyButton().disabled).toBe(true);
    expect(codeCopyButton().disabled).toBe(false);
    expect(codeText()).toContain("a".repeat(40));
    expect(inspectQrEncoding({ ...QR_DEFAULTS, textValue: huge }).valid).toBe(false);
    expect(inspectQrEncoding({ ...QR_DEFAULTS, textValue: huge, version: "1" }).valid).toBe(false);
    expect(window.location.hash).toBe(""); // no URL serialization at all

    // Recover by local Reset
    fireEvent.click(screen.getByRole("button", { name: EN["workbench.reset"] }));
    expect(stageEl().querySelectorAll('svg[role="img"]')).toHaveLength(1);
    expect(payloadText()).toBe("https://www.zhijie.online");
    expect(payloadCopyButton().disabled).toBe(false);
    expect(downloadButtons().png.disabled).toBe(false);

    // Recover via preset too after another overflow
    fireEvent.change(textByLabel("demo.data.qrCodeTextLabel"), { target: { value: huge } });
    expect(downloadButtons().svg.disabled).toBe(true);
    expect(payloadCopyButton().disabled).toBe(true);
    fireEvent.click(presetRadio(EN["demo.data.qrCodeSpecimenDotTitle"]));
    expect(stageEl().querySelectorAll('svg[role="img"]')).toHaveLength(1);
    expect(downloadButtons().svg.disabled).toBe(false);
    expect(payloadCopyButton().disabled).toBe(false);
  });

  it("keeps adversarial invalid/over-capacity models inline on App route without route errors and recovers", async () => {
    window.location.hash = "#/data/qr-code";
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    render(
      <I18nProvider>
        <App />
      </I18nProvider>,
    );
    await screen.findByRole("heading", { level: 1, name: "QRCode" }, { timeout: 4000 });
    await waitFor(() => expect(stageEl().querySelector('svg[role="img"]')).not.toBeNull());

    // Over-capacity text overflows even auto version -> inline error, payload copy disabled, no route error boundary
    const huge = "z".repeat(4000);
    fireEvent.change(textByLabel("demo.data.qrCodeTextLabel"), { target: { value: huge } });
    expect(document.querySelector('[data-workbench-stage-error="validation"]')).not.toBeNull();
    expect(document.querySelector("[data-specimen-error]")).toBeNull();
    expect(payloadCopyButton().disabled).toBe(true);
    expect(payloadText()).toBe(huge);
    expect(downloadButtons().png.disabled).toBe(true);

    // Over-capacity Wi-Fi SSID also contained inline and recovers by switching back to text
    fireEvent.change(textByLabel("demo.data.qrCodeTextLabel"), { target: { value: "https://www.zhijie.online" } });
    expect(payloadCopyButton().disabled).toBe(false);
    setMode("wifi");
    fireEvent.change(textByLabel("demo.data.qrCodeWifiSsid"), { target: { value: "网".repeat(3000) } });
    expect(document.querySelector('[data-workbench-stage-error="validation"]')).not.toBeNull();
    expect(document.querySelector("[data-specimen-error]")).toBeNull();
    expect(payloadCopyButton().disabled).toBe(true);

    // Recover via global App reset and verify forced-version fallback renders real larger matrix on Stage
    fireEvent.click(screen.getByRole("button", { name: EN["ui.resetDemo"] }));
    await waitFor(() => expect(stageEl().querySelector('svg[role="img"]')).not.toBeNull());
    selectOption(EN["demo.data.qrCodeVersionLabel"], "1 (21×21)");
    expect(stageRenderedVersion(3)).toBeGreaterThan(1);
    expect(footerStatusText()).toBe(`ECC H · QZ 4 · V${stageRenderedVersion(3)}`);
    expect(payloadCopyButton().disabled).toBe(false);
    expect(document.querySelector("[data-specimen-error]")).toBeNull();
    expect(errorSpy).not.toHaveBeenCalled();
  });

  it("never writes Wi-Fi secrets to URL and supports global App demoNonce reset (including ephemeral showPassword)", async () => {
    window.location.hash = "#/data/qr-code";
    const replaceSpy = vi.spyOn(window.history, "replaceState");
    const pushSpy = vi.spyOn(window.history, "pushState");
    render(
      <I18nProvider>
        <App />
      </I18nProvider>,
    );
    await screen.findByRole("heading", { level: 1, name: "QRCode" }, { timeout: 4000 });
    await waitFor(() => expect(stageEl().querySelector('svg[role="img"]')).not.toBeNull());

    const hashBefore = window.location.hash;
    replaceSpy.mockClear();
    pushSpy.mockClear();

    fireEvent.click(modeRadio(EN["demo.data.qrCodeModeWifi"]));
    fireEvent.change(passwordInput(), { target: { value: "TOP_SECRET_PW_123" } });
    fireEvent.click(screen.getByRole("button", { name: EN["demo.data.qrCodeWifiHidePassword"] }));
    expect(passwordInput().type).toBe("password");

    expect(payloadText()).toContain("TOP_SECRET_PW_123"); // current explicit local payload visible & unchanged
    expect(codeText()).toContain("TOP_SECRET_PW_123"); // current explicit local code visible & unchanged
    expect(window.location.hash).toBe(hashBefore);
    expect(hashBefore).not.toContain("TOP_SECRET");
    expect(decodeURIComponent(window.location.hash)).toBe("#/data/qr-code");
    expect(replaceSpy).not.toHaveBeenCalled();
    expect(pushSpy).not.toHaveBeenCalled();

    // Local Reset resets model (mode returns to text, password default) while ephemeral showPassword stays false
    fireEvent.click(screen.getByRole("button", { name: EN["workbench.reset"] }));
    expect(modeRadio(EN["demo.data.qrCodeModeText"]).getAttribute("aria-checked")).toBe("true");
    setMode("wifi");
    expect(passwordInput().value).toBe("ZJDesign");
    expect(passwordInput().type).toBe("password");

    // Global App bench Reset remounts demo (mode wifi -> text transition observed) -> showPassword resets true
    fireEvent.click(screen.getByRole("button", { name: EN["ui.resetDemo"] }));
    await waitFor(() => expect(modeRadio(EN["demo.data.qrCodeModeText"]).getAttribute("aria-checked")).toBe("true"));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 20));
    });
    setMode("wifi");
    expect(passwordInput().type).toBe("text");
    expect(passwordInput().value).toBe("ZJDesign");
  });
});

describe("QR live Stage export (1024x1024, single namespace, URL cleanup)", () => {
  it("exports Stage SVG at 1024x1024 with single root xmlns and computed fills, and revokes download URL after delay", async () => {
    const createdBlobs: Blob[] = [];
    const clicked: HTMLAnchorElement[] = [];
    const timers: Array<{ ms?: number; cb: () => void }> = [];
    vi.spyOn(URL, "createObjectURL").mockImplementation((o) => {
      createdBlobs.push(o as Blob);
      return "blob:qr-svg-dl";
    });
    const revokeSpy = vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {});
    vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(function (this: HTMLAnchorElement) {
      clicked.push(this);
    });
    vi.spyOn(window, "setTimeout").mockImplementation((cb: TimerHandler, ms?: number) => {
      if (typeof cb === "function") timers.push({ ms, cb: () => cb() });
      return 1 as unknown as ReturnType<typeof setTimeout>;
    });

    renderDemo();
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: EN["demo.data.qrCodeDownloadSvg"] }));
    });
    expect(clicked).toHaveLength(1);
    expect(clicked[0]?.download).toBe("zj-qrcode.svg");
    const markup = await createdBlobs[0]!.text();
    const rootOpenTag = markup.slice(0, markup.indexOf(">") + 1);
    expect((rootOpenTag.match(/xmlns=/g) ?? []).length).toBe(1);
    const parsed = new DOMParser().parseFromString(markup, "image/svg+xml");
    expect(parsed.documentElement.tagName.toLowerCase()).toBe("svg");
    expect(parsed.documentElement.getAttribute("width")).toBe("1024");
    expect(parsed.documentElement.getAttribute("height")).toBe("1024");
    expect(parsed.documentElement.getAttribute("xmlns")).toBe("http://www.w3.org/2000/svg");
    expect(parsed.documentElement.hasAttribute("class")).toBe(false);
    const paths = parsed.querySelectorAll("path");
    expect(paths.length).toBeGreaterThan(0);
    for (const p of Array.from(paths).slice(0, 5)) expect(p.getAttribute("fill")).toBeTruthy();
    expect(revokeSpy).not.toHaveBeenCalled();
    const cleanupTimer = timers.find((t) => t.ms === 1500);
    expect(cleanupTimer).toBeTruthy();
    cleanupTimer!.cb();
    expect(revokeSpy).toHaveBeenCalledWith("blob:qr-svg-dl");
  });

  it("exports PNG at exactly 1024x1024 with temporary raster URL cleanup and disabled state when invalid", async () => {
    const createSpy = vi
      .spyOn(URL, "createObjectURL")
      .mockReturnValueOnce("blob:qr-raster-tmp")
      .mockReturnValueOnce("blob:qr-png-dl");
    const revokeSpy = vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {});
    const drawSpy = vi.fn();
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
      drawImage: drawSpy,
    } as unknown as CanvasRenderingContext2D);
    vi.spyOn(HTMLCanvasElement.prototype, "toBlob").mockImplementation((cb) =>
      cb(new Blob(["png"], { type: "image/png" })),
    );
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
      fireEvent.click(screen.getByRole("button", { name: EN["demo.data.qrCodeDownloadPng"] }));
    });
    expect(drawSpy).toHaveBeenCalledTimes(1);
    expect(drawSpy.mock.calls[0]?.[3]).toBe(1024);
    expect(drawSpy.mock.calls[0]?.[4]).toBe(1024);
    expect(revokeSpy).toHaveBeenCalledWith("blob:qr-raster-tmp");
    expect(clicked.some((a) => a.download === "zj-qrcode.png" && a.getAttribute("href") === "blob:qr-png-dl")).toBe(
      true,
    );
    expect(createSpy).toHaveBeenCalledTimes(2);
  });
});
