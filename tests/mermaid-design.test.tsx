import { readFileSync } from "node:fs";
import { join } from "node:path";
import { act, cleanup, fireEvent, render, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { MarkdownAnswer } from "../src/ai/render/MarkdownAnswer.tsx";
import type { ThemeTier } from "../src/hooks/theme.ts";
import { LocaleProvider } from "../src/i18n/context.tsx";
import { MermaidBlock } from "../src/markdown/MermaidBlock.tsx";
import {
  MERMAID_FONT_SANS_FALLBACK,
  mermaidThemeVariablesForTier,
  resolveMermaidFontFamily,
} from "../src/markdown/mermaidEngine.ts";
import { finishMermaidSvg } from "../src/markdown/mermaidFinish.ts";
import { LightboxRoot } from "../src/media/LightboxRoot.tsx";

const mocks = vi.hoisted(() => {
  const api = {
    initialize: vi.fn(),
    parse: vi.fn(async () => ({})),
    render: vi.fn(async () => ({ svg: '<svg data-print-light="1"></svg>' })),
  };
  return {
    renderMermaidSvg: vi.fn(),
    api,
    withMermaidTheme: vi.fn(async (_theme: unknown, run: (api: unknown) => Promise<unknown>) => run(api)),
  };
});

vi.mock("../src/markdown/mermaidEngine.ts", async (importOriginal) => {
  const mod = await importOriginal<typeof import("../src/markdown/mermaidEngine.ts")>();
  return {
    ...mod,
    renderMermaidSvg: mocks.renderMermaidSvg,
    withMermaidTheme: mocks.withMermaidTheme,
  };
});

const TOKENS_CSS = readFileSync(join(process.cwd(), "src/tokens/tokens.css"), "utf8");

function blockVars(css: string, selector: string): Record<string, string> {
  const start = css.indexOf(`${selector} {`);
  const open = css.indexOf("{", start) + 1;
  const close = css.indexOf("}", open);
  const out: Record<string, string> = {};
  for (const line of css.slice(open, close).split("\n")) {
    const m = /^\s*(--[\w-]+)\s*:\s*([^;]+);/.exec(line);
    if (m) out[m[1]!] = m[2]!.trim();
  }
  return out;
}

function parseRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  return [Number.parseInt(h.slice(0, 2), 16), Number.parseInt(h.slice(2, 4), 16), Number.parseInt(h.slice(4, 6), 16)];
}

