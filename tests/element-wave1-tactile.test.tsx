import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { createRequire } from "node:module";
import { homedir, tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import * as React from "react";
import { compile } from "tailwindcss";
import { transformWithOxc } from "vite";
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import {
  SEGMENTED_DEFAULTS,
  SEGMENTED_OPTION_SETS,
  SegmentedDemo,
  type SegmentedModel,
  SLIDER_DEFAULTS,
  SliderDemo,
  type SliderModel,
  SwitchDemo,
  segmentedSnippet,
  sliderSnippet,
  toSegmentedProps,
  toSliderProps,
} from "../playground/src/demos/actions.tsx";
import { DEMO_COMPONENTS } from "../playground/src/lib/demoComponents.ts";
import { GROUPS } from "../playground/src/lib/demos.ts";
import { EN } from "../playground/src/lib/i18n/en.ts";
import { I18nProvider } from "../playground/src/lib/i18n.tsx";
import { MotionProvider } from "../src/elements/MotionProvider/MotionProvider.tsx";
import { Segmented, type SegmentedProps } from "../src/elements/Segmented/Segmented.tsx";
import { Slider, type SliderProps } from "../src/elements/Slider/Slider.tsx";
import { Switch } from "../src/elements/Switch/Switch.tsx";
import * as fragments from "../src/styles/fragments.ts";
import { type BrowserDisplay, startBrowserDisplay } from "./browserDisplay.ts";
import { getPublicComponents, getRegistryRoutes } from "./playgroundInventory.ts";
import { spawnTsc } from "./spawnTsc.ts";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
declare global {
  interface Window {
    __toRgb: (color: string, bg?: string) => number[];
    __lum: (rgb: number[]) => number;
    __cr: (a: number[], b: number[]) => number;
  }
}

const TOKENS_DIR = join(ROOT, "src", "tokens");
const readCss = (name: string) => readFileSync(join(TOKENS_DIR, name), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

function ruleBody(css: string, selector: string): string {
  const start = css.indexOf(selector);
  if (start < 0) throw new Error(`selector not found: ${selector}`);
  const open = css.indexOf("{", start);
  let depth = 0;
  for (let i = open; i < css.length; i++) {
    if (css[i] === "{") depth++;
    else if (css[i] === "}") {
      depth--;
      if (depth === 0) return css.slice(open + 1, i);
    }
  }
  throw new Error(`unclosed rule: ${selector}`);
}

function srgbToLin(c: number): number {
  const s = c / 255;
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}
function lumRgb([r, g, b]: number[]): number {
  return 0.2126 * srgbToLin(r!) + 0.7152 * srgbToLin(g!) + 0.0722 * srgbToLin(b!);
}
function lumHex(h: string): number {
  const n = Number.parseInt(h.replace("#", ""), 16);
  return lumRgb([(n >> 16) & 255, (n >> 8) & 255, n & 255]);
}
function contrastRgb(a: number[], b: number[]): number {
  const la = lumRgb(a);
  const lb = lumRgb(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}
function contrastHex(a: string, b: string): number {
  const l1 = lumHex(a);
  const l2 = lumHex(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

function palettes() {
  const tokensCss = readCss("tokens.css");
  const varsIn = (sel: string) => {
    const out: Record<string, string> = {};
    for (const m of ruleBody(tokensCss, sel).matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) out[m[1]!] = m[2]!.trim();
    return out;
  };
  const root = varsIn(":root {");
  return {
    light: { ...root },
    dark: { ...root, ...varsIn(".dark {") },
    black: { ...root, ...varsIn(".dark {"), ...varsIn(".black {") },
  };
}

function renderWithProviders(ui: React.ReactElement) {
  return render(
    <I18nProvider>
      <MotionProvider enabled>{ui}</MotionProvider>
    </I18nProvider>,
  );
}

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  localStorage.clear();
  window.location.hash = "";
});

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem("zj-design-lang", "en");
});

describe("Switch physical knob hierarchy, thumb-only hover and non-tracking safety", () => {
  it("renders raised knob skin over static amber satin on-track or recessed off-track with token depth and no dark: fork", () => {
    const { container, rerender } = render(<Switch checked={false} label="s" onChange={() => {}} />);
    const track = container.querySelector("button") as HTMLButtonElement;
    const thumb = container.querySelector("[data-switch-thumb]") as HTMLElement;
    expect(track.getAttribute("role")).toBe("switch");
    expect(track.getAttribute("aria-checked")).toBe("false");
    expect(track.className).toContain("bg-surface-2");
    expect(track.className).toContain("shadow-keycap-held");
    expect(track.className).not.toContain("ink-stamp");
    expect(track.className).not.toContain("dark:");
    expect(thumb.className).toContain("bg-switch-thumb");
    expect(thumb.className).toContain("shadow-switch-thumb");
    expect(thumb.className).toContain("switch-knob");
    expect(thumb.className).toContain("translate-x-0");
    expect(thumb.getAttribute("aria-hidden")).toBe("true");
    expect(track.style.getPropertyValue("--stamp-sheen")).toBe("0");

    rerender(<Switch checked label="s" onChange={() => {}} />);
    expect(track.className).toContain("bg-accent-strong");
    expect(track.className).toContain("ink-stamp");
    expect(track.className).toContain("shadow-card");
    expect(thumb.className).toContain("translate-x-5");
    expect(thumb.className).toContain("rtl:-translate-x-5");
  });

  it("never schedules pointer rAF on enabled or disabled switches, chains host handlers and toggles onChange", () => {
    const raf = vi.spyOn(window, "requestAnimationFrame");
    const onChange = vi.fn();
    const onMove = vi.fn();
    const { container, rerender } = render(
      <Switch checked={false} label="s" onChange={onChange} onPointerMove={onMove} style={{ marginTop: "4px" }} />,
    );
    const track = container.querySelector("button") as HTMLButtonElement;
    fireEvent.pointerMove(track, { clientX: 10, clientY: 10, pointerType: "mouse" });
    fireEvent.pointerMove(track, { clientX: 20, clientY: 10, pointerType: "mouse" });
    expect(raf).not.toHaveBeenCalled();
    expect(onMove).toHaveBeenCalledTimes(2);
    expect(track.hasAttribute("data-sheen")).toBe(false);
    expect(track.style.getPropertyValue("--stamp-sheen")).toBe("0");
    expect(track.style.marginTop).toBe("4px");

    fireEvent.click(track);
    expect(onChange).toHaveBeenCalledWith(true);

    onChange.mockClear();
    rerender(<Switch checked={true} disabled label="s" onChange={onChange} />);
    fireEvent.pointerMove(track);
    fireEvent.click(track);
    expect(track.disabled).toBe(true);
    expect(track.className).toContain("disabled:opacity-70");
    expect(onChange).not.toHaveBeenCalled();
    expect(raf).not.toHaveBeenCalled();
  });

  it("pins per-tier knob token hierarchy (luminance ordering + >=2.5 knob/off contrast + top rim shadow) and CSS motion gates", () => {
    const pal = palettes();
    for (const tier of ["dark", "black"]) {
      const p = pal[tier as "dark" | "black"];
      const thumb = p["--switch-thumb"]!;
      expect(thumb.toLowerCase()).toBe("#857d6e");
      expect(lumHex(p["--surface-2"]!)).toBeLessThan(lumHex(thumb));
      expect(lumHex(thumb)).toBeLessThan(lumHex(p["--accent-strong"]!));
      expect(contrastHex(thumb, p["--surface-2"]!)).toBeGreaterThanOrEqual(2.5);
      expect(thumb).not.toBe("#ffffff");
      expect(thumb).not.toBe("#fffefb");
      const shadow = p["--shadow-switch-thumb"]!;
      expect(shadow).toContain("inset 0 1px 0");
      expect(shadow).toMatch(/^0 [12]px /);
    }
    // Light thumb is bright ivory, lighter than light off-track
    expect(pal.light["--switch-thumb"]).toBe("#fffefb");
    expect(lumHex(pal.light["--switch-thumb"]!)).toBeGreaterThan(lumHex(pal.light["--surface-2"]!));

    const base = readCss("base.css");
    const knobRule = ruleBody(base, '[role="switch"]:hover:not(:disabled):not([aria-disabled="true"]) .switch-knob');
    expect(knobRule).toContain("scale: 1.06");
    expect(base).toContain("@media (hover: hover) and (pointer: fine)");
    expect(ruleBody(base, 'html[data-motion="off"] [role="switch"] .switch-knob')).toContain("scale: 1 !important");
  });
});

let lastSegChange: (v: string) => void = () => {};
function SegHarnessModule() {
  const [v, setV] = React.useState("a");
  return (
    <Segmented
      value={v}
      size="sm"
      options={[
        { value: "a", label: "A" },
        { value: "b", label: "B" },
        { value: "c", label: "C" },
      ]}
      onChange={(next) => {
        setV(next);
        lastSegChange(next);
      }}
      label="pick"
    />
  );
}

describe("Segmented amber satin selected face, quiet idle options and APG keyboard", () => {
  it("styles selected option in static amber ink-stamp family with non-overshooting chromatic tracks and quiet idle", () => {
    const { container } = render(
      <Segmented
        value="a"
        options={[
          { value: "a", label: "Alpha" },
          { value: "b", label: "Beta" },
        ]}
        onChange={() => {}}
        label="g"
      />,
    );
    const group = container.querySelector('[role="radiogroup"]') as HTMLElement;
    expect(group.className).toContain("flex-wrap");
    expect(group.className).toContain("max-w-full");
    const [a, b] = [...container.querySelectorAll("button")] as HTMLButtonElement[];
    expect(a!.className).toContain("bg-accent-strong");
    expect(a!.className).toContain("text-accent-contrast");
    expect(a!.className).toContain("ink-stamp");
    expect(a!.className).toContain("shadow-card");
    expect(a!.className).not.toContain("transition-colors");
    expect(a!.className).toContain("dur-fast");
    expect(a!.className).toContain("ease-standard");
    expect(a!.style.getPropertyValue("--stamp-sheen")).toBe("0");
    expect(a!.style.getPropertyValue("--sheen-alpha")).toBe("0");
    expect(b!.className).toContain("text-ink-2");
    expect(b!.className).not.toContain("ink-stamp");
    expect(b!.style.getPropertyValue("--stamp-sheen")).toBe("");

    fireEvent.pointerMove(a!);
    expect(a!.hasAttribute("data-sheen")).toBe(false);
  });

  it("preserves roving tab stop, Arrow/Home/End selection + focus, size semantics and fieldset-disabled behavior", () => {
    const onChange = vi.fn();
    lastSegChange = onChange;
    render(<SegHarnessModule />);
    const a = screen.getByRole("radio", { name: "A" }) as HTMLButtonElement;
    const b = screen.getByRole("radio", { name: "B" }) as HTMLButtonElement;
    expect(a.className).toContain("h-6");
    expect(a.tabIndex).toBe(0);
    expect(b.tabIndex).toBe(-1);
    a.focus();
    fireEvent.keyDown(a, { key: "ArrowRight" });
    expect(onChange).toHaveBeenLastCalledWith("b");
    expect(document.activeElement?.textContent).toBe("B");
    fireEvent.keyDown(document.activeElement as Element, { key: "End" });
    expect(document.activeElement?.textContent).toBe("C");
    fireEvent.keyDown(document.activeElement as Element, { key: "Home" });
    expect(document.activeElement?.textContent).toBe("A");

    const dis = render(
      <fieldset disabled>
        <Segmented value="a" options={[{ value: "a", label: "DA" }]} onChange={() => {}} label="dg" />
      </fieldset>,
    );
    const disRadio = within(dis.container).getByRole("radio") as HTMLButtonElement;
    expect(disRadio.matches(":disabled")).toBe(true);
    expect(disRadio.className).toContain("disabled:opacity-50");
  });
});

describe("Slider native 1:1 skin, token depth, disabled legibility and RTL CSS", () => {
  it("keeps native range accessibility, --range-progress and onCommit without touch lag", () => {
    const onChange = vi.fn();
    const onCommit = vi.fn();
    const ref = React.createRef<HTMLInputElement>();
    const { container, rerender } = render(
      <Slider
        ref={ref}
        min={20}
        max={80}
        step={5}
        value={50}
        onChange={onChange}
        onCommit={onCommit}
        label="Vol"
        display="50"
      />,
    );
    const input = container.querySelector('input[type="range"]') as HTMLInputElement;
    expect(ref.current).toBe(input);
    expect(input.min).toBe("20");
    expect(input.max).toBe("80");
    expect(input.step).toBe("5");
    expect(input.value).toBe("50");
    expect(input.getAttribute("aria-label")).toBe("Vol");
    expect(input.style.getPropertyValue("--range-progress")).toBe("50%");
    expect(screen.getByText("50").className).toContain("tabular-nums");

    fireEvent.change(input, { target: { value: "65" } });
    expect(onChange).toHaveBeenCalledWith(65);
    fireEvent.pointerUp(input);
    fireEvent.keyUp(input, { key: "ArrowRight" });
    expect(onCommit).toHaveBeenCalledTimes(2);

    rerender(<Slider min={20} max={80} value={20} onChange={() => {}} label="Vol" />);
    expect(input.style.getPropertyValue("--range-progress")).toBe("0%");
    rerender(<Slider min={20} max={80} value={80} onChange={() => {}} label="Vol" disabled />);
    expect(input.style.getPropertyValue("--range-progress")).toBe("100%");
    expect(input.disabled).toBe(true);
    expect(container.firstElementChild?.className).toContain("opacity-70");
  });

  it("uses --shadow-keycap thumb depth and border/box-shadow-only transition tracks (no transform/position lag, no scale)", () => {
    const base = readCss("base.css");
    const start = base.indexOf('input[type="range"].zj-range');
    const end = base.indexOf("/* Safe-area", start);
    const block = base.slice(start, end);
    expect(block).toContain("box-shadow: var(--shadow-keycap)");
    expect(block).not.toContain("scale(");
    expect(block).not.toContain("transition-all");
    expect(block).not.toContain("--ease-spring");
    const thumbStart = block.indexOf("::-webkit-slider-thumb {");
    const thumbBody = block.slice(thumbStart, block.indexOf("}", thumbStart));
    expect(thumbBody).toContain("border-color var(--dur-fast) var(--ease-standard)");
    expect(thumbBody).toContain("box-shadow var(--dur-fast) var(--ease-standard)");
    expect(thumbBody).not.toContain("transform");
    expect(block).toContain("@media (hover: hover) and (pointer: fine)");
    expect(block).toContain(":hover:not(:disabled)::-webkit-slider-thumb");
    expect(block).toContain(":focus-visible:not(:disabled)::-webkit-slider-thumb");
    // RTL track gradients intact
    expect(block).toContain(":dir(rtl)::-webkit-slider-runnable-track");
    expect(block).toContain("to left");
  });
});

/* ── Demo Workbench truthfulness, snippets & inventory ───────────────────── */

async function evaluateSnippet(snippet: string): Promise<React.ReactElement> {
  const lines = snippet.split("\n");
  const importLines = lines.filter((l) => l.startsWith("import "));
  let lastImportIdx = -1;
  for (let i = 0; i < lines.length; i++) if (lines[i]!.startsWith("import ")) lastImportIdx = i;
  const body = lines
    .slice(lastImportIdx + 1)
    .join("\n")
    .replace(/^\n+/, "");
  const bindings: Record<string, unknown> = { Segmented, Slider };
  const moduleMap: Record<string, Record<string, unknown>> = {
    "@hezhijie0327/zjdesign": { Segmented, Slider },
  };
  for (const line of importLines) {
    const m = /^import \{([^}]+)\} from "([^"]+)";$/.exec(line.trim());
    if (!m) throw new Error(`Unrecognized import line: ${line}`);
    const pkg = moduleMap[m[2]!] as Record<string, unknown> | undefined;
    for (const name of m[1]!
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean))
      bindings[name] = pkg?.[name];
  }
  const wrapped = `function __zjSnippet__() {\n  return (\n${body}\n  );\n}\n`;
  const transformed = await transformWithOxc(wrapped, "snippet.tsx", {
    lang: "tsx",
    jsx: { runtime: "classic", pragma: "React.createElement", pragmaFrag: "React.Fragment" },
  });
  const names = Object.keys(bindings);
  const fn = new Function("React", ...names, `"use strict";\n${transformed.code}\nreturn __zjSnippet__();`);
  return fn(React, ...names.map((n) => bindings[n])) as React.ReactElement;
}

