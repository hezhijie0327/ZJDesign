import { MotionProvider } from "@hezhijie0327/zjdesign";
import { cleanup, render, waitFor } from "@testing-library/react";
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import {
  buildGoldenSpiralGeometry,
  GOLDEN_FRAME_W,
  GoldenHeroCurve,
  HERO_GOLDEN_PHI,
} from "../playground/src/GoldenHeroCurve.tsx";
import { HomePage } from "../playground/src/HomePage.tsx";
import { I18nProvider } from "../playground/src/lib/i18n.tsx";
import { ZJ_EN, ZJ_ZH_CN } from "../src/i18n/index.ts";

let origGetTotalLength: PropertyDescriptor | undefined;
let origGetPointAtLength: PropertyDescriptor | undefined;

beforeAll(() => {
  origGetTotalLength = Object.getOwnPropertyDescriptor(globalThis.SVGElement.prototype, "getTotalLength");
  origGetPointAtLength = Object.getOwnPropertyDescriptor(globalThis.SVGElement.prototype, "getPointAtLength");
  Object.defineProperty(globalThis.SVGElement.prototype, "getTotalLength", {
    configurable: true,
    value: () => 1400,
  });
  Object.defineProperty(globalThis.SVGElement.prototype, "getPointAtLength", {
    configurable: true,
    value: (d: number) => ({ x: 200 + d * 0.5, y: 500 - d * 0.2 }) as DOMPoint,
  });
});

afterAll(() => {
  if (origGetTotalLength) Object.defineProperty(globalThis.SVGElement.prototype, "getTotalLength", origGetTotalLength);
  else Reflect.deleteProperty(globalThis.SVGElement.prototype, "getTotalLength");
  if (origGetPointAtLength)
    Object.defineProperty(globalThis.SVGElement.prototype, "getPointAtLength", origGetPointAtLength);
  else Reflect.deleteProperty(globalThis.SVGElement.prototype, "getPointAtLength");
});

afterEach(() => {
  cleanup();
});