function luminance(hex: string): number {
  const [r, g, b] = parseRgb(hex).map((v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
}

function contrast(a: string, b: string): number {
  const l1 = luminance(a);
  const l2 = luminance(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

function sampleSvg(inner: string, cls = "flowchart"): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" class="mermaid ${cls}" viewBox="0 0 100 50">${inner}</svg>`;
}

beforeEach(() => {
  mocks.renderMermaidSvg.mockReset();
  mocks.renderMermaidSvg.mockResolvedValue(sampleSvg('<rect width="100" height="50" fill="#fffefb"/>'));
  mocks.withMermaidTheme.mockClear();
  mocks.api.render.mockReset();
  mocks.api.render.mockResolvedValue({ svg: '<svg data-print-light="1" viewBox="0 0 10 10"></svg>' });
  Object.defineProperty(navigator, "clipboard", {
    value: { writeText: vi.fn().mockResolvedValue(undefined) },
    configurable: true,
  });
});

afterEach(() => {
  cleanup();
  document.documentElement.classList.remove("dark", "black");
});

describe("Mermaid token theme & contrast contracts", () => {
  it("fallback base palette mirrors tokens.css across all three tiers and uses the token font stack", () => {
    const root = blockVars(TOKENS_CSS, ":root");
    const dark = blockVars(TOKENS_CSS, ".dark");
    const black = blockVars(TOKENS_CSS, ".black");
    const themeLight = blockVars(TOKENS_CSS, ".theme-light");
    const chartKeys = [
      "--chart-gold",
      "--chart-blue",
      "--chart-teal",
      "--chart-rust",
      "--chart-plum",
      "--chart-green",
      "--chart-slate",
      "--chart-clay",
      "--chart-iris",
    ];

    const cases: { tier: ThemeTier; pick: (name: string) => string }[] = [
      { tier: "light", pick: (n) => root[n] ?? themeLight[n] ?? "" },
      { tier: "dark", pick: (n) => dark[n] ?? root[n] ?? "" },
      { tier: "black", pick: (n) => black[n] ?? dark[n] ?? root[n] ?? "" },
    ];

    for (const { tier, pick } of cases) {
      const vars = mermaidThemeVariablesForTier(tier, MERMAID_FONT_SANS_FALLBACK);
      expect(vars.background).toBe(pick("--surface"));
      expect(vars.primaryColor).toBe(pick("--paper"));
      expect(vars.secondaryColor).toBe(pick("--accent-soft"));
      expect(vars.clusterBkg).toBe(pick("--surface-2"));
      expect(vars.textColor).toBe(pick("--ink"));
      expect(vars.primaryTextColor).toBe(pick("--ink"));
      expect(vars.secondaryTextColor).toBe(pick("--ink"));
      expect(vars.accentStrong).toBeUndefined(); // tokens only mapped onto mermaid keys
      expect(vars.xyChartPlotColorPalette).toContain(pick("--accent-strong"));
      expect(pick("--accent-strong")).toBeTruthy();
      for (const k of chartKeys) expect(pick(k)).toMatch(/^#[0-9a-f]{6}$/);
      // No stock mermaid blue/purple defaults leak into mapped surface/border tokens.
      expect(vars.primaryBorderColor).not.toBe("#9370db");
      expect(vars.c4PersonBgColor).not.toBe("#08427B");
      expect(vars.darkMode).toBe(tier !== "light");
      expect(vars.fontFamily).toBe(MERMAID_FONT_SANS_FALLBACK);
    }
  });

  it("font family resolves to a literal stack matching the tokens.css --font-sans fallback", () => {
    const m = /--font-sans:\s*([\s\S]*?);/.exec(TOKENS_CSS);
    expect(m).not.toBeNull();
    const normalized = m![1]!.replace(/\s+/g, " ").trim();
    expect(MERMAID_FONT_SANS_FALLBACK).toBe(normalized);
    const resolved = resolveMermaidFontFamily();
    expect(resolved).not.toContain("var(");
    // jsdom body uses bare generic sans-serif -> falls back to the token mirror stack.
    expect(resolved).toBe(MERMAID_FONT_SANS_FALLBACK);
  });

  it("keeps WCAG AA (>=4.5:1) text contrast on fills, slices, ER rows, gantt and C4 in every tier", () => {
    for (const tier of ["light", "dark", "black"] as const) {
      const v = mermaidThemeVariablesForTier(tier, MERMAID_FONT_SANS_FALLBACK) as Record<string, string>;
      const pairs: [string, string, string][] = [
        ["primary", v.primaryTextColor!, v.primaryColor!],
        ["secondary", v.secondaryTextColor!, v.secondaryColor!],
        ["note", v.noteTextColor!, v.noteBkgColor!],
        ["actor", v.actorTextColor!, v.actorBkg!],
        ["signal-text", v.signalTextColor!, v.background!],
        ["edge-label", v.labelTextColor!, v.edgeLabelBackground!],
        ["badge", v.badgeTextColor!, v.badgeBkg!],
        ["active-task", v.activeTaskTextColor!, v.activeTaskBkgColor!],
        ["done-task", v.doneTaskTextColor!, v.doneTaskBkgColor!],
        ["crit-task", v.critTextColor!, v.critBkgColor!],
        ["er-odd", v.erRowOddTextColor!, v.rowOdd!],
        ["er-even", v.erRowEvenTextColor!, v.rowEven!],
        ["packet", v.packetLabelColor!, v.packetBlockFillColor!],
        ["pie-label", v.pieSectionTextColor!, v.pie1!],
      ];
      for (const [name, fg, bg] of pairs) {
        expect(contrast(fg, bg), `${tier} ${name} ${fg} on ${bg}`).toBeGreaterThanOrEqual(4.5);
      }
      for (let i = 1; i <= 12; i++) {
        expect(contrast(v.pieSectionTextColor!, v[`pie${i}`]!), `${tier} pie${i}`).toBeGreaterThanOrEqual(4.5);
      }
      const cScale = v.cScale as unknown as string[];
      const cScaleLabel = v.cScaleLabel as unknown as string[];
      expect(cScale).toHaveLength(12);
      for (let i = 0; i < 12; i++) {
        expect(contrast(cScaleLabel[i]!, cScale[i]!), `${tier} cScale${i}`).toBeGreaterThanOrEqual(4.5);
      }
      for (const k of [
        "c4PersonBgColor",
        "c4SystemBgColor",
        "c4ContainerBgColor",
        "c4ComponentBgColor",
        "c4ExternalPersonBgColor",
        "c4ExternalSystemBgColor",
      ]) {
        expect(contrast(v.c4ElementTextColor!, v[k]!), `${tier} ${k}`).toBeGreaterThanOrEqual(4.5);
      }
      // --accent never paints large bars; fills use --accent-strong + --accent-contrast.
      expect(v.xyChartPlotColorPalette!.startsWith(v.badgeBkg!)).toBe(true);
      // Open chevron strokes clear WCAG ≥3:1 for graphical objects on the paper ground.
      expect(contrast(v.arrowheadColor!, v.background!)).toBeGreaterThanOrEqual(3);
    }
  });

  it("finishMermaidSvg cleans pie opacity, radar graticule stacking, sankey Tableau/blend and label contrast idempotently", () => {
    const pie = sampleSvg(
      '<path class="pieCircle" fill="#eee" opacity="0.7" stroke="#000" stroke-width="2"/>',
      "mermaid-pie",
    );
    const pieDone = finishMermaidSvg(pie, "light");
    expect(pieDone).not.toContain('opacity="0.7"');
    expect(finishMermaidSvg(pieDone, "light")).toBe(pieDone);

    const radar = sampleSvg(
      '<circle class="radarGraticule" fill="var(--_rgc)" fill-opacity="0.3" stroke="#DEDEDE"/>' +
        '<path class="radarCurve-0" fill="#000000" fill-opacity="0.5" stroke="#000000" d="M0,0Z"/>' +
        '<rect class="radarLegendBox-0" fill="#000000" fill-opacity="0.5" stroke="#000000"/>',
      "mermaid-radar",
    );
    const rDone = finishMermaidSvg(radar, "dark");
    expect(rDone).toContain('class="radarGraticule" fill="none"');
    expect(rDone).toContain('fill-opacity="0.16"');

    const sankey =
      '<svg class="mermaid mermaid-sankey"><defs><stop stop-color="#4e79a7"/></defs>' +
      '<g class="links" fill="none" stroke-opacity="0.5"><g class="link" style="mix-blend-mode:multiply"><path stroke="url(#g)"/></g></g></svg>';
    const sDark = finishMermaidSvg(sankey, "dark");
    expect(sDark).not.toContain("#4e79a7");
    expect(sDark).toContain("mix-blend-mode:normal");
    expect(sDark).toContain('stroke-opacity="0.32"');
    expect(finishMermaidSvg(sankey, "light")).toContain('stroke-opacity="0.24"');

    const journey = sampleSvg(
      '<line class="task-line" x1="1" y1="2" x2="1" y2="20" stroke="var(--_tx)" stroke-width="1" stroke-dasharray="4 2"/>' +
        '<line class="activity-line" x1="0" y1="10" x2="30" y2="10" stroke="var(--_tx)" stroke-width="4"/>' +
        '<path class="arrowhead" d="M30,5L40,10L30,15Z" fill="var(--_tx)"/>',
      "mermaid-journey",
    );
    const jDone = finishMermaidSvg(journey, "light");
    expect(jDone).toContain('class="activity-line" x1="0" y1="10" x2="30" y2="10" stroke="#875b06"');
    expect(jDone).toContain('stroke-opacity="0.5"');
    // Tableau replacement is scoped to sankey SVGs (never touches explicit user flowchart fills).
    const userHex = sampleSvg('<rect fill="#4e79a7"/>', "flowchart");
    expect(finishMermaidSvg(userHex, "light")).toBe(userHex);

    const mindmap = sampleSvg(
      '<g class="mindmap-node section-0"><path class="node-bkg node-default" fill="#1f1d19"/>' +
        '<text class="mindmap-node-label" fill="#1e1b16">dark on dark</text></g>',
      "mermaid-mindmap",
    );
    const mDone = finishMermaidSvg(mindmap, "dark");
    expect(mDone).not.toContain('<text class="mindmap-node-label" fill="#1e1b16">');
  });

  it("finishes diagram geometry & typography into ZJ craft (chevrons, chips, role tints, φ radii)", () => {
    const raw =
      '<svg class="mermaid flowchart" viewBox="0 0 100 50">' +
      '<g class="edge flowchart-link" data-id="L1"><path d="M10,20L84,20"/><path class="marker" d="M92,20L84,24L84,16Z" fill="var(--_ah)" stroke="none"/></g>' +
      '<g class="edgeLabel"><rect x="30" y="12" width="40" height="20" rx="6" fill="var(--_feb)" stroke="var(--_l)"/><text fill="var(--_fel)">yes</text></g>' +
      '<g class="node default"><rect x="0" y="0" width="80" height="40" fill="var(--_mb)" stroke="var(--_nb)"/><text>box</text></g>' +
      '<g class="node default"><polygon points="0,-20 20,0 0,20 -20,0" fill="var(--_mb)" stroke="var(--_nb)"/><text>decide</text></g>' +
      '<g class="node default"><path d="M-10,-10A10,3 0 0,1 10,-10L10,10A10,3 0 0,1 -10,10Z" fill="var(--_mb)" stroke="var(--_nb)"/><path d="M-10,-10A10,3 0 0,0 10,-10" stroke="var(--_nb)" fill="none"/></g>' +
      '<g class="cluster"><rect x="1" y="1" width="90" height="45" fill="var(--_cb)"/><text class="cluster-label">grp</text></g>' +
      '<text class="pieTitleText" font-size="25">Title</text><text class="journey-title" font-size="32" font-weight="700">J</text>' +
      "</svg>";
    const out = finishMermaidSvg(raw, "light");
    const chevronStroke = mermaidThemeVariablesForTier("light").arrowheadColor as string;
    // Open chevron (no closed Z fill triangle) + origin dot at shaft start
    expect(out).toContain("marker-chevron");
    expect(out).toContain(`fill="none" stroke="${chevronStroke}" stroke-width="1.6" stroke-linecap="round"`);
    expect(out).not.toContain('d="M92,20L84,24L84,16Z"');
    expect(out).toContain('class="zjs-mmd-origin" cx="10" cy="20"');
    // Stadium chip edge label (height 24 -> rx 12, width +10, hairline border)
    expect(out).toContain('data-zjs-pill="1"');
    expect(out).toContain('width="50"');
    expect(out).toContain('rx="12"');
    // φ node radii: 6.5 on default rect, 10.5 on cluster
    expect(out).toContain('rx="6.5"');
    expect(out).toContain('class="cluster"');
    expect(out).toContain('rx="10.5"');
    // Role tints: decision polygon no longer uses raw mainBkg var
    const polyTag = out.match(/<polygon[^>]*>/)?.[0] ?? "";
    expect(polyTag).not.toContain('fill="var(--_mb)"');
    expect(polyTag).toContain('stroke="#875b06"');
    // Titles scaled to editorial 18/20 semibold 600
    expect(out).toContain('class="pieTitleText" font-size="18" font-weight="600"');
    expect(out).toContain('font-size="20" font-weight="600"');
    // Sequence polygons -> open chevrons (3-vertex right/left + 4-vertex async) & gold number badges
    const seqRaw = sampleSvg(
      '<line class="messageLine0" x1="10" y1="20" x2="90" y2="20"/>' +
        '<polygon class="arrowhead" points="83,15 93,20 83,25" fill="var(--_sc)" stroke="var(--_sc)" stroke-width="1"/>' +
        '<circle class="sequenceNumberCircle" cx="20" cy="20" r="12" fill="var(--_sc)"/>' +
        '<text class="sequenceNumber" x="20" y="24" fill="#fff">1</text>' +
        '<polygon class="arrowhead" points="95,30 82,38 89,30 82,22" fill="var(--_sc)"/>',
      "sequence",
    );
    const seqOut = finishMermaidSvg(seqRaw, "light");
    expect(seqOut).not.toContain("<polygon");
    expect(seqOut).toContain('d="M83,15L93,20L83,25"');
    expect(seqOut).toContain('d="M82,38L95,30L82,22"');
    expect(seqOut).toContain('class="sequenceNumberCircle" cx="20" cy="20" r="12" fill="#e2b13c"');
    expect(seqOut).toContain('fill="#241b0d">1</text>');
    // Idempotent across repeated application
    expect(finishMermaidSvg(out, "light")).toBe(out);
    expect(finishMermaidSvg(seqOut, "light")).toBe(seqOut);
  });
});

const CHART_A = "flowchart LR\n  A[Start] --> B[Done]";
const CHART_B = "flowchart LR\n  A[Start] --> C[Next]";

async function renderBlockVisible(ui: React.ReactElement) {
  const view = render(
    <LocaleProvider locale="en" storageKey={false}>
      {ui}
    </LocaleProvider>,
  );
  await act(async () => {
    window.dispatchEvent(new Event("beforeprint"));
  });
  return view;
}

describe("MermaidBlock paper/glass shell, streaming stability and lightbox", () => {
  it("renders the paper-optics card and floating frosted-glass chrome (TOOLBAR sheen + glass lang tag)", async () => {
    mocks.renderMermaidSvg.mockResolvedValueOnce(sampleSvg('<rect width="100" height="50"/>'));
    const { container } = await renderBlockVisible(<MermaidBlock chart={CHART_A} />);
    expect(container.querySelector("[data-zjs-mermaid]")?.className).toContain("paper-optics");
    expect(container.querySelector("[data-zjs-mermaid]")?.className).toContain("rounded-card");
    expect(container.querySelector('[role="status"]')).not.toBeNull();
    await waitFor(() => expect(container.querySelector(".zjs-mermaid-stage svg")).not.toBeNull());
    expect(container.querySelectorAll(".zjs-mermaid-stage .code-card").length).toBe(0);
    // Floating TOOLBAR glass capsule (spring sheen + optical glass layers) with 3 ghost actions
    const dock = container.querySelector(".glass-sheen") as HTMLElement | null;
    expect(dock).not.toBeNull();
    expect(dock?.className).toContain("backdrop-blur-glass");
    expect(dock?.className).toContain("group-hover/mermaid:opacity-100");
    expect(dock?.className).toContain("[@media(pointer:coarse)]:opacity-100");
    expect(dock?.querySelectorAll("button").length).toBe(3);
    // Frosted glass bottom-end language tag (no header bar in default mode)
    const langTag = Array.from(container.querySelectorAll("div")).find(
      (el) => el.textContent === "mermaid" && el.className.includes("font-mono"),
    );
    expect(langTag).not.toBeUndefined();
    expect(langTag?.className).toContain("backdrop-blur-glass");
    expect(container.querySelector("[data-zjs-figure]")).not.toBeNull();
  });

  it("keeps the last rendered SVG on screen during chart edits and theme flips (no skeleton flash)", async () => {
    let releaseNext: ((s: string) => void) | undefined;
    const nextSvg = new Promise<string>((r) => {
      releaseNext = r;
    });
    mocks.renderMermaidSvg.mockResolvedValueOnce(sampleSvg('<rect id="v1" width="10" height="10"/>'));
    mocks.renderMermaidSvg.mockImplementationOnce(() => nextSvg as Promise<string>);

    const { container, rerender } = await renderBlockVisible(<MermaidBlock chart={CHART_A} />);
    await waitFor(() => expect(container.querySelector("#v1")).not.toBeNull());

    rerender(
      <LocaleProvider locale="en" storageKey={false}>
        <MermaidBlock chart={CHART_B} />
      </LocaleProvider>,
    );
    // Old diagram stays visible while the new one renders — zero skeleton flash.
    expect(container.querySelector("#v1")).not.toBeNull();
    expect(container.querySelector('[role="status"]')).toBeNull();

    await act(async () => {
      releaseNext?.(sampleSvg('<rect id="v2" width="10" height="10"/>'));
      await nextSvg;
    });
    await waitFor(() => expect(container.querySelector("#v2")).not.toBeNull());
  });

  it("copies source, toggles a code view, and renders an honest error banner + CodeCard on parse failure", async () => {
    const { container } = await renderBlockVisible(<MermaidBlock chart={CHART_A} />);
    await waitFor(() => expect(container.querySelector(".zjs-mermaid-stage svg")).not.toBeNull());

    fireEvent.click(container.querySelector('button[aria-label="Copy code"]')!);
    await waitFor(() => expect(navigator.clipboard.writeText).toHaveBeenCalledWith(CHART_A));

    fireEvent.click(container.querySelector('button[aria-label="View source"]')!);
    expect(container.querySelector(".code-card")).not.toBeNull();
    expect(container.textContent).toContain("A[Start] --> B[Done]");
    expect(container.querySelector("[data-zjs-figure]")).toBeNull();

    fireEvent.click(container.querySelector('button[aria-label="View diagram"]')!);
    expect(container.querySelector(".zjs-mermaid-stage svg")).not.toBeNull();

    cleanup();
    mocks.renderMermaidSvg.mockRejectedValueOnce(new Error("Parse error on line 2: unexpected token\nlong stack line"));
    const failed = await renderBlockVisible(<MermaidBlock chart="broken" />);
    await waitFor(() => expect(failed.container.textContent).toContain("Diagram syntax error"));
    expect(failed.container.textContent).toContain("Parse error on line 2: unexpected token");
    expect(failed.container.textContent).not.toContain("long stack line");
    expect(failed.container.querySelector(".code-card")).not.toBeNull();
  });

  it("opens its own lazy lightbox standalone, and joins LightboxRoot / MarkdownAnswer galleries without duplicate dialogs", async () => {
    const standalone = await renderBlockVisible(<MermaidBlock chart={CHART_A} />);
    await waitFor(() => expect(standalone.container.querySelector("[data-zjs-figure]")).not.toBeNull());
    fireEvent.click(standalone.container.querySelector("[data-zjs-figure]")!);
    await waitFor(() => expect(document.querySelectorAll("dialog[open]").length).toBe(1));
    standalone.unmount();
    document.querySelectorAll("dialog").forEach((d) => {
      d.remove();
    });

    const grouped = render(
      <LocaleProvider locale="en" storageKey={false}>
        <LightboxRoot>
          <MermaidBlock chart={CHART_A} />
          <MermaidBlock chart={CHART_B} />
        </LightboxRoot>
      </LocaleProvider>,
    );
    await act(async () => {
      window.dispatchEvent(new Event("beforeprint"));
    });
    await waitFor(() => expect(grouped.container.querySelectorAll("[data-zjs-figure]")).toHaveLength(2));
    const figures = grouped.container.querySelectorAll("[data-zjs-figure]");
    fireEvent.click(figures[0]!);
    await waitFor(() => expect(document.querySelectorAll("dialog[open]").length).toBe(1));
    fireEvent.keyDown(document, { key: "Escape" });
    grouped.unmount();
    document.querySelectorAll("dialog").forEach((d) => {
      d.remove();
    });

    // MarkdownAnswer figureLightbox promises mermaid figures join the gallery too.
    const mdAnswer = render(
      <LocaleProvider locale="en" storageKey={false}>
        <MarkdownAnswer figureLightbox markdown={`\`\`\`mermaid\n${CHART_A}\n\`\`\``} meta={[]} settled />
      </LocaleProvider>,
    );
    await act(async () => {
      window.dispatchEvent(new Event("beforeprint"));
    });
    await waitFor(() => expect(mdAnswer.container.querySelector("[data-zjs-figure]")).not.toBeNull(), {
      timeout: 4000,
    });
    fireEvent.click(mdAnswer.container.querySelector("[data-zjs-figure]")!);
    await waitFor(() => expect(document.querySelectorAll("dialog[open]").length).toBe(1));
    expect(document.querySelectorAll("dialog").length).toBe(1);
  });

  it("supports fullFeatured header folding and bare slide-deck mode", async () => {
    const { container } = await renderBlockVisible(
      <MermaidBlock chart={CHART_A} fullFeatured defaultExpand={false} fileName="flow.mmd" />,
    );
    expect(container.textContent).toContain("flow.mmd");
    // Initially-collapsed Collapse unmounts its body until first open.
    expect(container.querySelector("[data-zjs-mermaid-stage]")).toBeNull();
    const toggle = container.querySelector('button[aria-label="Expand diagram"]')!;
    expect(toggle).not.toBeNull();
    fireEvent.click(toggle);
    expect(container.querySelector("[data-collapse]")?.getAttribute("data-collapse")).toBe("open");
    fireEvent.click(container.querySelector('button[aria-label="Collapse diagram"]')!);
    expect(container.querySelector("[data-collapse]")?.getAttribute("data-collapse")).toBe("closed");

    cleanup();
    const bare = render(<MermaidBlock bare zoomable={false} chart={CHART_A} />);
    expect(bare.container.querySelector(".paper-optics")).toBeNull();
    expect(bare.container.querySelector("button")).toBeNull();
  });
});
