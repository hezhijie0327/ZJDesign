import { readFileSync } from "node:fs";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { BarcodeDemo } from "../playground/src/demos/barcode.tsx";
import { QRCodeDemo } from "../playground/src/demos/qr-code.tsx";
import { EN } from "../playground/src/lib/i18n/en.ts";
import { I18nProvider } from "../playground/src/lib/i18n.tsx";
import { createFields } from "../playground/src/workbench/controls.tsx";
import { Workbench } from "../playground/src/workbench/Workbench.tsx";
import { MotionProvider } from "../src/elements/MotionProvider/MotionProvider.tsx";

interface StickyModel {
  text: string;
}

const f = createFields<StickyModel>();

function renderWithProviders(node: React.ReactElement) {
  return render(
    <I18nProvider>
      <MotionProvider enabled>{node}</MotionProvider>
    </I18nProvider>,
  );
}

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem("zj-design-lang", "en");
  window.location.hash = "";
});

afterEach(() => {
  cleanup();
  window.location.hash = "";
});

describe("Workbench sticky Stage containment classes and structure", () => {
  it("stretches only the left grid column at xl while keeping base grid single-column and non-sticky classes xl-only", () => {
    const { container } = renderWithProviders(
      <Workbench<StickyModel, { text: string }>
        code={({ props }) => `<Demo text="${props.text}" />`}
        defaults={{ text: "hi" }}
        fields={[f.text("text", { label: "Text", group: "G" })]}
        renderStage={({ props }) => <span data-sticky-probe="">{props.text}</span>}
        toProps={(m) => ({ text: m.text })}
      />,
    );
    const grid = container.querySelector("[data-workbench-grid]") as HTMLElement;
    const leftCol = grid.children[0] as HTMLElement;
    // Durable assertion: fails if xl:self-stretch is removed from Workbench left grid item
    expect(leftCol.classList.contains("xl:self-stretch")).toBe(true);
    expect(leftCol.classList.contains("self-stretch")).toBe(false);
    expect(leftCol.classList.contains("sticky")).toBe(false);

    // Without wrapStage, sticky wrapper is direct child of stretched left grid item
    const stickyWrap = leftCol.firstElementChild as HTMLElement;
    expect(stickyWrap.classList.contains("xl:sticky")).toBe(true);
    expect(stickyWrap.classList.contains("sticky")).toBe(false);
    expect(stickyWrap.classList.contains("xl:top-32")).toBe(true);
    expect(stickyWrap.contains(container.querySelector("[data-sticky-probe]"))).toBe(true);

    // Stacking regression: sticky z-auto shares stack level 0 with later-in-DOM gallery
    // stacking contexts (disabled opacity-50 buttons, hover/active translate/scale), which
    // then paint over the opaque Stage card. Scope z-10 to xl only (below App bench z-30).
    expect(stickyWrap.classList.contains("xl:z-10")).toBe(true);
    expect(stickyWrap.classList.contains("z-10")).toBe(false);
    const stageCard = stickyWrap.firstElementChild as HTMLElement;
    expect(stageCard.classList.contains("bg-paper")).toBe(true);
    expect(stageCard.classList.contains("paper-optics")).toBe(true);
  });

  it("keeps xl sticky Stage z-index strictly below the App bench lg:z-30 ceiling", () => {
    const appSrc = readFileSync("playground/src/App.tsx", "utf8");
    const benchMatch = appSrc.match(/lg:sticky lg:top-14 lg:z-(\d+)/);
    expect(benchMatch, "App bench keeps its lg:sticky lg:top-14 lg:z-* strip").not.toBeNull();
    const benchZ = Number(benchMatch![1]);

    const { container } = renderWithProviders(
      <Workbench<StickyModel, { text: string }>
        code={({ props }) => `<Demo text="${props.text}" />`}
        defaults={{ text: "hi" }}
        fields={[f.text("text", { label: "Text", group: "G" })]}
        gallery={<span data-gallery-probe="">gallery</span>}
        renderStage={({ props }) => <span data-sticky-probe="">{props.text}</span>}
        toProps={(m) => ({ text: m.text })}
      />,
    );
    const stickyWrap = container.querySelector(".xl\\:sticky") as HTMLElement;
    const zMatch = stickyWrap.className.match(/(?:^|\s)xl:z-(\d+)(?:\s|$)/);
    expect(zMatch, "sticky wrapper declares xl:z-<n>").not.toBeNull();
    const stageZ = Number(zMatch![1]);
    expect(stageZ).toBeGreaterThan(0);
    expect(stageZ).toBeLessThan(benchZ);
    expect(stickyWrap.nextElementSibling?.getAttribute("data-workbench-gallery")).toBe("");
  });

  for (const [name, Comp, expectedCode] of [
    ["QRCode", QRCodeDemo, "QRCode.tsx"],
    ["Barcode", BarcodeDemo, "Barcode.tsx"],
  ] as const) {
    it(`${name}: wrapStage Lightbox wrapper has h-full containing block spanning Stage + gallery, Stage sticky inside it`, () => {
      const { container } = renderWithProviders(<Comp />);
      const grid = container.querySelector("[data-workbench-grid]") as HTMLElement;
      const leftCol = grid.children[0] as HTMLElement;
      expect(leftCol.classList.contains("xl:self-stretch"), `${name} left column xl:self-stretch`).toBe(true);
      expect(leftCol.classList.contains("self-stretch")).toBe(false);

      const stickyWrap = Array.from(leftCol.querySelectorAll<HTMLElement>("*")).find((el) =>
        el.classList.contains("xl:sticky"),
      );
      expect(stickyWrap, `${name} sticky wrapper exists`).toBeTruthy();
      expect(stickyWrap!.classList.contains("sticky")).toBe(false);
      expect(stickyWrap!.classList.contains("xl:top-32")).toBe(true);

      // LightboxRoot wrapper between left grid item and sticky wrapper must have h-full so sticky
      // containing block is the full-height wrapper (not constrained to a short inner block).
      const wrapRoot = stickyWrap!.parentElement as HTMLElement;
      expect(wrapRoot).not.toBe(leftCol);
      expect(wrapRoot.parentElement).toBe(leftCol);
      expect(wrapRoot.classList.contains("h-full"), `${name} wrapStage wrapper h-full`).toBe(true);
      expect(wrapRoot.contains(container.querySelector("[data-workbench-gallery]"))).toBe(true);
      expect(wrapRoot.closest("[data-workbench-chrome]")).toBeNull();

      // Stage specimen is inside sticky wrapper; code preview is outside chrome Stage
      expect(stickyWrap!.querySelector("[data-workbench-stage]")?.querySelector('svg[role="img"]')).not.toBeNull();
      expect(screen.getByText(expectedCode).closest("[data-workbench-chrome]")).toBeTruthy();
    });

    it(`${name}: Lightbox delegation and item order survive the h-full wrapper (1/5 Stage, 2/5 first gallery item)`, () => {
      const { container } = renderWithProviders(<Comp />);
      expect(container.querySelectorAll("[data-zjs-figure]")).toHaveLength(5);
      fireEvent.click(stageFigureSvg(container, "[data-workbench-stage]"));
      expect(document.querySelector("dialog[open]")).not.toBeNull();
      expect(screen.getByText("1 / 5")).toBeTruthy();
      cleanup();

      renderWithProviders(<Comp />);
      fireEvent.click(document.querySelectorAll("[data-workbench-gallery] [data-zjs-figure] svg")[0] as SVGSVGElement);
      expect(document.querySelector("dialog[open]")).not.toBeNull();
      expect(screen.getByText("2 / 5")).toBeTruthy();
    });
  }

  it("QR tallest Enterprise Wi-Fi + corners form keeps all 5 groups and live Stage QR mounted inside sticky wrapper", () => {
    const { container } = renderWithProviders(<QRCodeDemo />);
    fireEvent.click(
      within(screen.getByRole("radiogroup", { name: EN["demo.data.qrCodeModeLabel"] })).getByRole("radio", {
        name: EN["demo.data.qrCodeModeWifi"],
      }),
    );
    fireEvent.click(screen.getByRole("combobox", { name: EN["demo.data.qrCodeWifiEncryption"] }));
    const opt = screen.getAllByRole("option", { name: "WPA2/WPA3-Enterprise" }).find((el) => !el.closest("[inert]"))!;
    fireEvent.click(opt);
    fireEvent.click(
      within(screen.getByRole("radiogroup", { name: EN["demo.data.qrCodeBadgePlacement"] })).getByRole("radio", {
        name: EN["demo.data.qrCodePlaceCorners"],
      }),
    );

    const grid = container.querySelector("[data-workbench-grid]") as HTMLElement;
    const inspectorCol = grid.children[1] as HTMLElement;
    const groupList = inspectorCol.querySelector(".divide-y.divide-line") as HTMLElement;
    expect(groupList.children).toHaveLength(5);
    const stickyWrap = Array.from(grid.children[0]!.querySelectorAll<HTMLElement>("*")).find((el) =>
      el.classList.contains("xl:sticky"),
    )!;
    expect(stickyWrap.parentElement!.classList.contains("h-full")).toBe(true);
    expect(stickyWrap.querySelector("[data-workbench-stage] svg[role='img']")).not.toBeNull();
    // Inspector retains its interactive controls alongside groups 04 and 05
    expect(within(inspectorCol).getAllByRole("button").length).toBeGreaterThan(10);
  });

  it("never renders header/footer/figure or role=toolbar in Workbench chrome (markers unchanged)", () => {
    const { container } = renderWithProviders(<QRCodeDemo />);
    const chromeRoots = container.querySelectorAll("[data-workbench-chrome]");
    for (const root of Array.from(chromeRoots)) {
      expect(root.querySelector("header, footer, figure")).toBeNull();
    }
    expect(screen.queryAllByRole("toolbar")).toHaveLength(0);
  });
});

function stageFigureSvg(container: HTMLElement, scope: string): SVGSVGElement {
  return container.querySelector(`${scope} [data-zjs-figure] svg`) as SVGSVGElement;
}