describe("GoldenHeroCurve — single φ golden spiral in controlled medium size", () => {
  it("outer frame is exact φ, square radii step by 1/φ and pole lies on BOTH golden cut diagonals", () => {
    const g = buildGoldenSpiralGeometry();
    expect(g.frameW / g.frameH).toBeCloseTo(HERO_GOLDEN_PHI, 10);
    const radii = [...g.spiralD.matchAll(/A ([\d.]+) \1/g)].map((m) => Number(m[1]));
    expect(radii.length).toBe(10);
    for (let i = 1; i < radii.length; i++) {
      expect(radii[i]! / radii[i - 1]!).toBeCloseTo(1 / HERO_GOLDEN_PHI, 2);
    }
    const yOnA = g.originY + (g.frameH * (g.poleX - g.originX)) / g.frameW;
    const yOnB = g.originY + (g.frameH * (g.originX + g.frameW - g.poleX)) / (g.frameW - g.frameH);
    expect(g.poleY).toBeCloseTo(yOnA, 1);
    expect(g.poleY).toBeCloseTo(yOnB, 1);
  });

  it("golden frame uses controlled medium rem-capped stage anchored at left-1/2 (never full-screen slice)", () => {
    const g = buildGoldenSpiralGeometry();
    expect(g.originX).toBeCloseTo(0, 6);
    expect(g.originY).toBeCloseTo(0, 6);
    expect(GOLDEN_FRAME_W).toBe(700);
    expect(GOLDEN_FRAME_W).toBeLessThan(800);
    const { container } = render(<GoldenHeroCurve />);
    const stage = container.querySelector("[data-golden-hero-curve] > div") as HTMLElement;
    expect(stage.className).toContain("left-1/2");
    expect(stage.className).toContain("top-1/2");
    expect(stage.className).toContain("aspect-phi");
    expect(stage.className).toContain("w-80");
    expect(stage.className).toContain("sm:w-[28rem]");
    expect(stage.className).toContain("lg:w-[36rem]");
    const svg = stage.querySelector("svg") as SVGSVGElement;
    expect(svg.getAttribute("preserveAspectRatio")).toBe("xMidYMid meet");
  });

  it("draws once with anime droplet then dissolves droplet to zero opacity with zero settled loops", async () => {
    const spy = vi.spyOn(console, "error");
    try {
      const { container } = render(<GoldenHeroCurve />);
      const layer = container.querySelector("[data-golden-hero-curve]") as HTMLElement;
      expect(layer.getAttribute("aria-hidden")).toBe("true");
      expect(layer.querySelectorAll("[data-golden-ribbon]")).toHaveLength(3);

      await waitFor(
        () => {
          for (const p of layer.querySelectorAll<SVGPathElement>("[data-golden-ribbon]")) {
            expect(p.style.strokeDasharray).toBe("");
          }
          const drop = layer.querySelector("[data-golden-droplet]") as SVGGElement;
          expect(drop.style.opacity).toBe("0");
          expect(drop.style.transform).toBe("");
        },
        { timeout: 4000 },
      );
      expect(spy).not.toHaveBeenCalled();
    } finally {
      spy.mockRestore();
    }
  });

  it("MotionProvider off renders full spiral statically with no animation or hidden dashes", () => {
    const { container } = render(
      <MotionProvider enabled={false}>
        <GoldenHeroCurve />
      </MotionProvider>,
    );
    for (const p of container.querySelectorAll<SVGPathElement>("[data-golden-ribbon]")) {
      expect(p.style.strokeDasharray).toBe("");
      expect(p.style.strokeDashoffset).toBe("");
    }
    expect((container.querySelector("[data-golden-droplet]") as SVGGElement).style.opacity).toBe("0");
  });

  it("HomePage renders ONLY this golden curve (no curve switcher) and ZJBlog-identical bottom scroll hint", () => {
    expect(ZJ_ZH_CN["misc.scrollDown"]).toBe("向下滚动");
    expect(ZJ_EN["misc.scrollDown"]).toBe("Scroll down");
    const { container } = render(
      <I18nProvider>
        <HomePage onOpenSearch={() => {}} />
      </I18nProvider>,
    );
    const layers = container.querySelectorAll("[data-golden-hero-curve]");
    expect(layers).toHaveLength(1);
    expect(layers[0]!.getAttribute("aria-hidden")).toBe("true");
    // Anchored inside the relative <Hero> statement wrapper (not floating down over cards)
    const wrap = layers[0]!.parentElement as HTMLElement;
    expect(wrap.classList.contains("relative")).toBe(true);
    expect(wrap.querySelector("h1")).not.toBeNull();
    // No curve switcher in hero flow
    expect(container.querySelector("[data-hero-curve-controls]")).toBeNull();
    expect(container.querySelector("[data-hero-specimen]")).toBeNull();

    // ZJBlog scroll hint parity: non-interactive bottom-5 mono <p> + ArrowDown
    const p = container.querySelector("p.tracking-\\[0\\.2em\\]") as HTMLElement;
    expect(p).not.toBeNull();
    expect(p.tagName).toBe("P");
    for (const c of [
      "flex",
      "items-center",
      "justify-center",
      "gap-2",
      "font-mono",
      "text-xs",
      "text-ink-3",
      "tracking-[0.2em]",
    ]) {
      expect(p.classList.contains(c)).toBe(true);
    }
    expect(p.querySelector("button")).toBeNull();
    expect(p.textContent?.trim()).toContain("Scroll down");
    expect(p.querySelector("svg.lucide-arrow-down, svg")).not.toBeNull();
    // Pinned to Hero bottom (out of flow), ZJBlog geometry
    expect(p.classList.contains("absolute")).toBe(true);
    expect(p.classList.contains("bottom-5")).toBe(true);
    // One pure Hero page: LogoMarquee never inside Hero, StoryBar immediately follows Hero
    const heroOuter = p.parentElement as HTMLElement;
    expect(heroOuter.className).toContain("min-h-[calc(100svh-3.5rem-env(safe-area-inset-top))]");
    expect(heroOuter.nextElementSibling?.tagName).toBe("NAV");
    const zkvmWordmark = [...container.querySelectorAll("span")].find(
      (el) => el.textContent === "ZJKVM" && el.className.includes("text-base"),
    ) as HTMLElement;
    expect(zkvmWordmark).toBeTruthy();
    expect(heroOuter.contains(zkvmWordmark)).toBe(false);
    expect(Boolean(heroOuter.compareDocumentPosition(zkvmWordmark) & Node.DOCUMENT_POSITION_FOLLOWING)).toBe(true);
    // Three domain gateways live inside Hero as compact 3-up mini tiles (never tall 1-col slabs under 01)
    const gwGrid = heroOuter.querySelector("[data-hero-gateways]") as HTMLElement;
    expect(gwGrid).not.toBeNull();
    expect(gwGrid.classList.contains("grid-cols-3")).toBe(true);
    expect(gwGrid.classList.contains("grid-cols-1")).toBe(false);
    expect(gwGrid.querySelectorAll("a")).toHaveLength(3);
  });
});