function runSnippetTsc(files: Record<string, string>, shimBody: string): { status: number | null; output: string } {
  const dir = mkdtempSync(join(tmpdir(), "zj-tactile-snippets-"));
  try {
    symlinkSync(join(ROOT, "node_modules"), join(dir, "node_modules"), "junction");
    writeFileSync(join(dir, "shim.ts"), shimBody);
    mkdirSync(join(dir, "cases"), { recursive: true });
    for (const [name, snippet] of Object.entries(files)) {
      const lines = snippet.split("\n");
      const importLines = lines.filter((l) => l.startsWith("import "));
      const lastImport = lines.reduce((acc, l, i) => (l.startsWith("import ") ? i : acc), -1);
      const body = lines
        .slice(lastImport + 1)
        .join("\n")
        .replace(/^\n+/, "");
      writeFileSync(
        join(dir, "cases", `${name}.tsx`),
        [...importLines, "", "export function GeneratedCase() {", "  return (", body, "  );", "}", ""].join("\n"),
      );
    }
    writeFileSync(
      join(dir, "tsconfig.json"),
      JSON.stringify({
        extends: join(ROOT, "tsconfig.json"),
        compilerOptions: { paths: { "@hezhijie0327/zjdesign": ["./shim.ts"] }, noEmit: true },
        include: ["./cases/*.tsx"],
      }),
    );
    const r = spawnTsc(["-p", join(dir, "tsconfig.json"), "--pretty", "false"], {
      encoding: "utf8",
    });
    return { status: r.status, output: `${r.stdout ?? ""}${r.stderr ?? ""}` };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

function codeTextOfDemo(filename: string): string {
  const boxes = [...document.querySelectorAll("[data-workbench-chrome]")];
  const box = boxes.find((b) => b.textContent.includes(filename) && b.querySelector("pre"));
  return box?.querySelector("pre")?.textContent ?? "";
}

describe("Switch/Segmented/Slider demos and Workbench verification", () => {
  it("keeps 267 routes, 390 public components and canonical demo mappings", () => {
    expect(GROUPS.reduce((n, g) => n + g.demos.length, 0)).toBe(267);
    expect(getRegistryRoutes()).toHaveLength(267);
    expect(getPublicComponents()).toHaveLength(390);
    expect(DEMO_COMPONENTS["controls/switch"]).toEqual(["Switch"]);
    expect(DEMO_COMPONENTS["controls/segmented"]).toEqual(["Segmented"]);
    expect(DEMO_COMPONENTS["controls/slider"]).toEqual(["Slider"]);
  });

  it("SwitchDemo exposes all four state specimens + interactive toggle with unique accessible names", () => {
    renderWithProviders(<SwitchDemo />);
    const states = ["off", "on", "disabled-off", "disabled-on"].map(
      (s) => document.querySelector(`[data-switch-state="${s}"]`) as HTMLButtonElement,
    );
    expect(states.map((s) => s.getAttribute("aria-checked"))).toEqual(["false", "true", "false", "true"]);
    expect(states.map((s) => s.disabled)).toEqual([false, false, true, true]);
    fireEvent.click(states[0]!);
    expect(states[0]!.getAttribute("aria-checked")).toBe("true");
    fireEvent.click(states[2]!);
    expect(states[2]!.getAttribute("aria-checked")).toBe("false");
  });

  it("SegmentedDemo Workbench updates Stage and snippet together (including Stage radio clicks) and Resets", () => {
    renderWithProviders(<SegmentedDemo />);
    expect(codeTextOfDemo("Segmented.tsx")).not.toContain('size="md"');
    expect(codeTextOfDemo("Segmented.tsx")).toContain('value="quick"');
    const stageGroup = document.querySelector('[data-workbench-stage] [role="radiogroup"]') as HTMLElement;
    const radios = within(stageGroup).getAllByRole("radio");
    expect(radios).toHaveLength(2);
    // Click Stage radio 'Pro' -> model value patched -> snippet updates
    fireEvent.click(within(stageGroup).getByRole("radio", { name: "Pro" }));
    expect(codeTextOfDemo("Segmented.tsx")).toContain('value="pro"');

    // Switch option set to wrap -> value resets to first option of wrap set
    fireEvent.click(screen.getByRole("combobox", { name: EN["demo.actions.segmentedOptionsLabel"] }));
    const opt = screen.getAllByRole("option", { name: "wrap (4 wide)" }).filter((el) => !el.closest("[inert]"));
    fireEvent.click(opt[0]!);
    const wrapRadios = within(
      document.querySelector('[data-workbench-stage] [role="radiogroup"]') as HTMLElement,
    ).getAllByRole("radio");
    expect(wrapRadios).toHaveLength(4);
    expect(codeTextOfDemo("Segmented.tsx")).toContain('value="news"');
    expect(codeTextOfDemo("Segmented.tsx")).toContain('label: "News & sources"');

    // Size sm -> h-6 in Stage + size="sm" in snippet
    const sizeGroup = screen.getByRole("radiogroup", { name: EN["demo.actions.buttonSizeLabel"] });
    fireEvent.click(within(sizeGroup).getByRole("radio", { name: "sm" }));
    expect(wrapRadios[0]?.className).toContain("h-6");
    expect(codeTextOfDemo("Segmented.tsx")).toContain('size="sm"');

    // Gallery mounts Segmented specimens outside chrome, including fieldset-disabled one
    const gallery = document.querySelector("[data-workbench-gallery]") as HTMLElement;
    expect(gallery.querySelectorAll('[role="radio"]').length).toBeGreaterThan(10);
    for (const r of gallery.querySelectorAll('[role="radio"]')) expect(r.closest("[data-workbench-chrome]")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: EN["workbench.reset"] }));
    expect(codeTextOfDemo("Segmented.tsx")).toContain('value="quick"');
    expect(codeTextOfDemo("Segmented.tsx")).not.toContain("size=");
  });

  it("SliderDemo Workbench updates value/min/max/step/disabled and keeps snippet parity on Stage drags", () => {
    renderWithProviders(<SliderDemo />);
    const stageInput = document.querySelector('[data-workbench-stage] input[type="range"]') as HTMLInputElement;
    expect(stageInput.value).toBe("40");
    expect(stageInput.style.getPropertyValue("--range-progress")).toBe("40%");
    expect(codeTextOfDemo("Slider.tsx")).toContain("value={40}");
    expect(codeTextOfDemo("Slider.tsx")).toContain('display="40"');

    // Live Stage input change updates model & snippet
    fireEvent.change(stageInput, { target: { value: "72" } });
    expect(codeTextOfDemo("Slider.tsx")).toContain("value={72}");
    expect(codeTextOfDemo("Slider.tsx")).toContain('display="72"');

    // Change range preset to 20-80 (value clamps to <=80)
    fireEvent.click(screen.getByRole("combobox", { name: EN["demo.actions.sliderRangeLabel"] }));
    fireEvent.click(screen.getAllByRole("option", { name: "20 – 80" }).filter((el) => !el.closest("[inert]"))[0]!);
    expect(stageInput.min).toBe("20");
    expect(stageInput.max).toBe("80");
    expect(codeTextOfDemo("Slider.tsx")).toContain("min={20}");
    expect(codeTextOfDemo("Slider.tsx")).toContain("max={80}");

    // Step 10
    fireEvent.click(
      within(screen.getByRole("radiogroup", { name: EN["demo.actions.sliderStepLabel"] })).getByRole("radio", {
        name: "10",
      }),
    );
    expect(stageInput.step).toBe("10");
    expect(codeTextOfDemo("Slider.tsx")).toContain("step={10}");

    // Toggle readout off & disabled on
    fireEvent.click(screen.getByRole("switch", { name: EN["demo.actions.sliderDisplayLabel"] }));
    expect(codeTextOfDemo("Slider.tsx")).not.toContain("display=");
    fireEvent.click(screen.getByRole("switch", { name: EN["button.disabled"] }));
    expect(stageInput.disabled).toBe(true);
    expect(codeTextOfDemo("Slider.tsx")).toContain("\n  disabled\n");

    // Gallery endpoints + disabled + RTL mounted outside chrome
    const gal = document.querySelector("[data-slider-gallery]") as HTMLElement;
    expect(gal.querySelectorAll('input[type="range"]').length).toBe(6);
    expect(gal.querySelector("[data-slider-rtl]")?.getAttribute("dir")).toBe("rtl");
    expect(gal.querySelector("input[disabled]")).not.toBeNull();

    fireEvent.click(screen.getByRole("button", { name: EN["workbench.reset"] }));
    expect(stageInput.value).toBe("40");
    expect(codeTextOfDemo("Slider.tsx")).toContain("min={0}");
    expect(codeTextOfDemo("Slider.tsx")).not.toContain("step=");
    expect(codeTextOfDemo("Slider.tsx")).toContain("value={40}");
    expect(codeTextOfDemo("Slider.tsx")).toContain("min={0}");
    expect(codeTextOfDemo("Slider.tsx")).toContain("max={100}");
    expect(SLIDER_DEFAULTS.value).toBe(40);
    expect(SEGMENTED_DEFAULTS.value).toBe("quick");
    expect(SEGMENTED_OPTION_SETS.pair).toHaveLength(2);
  });

  it("TypeScript-checks generated Segmented and Slider snippets and renders byte-identical DOM to props", async () => {
    const files: Record<string, string> = {};
    const segPropsList: SegmentedProps<string>[] = [];
    const slPropsList: SliderProps[] = [];
    let i = 0;
    for (const optionSet of ["pair", "triple", "wrap"] as const) {
      for (const size of ["sm", "md"] as const) {
        const model: SegmentedModel = {
          label: i % 2 === 0 ? `Mode "A" & {B}` : `Mode ${i}`,
          optionSet,
          size,
          value: SEGMENTED_OPTION_SETS[optionSet][0].value,
        };
        const props = toSegmentedProps(model);
        files[`seg-${i}`] = segmentedSnippet({ model, props, patch: () => {}, reset: () => {}, invalid: false });
        segPropsList.push(props);
        i++;
      }
    }
    let j = 0;
    for (const range of ["0-100", "0-200", "20-80"] as const) {
      for (const step of [1, 5, 10] as const) {
        for (const disabled of [false, true]) {
          const model: SliderModel = {
            value: range === "20-80" ? 95 : 37,
            range,
            step,
            disabled,
            showDisplay: j % 2 === 0,
          };
          const props = toSliderProps(model);
          files[`sl-${j}`] = sliderSnippet({ model, props, patch: () => {}, reset: () => {}, invalid: false });
          slPropsList.push(props);
          j++;
        }
      }
    }
    const tscRes = runSnippetTsc(
      files,
      [
        `export { Segmented } from "${join(ROOT, "src/elements/Segmented/Segmented.tsx").replaceAll("\\", "/")}";`,
        `export { Slider } from "${join(ROOT, "src/elements/Slider/Slider.tsx").replaceAll("\\", "/")}";`,
        "",
      ].join("\n"),
    );
    expect(tscRes.output, "tsc must pass on all generated tactile snippets").toBe("");
    expect(tscRes.status).toBe(0);

    for (let k = 0; k < segPropsList.length; k++) {
      const out = render(await evaluateSnippet(files[`seg-${k}`]!));
      const ref = render(<Segmented {...segPropsList[k]!} />);
      expect(out.container.innerHTML).toBe(ref.container.innerHTML);
      out.unmount();
      ref.unmount();
    }
    for (let k = 0; k < slPropsList.length; k++) {
      const out = render(await evaluateSnippet(files[`sl-${k}`]!));
      const ref = render(<Slider {...slPropsList[k]!} />);
      expect(out.container.innerHTML).toBe(ref.container.innerHTML);
      out.unmount();
      ref.unmount();
    }
  }, 60_000);
});

