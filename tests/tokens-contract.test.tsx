import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { act, cleanup, fireEvent, render, renderHook } from "@testing-library/react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Collapse } from "../src/elements/Collapse/Collapse.tsx";
import { MotionProvider } from "../src/elements/MotionProvider/MotionProvider.tsx";
import { Slider } from "../src/elements/Slider/Slider.tsx";
import { Switch } from "../src/elements/Switch/Switch.tsx";
import { ThemeToggle } from "../src/elements/ThemeToggle/ThemeToggle.tsx";
import { useMotionAllowed } from "../src/hooks/motion.ts";
import { THEME_BOOTSTRAP, THEME_COLOR_BLACK, THEME_COLOR_DARK, THEME_COLOR_LIGHT } from "../src/hooks/theme.ts";
import { useExitPresence } from "../src/hooks/useExitPresence.ts";
import { bodyScrollLockCount, lockBodyScroll, unlockBodyScroll } from "../src/lib/scrollLock.ts";
import { DUR, EASE_OUT } from "../src/motion.ts";
import { ImageResultsGrid } from "../src/results/image/ImageResultsGrid.tsx";
import type { ResultItem } from "../src/results/types.ts";
import * as fragments from "../src/styles/fragments.ts";
import { cn } from "../src/styles/index.ts";

const HERE = dirname(fileURLToPath(import.meta.url));
const TOKENS_DIR = join(HERE, "..", "src", "tokens");
const tokensCss = readFileSync(join(TOKENS_DIR, "tokens.css"), "utf8");
const behaviorsCss = readFileSync(join(TOKENS_DIR, "behaviors.css"), "utf8");
const printCss = readFileSync(join(TOKENS_DIR, "print.css"), "utf8");
const baseCss = readFileSync(join(TOKENS_DIR, "base.css"), "utf8");
const paperCss = readFileSync(join(TOKENS_DIR, "paper.css"), "utf8");
const proseCss = readFileSync(join(TOKENS_DIR, "prose.css"), "utf8");
const editorCss = readFileSync(join(TOKENS_DIR, "editor.css"), "utf8");
const mapCss = readFileSync(join(TOKENS_DIR, "map.css"), "utf8");
const designMd = readFileSync(join(HERE, "..", "DESIGN.md"), "utf8");

function blockVars(body: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const m of body.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
    out[m[1] as string] = (m[2] as string).trim();
  }
  return out;
}

function extractBlock(css: string, selector: string, after = 0): string {
  const idx = css.indexOf(selector, after);
  if (idx < 0) throw new Error(`selector not found: ${selector}`);
  const open = css.indexOf("{", idx);
  const close = css.indexOf("}", open);
  return css.slice(open + 1, close);
}

