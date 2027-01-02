import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { App } from "../playground/src/App.tsx";
import { FragmentsLabDemo } from "../playground/src/demos/fragments-lab.tsx";
import { AwesomeDemo } from "../playground/src/demos/misc2.tsx";
import { MaterialsDemo } from "../playground/src/demos/paper.tsx";
import { PhiDemo } from "../playground/src/demos/tokens.tsx";
import { EN } from "../playground/src/lib/i18n/en.ts";
import { I18nProvider } from "../playground/src/lib/i18n.tsx";
import { SidebarNav } from "../playground/src/SidebarNav.tsx";

function renderDemo(node: React.ReactElement) {
  return render(<I18nProvider>{node}</I18nProvider>);
}

describe("Playground specimen repairs", () => {
  beforeEach(() => {
    localStorage.clear();
    localStorage.setItem("zj-design-lang", "en");
    localStorage.setItem("zj-theme", "light");
    window.location.hash = "";
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    window.location.hash = "";
  });

  it("PhiDemo normalizes rem to px before adjacent ratios and bypasses reduced-motion duration flattening", () => {
    const typeTokens: Record<string, string> = {
      micro: "10px",
      chip: "11px",
      xs: "12px",
      control: "13px",
      sm: "14px",
      base: "1rem",
      lg: "1.1746rem",
      xl: "1.3797rem",
      "2xl": "1.618rem",
      "3xl": "1.9006rem",
      "4xl": "2.2324rem",
      "5xl": "2.618rem",
      "6xl": "3.0735rem",
    };
    const radiusTokens: Record<string, string> = {
      xs: "2.4721px",
      sm: "4px",
      md: "6.5px",
      lg: "10.5px",
      xl: "17px",
      "2xl": "27.5px",
      "3xl": "44.5px",
      "4xl": "71.7771px",
    };
    const durSec: Record<string, number> = { press: 0.0927051, fast: 0.15, base: 0.243, slow: 0.393, elaborate: 0.635 };
    const rootVars: Record<string, string> = {};
    for (const [k, v] of Object.entries(typeTokens)) rootVars[`--text-${k}`] = v;
    for (const [k, v] of Object.entries(radiusTokens)) rootVars[`--radius-${k}`] = v;

    const nativeGcs = window.getComputedStyle.bind(window);
    vi.spyOn(window, "getComputedStyle").mockImplementation(((el: Element) => {
      if (el === document.documentElement) {
        return { getPropertyValue: (prop: string) => rootVars[prop] ?? "" } as unknown as CSSStyleDeclaration;
      }
      const style = (el as HTMLElement).style;
      const durRaw = style?.getPropertyValue("transition-duration") ?? "";
      if (durRaw) {
        const m = /var\(--dur-([a-z]+)\)/.exec(durRaw);
        const sec = m ? durSec[m[1]!] : Number.NaN;
        const important = style.getPropertyPriority("transition-duration") === "important";
        // Mimic behaviors.css: non-important transition-duration collapses to 0.01ms under reduced motion.
        return { transitionDuration: important ? `${sec}s` : "1e-05s" } as unknown as CSSStyleDeclaration;
      }
      if (style?.fontSize) {
        // Without transition-property:none a synchronous read sees the transition start value (10px).
        if (style.getPropertyValue("transition-property") !== "none") {
          return { fontSize: "10px" } as unknown as CSSStyleDeclaration;
        }
        const raw = style.fontSize;
        const px = raw.endsWith("rem") ? Number.parseFloat(raw) * 16 : Number.parseFloat(raw);
        return { fontSize: `${px}px` } as unknown as CSSStyleDeclaration;
      }
      return nativeGcs(el);
    }) as typeof window.getComputedStyle);

    renderDemo(<PhiDemo />);

    const rowValues = (token: string): { value: string | undefined; ratio: string | undefined } => {
      const label = [...document.querySelectorAll("span.font-mono")].find((el) => el.textContent === token);
      const siblings = label?.parentElement?.children;
      const idx = label && siblings ? Array.from(siblings).indexOf(label) : -1;
      expect(idx).toBeGreaterThanOrEqual(0);
      return { value: siblings?.[idx + 1]?.textContent, ratio: siblings?.[idx + 2]?.textContent };
    };

    expect(rowValues("--text-base")).toEqual({ value: "16px", ratio: "×1.14" });
    expect(rowValues("--text-lg")).toEqual({ value: "18.79px", ratio: "×1.17" });
    expect(screen.getByText(EN["demo.tokens.phiNote"])).toBeTruthy();

    expect(rowValues("--dur-fast")).toEqual({ value: "150ms", ratio: "×1.62" });
    expect(rowValues("--dur-elaborate").value).toBe("635ms");
    expect(document.body.textContent).not.toContain("1e-05s");
    expect(document.body.textContent).toContain("44.5px");
    expect(document.body.textContent).toContain("71.7771px");
    expect(document.querySelector(".rounded-3xl")).toBeTruthy();
    expect(document.querySelector(".rounded-4xl")).toBeTruthy();
  });

  it("FragmentsLab previews icon discs, glass on colored stages and legible modal scrims without narrow overflow", () => {
    renderDemo(<FragmentsLabDemo />);

    const cell = (name: string) => document.querySelector<HTMLElement>(`[data-fragment-name="${name}"]`)!;
    expect(cell("GLASS_ICON_BTN").querySelector("svg")).toBeTruthy();
    expect(cell("GLASS_ICON_BTN").textContent?.trim()).toBe("");
    expect((cell("GLASS_ICON_BTN").firstElementChild as HTMLElement).style.backgroundImage).not.toBe("");

    for (const glassName of ["GLASS", "GLASS_STRONG", "CARD_GLASS", "CANVAS_PANEL", "MENU"]) {
      const glassCell = cell(glassName);
      expect((glassCell.firstElementChild as HTMLElement).style.backgroundImage).not.toBe("");
      expect(glassCell.textContent?.trim().length).toBeGreaterThan(0);
      const roundedChild = glassCell.querySelector(".rounded-card, .rounded-menu, .rounded-panel");
      expect(roundedChild, `${glassName} has a realistic radius`).toBeTruthy();
    }

    for (const scrimName of ["MODAL_SCRIM", "MODAL_SCRIM_PANEL"]) {
      const scrimCell = cell(scrimName);
      const posClass = scrimName === "MODAL_SCRIM" ? ".fixed" : ".absolute";
      expect(scrimCell.querySelector(posClass)).toBeTruthy();
      const panel = scrimCell.querySelector(".bg-paper");
      expect(panel, `${scrimName} renders a paper dialog panel`).toBeTruthy();
      expect(panel?.classList.contains("text-ink")).toBe(true);
      expect(panel?.textContent?.trim().length).toBeGreaterThan(0);
    }

    for (const el of document.querySelectorAll<HTMLElement>("[data-fragment-preview]")) {
      const inner = el.querySelector("span.size-9, div.size-9, span.size-7, div.size-7");
      if (inner) expect(inner.textContent?.trim().length ?? 0).toBeLessThanOrEqual(2);
    }

    const presetGroup = screen.getByRole("radiogroup", { name: EN["fragmentsLab.composerTitle"] });
    const categoryGroup = screen.getByRole("radiogroup", { name: EN["fragmentsLab.category"] });
    for (const group of [presetGroup, categoryGroup]) {
      // Eternal single-row capsule DNA: horizontal scroll inside rounded-full track, never multi-row wrap
      expect(group.className).toContain("rounded-full");
      expect(group.className).toContain("flex-nowrap");
      expect(group.className).toContain("overflow-x-auto");
      expect(group.className).not.toContain("flex-wrap");
      expect(group.className).toContain("max-w-full");
      expect(group.parentElement?.className).toContain("min-w-0");
    }
  });

  it("MaterialsDemo keeps decorative stages clear of captions and uses canonical material shells", () => {
    renderDemo(<MaterialsDemo />);

    const figures = [...document.querySelectorAll("figure")];
    expect(figures).toHaveLength(3);
    for (const figure of figures) {
      const stage = [...figure.children].find(
        (el): el is HTMLElement => el instanceof HTMLElement && el.style.backgroundImage !== "",
      );
      const caption = figure.querySelector("figcaption");
      expect(stage, "specimen stage carries the decorative gradient").toBeTruthy();
      expect(caption).toBeTruthy();
      expect(stage!.className).toContain("overflow-hidden");
      expect(stage!.contains(caption)).toBe(false);
      expect(caption!.parentElement).toBe(figure);
    }

    const glassShell = screen.getByText(EN["paper.materialGlass"]).parentElement;
    expect(glassShell?.classList.contains("glass-optics")).toBe(true);
    const inkFigure = figures[2]!;
    expect(inkFigure.querySelector('[role="switch"]')).toBeTruthy();
    expect(inkFigure.querySelector("button.bg-accent-strong")).toBeTruthy();
  });

  it("SpotlightCard specimens are real links without nested interactive anchors", () => {
    const awesome = renderDemo(<AwesomeDemo />);
    const spotLink = awesome.container.querySelector('a[href="#/tokens/fragments"].card-sheen');
    expect(spotLink).toBeTruthy();
    expect(spotLink?.textContent).toContain(EN["demo.misc2.spotTitle"]);
    expect(spotLink?.querySelector("a, button")).toBeNull();
    awesome.unmount();

    // Migrate catalog card-link check to the real discovery tree (SidebarNav links).
    const tree = renderDemo(<SidebarNav currentRoute="controls/input" variant="rail" />);
    const expandBtn = [...tree.container.querySelectorAll("button")].find((b) =>
      b.textContent?.includes(EN["ui.expandAll"]),
    )!;
    fireEvent.click(expandBtn);
    const navLinks = [...tree.container.querySelectorAll("nav a")];
    expect(navLinks.length).toBeGreaterThan(0);
    for (const link of navLinks) {
      expect(link.getAttribute("href")?.startsWith("#/")).toBe(true);
      expect(link.querySelector("a, button")).toBeNull();
    }
    tree.unmount();
  });

  it("Bench keeps a visible Motion label, stays in-flow below lg and binds header copy icon into the specifier chip", async () => {
    window.location.hash = "#/tokens/phi";
    renderDemo(<App />);

    const toolbar = await screen.findByRole("toolbar");
    expect(toolbar.parentElement?.className).toContain("lg:sticky");
    expect(toolbar.parentElement?.className.split(/\s+/)).not.toContain("sticky");
    expect(toolbar.className).toContain("bg-surface");

    expect(screen.getByRole("switch", { name: EN["ui.motionLabel"] })).toBeTruthy();
    const motionSpans = [...toolbar.querySelectorAll("span")].filter((s) => s.textContent === EN["ui.motionLabel"]);
    expect(motionSpans.some((s) => !s.className.includes("hidden") && s.getAttribute("aria-hidden") !== "true")).toBe(
      true,
    );

    const headers = document.querySelectorAll("header");
    const pageHeader = headers[headers.length - 1]!;
    const copyBtn = pageHeader.querySelector(`button[aria-label="${EN["label.copy"]}"]`);
    expect(copyBtn).toBeTruthy();
    expect(copyBtn?.parentElement?.textContent).toContain("@hezhijie0327/zjdesign");

    const searchKbdWrap = document.querySelector("header [data-shortcut-hint]");
    expect(searchKbdWrap?.className).toContain("pointer-fine:xl:inline-flex");
    // Token reference pages have no left sidebar rail; the component tree rail still renders shortcut hints.
    const sidebar = renderDemo(<SidebarNav currentRoute="controls/input" variant="rail" />);
    expect(sidebar.container.querySelector("[data-shortcut-hints]")?.className).toContain("pointer-fine:block");
    sidebar.unmount();
  });
});