/* ── Real-browser computed style & geometry proof ───────────────────────── */

interface PageLike {
  setViewport(opts: {
    width: number;
    height: number;
    deviceScaleFactor?: number;
    hasTouch?: boolean;
    isMobile?: boolean;
  }): Promise<void>;
  emulateMediaFeatures(features: Array<{ name: string; value: string }>): Promise<void>;
  setContent(html: string, opts?: { waitUntil?: string }): Promise<void>;
  close(): Promise<void>;
  evaluate<R, A extends unknown[]>(fn: string | ((...args: A) => R | Promise<R>), ...args: A): Promise<R>;
  mouse: {
    move(x: number, y: number, opts?: { steps?: number }): Promise<void>;
    down(): Promise<void>;
    up(): Promise<void>;
  };
  keyboard: { press(key: string): Promise<void> };
  $(selector: string): Promise<ElementHandleLite | null>;
  screenshot(opts?: { encoding?: string }): Promise<string>;
}
interface ElementHandleLite {
  evaluate<R, A extends unknown[]>(fn: (el: Element, ...args: A) => R | Promise<R>, ...args: A): Promise<R>;
  screenshot(opts?: { path?: string; encoding?: string }): Promise<string | Uint8Array>;
}
interface BrowserLike {
  newPage(): Promise<PageLike>;
  close(): Promise<void>;
}

function findBrowserExecutable(): string | null {
  if (process.env.CHROME_PATH && existsSync(process.env.CHROME_PATH)) return process.env.CHROME_PATH;
  for (const p of [
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ]) {
    if (existsSync(p)) return p;
  }
  const cacheRoot = join(homedir(), "Library", "Caches", "ms-playwright");
  if (existsSync(cacheRoot)) {
    for (const kind of ["chromium-", "chromium_headless_shell-"]) {
      for (const entry of readdirSync(cacheRoot)
        .filter((n) => n.startsWith(kind))
        .sort()
        .reverse()) {
        for (const sub of readdirSync(join(cacheRoot, entry))) {
          for (const bin of ["Chromium", "chrome-headless-shell", "chrome"]) {
            const p1 = join(cacheRoot, entry, sub, bin);
            if (existsSync(p1)) return p1;
            const p2 = join(cacheRoot, entry, sub, `${bin}.app`, "Contents", "MacOS", bin);
            if (existsSync(p2)) return p2;
          }
        }
      }
    }
  }
  return null;
}