const props: string[] = [];
const initials: Record<string, string> = {};
for (const m of tokensCss.matchAll(
  /@property\s+(--[\w-]+)\s*\{\s*syntax:\s*"<color>";\s*inherits:\s*true;\s*initial-value:\s*([^;]+);/g,
)) {
  props.push(m[1] as string);
  initials[m[1] as string] = (m[2] as string).trim();
}

function hexRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255) as [number, number, number];
}
function lum(hex: string): number {
  const [r, g, b] = hexRgb(hex).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)) as [
    number,
    number,
    number,
  ];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a: string, b: string): number {
  const l1 = lum(a);
  const l2 = lum(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("family color token contract (DESIGN.md §2 / ZJBlog DESIGN.md §3)", () => {
  const root = blockVars(extractBlock(tokensCss, ":root {"));
  const dark = { ...root, ...blockVars(extractBlock(tokensCss, ".dark {")) };
  const black = { ...dark, ...blockVars(extractBlock(tokensCss, ".black {")) };

  it("pins the exact light / dark / black palette values", () => {
    const expectedLight: Record<string, string> = {
      "--bg": "#f6f5f2",
      "--surface": "#fcfcfa",
      "--paper": "#fffefb",
      "--surface-2": "#efede7",
      "--line": "#e3e0d8",
      "--ink": "#1e1b16",
      "--ink-2": "#5f5a50",
      "--ink-3": "#686257",
      "--accent": "#875b06",
      "--accent-hover": "#6d4a04",
      "--accent-strong": "#e2b13c",
      "--accent-strong-hover": "#d6a32e",
      "--accent-soft": "#f5eedb",
      "--accent-contrast": "#241b0d",
      "--highlight-bg": "#f5df9c",
      "--danger": "#b83b2e",
      "--warning": "#8a4d06",
      "--ok": "#2d6e4c",
      "--danger-soft": "#f7e8e4",
      "--warning-soft": "#f6ead6",
      "--ok-soft": "#e6f1ea",
      "--on-danger": "#ffffff",
      "--on-warning": "#ffffff",
      "--on-ok": "#ffffff",
      "--brand-period": "#e2a318",
      "--chart-gold": "#866410",
      "--code-bg": "#f6f4ee",
      "--code-fg": "#221e18",
    };
    for (const [k, v] of Object.entries(expectedLight)) {
      expect(root[k], `light ${k}`).toBe(v);
      expect(initials[k], `@property initial ${k}`).toBe(v);
    }
    expect(dark["--bg"]).toBe("#161512");
    expect(dark["--surface"]).toBe("#1f1d19");
    expect(dark["--paper"]).toBe("#27231b");
    expect(dark["--ink"]).toBe("#eee9de");
    expect(dark["--accent-strong"]).toBe("#e6b94a");
    expect(dark["--accent"]).toBe("#ebc264");
    expect(black["--bg"]).toBe("#000000");
    expect(black["--accent-soft"]).toBe("#302715");
  });

  it("keeps WCAG AA >= 4.5:1 on every text/fill/status pair across all three tiers", () => {
    for (const [name, tier] of [
      ["light", root],
      ["dark", dark],
      ["black", black],
    ] as const) {
      const surfaces = ["--bg", "--surface", "--paper", "--surface-2", "--accent-soft"];
      for (const fg of ["--ink", "--ink-2", "--ink-3", "--accent", "--accent-hover"]) {
        for (const bg of surfaces) {
          const r = contrast(tier[fg] as string, tier[bg] as string);
          expect(r, `${name} ${fg} on ${bg} = ${r.toFixed(2)}`).toBeGreaterThanOrEqual(4.5);
        }
      }
      expect(contrast(tier["--accent-contrast"] as string, tier["--accent-strong"] as string)).toBeGreaterThanOrEqual(
        4.5,
      );
      expect(
        contrast(tier["--accent-contrast"] as string, tier["--accent-strong-hover"] as string),
      ).toBeGreaterThanOrEqual(4.5);
      for (const tone of ["danger", "warning", "ok"]) {
        expect(
          contrast(tier[`--${tone}`] as string, tier[`--${tone}-soft`] as string),
          `${name} ${tone} on ${tone}-soft`,
        ).toBeGreaterThanOrEqual(4.5);
        expect(
          contrast(tier[`--on-${tone}`] as string, tier[`--${tone}`] as string),
          `${name} on-${tone} on ${tone}`,
        ).toBeGreaterThanOrEqual(4.5);
      }
      expect(contrast(tier["--code-fg"] as string, tier["--code-bg"] as string)).toBeGreaterThanOrEqual(4.5);
    }
  });

  it("keeps @property list, html transition list and print initial resets in sync", () => {
    expect(props).toHaveLength(39);
    const transitionBlock = extractBlock(behaviorsCss, "html {\n  transition:");
    const lightColorKeys = props;
    for (const p of lightColorKeys) {
      expect(transitionBlock.includes(`${p} var(--dur-base)`), `transition covers ${p}`).toBe(true);
    }
    const blocks = [
      extractBlock(printCss, "  .dark,\n  .black {"),
      extractBlock(printCss, ".dark #zjs-print-view-root"),
    ];
    for (const b of blocks) {
      expect(b).toContain("--bg: #ffffff;");
      for (const p of props) {
        if (p === "--bg") continue;
        expect(b.includes(`${p}: initial;`), `print initial for ${p}`).toBe(true);
      }
    }
    expect(printCss).not.toMatch(/--shadow-[\w-]+:\s*initial/);
    expect(behaviorsCss).toContain("animation-delay: 0s !important");
    expect(behaviorsCss).toContain("transition-delay: 0s !important");
  });
});

describe("φ scales, motion constants, fragments & cn()", () => {
  it("defines --phi-fr with a fractional fr unit so GRID_PHI grid tracks are valid CSS", () => {
    const rootVars = blockVars(extractBlock(tokensCss, ":root {"));
    expect(rootVars["--phi-fr"]).toBe("1.618034fr");
    expect(fragments.GRID_PHI).toContain("lg:grid-cols-[var(--phi-fr)_1fr]");
    expect(fragments.GRID_PHI_INV).toContain("lg:grid-cols-[1fr_var(--phi-fr)]");
  });

  it("mirrors the 150ms × φⁿ duration ladder and signature easing", () => {
    expect(DUR).toEqual({ press: 93, fast: 150, base: 243, slow: 393, elaborate: 635 });
    expect(EASE_OUT).toBe("cubic-bezier(0.16, 1, 0.3, 1)");
    for (const cls of ["dur-press", "dur-fast", "dur-base", "dur-slow", "dur-elaborate"]) {
      expect(tokensCss).toContain(`@utility ${cls}`);
    }
    expect(tokensCss).toContain("--text-6xl: 3.0735rem;");
    expect(tokensCss).toContain("--radius-card: var(--radius-xl);");
    expect(THEME_COLOR_LIGHT).toBe("#f6f5f2");
    expect(THEME_COLOR_DARK).toBe("#161512");
    expect(THEME_COLOR_BLACK).toBe("#000000");
    expect(THEME_BOOTSTRAP).toContain("#f6f5f2");
    expect(THEME_BOOTSTRAP).toContain("#161512");
  });

  it("lists every fragment export in DESIGN.md §3 and avoids template concatenation", () => {
    const start = designMd.indexOf("<!-- FRAGMENT_TABLE:START -->");
    const end = designMd.indexOf("<!-- FRAGMENT_TABLE:END -->");
    expect(start).toBeGreaterThan(0);
    expect(end).toBeGreaterThan(start);
    const table = designMd.slice(start, end);
    const keys = Object.keys(fragments).filter((k) => typeof (fragments as Record<string, unknown>)[k] === "string");
    expect(keys.length).toBeGreaterThan(100);
    for (const k of keys) {
      expect(table.includes(`\`${k}\``), `DESIGN.md §3 lists ${k}`).toBe(true);
    }
    const fragSrc = readFileSync(join(HERE, "..", "src", "styles", "fragments.ts"), "utf8");
    expect(fragSrc.includes("`${")).toBe(false);
  });

  it("cn() resolves custom duration, easing, semantic radius and named font-size groups", () => {
    expect(cn("dur-fast", "dur-base")).toBe("dur-base");
    expect(cn("ease-spring", "ease-enter")).toBe("ease-enter");
    expect(cn("rounded-card", "rounded-field")).toBe("rounded-field");
    expect(cn("text-control", "text-accent")).toBe("text-control text-accent");
    expect(fragments.GLASS).toContain("backdrop-blur-glass");
    expect(fragments.BTN_PRIMARY).toContain("active:dur-press");
    // Stamp buttons center their content so icon-only w-* px-0 overrides never glue glyphs left
    for (const f of [fragments.BTN_PRIMARY, fragments.BTN_OUTLINE, fragments.BTN_GHOST, fragments.BTN_DANGER]) {
      expect(f).toContain("justify-center");
    }
    // Optical background-image skins never coexist on one host: sheen wins and
    // carries the static material layers inside its own layer stack.
    expect(cn("paper-optics", "card-sheen")).toBe("card-sheen");
    expect(cn("glass-optics", "glass-sheen")).toBe("glass-sheen");
    expect(fragments.CARD_SHEEN).not.toContain("paper-optics");
    expect(fragments.CARD_SHEEN).toContain("card-sheen");
    expect(fragments.GLASS_SHEEN).not.toContain("glass-optics");
    expect(fragments.GLASS_SHEEN).toContain("glass-sheen");
    // TOOLBAR is the icon-action optical glass capsule (70% glass + glass-sheen);
    // CANVAS_PILL keeps 92% strong glass for direct text labels over canvas.
    expect(fragments.TOOLBAR).toContain("bg-glass");
    expect(fragments.TOOLBAR).not.toContain("bg-glass-strong");
    expect(fragments.TOOLBAR).toContain("glass-sheen");
    expect(fragments.CANVAS_PILL).toContain("bg-glass-strong");
    // touch segmented tabs keep content basis (wrap whole on narrow viewports instead of overlapping)
    expect(fragments.SEGMENT_TOUCH).toContain("flex-auto");
    expect(fragments.SEGMENT_TOUCH).not.toContain("flex-1");
    // Image caption scrim never multiplies alpha on the already-translucent --scrim token
    const ig = render(
      <ImageResultsGrid
        results={[
          {
            template: "images",
            url: "https://example.com",
            title_text: "Photo",
            thumbnail_src: "/t.png",
          } as ResultItem,
        ]}
      />,
    );
    const scrimEl = ig.container.querySelector(".bg-gradient-to-t");
    expect(scrimEl?.className).toContain("from-scrim");
    expect(scrimEl?.className).not.toMatch(/from-scrim\/\d+/);
    ig.unmount();
    // Slider root shrinks inside flex rows (label + slider layouts) instead of overflowing at intrinsic range width
    const sl = render(<Slider label="v" min={0} max={100} onChange={() => {}} value={50} display="100%" />);
    expect(sl.container.firstElementChild?.className).toContain("flex-1");
    expect(sl.container.firstElementChild?.className).toContain("min-w-0");
    sl.unmount();
  });
});

describe("motion hooks, overlays & scroll lock", () => {
  it("Switch renders state-colored track + token-driven switch-thumb knob in both states without dark: classes", () => {
    const { rerender, container } = render(<Switch checked={false} label="s" onChange={() => {}} />);
    const thumb = container.querySelector("span")!;
    expect(container.querySelector("button")?.className).not.toContain("dark:");
    expect(thumb.className).toContain("bg-switch-thumb");
    expect(thumb.className).toContain("shadow-switch-thumb");
    expect(thumb.className).toContain("switch-knob");
    expect(thumb.className).not.toContain("bg-ink-3");
    expect(thumb.className).not.toContain("bg-accent-contrast");
    rerender(<Switch checked label="s" onChange={() => {}} />);
    expect(container.querySelector("button")?.className).toContain("bg-accent-strong");
    expect(thumb.className).toContain("bg-switch-thumb");
    expect(thumb.className).not.toContain("bg-accent-contrast");
    expect(thumb.className).not.toContain("dark:");
  });

  it("Switch dark/black knob luminance sits strictly between off-track and amber on-track (raised knob, never a hole or white cap)", () => {
    const root = blockVars(extractBlock(tokensCss, ":root {"));
    for (const [tier, sel] of [
      ["light", ":root {"],
      ["dark", ".dark {"],
      ["black", ".black {"],
    ] as const) {
      const pal = { ...root, ...blockVars(extractBlock(tokensCss, sel)) };
      const offL = lum(pal["--surface-2"]!);
      const thumbL = lum(pal["--switch-thumb"]!);
      const onL = lum(pal["--accent-strong"]!);
      expect(thumbL, `${tier} thumb lighter than off-track`).toBeGreaterThan(offL);
      if (tier !== "light") {
        expect(thumbL, `${tier} thumb darker than amber on-track`).toBeLessThan(onL);
        expect(
          contrast(pal["--switch-thumb"]!, pal["--surface-2"]!),
          `${tier} knob/off-track separation`,
        ).toBeGreaterThanOrEqual(2.5);
        expect(thumbL, `${tier} no glaring white cap`).toBeLessThan(0.5);
        // Top rim + contact shadow tokens present per tier
        expect(pal["--shadow-switch-thumb"]).toContain("inset 0 1px 0");
        expect(pal["--shadow-switch-thumb"]).toMatch(/^0 [12]px /);
      }
    }
  });

  it("typography weight/style tokens, .theme-light counter-scope and foot-anchored mark strip stay in sync", () => {
    for (const token of [
      "--font-weight-normal: 400;",
      "--font-weight-medium: 500;",
      "--font-weight-semibold: 600;",
      "--font-weight-bold: 700;",
      "--font-style-normal: normal;",
      "--font-style-italic: italic;",
      "@utility font-style-italic",
      "@utility font-style-normal",
      "--color-switch-thumb: var(--switch-thumb);",
      "--shadow-switch-thumb: var(--shadow-switch-thumb);",
    ]) {
      expect(tokensCss).toContain(token);
    }

    const lightScope = blockVars(extractBlock(tokensCss, ".theme-light {"));
    const lightRootVars = blockVars(extractBlock(tokensCss, ":root {"));
    for (const pName of props) {
      expect(lightScope[pName], `theme-light ${pName}`).toBe(initials[pName]);
    }
    for (const derived of [
      "--glass-bg",
      "--glass-strong",
      "--glass-line",
      "--shadow-card",
      "--shadow-pop",
      "--shadow-glass",
      "--shadow-pressed",
      "--shadow-keycap",
      "--shadow-switch-thumb",
      "--switch-thumb",
      "--specular-k",
      "--scrim-modal",
    ]) {
      expect(lightScope[derived], `theme-light ${derived}`).toBe(lightRootVars[derived]);
    }
    expect(extractBlock(tokensCss, ".theme-light {")).toContain("color-scheme: light;");
    expect(extractBlock(tokensCss, ".dark {")).toContain("--switch-thumb: #857d6e;");
    expect(extractBlock(tokensCss, ".black {")).toContain("--switch-thumb: #857d6e;");
    expect(lightScope["--switch-thumb"]).toBe("#fffefb");

    for (const css of [proseCss, editorCss, mapCss]) {
      expect(css).not.toMatch(/font-weight:\s*\d/);
    }
    expect(baseCss).toContain("font-synthesis: weight");
    expect(editorCss).toContain("font-synthesis: weight");

    const stripBottom = "bottom: calc((100% - 1em) / 2 - 0.06em)";
    const marpThemeSrc = readFileSync(join(TOKENS_DIR, "..", "markdown", "marp-theme.ts"), "utf8");
    for (const src of [baseCss, paperCss, marpThemeSrc]) {
      expect(src).toContain(stripBottom);
      expect(src).toContain("height: 0.52em;");
      expect(src).not.toContain("height: 0.26em;");
    }
    expect(paperCss).not.toContain("bottom: calc((100% - 1em) / 2 - 0.02em)");
    // single-line TipTap surfaces never soft-wrap (long URLs scroll horizontally)
    const singleStart = editorCss.indexOf(".zjs-editor.zjs-editor-single {");
    expect(singleStart).toBeGreaterThanOrEqual(0);
    const singleBlock = editorCss.slice(singleStart, editorCss.indexOf("}", singleStart));
    expect(singleBlock).toContain("white-space: nowrap");
    expect(singleBlock).toContain("overflow-x: auto");
    expect(baseCss).not.toContain("0.45em -0.25em");
    expect(paperCss).not.toContain("0.45em -0.25em");
    expect(paperCss).toContain("@utility card-sheen");
    expect(paperCss).toContain("@utility glass-sheen");
    // Both sheen utilities scale --light-specular by --specular-k so dark/OLED light text stays AA
    for (const name of ["card-sheen", "glass-sheen"]) {
      const start = paperCss.indexOf(`@utility ${name} {`);
      const block = paperCss.slice(start, start + 2200);
      expect(block).toContain("var(--specular-k, 1)");
      expect(block).toContain("var(--accent-soft)");
    }
    expect(printCss).toContain("--shadow-switch-thumb: none;");
  });

  it("MotionProvider enabled={false} skips useExitPresence windows and Collapse timers immediately", () => {
    vi.useFakeTimers();
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <MotionProvider enabled={false}>{children}</MotionProvider>
    );
    const allowed = renderHook(() => useMotionAllowed(), { wrapper });
    expect(allowed.result.current).toBe(false);

    const pres = renderHook(({ open }) => useExitPresence(open), { wrapper, initialProps: { open: true } });
    pres.rerender({ open: false });
    expect(pres.result.current).toEqual({ render: false, closing: false });

    const col = render(
      <Collapse open unmountAfterHide className="">
        <p>body</p>
      </Collapse>,
    );
    col.rerender(
      <Collapse open={false} unmountAfterHide className="">
        <p>body</p>
      </Collapse>,
    );
    expect(col.container.querySelector("[data-collapse='closed']")).not.toBeNull();
    act(() => {
      vi.advanceTimersByTime(DUR.base - 2);
    });
    expect(col.container.querySelector("[data-collapse='closed']")).not.toBeNull();
    act(() => {
      vi.advanceTimersByTime(4);
    });
    expect(col.container.querySelector("[data-collapse='closed']")).toBeNull();
    col.unmount();

    // MotionProvider disabled: unmounts immediately with no timer
    const col2 = render(
      <MotionProvider enabled={false}>
        <Collapse open={false} unmountAfterHide>
          <p>x</p>
        </Collapse>
      </MotionProvider>,
    );
    expect(col2.container.textContent).toBe("");
    col2.unmount();
  });

  it("ThemeToggle advances on each click through order and wraps (click-to-cycle contract)", () => {
    let stored = "auto";
    const storage = {
      read: () => stored,
      write: (v: string) => {
        stored = v;
      },
    };
    const { container, unmount } = render(<ThemeToggle storage={storage} order={["auto", "light", "dark"]} />);
    const btn = container.querySelector("button") as HTMLButtonElement;
    expect(btn.getAttribute("aria-label")).toBeTruthy();
    fireEvent.click(btn);
    expect(stored).toBe("light");
    fireEvent.click(btn);
    expect(stored).toBe("dark");
    fireEvent.click(btn);
    expect(stored).toBe("auto");
    // two rapid clicks in one synchronous burst still advance two distinct steps
    fireEvent.click(btn);
    fireEvent.click(btn);
    expect(stored).toBe("dark");
    unmount();
  });

  it.each(["tri", "dynamic"] as const)(
    "ThemeToggle (%s) hydrates SSR markup without mismatch when localStorage holds an explicit theme",
    async (variant) => {
      localStorage.setItem("zj-theme", "light");
      const csr = render(<ThemeToggle variant={variant} />);
      const expectedLabel = csr.container.querySelector("button")!.getAttribute("aria-label");
      csr.unmount();

      const host = document.createElement("div");
      host.innerHTML = renderToString(<ThemeToggle variant={variant} />);
      document.body.appendChild(host);
      const spy = vi.spyOn(console, "error").mockImplementation(() => {});
      let root: ReturnType<typeof hydrateRoot> | undefined;
      try {
        await act(async () => {
          root = hydrateRoot(host, <ThemeToggle variant={variant} />);
        });
        const btn = host.querySelector("button") as HTMLButtonElement;
        expect(btn.getAttribute("aria-label")).toBe(expectedLabel);
        const hydrationErrors = spy.mock.calls.filter((args) =>
          args.some((a) => /hydrat|did not match/i.test(String(a))),
        );
        expect(hydrationErrors).toEqual([]);
      } finally {
        if (root) {
          const r = root;
          await act(async () => r.unmount());
        }
        spy.mockRestore();
        host.remove();
        localStorage.removeItem("zj-theme");
      }
    },
  );

  it("reference-counted scrollLock unlocks body only after the last overlay closes", () => {
    const prev = document.body.style.overflow;
    lockBodyScroll();
    lockBodyScroll();
    expect(document.body.style.overflow).toBe("hidden");
    expect(bodyScrollLockCount()).toBe(2);
    unlockBodyScroll();
    expect(document.body.style.overflow).toBe("hidden");
    unlockBodyScroll();
    expect(document.body.style.overflow).toBe(prev);
    expect(bodyScrollLockCount()).toBe(0);
  });
});

describe("cn text-wrap vs white-space/truncate conflict contract", () => {
  it("later argument wins deterministically so text-pretty never silently disables truncate nowrap", () => {
    expect(cn("text-pretty", "truncate")).toBe("truncate");
    expect(cn("truncate", "text-pretty")).toBe("text-pretty");
    expect(cn("text-pretty", "whitespace-nowrap")).toBe("whitespace-nowrap");
    expect(cn("whitespace-nowrap", "text-balance")).toBe("text-balance");
    expect(cn(fragments.CARD_TITLE_SM, "truncate")).toBe(
      `${fragments.CARD_TITLE_SM.replace("text-pretty", "").replace(/\s+/g, " ").trim()} truncate`,
    );
  });
});