const browserPath = findBrowserExecutable();
let sharedBrowser: BrowserLike | null = null;
let browserDisplay: BrowserDisplay | null = null;
let cssCache = "";

beforeAll(async () => {
  if (!browserPath) return;
  const compiler = await compile('@import "tailwindcss";\n@import "./src/tokens/index.css";\n', {
    base: ROOT,
    loadStylesheet: async (id, base) => {
      let p: string;
      const rootReq = createRequire(join(ROOT, "package.json"));
      if (id === "tailwindcss") p = rootReq.resolve("tailwindcss/index.css");
      else if (id.startsWith("tailwindcss/")) p = rootReq.resolve(id);
      else p = resolve(base, id);
      return { path: p, content: readFileSync(p, "utf8"), base: dirname(p) };
    },
  });
  // Render all three components to collect their exact runtime classes for Tailwind build
  const htmlSamples = [
    render(<Switch checked label="on" onChange={() => {}} />).container.innerHTML,
    render(<Switch checked={false} label="off" onChange={() => {}} />).container.innerHTML,
    render(<Switch checked disabled label="don" onChange={() => {}} />).container.innerHTML,
    render(<Switch checked={false} disabled label="doff" onChange={() => {}} />).container.innerHTML,
    render(
      <Segmented
        value="a"
        size="sm"
        label="g"
        options={[
          { value: "a", label: "A" },
          { value: "b", label: "B" },
        ]}
        onChange={() => {}}
      />,
    ).container.innerHTML,
    render(
      <Segmented
        value="a"
        label="g"
        options={[
          { value: "a", label: "Alpha" },
          { value: "b", label: "Beta" },
        ]}
        onChange={() => {}}
      />,
    ).container.innerHTML,
  ].join("\n");
  const combinedHtml =
    htmlSamples +
    render(<Slider min={0} max={100} value={40} onChange={() => {}} label="css-sl" display="40" />).container
      .innerHTML +
    render(<Slider min={0} max={100} value={40} disabled onChange={() => {}} label="css-sld" display="40" />).container
      .innerHTML;
  const tokens = new Set<string>([
    "ink-stamp",
    "opacity-70",
    "flex",
    "min-w-0",
    "flex-1",
    "items-center",
    "gap-3",
    "rounded-field",
    "rounded-md",
    "rounded-full",
    "rounded-[calc(var(--radius-md)-2px)]",
  ]);
  for (const m of combinedHtml.matchAll(/class="([^"]+)"/g)) {
    for (const t of m[1]!.split(/\s+/)) if (t && !t.includes('"')) tokens.add(t);
  }
  cssCache = compiler.build([...tokens]);
  cleanup();

  const rootRequire = createRequire(join(ROOT, "package.json"));
  const fromLighthouse = createRequire(rootRequire.resolve("lighthouse"));
  const mod = fromLighthouse("puppeteer-core") as {
    default?: { launch(o: Record<string, unknown>): Promise<BrowserLike> };
    launch?: (o: Record<string, unknown>) => Promise<BrowserLike>;
  };
  const launcher = mod.default ?? (mod as { launch(o: Record<string, unknown>): Promise<BrowserLike> });
  browserDisplay = await startBrowserDisplay();
  sharedBrowser = await launcher.launch({
    executablePath: browserPath,
    headless: !browserDisplay.display,
    ...(browserDisplay.display ? { env: { ...process.env, DISPLAY: browserDisplay.display } } : {}),
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });
}, 60_000);

afterAll(async () => {
  if (sharedBrowser) await sharedBrowser.close();
  if (browserDisplay) await browserDisplay.stop();
}, 30_000);

const COLOR_SCRIPT = `
window.__toRgb = (color, bg) => {
  const cv = document.createElement("canvas");
  cv.width = 1; cv.height = 1;
  const ctx = cv.getContext("2d", { willReadFrequently: true });
  ctx.globalCompositeOperation = "copy";
  ctx.fillStyle = bg || "rgb(255,255,255)";
  ctx.fillRect(0, 0, 1, 1);
  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 1, 1);
  return [...ctx.getImageData(0, 0, 1, 1).data.slice(0, 3)];
};
window.__lum = (rgb) => {
  const f = (v) => { const c = v/255; return c <= 0.04045 ? c/12.92 : Math.pow((c+0.055)/1.055, 2.4); };
  return 0.2126*f(rgb[0]) + 0.7152*f(rgb[1]) + 0.0722*f(rgb[2]);
};
window.__cr = (a, b) => { const la = window.__lum(a), lb = window.__lum(b); return (Math.max(la,lb)+0.05)/(Math.min(la,lb)+0.05); };
`;

describe("real-browser tactile computed styles, motion & RTL geometry", () => {
  it.skipIf(!browserPath)(
    "Switch dark/black pixel hierarchy (off < thumb < on, black off-track distinguishable from card incl disabled) and thumb-only hover",
    async () => {
      const page = await sharedBrowser!.newPage();
      try {
        await page.setViewport({ width: 1000, height: 700, deviceScaleFactor: 1 });
        await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "no-preference" }]);
        // Extract real Switch HTML via react render in test env once
        const mkSwitch = (checked: boolean, disabled: boolean) => {
          const html = render(
            <Switch checked={checked} disabled={disabled} label={`sw-${checked}-${disabled}`} onChange={() => {}} />,
          ).container.innerHTML;
          cleanup();
          return html.replace("<button", `<button style="position:fixed"`);
        };
        // Use positioned containers instead of fixed on each
        const wrap = (inner: string, left: number, top: number, extra = "") =>
          `<div style="position:fixed;left:${left}px;top:${top}px;padding:0;${extra}">${inner.replace('style="position:fixed"', "")}</div>`;
        const htmlBody = [
          wrap(mkSwitch(false, false), 60, 60),
          wrap(mkSwitch(true, false), 200, 60),
          wrap(mkSwitch(false, true), 340, 60),
          wrap(mkSwitch(true, true), 480, 60),
        ].join("");
        for (const [tier, cls] of [
          ["light", ""],
          ["dark", "dark"],
          ["black", "dark black"],
        ] as const) {
          await page.setContent(
            `<!doctype html><html class="${cls}"><head><style>${cssCache}</style></head><body style="margin:0;background:var(--surface)">${htmlBody}</body></html>`,
            { waitUntil: "load" },
          );
          await page.evaluate(COLOR_SCRIPT);
          const metrics = await page.evaluate(() => {
            const switches = [...document.querySelectorAll('[role="switch"]')] as HTMLButtonElement[];
            return switches.map((sw) => {
              const th = sw.querySelector("span") as HTMLElement;
              const ts = getComputedStyle(sw),
                cs = getComputedStyle(th);
              const bg = ts.backgroundColor;
              return {
                trackBg: bg,
                trackBgImg: ts.backgroundImage,
                trackShadow: ts.boxShadow,
                stamp: ts.getPropertyValue("--stamp-sheen").trim(),
                thumbBg: cs.backgroundColor,
                thumbScale: cs.scale,
                thumbBoxShadow: cs.boxShadow,
                disabled: sw.disabled,
                transitionProp: cs.transitionProperty,
              };
            });
          });
          const cardRgb = await page.evaluate(() => window.__toRgb("rgb(0,0,0)"));
          void cardRgb;
          const cardBgRgb = await page.evaluate(() => {
            const b = getComputedStyle(document.body).backgroundColor;
            return window.__toRgb(b, b);
          });
          const toRgb = async (cssColor: string) => page.evaluate((c) => window.__toRgb(c), cssColor);

          const offThumbRgb = await toRgb(metrics[0]!.thumbBg);
          const offTrackRgb = await toRgb(metrics[0]!.trackBg);
          const onTrackRgb = await toRgb(metrics[1]!.trackBg);
          if (tier === "light") {
            expect(lumRgb(offThumbRgb), "light ivory knob lighter than off-track").toBeGreaterThan(lumRgb(offTrackRgb));
          } else {
            expect(contrastRgb(offThumbRgb, offTrackRgb), `${tier} knob vs off-track`).toBeGreaterThanOrEqual(2.5);
          }
          expect(metrics[0]!.thumbScale).toBe("1");
          expect(metrics[1]!.thumbBoxShadow).toContain("inset");

          if (tier !== "light") {
            expect(lumRgb(offTrackRgb)).toBeLessThan(lumRgb(offThumbRgb));
            expect(lumRgb(offThumbRgb)).toBeLessThan(lumRgb(onTrackRgb));
            // Off-track vs card on dark/black (and disabled track has visible ring shadow)
            const offVsCard = contrastRgb(offTrackRgb, cardBgRgb);
            expect(metrics[2]!.trackShadow, `${tier} off-track shadow/rim present`).not.toBe("none");
            expect(metrics[2]!.disabled).toBe(true);
            if (tier === "black") expect(offVsCard).toBeGreaterThan(1.08);
          }

          // Fine-pointer hover: thumb-only scale 1.06, track static (stamp stays 0, trackBg unchanged)
          await page.mouse.move(60 + 22, 60 + 12, { steps: 4 });
          await new Promise((r) => setTimeout(r, 300));
          const hoverOff = await page.evaluate(() => {
            const sw = document.querySelectorAll('[role="switch"]')[0] as HTMLButtonElement;
            const cs = getComputedStyle(sw),
              ts = getComputedStyle(sw.querySelector("span")!);
            return {
              scale: ts.scale,
              trackBg: cs.backgroundColor,
              stamp: cs.getPropertyValue("--stamp-sheen").trim(),
              trProp: ts.transitionProperty,
            };
          });
          expect(hoverOff.scale, `${tier} enabled hover thumb scale`).toBe("1.06");
          expect(hoverOff.trackBg, `${tier} track color not glowing on hover`).toBe(metrics[0]!.trackBg);
          expect(hoverOff.trProp).toContain("translate");

          // Hover on-state switch: --stamp-sheen stays 0 (no glowing track)
          await page.mouse.move(200 + 22, 60 + 12, { steps: 4 });
          await new Promise((r) => setTimeout(r, 300));
          const hoverOn = await page.evaluate(() => {
            const sw = document.querySelectorAll('[role="switch"]')[1] as HTMLButtonElement;
            return {
              scale: getComputedStyle(sw.querySelector("span")!).scale,
              stamp: getComputedStyle(sw).getPropertyValue("--stamp-sheen").trim(),
              trackBg: getComputedStyle(sw).backgroundColor,
            };
          });
          expect(hoverOn.scale).toBe("1.06");
          expect(hoverOn.stamp).toBe("0");
          expect(hoverOn.trackBg).toBe(metrics[1]!.trackBg);

          // Hover disabled switch: scale stays 1
          await page.mouse.move(340 + 22, 60 + 12, { steps: 4 });
          await new Promise((r) => setTimeout(r, 300));
          const hoverDis = await page.evaluate(
            () => getComputedStyle(document.querySelectorAll('[role="switch"]')[2]!.querySelector("span")!).scale,
          );
          await page.mouse.move(2, 2);
          expect(hoverDis, `${tier} disabled hover thumb scale static`).toBe("1");
        }

        // Travel overshoot LTR and RTL via real CSS class toggle (ease-spring travel on translate)
        await page.setContent(
          `<!doctype html><html class="dark"><head><style>${cssCache}</style></head><body style="margin:0;background:var(--surface)">${htmlBody}</body></html>`,
          { waitUntil: "load" },
        );
        const ltrTravel = await page.evaluate(async () => {
          const sw = document.querySelectorAll('[role="switch"]')[0] as HTMLButtonElement;
          const th = sw.querySelector("span") as HTMLElement;
          const samples: number[] = [];
          th.classList.remove("translate-x-0");
          th.classList.add("translate-x-5", "rtl:-translate-x-5");
          const t0 = performance.now();
          await new Promise((r) => {
            const loop = () => {
              samples.push(th.getBoundingClientRect().left - sw.getBoundingClientRect().left);
              if (performance.now() - t0 < 520) requestAnimationFrame(loop);
              else r(null);
            };
            requestAnimationFrame(loop);
          });
          const end = th.getBoundingClientRect().left - sw.getBoundingClientRect().left;
          return { startDx: 2, endDx: end, maxDx: Math.max(...samples), overshoot: Math.max(...samples) - end };
        });
        expect(ltrTravel.endDx).toBeCloseTo(22, 1);
        expect(ltrTravel.overshoot, "LTR travel overshoot <= 0.6px").toBeLessThanOrEqual(0.6);
        expect(ltrTravel.overshoot).toBeGreaterThan(0.1);

        // RTL: off sits at right (dx~22), on translate-x-5 rtl:-translate-x-5 moves logically left to dx~2
        const rtlHtml = `<div dir="rtl" style="position:fixed;left:60px;top:200px">${mkSwitch(false, false)}</div>`;
        await page.setContent(
          `<!doctype html><html class="dark" dir="rtl"><head><style>${cssCache}</style></head><body style="margin:0;background:var(--surface)">${rtlHtml}</body></html>`,
          { waitUntil: "load" },
        );
        const rtlTravel = await page.evaluate(async () => {
          const sw = document.querySelector('[role="switch"]') as HTMLButtonElement;
          const th = sw.querySelector("span") as HTMLElement;
          const beforeDx = th.getBoundingClientRect().left - sw.getBoundingClientRect().left;
          const samples: number[] = [];
          th.classList.remove("translate-x-0");
          th.classList.add("translate-x-5", "rtl:-translate-x-5");
          const t0 = performance.now();
          await new Promise((r) => {
            const loop = () => {
              samples.push(th.getBoundingClientRect().left - sw.getBoundingClientRect().left);
              if (performance.now() - t0 < 520) requestAnimationFrame(loop);
              else r(null);
            };
            requestAnimationFrame(loop);
          });
          const endDx = th.getBoundingClientRect().left - sw.getBoundingClientRect().left;
          return { beforeDx, endDx, minDx: Math.min(...samples), overshoot: endDx - Math.min(...samples) };
        });
        expect(rtlTravel.beforeDx).toBeCloseTo(22, 0); // RTL off knob starts on right
        expect(rtlTravel.endDx).toBeCloseTo(2, 0); // RTL on knob moves to left
        expect(rtlTravel.overshoot, "RTL travel overshoot <= 0.6px").toBeLessThanOrEqual(0.6);
      } finally {
        await page.close();
      }
    },
    60_000,
  );

  it.skipIf(!browserPath)(
    "Switch touch & reduced-motion keep static thumb and static material",
    async () => {
      const page = await sharedBrowser!.newPage();
      try {
        await page.setViewport({
          width: 800,
          height: 500,
          deviceScaleFactor: 1,
          hasTouch: true,
          isMobile: true,
        } as never);
        const mkSwitch = render(<Switch checked label="on" onChange={() => {}} />).container.innerHTML;
        cleanup();
        await page.setContent(
          `<!doctype html><html class="dark"><head><style>${cssCache}</style></head><body style="margin:0;background:var(--surface)"><div style="position:fixed;left:60px;top:60px">${mkSwitch}</div></body></html>`,
          { waitUntil: "load" },
        );
        const cdp = await (
          page as unknown as {
            createCDPSession(): Promise<{ send(m: string, p?: unknown): Promise<unknown>; detach(): Promise<void> }>;
          }
        ).createCDPSession();
        await cdp.send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
        await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: 80, y: 72 }] });
        await new Promise((r) => setTimeout(r, 150));
        const touchScale = await page.evaluate(
          () => getComputedStyle(document.querySelector('[role="switch"] span')!).scale,
        );
        await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
        expect(touchScale, "touch hover never scales thumb").toBe("1");
        await cdp.send("Emulation.setTouchEmulationEnabled", { enabled: false });
        await cdp.detach();

        await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
        await page.mouse.move(80, 72);
        await new Promise((r) => setTimeout(r, 150));
        const rmScale = await page.evaluate(
          () => getComputedStyle(document.querySelector('[role="switch"] span')!).scale,
        );
        expect(rmScale, "reduced motion keeps static scale 1").toBe("1");
      } finally {
        await page.close();
      }
    },
    60_000,
  );

  it.skipIf(!browserPath)(
    "Segmented selected satin face, non-overshooting color tracks, wrapped 390 fit and Slider 1:1/RTL/disabled",
    async () => {
      const page = await sharedBrowser!.newPage();
      try {
        await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1 });
        await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "no-preference" }]);
        // Render long-label wrapped Segmented at 390 width and Slider LTR/RTL/disabled specimens
        const segHtml = render(
          <Segmented
            value="wrap"
            label="wrap"
            options={[
              { value: "a", label: "News & sources" },
              { value: "b", label: "Community discussions" },
              { value: "c", label: "Academic papers" },
            ]}
            onChange={() => {}}
          />,
        ).container.innerHTML;
        cleanup();
        const sliderHtml = `<input type="range" class="zj-range min-w-0 flex-1" min="0" max="100" step="5" value="40" style="--range-progress:40%;width:280px" aria-label="s" />`;
        for (const [tier, cls] of [
          ["light", ""],
          ["dark", "dark"],
          ["black", "dark black"],
        ] as const) {
          await page.setContent(
            `<!doctype html><html class="${cls}"><head><style>${cssCache}</style></head><body style="margin:0;background:var(--bg)"><div style="padding:12px">${segHtml}</div><div style="padding:12px;width:320px">${sliderHtml}</div><div dir="rtl" style="padding:12px;width:320px" id="rtlWrap"><input id="rtlRange" type="range" class="zj-range min-w-0 flex-1" min="0" max="100" value="40" style="--range-progress:40%;width:280px" aria-label="r" /></div><fieldset disabled id="segDis"><div id="segDisMount"></div></fieldset></body></html>`,
            { waitUntil: "load" },
          );
          await page.evaluate(COLOR_SCRIPT);
          // Inject disabled Segmented HTML into fieldset
          const disSeg = render(
            <Segmented
              value="a"
              label="dg"
              options={[
                { value: "a", label: "Selected" },
                { value: "b", label: "Other" },
              ]}
              onChange={() => {}}
            />,
          ).container.innerHTML;
          cleanup();
          await page.evaluate((h) => {
            document.getElementById("segDisMount")!.innerHTML = h;
          }, disSeg);

          const segMetrics = await page.evaluate(() => {
            const radios = [...document.querySelectorAll('[role="radio"]')] as HTMLButtonElement[];
            const stageRadios = radios.slice(0, 3);
            const sel = stageRadios[0]!;
            const cs = getComputedStyle(sel);
            const tops = stageRadios.map((r) => Math.round(r.getBoundingClientRect().top));
            const maxRight = Math.max(...stageRadios.map((r) => r.getBoundingClientRect().right));
            const textContrast = (el: HTMLElement) => {
              const st = getComputedStyle(el);
              // Text sits on bg-accent-strong for selected, on page bg for idle
              const bgRgb =
                el.getAttribute("aria-checked") === "true"
                  ? window.__toRgb(st.backgroundColor, getComputedStyle(document.body).backgroundColor)
                  : window.__toRgb(getComputedStyle(document.body).backgroundColor, "rgb(255,255,255)");
              return window.__cr(window.__toRgb(st.color), bgRgb);
            };
            const disSel = document.querySelectorAll('#segDis [role="radio"]')[0] as HTMLElement;
            return {
              overflow: document.documentElement.scrollWidth > window.innerWidth,
              rows: new Set(tops).size,
              maxRight,
              selectedBg: cs.backgroundColor,
              selectedFg: cs.color,
              stamp: cs.getPropertyValue("--stamp-sheen").trim(),
              alpha: cs.getPropertyValue("--sheen-alpha").trim(),
              transitionProp: cs.transitionProperty,
              transitionDur: cs.transitionDuration,
              transitionTiming: cs.transitionTimingFunction,
              selContrast: textContrast(sel),
              idleContrast: textContrast(stageRadios[1]!),
              disSelContrast: (() => {
                // fieldset disabled opacity comes from Button disabled:opacity-50 — compute text vs pill composited together
                const st = getComputedStyle(disSel);
                return { color: st.color, bg: st.backgroundColor, opacity: st.opacity };
              })(),
            };
          });
          expect(segMetrics.overflow, `${tier} no horizontal overflow on wrapped 390 Segmented`).toBe(false);
          expect(segMetrics.rows, `${tier} wide options wrap to multiple rows`).toBeGreaterThan(1);
          expect(segMetrics.selContrast, `${tier} selected label contrast`).toBeGreaterThanOrEqual(4.5);
          expect(segMetrics.idleContrast, `${tier} idle label contrast`).toBeGreaterThanOrEqual(4.5);
          expect(segMetrics.stamp).toBe("0");
          expect(segMetrics.alpha).toBe("0");
          expect(segMetrics.transitionProp).not.toContain("all");
          expect(segMetrics.transitionProp).not.toContain("transform");
          expect(segMetrics.transitionProp).toContain("background-color");
          expect(segMetrics.transitionDur).toBe("0.15s");
          // Parse cubic-bezier y2 for overshoot check (must be <= 1.0)
          const cb = segMetrics.transitionTiming
            .match(/cubic-bezier\(([^)]+)\)/)?.[1]
            ?.split(",")
            .map(Number);
          if (cb) expect(cb[3]).toBeLessThanOrEqual(1.0);

          // Slider native 1:1 value/progress + painted thumb center (LTR & RTL, no position lag)
          const paintThumbCenter = async (selector: string) => {
            const h = await page.$(selector);
            const b64 = (await h!.screenshot({ encoding: "base64" })) as string;
            return page.evaluate(
              async (imgData, surfHexArg) => {
                const im = new Image();
                im.src = `data:image/png;base64,${imgData}`;
                await im.decode();
                const cv = document.createElement("canvas");
                cv.width = im.width;
                cv.height = im.height;
                const ctx = cv.getContext("2d")!;
                ctx.drawImage(im, 0, 0);
                const scv = document.createElement("canvas");
                scv.width = 1;
                scv.height = 1;
                const sctx = scv.getContext("2d")!;
                sctx.fillStyle = surfHexArg;
                sctx.fillRect(0, 0, 1, 1);
                const sd = sctx.getImageData(0, 0, 1, 1).data;
                const sr = sd[0]!,
                  sg = sd[1]!,
                  sb = sd[2]!;
                const cy = Math.floor(im.height / 2);
                const row = ctx.getImageData(0, cy, im.width, 1).data;
                let bestLen = 0,
                  bestCenter = -1,
                  curStart = -1,
                  curLen = 0;
                for (let x = 0; x <= im.width; x++) {
                  const match =
                    x < im.width &&
                    Math.abs(row[x * 4]! - sr) <= 6 &&
                    Math.abs(row[x * 4 + 1]! - sg) <= 6 &&
                    Math.abs(row[x * 4 + 2]! - sb) <= 6;
                  if (match) {
                    if (curStart < 0) curStart = x;
                    curLen++;
                  } else {
                    if (curLen > bestLen) {
                      bestLen = curLen;
                      bestCenter = curStart + (curLen - 1) / 2;
                    }
                    curStart = -1;
                    curLen = 0;
                  }
                }
                return { centerX: bestCenter, runLen: bestLen };
              },
              b64,
              surfHex,
            );
          };

          const surfHex = await page.evaluate(() =>
            getComputedStyle(document.documentElement).getPropertyValue("--surface").trim(),
          );
          await page.evaluate(() => {
            const inp = document.querySelector('input[aria-label="s"]') as HTMLInputElement;
            inp.value = "20";
            inp.style.setProperty("--range-progress", "20%");
          });
          const pxL20 = await paintThumbCenter('input[aria-label="s"]');
          await page.evaluate(() => {
            const inp = document.querySelector('input[aria-label="s"]') as HTMLInputElement;
            inp.value = "80";
            inp.style.setProperty("--range-progress", "80%");
          });
          const pxL80 = await paintThumbCenter('input[aria-label="s"]');
          expect(pxL20.runLen, `${tier} thumb face painted ~20px wide`).toBeGreaterThan(14);
          expect(pxL80.centerX, `${tier} slider thumb moves right 1:1 with value`).toBeGreaterThan(pxL20.centerX + 80);

          await page.evaluate(() => {
            const inp = document.getElementById("rtlRange") as HTMLInputElement;
            inp.value = "20";
            inp.style.setProperty("--range-progress", "20%");
          });
          const pxRtl20 = await paintThumbCenter("#rtlRange");
          expect(pxRtl20.centerX, `${tier} RTL thumb at value 20 sits on right`).toBeGreaterThan(120);

          const slBox = await page.evaluate(() => {
            const r = (document.querySelector('input[aria-label="s"]') as HTMLInputElement).getBoundingClientRect();
            return { x: r.left, y: r.top, w: r.width, h: r.height };
          });
          await page.mouse.move(2, 2);
          await new Promise((r) => setTimeout(r, 250));
          const restNoHoverShot = (await (await page.$('input[aria-label="s"]'))!.screenshot({
            encoding: "base64",
          })) as string;
          await page.mouse.move(slBox.x + slBox.w * 0.8, slBox.y + slBox.h / 2, { steps: 4 });
          await new Promise((r) => setTimeout(r, 250));
          const afterHoverShot = (await (await page.$('input[aria-label="s"]'))!.screenshot({
            encoding: "base64",
          })) as string;
          await page.mouse.move(2, 2);
          expect(afterHoverShot, `${tier} slider hover paints visible thumb ring`).not.toBe(restNoHoverShot);
        }

        // Disabled Slider legibility measured on real route? Static wrapper opacity-70 check here:
        await page.setContent(
          `<!doctype html><html class="black"><head><style>${cssCache}</style></head><body style="margin:0;background:var(--surface)"><div style="width:300px;padding:20px"><div class="flex min-w-0 flex-1 items-center gap-3 opacity-70"><input id="disR" type="range" disabled class="zj-range min-w-0 flex-1" min="0" max="100" value="40" style="--range-progress:40%" /></div></div></body></html>`,
          { waitUntil: "load" },
        );
        const disInfo = await page.evaluate(() => {
          const inp = document.getElementById("disR") as HTMLInputElement;
          return { disabled: inp.disabled, opacity: getComputedStyle(inp.parentElement!).opacity };
        });
        expect(disInfo.disabled).toBe(true);
        expect(disInfo.opacity).toBe("0.7");
        const disB64 = (await (await page.$("#disR"))!.screenshot({ encoding: "base64" })) as string;
        const nonCardCount = await page.evaluate(async (imgData) => {
          const im = new Image();
          im.src = `data:image/png;base64,${imgData}`;
          await im.decode();
          const cv = document.createElement("canvas");
          cv.width = im.width;
          cv.height = im.height;
          const ctx = cv.getContext("2d")!;
          ctx.drawImage(im, 0, 0);
          // Card bg on black is rgb(11,11,12) --surface
          const d = ctx.getImageData(0, 0, im.width, im.height).data;
          let count = 0;
          for (let i = 0; i < d.length; i += 4) {
            if (Math.abs(d[i]! - 11) > 8 || Math.abs(d[i + 1]! - 11) > 8 || Math.abs(d[i + 2]! - 12) > 8) count++;
          }
          return count;
        }, disB64);
        expect(
          nonCardCount,
          "black disabled slider paints visible track + thumb pixels (not washed out)",
        ).toBeGreaterThan(600);
      } finally {
        await page.close();
      }
    },
    60_000,
  );
});

/* ── REVISE blockers: bounded Segmented tray radius & single Slider focus indicator ── */

describe("REVISE blocker 1 & 2 durable contracts", () => {
  it("Segmented renders single-row default as full pill (root & options rounded-full) via local cn()/exports while keeping geometry overrides host-overridable", () => {
    const opts = [
      { value: "a", label: "Alpha" },
      { value: "b", label: "Beta" },
    ];
    const { container, rerender } = render(<Segmented value="a" options={opts} onChange={() => {}} label="g" />);
    const mdGroup = container.querySelector('[role="radiogroup"]') as HTMLElement;
    // Unmeasured jsdom layout keeps SSR single-row pill default
    expect(mdGroup.classList.contains("rounded-full")).toBe(true);
    expect(mdGroup.classList.contains("rounded-field")).toBe(false);
    expect(mdGroup.classList.contains("rounded-md")).toBe(false);
    expect(mdGroup.classList.contains("p-1")).toBe(true);
    expect(mdGroup.classList.contains("flex-wrap")).toBe(true);
    for (const opt of mdGroup.querySelectorAll('[role="radio"]')) {
      expect(opt.classList.contains("rounded-full")).toBe(true);
      expect(opt.classList.contains("rounded-md")).toBe(false);
    }
    const selMd = mdGroup.querySelector('[role="radio"]') as HTMLElement;
    expect(selMd.classList.contains("ink-stamp")).toBe(true);

    rerender(<Segmented value="a" size="sm" options={opts} onChange={() => {}} label="g" />);
    const smGroup = container.querySelector('[role="radiogroup"]') as HTMLElement;
    expect(smGroup.classList.contains("rounded-full")).toBe(true);
    expect(smGroup.classList.contains("p-0.5")).toBe(true);
    expect(smGroup.classList.contains("rounded-md")).toBe(false);
    for (const opt of smGroup.querySelectorAll('[role="radio"]')) {
      expect(opt.classList.contains("rounded-full")).toBe(true);
    }

    rerender(<Segmented value="a" options={opts} onChange={() => {}} label="g" className="rounded-card" />);
    const overrideGroup = container.querySelector('[role="radiogroup"]') as HTMLElement;
    expect(overrideGroup.classList.contains("rounded-card")).toBe(true);
    expect(overrideGroup.classList.contains("rounded-full")).toBe(false);

    expect(fragments.SEGMENT).toContain("rounded-full");
    expect(fragments.SEGMENT_ITEM).toContain("rounded-full");
  });

  it("base.css suppresses range host :focus-visible outline while retaining enabled thumb focus ring rules", () => {
    const base = readCss("base.css");
    const hostRule = ruleBody(base, 'input[type="range"].zj-range:focus-visible {');
    expect(hostRule).toContain("outline: none");
    expect(hostRule).not.toContain("box-shadow");
    for (const sel of [
      'input[type="range"].zj-range:focus-visible:not(:disabled)::-webkit-slider-thumb {',
      'input[type="range"].zj-range:focus-visible:not(:disabled)::-moz-range-thumb {',
    ]) {
      const body = ruleBody(base, sel);
      expect(body).toContain("box-shadow:");
      expect(body).toContain("var(--shadow-keycap)");
    }
  });

  it.skipIf(!browserPath)(
    "live Segmented radii & containment: 1-row full pill track + full pill options, 2/4-row bounded concentric tray with >= padding clearance in light/dark/black at 390 & desktop",
    async () => {
      const page = await sharedBrowser!.newPage();
      const cacheDir = join(ROOT, "node_modules/.cache/zj-tactile-seg-live");
      try {
        const compiler = await compile('@import "tailwindcss";\n@import "./src/tokens/index.css";\n', {
          base: ROOT,
          loadStylesheet: async (id, base) => {
            let p: string;
            const rootReq = createRequire(join(ROOT, "package.json"));
            if (id === "tailwindcss") p = rootReq.resolve("tailwindcss/index.css");
            else if (id.startsWith("tailwindcss/")) p = rootReq.resolve(id);
            else p = resolve(base, id);
            return { path: p, content: readFileSync(p, "utf8"), base: dirname(p) };
          },
        });
        const wideLabels = ["News & sources", "Community discussions", "Academic papers", "Open repositories"];
        const twoRowLabels = ["News & sources", "Discussions", "Papers", "Repos"];
        const toOpts = (labels: string[]) => labels.map((l) => ({ value: l, label: l }));
        const specs = [
          {
            key: "md-1row",
            size: "md" as const,
            labels: ["Quick", "Pro"],
            boxW: 324,
            rows: 1,
            radius: 0,
            optRadius: 0,
            pad: 4,
          },
          {
            key: "md-2row-324",
            size: "md" as const,
            labels: twoRowLabels,
            boxW: 324,
            rows: 2,
            radius: 10.5,
            optRadius: 6.5,
            pad: 4,
          },
          {
            key: "md-4row",
            size: "md" as const,
            labels: wideLabels,
            boxW: 230,
            rows: 4,
            radius: 10.5,
            optRadius: 6.5,
            pad: 4,
          },
          {
            key: "sm-1row",
            size: "sm" as const,
            labels: ["Quick", "Pro"],
            boxW: 324,
            rows: 1,
            radius: 0,
            optRadius: 0,
            pad: 2,
          },
          {
            key: "sm-2row-324",
            size: "sm" as const,
            labels: twoRowLabels,
            boxW: 324,
            rows: 2,
            radius: 6.5,
            optRadius: 4.5,
            pad: 2,
          },
          {
            key: "sm-4row",
            size: "sm" as const,
            labels: wideLabels,
            boxW: 230,
            rows: 4,
            radius: 6.5,
            optRadius: 4.5,
            pad: 2,
          },
        ];
        const clsSet = new Set<string>([
          "rounded-field",
          "rounded-md",
          "rounded-full",
          "rounded-[calc(var(--radius-md)-2px)]",
          "bg-surface-2",
        ]);
        for (const s of specs) {
          const html = render(
            <Segmented
              value={s.labels[0]!}
              size={s.size}
              options={toOpts(s.labels)}
              onChange={() => {}}
              label={s.key}
            />,
          ).container.innerHTML;
          cleanup();
          for (const m of html.matchAll(/class="([^"]+)"/g)) for (const t of m[1]!.split(/\s+/)) clsSet.add(t);
        }
        const testCss = compiler.build([...clsSet]);

        // Real React IIFE bundle so layout effect + local ResizeObserver run in Chrome
        mkdirSync(cacheDir, { recursive: true });
        const entryPath = join(cacheDir, "entry.tsx");
        writeFileSync(
          entryPath,
          `import React from "react";
import { createRoot, type Root } from "react-dom/client";
import { Segmented } from "${join(ROOT, "src/elements/Segmented/Segmented.tsx").replaceAll("\\", "/")}";
let root: Root | null = null;
(window as unknown as Record<string, unknown>).__renderSeg = (key: string, boxW: number, size: "md" | "sm", labels: string[]) => {
  const el = document.getElementById("root")!;
  if (!root) root = createRoot(el);
  root.render(
    <div style={{ position: "fixed", left: 20, top: 20, width: boxW, background: "var(--surface)" }}>
      <Segmented value={labels[0]} size={size} options={labels.map((l) => ({ value: l, label: l }))} onChange={() => {}} label={key} />
    </div>,
  );
};
`,
        );
        const { build } = await import(pathToFileURL(createRequire(join(ROOT, "package.json")).resolve("vite")).href);
        const out = (await build({
          configFile: false,
          logLevel: "silent",
          root: ROOT,
          define: { "process.env.NODE_ENV": JSON.stringify("development") },
          build: { write: false, lib: { entry: entryPath, formats: ["iife"], name: "TactileSeg" } },
        })) as Array<{ output: Array<{ type: string; code?: string }> }>;
        const segJs = out[0]!.output.find((o) => o.type === "chunk")!.code!;

        for (const vp of [
          { width: 390, height: 844, tag: "390" },
          { width: 1440, height: 960, tag: "desktop-stage" },
        ]) {
          await page.setViewport({ width: vp.width, height: vp.height, deviceScaleFactor: 2 });
          await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "no-preference" }]);
          for (const [tier, htmlCls] of [
            ["light", ""],
            ["dark", "dark"],
            ["black", "dark black"],
          ] as const) {
            for (const s of specs) {
              await page.setContent(
                `<!doctype html><html class="${htmlCls}"><head><style>${testCss}</style></head><body style="margin:0;background:var(--bg)"><div id="root"></div><script>${segJs.replace(/<\/script/gi, "<\\/script")}</script></body></html>`,
                { waitUntil: "load" },
              );
              await page.evaluate(
                ({ key, boxW, size, labels }) => {
                  (
                    window as unknown as Record<string, unknown> & {
                      __renderSeg: (a: string, b: number, c: string, d: string[]) => void;
                    }
                  ).__renderSeg(key, boxW, size, labels);
                },
                { key: s.key, boxW: s.boxW, size: s.size, labels: s.labels },
              );
              await sleep(250);
              const trayHandle = (await page.$(`[aria-label="${s.key}"]`))!;
              const geom = await trayHandle.evaluate((tray) => {
                const tcs = getComputedStyle(tray);
                const tr = tray.getBoundingClientRect();
                const R = Math.min(Number.parseFloat(tcs.borderTopLeftRadius) || 0, tr.width / 2, tr.height / 2);
                const sdf = (x: number, y: number, w: number, h: number, rad: number) => {
                  const qx = Math.abs(x - w / 2) - (w / 2 - rad);
                  const qy = Math.abs(y - h / 2) - (h / 2 - rad);
                  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - rad;
                };
                const opts = [...tray.querySelectorAll('[role="radio"]')] as HTMLElement[];
                const firstOcs = getComputedStyle(opts[0]!);
                const firstOptH = opts[0]!.getBoundingClientRect().height;
                let minClearance = Infinity;
                for (const o of opts) {
                  const r = o.getBoundingClientRect();
                  const ocs = getComputedStyle(o);
                  const ox = r.left - tr.left,
                    oy = r.top - tr.top,
                    w = r.width,
                    h = r.height;
                  const rOpt = Math.min(Number.parseFloat(ocs.borderTopLeftRadius) || 0, w / 2, h / 2);
                  for (let k = 0; k <= 40; k++) {
                    const t = k / 40;
                    const xs = [ox + rOpt + (w - 2 * rOpt) * t, ox + w, ox + w - rOpt - (w - 2 * rOpt) * t, ox];
                    const ys = [oy, oy + rOpt + (h - 2 * rOpt) * t, oy + h, oy + h - rOpt - (h - 2 * rOpt) * t];
                    for (let i = 0; i < 4; i++) {
                      const c = -sdf(xs[i]!, ys[i]!, tr.width, tr.height, R);
                      if (c < minClearance) minClearance = c;
                    }
                  }
                  const arcs: Array<[number, number, number, number]> = [
                    [ox + rOpt, oy + rOpt, Math.PI, Math.PI * 1.5],
                    [ox + w - rOpt, oy + rOpt, Math.PI * 1.5, Math.PI * 2],
                    [ox + w - rOpt, oy + h - rOpt, 0, Math.PI * 0.5],
                    [ox + rOpt, oy + h - rOpt, Math.PI * 0.5, Math.PI],
                  ];
                  for (const [cx, cy, a0, a1] of arcs) {
                    for (let k = 0; k <= 40; k++) {
                      const a = a0 + ((a1 - a0) * k) / 40;
                      const c = -sdf(cx + rOpt * Math.cos(a), cy + rOpt * Math.sin(a), tr.width, tr.height, R);
                      if (c < minClearance) minClearance = c;
                    }
                  }
                }
                const tops = new Set(opts.map((o) => Math.round(o.getBoundingClientRect().top)));
                return {
                  w: tr.width,
                  h: tr.height,
                  rows: tops.size,
                  radiusCss: tcs.borderTopLeftRadius,
                  optRadiusCss: firstOcs.borderTopLeftRadius,
                  optH: firstOptH,
                  R,
                  borderW: Number.parseFloat(tcs.borderLeftWidth) || 0,
                  minClearance,
                  trayBgColor: tcs.backgroundColor,
                };
              });
              // Isolate tray background paint from pill shadow/transition for pixel check
              await trayHandle.evaluate((tray) => {
                for (const o of tray.querySelectorAll<HTMLElement>('[role="radio"]')) {
                  o.style.transition = "none";
                  o.style.boxShadow = "none";
                }
              });
              await sleep(60);
              const b64 = (await trayHandle.screenshot({ encoding: "base64" })) as string;
              const paintedCornersOk = await page.evaluate(
                async (imgData, W, H, R, bgCss) => {
                  const im = new Image();
                  im.src = `data:image/png;base64,${imgData}`;
                  await im.decode();
                  const cv = document.createElement("canvas");
                  cv.width = im.width;
                  cv.height = im.height;
                  const ctx = cv.getContext("2d")!;
                  ctx.drawImage(im, 0, 0);
                  const scv = document.createElement("canvas");
                  scv.width = 1;
                  scv.height = 1;
                  const sctx = scv.getContext("2d")!;
                  sctx.fillStyle = bgCss;
                  sctx.fillRect(0, 0, 1, 1);
                  const bg = [...sctx.getImageData(0, 0, 1, 1).data.slice(0, 3)];
                  const scaleX = im.width / W,
                    scaleY = im.height / H;
                  const pad = R < 15 ? 2 : 4;
                  const bandR = R - pad / 2;
                  const off = R - bandR * Math.SQRT1_2;
                  const pts = [
                    [off, off],
                    [W - off, off],
                    [off, H - off],
                    [W - off, H - off],
                  ];
                  return pts.map(([x, y]) => {
                    const d = [
                      ...ctx.getImageData(Math.round(x! * scaleX), Math.round(y! * scaleY), 1, 1).data.slice(0, 3),
                    ];
                    const maxDelta = Math.max(
                      Math.abs(d[0]! - bg[0]!),
                      Math.abs(d[1]! - bg[1]!),
                      Math.abs(d[2]! - bg[2]!),
                    );
                    return { d, bg, maxDelta };
                  });
                },
                b64,
                geom.w,
                geom.h,
                geom.R,
                geom.trayBgColor,
              );
              const label = `${s.key} [${tier}/${vp.tag}]`;
              if (s.rows === 1) {
                // Single-row: outer and options are true full pills (stadium border-radius)
                expect(
                  Number.parseFloat(geom.radiusCss),
                  `${label} 1-row outer full pill radius`,
                ).toBeGreaterThanOrEqual(geom.h / 2);
                expect(geom.R, `${label} 1-row clamped outer R = h/2`).toBeCloseTo(geom.h / 2, 2);
                expect(
                  Number.parseFloat(geom.optRadiusCss),
                  `${label} 1-row option full pill radius`,
                ).toBeGreaterThanOrEqual(geom.optH / 2);
              } else {
                expect(Number.parseFloat(geom.radiusCss), `${label} multi-row computed tray radius`).toBeCloseTo(
                  s.radius,
                  2,
                );
                expect(Number.parseFloat(geom.optRadiusCss), `${label} multi-row option concentric radius`).toBeCloseTo(
                  s.optRadius,
                  2,
                );
              }
              expect(geom.borderW, `${label} tray border width 0`).toBe(0);
              expect(geom.rows, `${label} exact row count`).toBe(s.rows);
              expect(geom.minClearance, `${label} min option clearance >= padding ${s.pad}px`).toBeGreaterThanOrEqual(
                s.pad - 0.1,
              );
              for (const pc of paintedCornersOk) {
                expect(
                  pc.maxDelta,
                  `${label} corner background pixel painted --surface-2 (delta ${pc.maxDelta})`,
                ).toBeLessThanOrEqual(6);
              }
            }
          }
        }
      } finally {
        await page.close();
        rmSync(cacheDir, { recursive: true, force: true });
      }
    },
    90_000,
  );

  it.skipIf(!browserPath)(
    "Slider keyboard focus suppresses host outline and paints ONLY a localized thumb ring (plain range negative control shows full outline)",
    async () => {
      const page = await sharedBrowser!.newPage();
      try {
        const sliderHtml = render(<Slider min={0} max={100} value={40} onChange={() => {}} label="s" display="40" />)
          .container.innerHTML;
        cleanup();
        const disSliderHtml = render(
          <Slider min={0} max={100} value={40} disabled onChange={() => {}} label="d" display="40" />,
        ).container.innerHTML;
        cleanup();
        await page.setViewport({ width: 900, height: 600, deviceScaleFactor: 2 });
        await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "no-preference" }]);
        for (const [tier, htmlCls] of [
          ["light", ""],
          ["dark", "dark"],
          ["black", "dark black"],
        ] as const) {
          await page.setContent(
            `<!doctype html><html class="${htmlCls}"><head><style>${cssCache}</style></head><body style="margin:0;background:var(--surface)"><div style="position:fixed;left:40px;top:80px;width:280px;padding:16px;background:var(--surface)" id="zjs"><div style="width:240px">${sliderHtml.replace("flex-1", "w-full")}</div></div><div style="position:fixed;left:40px;top:160px;width:240px"><input id="plainR" type="range" min="0" max="100" value="40" style="width:240px" /></div><div style="position:fixed;left:40px;top:240px;width:240px">${disSliderHtml.replace("flex-1", "w-full")}</div></body></html>`,
            { waitUntil: "load" },
          );
          await page.mouse.move(2, 2);
          await sleep(300);
          const inputHandle = await page.$("#zjs input[type='range']");
          const boxHandle = (await page.$("#zjs"))!;
          const restB64 = (await boxHandle.screenshot({ encoding: "base64" })) as string;

          // Genuine keyboard focus via Tab loop
          await page.evaluate(() => {
            document.documentElement.style.scrollBehavior = "auto";
            if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
          });
          await page.keyboard.press("Tab");
          let focused = false;
          for (let i = 0; i < 60; i++) {
            focused = await page.evaluate(
              () => document.activeElement === document.querySelector("#zjs input[type='range']"),
            );
            if (focused) break;
            await page.keyboard.press("Tab");
          }
          await sleep(300);
          const focusState = await inputHandle!.evaluate((el) => {
            const cs = getComputedStyle(el);
            return {
              fv: el.matches(":focus-visible"),
              outlineStyle: cs.outlineStyle,
              outlineWidth: cs.outlineWidth,
              val: (el as HTMLInputElement).value,
            };
          });
          const focusB64 = (await boxHandle.screenshot({ encoding: "base64" })) as string;
          const diffBounds = await page.evaluate(
            async (a64, b64) => {
              const load = async (d: string) => {
                const im = new Image();
                im.src = `data:image/png;base64,${d}`;
                await im.decode();
                const cv = document.createElement("canvas");
                cv.width = im.width;
                cv.height = im.height;
                const ctx = cv.getContext("2d")!;
                ctx.drawImage(im, 0, 0);
                return { ctx, w: im.width, h: im.height };
              };
              const a = await load(a64),
                b = await load(b64);
              const da = a.ctx.getImageData(0, 0, a.w, a.h).data;
              const db = b.ctx.getImageData(0, 0, b.w, b.h).data;
              let minX = Infinity,
                maxX = -1,
                minY = Infinity,
                maxY = -1,
                count = 0;
              for (let y = 0; y < a.h; y++) {
                for (let x = 0; x < a.w; x++) {
                  const i = (y * a.w + x) * 4;
                  if (
                    Math.abs(da[i]! - db[i]!) > 5 ||
                    Math.abs(da[i + 1]! - db[i + 1]!) > 5 ||
                    Math.abs(da[i + 2]! - db[i + 2]!) > 5
                  ) {
                    count++;
                    if (x < minX) minX = x;
                    if (x > maxX) maxX = x;
                    if (y < minY) minY = y;
                    if (y > maxY) maxY = y;
                  }
                }
              }
              return { count, w: maxX - minX + 1, h: maxY - minY + 1, imgW: a.w, imgH: a.h };
            },
            restB64,
            focusB64,
          );

          expect(focused, `${tier} keyboard focused slider`).toBe(true);
          expect(focusState.fv, `${tier} matches :focus-visible`).toBe(true);
          expect(focusState.outlineStyle, `${tier} host outline suppressed`).toBe("none");
          // Chrome 159+ serializes outline-width: medium (3px) even when outline-style is none.
          expect(
            focusState.outlineWidth === "0px" || focusState.outlineStyle === "none",
            `${tier} host outline width 0`,
          ).toBe(true);
          expect(diffBounds.count, `${tier} thumb ring visibly painted on keyboard focus`).toBeGreaterThan(20);
          // Changed region must be localized to the thumb (~30px at 2x = ~60px device px), never full input width (~480px)
          // At dpr=2 a 20px thumb + 3px ring each side is ~26 CSS px = ~52 device px; cap at 64 device px (32 CSS px).
          // A rectangular host outline would span the full 240 CSS px input width (~480+ device px).
          expect(
            diffBounds.w,
            `${tier} changed pixels span only thumb circle width (px=${diffBounds.w})`,
          ).toBeLessThanOrEqual(64);
          expect(
            diffBounds.h,
            `${tier} changed pixels span only thumb circle height (px=${diffBounds.h})`,
          ).toBeLessThanOrEqual(64);

          // Negative control: plain non-zj-range input keeps visible host outline on keyboard focus
          // Blur slider and Tab by keyboard until plain control is focused (trusted keyboard focus-visible)
          await page.evaluate(() => {
            if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
          });
          await page.keyboard.press("Tab");
          for (let i = 0; i < 60; i++) {
            const onPlain = await page.evaluate(() => document.activeElement?.id === "plainR");
            if (onPlain) break;
            await page.keyboard.press("Tab");
          }
          await sleep(200);
          const plainInfo = await page.evaluate(() => {
            const el = document.getElementById("plainR") as HTMLInputElement;
            return {
              fv: el.matches(":focus-visible"),
              outlineStyle: getComputedStyle(el).outlineStyle,
              outlineWidth: getComputedStyle(el).outlineWidth,
            };
          });
          expect(plainInfo.fv, `${tier} negative control plain input focus-visible`).toBe(true);
          expect(plainInfo.outlineStyle, `${tier} negative control plain input keeps outline`).not.toBe("none");

          // Mouse & disabled unchanged: mouse click on track changes value; disabled click does not
          const ib = await inputHandle!.evaluate((el) => {
            const r = el.getBoundingClientRect();
            return { x: r.left, y: r.top, w: r.width, h: r.height };
          });
          await page.mouse.move(ib.x + ib.w * 0.85, ib.y + ib.h / 2);
          await page.mouse.down();
          await page.mouse.up();
          await sleep(80);
          const valAfterMouse = await inputHandle!.evaluate((el) => Number((el as HTMLInputElement).value));
          expect(valAfterMouse, `${tier} native mouse range interaction unchanged`).toBeGreaterThan(70);
        }
      } finally {
        await page.close();
      }
    },
    60_000,
  );
});
