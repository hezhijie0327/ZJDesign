// The ONE lazy mermaid engine for the family. `mermaid` is an OPTIONAL peer:
// it is dynamically imported ONLY inside `loadMermaid()` when a diagram (or a
// print diagram batch) actually renders. All `initialize` + `parse`/`render`
// calls are serialized on ONE module-level promise queue so concurrent
// diagrams and the print pipeline's temporary light theme can never interleave
// global mermaid config, and the engine tracks which theme key is ACTUALLY
// applied on the global instance (never a stale component-local key).

import type { ThemeTier } from "../hooks/theme.ts";
import { bestInkOn, contrastRatio, mermaidPaletteForTier, mixHex } from "./mermaidPalette.ts";

export type MermaidThemeVarValue = string | boolean | string[];

export interface MermaidApi {
  initialize(config: Record<string, unknown>): void;
  parse(code: string): Promise<unknown>;
  render(id: string, code: string): Promise<{ svg: string }>;
}

export interface MermaidEngineTheme {
  theme: string;
  themeVariables?: Record<string, MermaidThemeVarValue>;
  fontFamily?: string;
}

export interface MermaidRenderOptions {
  code: string;
  theme: MermaidEngineTheme;
  idPrefix?: string;
  /** Run `mermaid.parse` inside the same serialized slot before `render`. */
  parseFirst?: boolean;
}

type MermaidModuleShape = { default?: unknown } | unknown;

let modulePromise: Promise<MermaidApi> | null = null;

function loadMermaid(): Promise<MermaidApi> {
  if (!modulePromise) {
    modulePromise = import("mermaid")
      .then((mod: MermaidModuleShape) => {
        const resolved = (mod as { default?: unknown }).default ?? mod;
        return resolved as MermaidApi;
      })
      .catch((error: unknown) => {
        modulePromise = null;
        throw error;
      });
  }
  return modulePromise;
}

let queue: Promise<void> = Promise.resolve();

function enqueue<T>(task: () => Promise<T>): Promise<T> {
  const run = queue.then(task, task);
  queue = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

let appliedKey: string | null = null;
let appliedFullConfig: Record<string, unknown> | null = null;
let renderSeq = 0;

function resolvedFontOf(theme: MermaidEngineTheme): string {
  return theme.fontFamily ?? resolveMermaidFontFamily();
}

function themeKeyOf(theme: MermaidEngineTheme): string {
  return JSON.stringify([theme.theme, theme.themeVariables ?? null, resolvedFontOf(theme)]);
}

function fullConfigOf(theme: MermaidEngineTheme): Record<string, unknown> {
  return {
    startOnLoad: false,
    securityLevel: "strict",
    fontFamily: resolvedFontOf(theme),
    theme: theme.theme,
    // Golden-ratio breathing room (Fibonacci pair 34 / 55 -> 55/34 ≈ φ) and
    // 4px-grid paddings: nodes read as airy paper slips rather than tight boxes.
    flowchart: { nodeSpacing: 34, rankSpacing: 55, padding: 16 },
    gantt: { fontSize: 12, sectionFontSize: 12, barHeight: 24, barGap: 6 },
    packet: { bitWidth: 18, rowHeight: 36 },
    // Solid destination-hue flows instead of cross-hue muddy gradients.
    sankey: { linkColor: "target" },
    ...(theme.themeVariables ? { themeVariables: theme.themeVariables } : {}),
  };
}

function ensureTheme(api: MermaidApi, theme: MermaidEngineTheme): void {
  const key = themeKeyOf(theme);
  if (appliedKey === key && appliedFullConfig) return;
  const full = fullConfigOf(theme);
  api.initialize(full);
  appliedKey = key;
  appliedFullConfig = full;
}

/** Render one mermaid source string to SVG inside the shared serialized queue.
 *  Each caller's promise resolves with its OWN svg (callers never collapse
 *  together); a rejected render never deadlocks later renders. */
export function renderMermaidSvg(options: MermaidRenderOptions): Promise<string> {
  return enqueue(async () => {
    const api = await loadMermaid();
    ensureTheme(api, options.theme);
    if (options.parseFirst) {
      await api.parse(options.code);
    }
    const id = `${options.idPrefix ?? "zjs-mmd"}-${(renderSeq++).toString(36)}`;
    const { svg } = await api.render(id, options.code);
    return svg;
  });
}

/** Run a multi-render transaction under one theme on the SAME queue (used by
 *  print's light diagram pass so no on-screen render can interleave between
 *  batch items). Restores the exact previous global mermaid config on settle. */
export function withMermaidTheme<T>(theme: MermaidEngineTheme, run: (api: MermaidApi) => Promise<T>): Promise<T> {
  return enqueue(async () => {
    const api = await loadMermaid();
    const prevKey = appliedKey;
    const prevFull = appliedFullConfig;
    ensureTheme(api, theme);
    try {
      return await run(api);
    } finally {
      if (prevFull) {
        try {
          api.initialize(prevFull);
          appliedKey = prevKey;
          appliedFullConfig = prevFull;
        } catch {
          appliedKey = null;
          appliedFullConfig = null;
        }
      } else {
        appliedKey = null;
        appliedFullConfig = null;
      }
    }
  });
}

/** Literal mirror of tokens.css `--font-sans` (the stack lives in `@theme inline`
 *  and is inlined into utilities rather than emitted as a custom property). */
export const MERMAID_FONT_SANS_FALLBACK =
  'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif';

/** Resolve a LITERAL font-family stack for mermaid. Mermaid 13's theme validator
 *  drops `var(...)` font families and falls back to Arimo/Arial, and canvas label
 *  measurement cannot resolve `var()` either — read the live computed body stack
 *  (base.css wires body to `var(--font-sans)`) and fall back to the token mirror. */
export function resolveMermaidFontFamily(): string {
  if (typeof window === "undefined" || typeof document === "undefined" || !document.body) {
    return MERMAID_FONT_SANS_FALLBACK;
  }
  try {
    const customProp = window.getComputedStyle(document.documentElement).getPropertyValue("--font-sans").trim();
    const bodyFont = window.getComputedStyle(document.body).fontFamily.trim();
    const bareGeneric = bodyFont === "sans-serif" || bodyFont === "serif" || bodyFont === "monospace";
    const raw = customProp && !customProp.includes("var(") ? customProp : bareGeneric ? "" : bodyFont;
    if (raw && !raw.includes("var(")) return raw.replace(/\s+/g, " ");
  } catch {
    // Non-stylesheet environment — use the tokens.css mirror below.
  }
  return MERMAID_FONT_SANS_FALLBACK;
}

/** Warm paper + carbon ink + burnished amber `themeVariables` derived from family
 *  color tokens (never stock mermaid blue/purple/cool-gray hexes). Colors are
 *  resolved to LITERAL hex strings (mermaid 13 rejects `var(--surface)` inside
 *  `themeVariables` and computes contrast/cScale from literal colors). */
export function mermaidThemeVariablesForTier(
  tier: ThemeTier,
  fontFamily?: string,
): Record<string, MermaidThemeVarValue> {
  const p = mermaidPaletteForTier(tier);
  const borderSoft = p.borderSoft;
  const dark = tier !== "light";
  const font = fontFamily ?? resolveMermaidFontFamily();
  // Role-tinted "colored Tag" fills on the tier's paper ground: soft enough that
  // one carbon ink color clears AA on every slot, rich enough to tell hues apart.
  const tintAmt = tier === "light" ? 0.2 : 0.28;
  const softSeries = p.series.map((c) => mixHex(p.surface, c, tintAmt));
  const pieSlices = p.series.map((c) => mixHex(p.surface, c, dark ? 0.42 : 0.4));
  // One slice-label ink chosen to maximize the WORST-case slice contrast.
  const inkChoices = [p.ink, p.accentContrast, p.paper];
  const pieText = inkChoices.reduce((best, cand) => {
    const worst = (col: string) => Math.min(...pieSlices.map((s) => contrastRatio(col, s)));
    return worst(cand) > worst(best) ? cand : best;
  }, p.ink);
  const gitColors = p.series.slice(0, 8);
  const gitBranchLabel = gitColors.map((g) => bestInkOn(g, [p.accentContrast, p.ink, p.paper]));

  return {
    // `darkMode` switches mermaid's base theme to its dark rule/palette branch
    // (otherwise base's `dark: false` math produces black treemap cells and
    // light-on-light ER stripes on dark grounds). Boolean works on mermaid 10–13.
    darkMode: dark,
    fontFamily: font,
    fontSize: "14px",
    background: p.surface,
    primaryColor: p.paper,
    primaryBorderColor: borderSoft,
    primaryTextColor: p.ink,
    secondaryColor: p.accentSoft,
    secondaryBorderColor: p.accentStrong,
    secondaryTextColor: p.ink,
    tertiaryColor: p.surface2,
    tertiaryBorderColor: p.line,
    tertiaryTextColor: p.ink,
    lineColor: p.ink3,
    textColor: p.ink,
    nodeTextColor: p.ink,
    labelTextColor: p.ink,
    mainBkg: p.paper,
    nodeBorder: borderSoft,
    border1: borderSoft,
    border2: p.line,
    clusterBkg: p.surface2,
    clusterBorder: p.line,
    edgeLabelBackground: p.paper,
    titleColor: p.ink,
    headingTextColor: p.ink,
    // Two-tone flow craft: muted stone shafts + burnished amber open chevrons.
    arrowheadColor: p.chevronStroke,
    defaultLinkColor: p.ink3,
    canvasBkg: p.surface,
    canvasLineColor: p.line,
    canvasTextColor: p.ink,
    canvasItemBkg: p.surface2,
    canvasItemBkg3: p.accentSoft,
    canvasNodeBkg: p.paper,
    guideLineColor: p.line,
    scaleLabelColor: p.ink,
    seriesTextColor: p.ink,
    mutedBkg: p.surface2,
    mutedBorder: p.line,
    softBorder: borderSoft,
    frameBorder: borderSoft,
    linkInkColor: p.ink,
    linkLabelBkg: p.paper,
    nestedBkg: p.surface2,
    embedBkg: p.surface2,
    badgeBkg: p.accentStrong,
    badgeTextColor: p.accentContrast,
    calloutBkg: p.accentSoft,
    calloutTextColor: p.ink,
    calloutBorder: p.accentStrong,
    errorBkgColor: p.dangerSoft,
    errorTextColor: p.danger,
    actorBkg: p.accentSoft,
    actorBorder: mixHex(p.accentSoft, p.accentStrong, 0.42),
    actorTextColor: p.ink,
    actorLineColor: mixHex(p.surface, p.ink3, 0.42),
    signalColor: p.ink3,
    signalTextColor: p.ink,
    sequenceNumberColor: p.accentContrast,
    labelBoxBkgColor: p.accentSoft,
    labelBoxBorderColor: borderSoft,
    loopTextColor: p.ink,
    noteBkgColor: p.accentSoft,
    noteTextColor: p.ink,
    noteBorderColor: p.accentStrong,
    activationBkgColor: p.accentSoft,
    activationBorderColor: p.accent,
    // cScale drives mindmap sections, timeline slots, treemap cells, kanban and
    // categorical tags; cScaleInv replaces stock `invert()` (which turned warm
    // gold into navy blue underlines) with the true series hues.
    cScale: softSeries,
    cScaleLabel: Array<string>(12).fill(p.ink),
    cScaleInv: p.series,
    git: gitColors,
    gitInv: softSeries,
    gitBranchLabel,
    commitLabelBackground: p.accentSoft,
    commitLabelColor: p.ink,
    tagLabelBackground: p.accentStrong,
    tagLabelColor: p.accentContrast,
    tagLabelBorder: p.accentStrong,
    plotColorArray: [p.accentStrong, ...p.series.slice(1)],
    seriesColorArray: p.series,
    // Pie slices: tinted series + paper separation strokes (never black rings).
    ...Object.fromEntries(pieSlices.map((s, i) => [`pie${i + 1}`, s])),
    pieStrokeColor: p.surface,
    pieOuterStrokeColor: p.surface,
    pieTitleTextColor: p.ink,
    pieSectionTextColor: pieText,
    pieLegendTextColor: p.ink,
    // ER / class / flowchart / requirement
    rowOdd: p.paper,
    rowEven: p.surface2,
    rowBkg: p.paper,
    rowAltBkg: p.surface2,
    erRowOddTextColor: p.ink,
    erRowEvenTextColor: p.ink,
    erMarkerFill: p.surface,
    erEdgeLabelBackground: p.paper,
    erEdgeLabelColor: p.ink,
    classText: p.ink,
    classEdgeLabelBackground: p.paper,
    classEdgeLabelColor: p.ink,
    flowchartEdgeLabelBackground: p.paper,
    flowchartEdgeLabelColor: p.ink,
    requirementBackground: p.paper,
    requirementBorderColor: borderSoft,
    requirementTextColor: p.ink,
    relationColor: p.ink3,
    relationLabelBackground: p.paper,
    relationLabelColor: p.ink,
    requirementEdgeLabelBackground: p.paper,
    requirementEdgeLabelColor: p.ink,
    // Gantt: --accent-strong fills pair with --accent-contrast text (DESIGN §3).
    taskBkgColor: p.paper,
    taskBorderColor: borderSoft,
    taskTextColor: p.ink,
    taskTextLightColor: p.ink,
    taskTextOutsideColor: p.ink,
    taskTextDarkColor: p.ink,
    activeTaskBkgColor: p.accentStrong,
    activeTaskBorderColor: p.accentStrong,
    activeTaskTextColor: p.accentContrast,
    doneTaskBkgColor: p.accentSoft,
    doneTaskBorderColor: p.line,
    doneTaskTextColor: p.ink,
    critBkgColor: p.dangerSoft,
    critBorderColor: p.danger,
    critTextColor: p.ink,
    sectionBkgColor: p.surface,
    sectionBkgColor2: p.surface,
    altSectionBkgColor: p.surface,
    gridColor: p.line,
    todayLineColor: p.danger,
    // Journey
    faceColor: p.accentSoft,
    ...Object.fromEntries(softSeries.slice(0, 8).map((s, i) => [`fillType${i}`, s])),
    ...Object.fromEntries(p.series.slice(0, 6).map((s, i) => [`actor${i}`, s])),
    // Quadrant
    quadrant1Fill: p.accentSoft,
    quadrant2Fill: p.surface2,
    quadrant3Fill: p.surface2,
    quadrant4Fill: softSeries[0]!,
    quadrant1TextFill: p.ink,
    quadrant2TextFill: p.ink,
    quadrant3TextFill: p.ink,
    quadrant4TextFill: p.ink,
    quadrantPointFill: p.accent,
    quadrantPointTextFill: p.ink,
    quadrantExternalBorderStrokeFill: borderSoft,
    quadrantInternalBorderStrokeFill: p.line,
    // C4: paper-tinted architecture cards + colored hairlines (no stock blue).
    c4PersonBgColor: p.accentSoft,
    c4PersonBorderColor: p.accentStrong,
    c4SystemBgColor: softSeries[1]!,
    c4SystemBorderColor: p.series[1]!,
    c4ContainerBgColor: softSeries[2]!,
    c4ContainerBorderColor: p.series[2]!,
    c4ComponentBgColor: softSeries[4]!,
    c4ComponentBorderColor: p.series[4]!,
    c4ExternalPersonBgColor: p.surface2,
    c4ExternalPersonBorderColor: p.ink3,
    c4ExternalSystemBgColor: p.surface2,
    c4ExternalSystemBorderColor: p.ink3,
    c4ExternalContainerBgColor: p.surface2,
    c4ExternalContainerBorderColor: p.ink3,
    c4ExternalComponentBgColor: p.surface2,
    c4ExternalComponentBorderColor: p.ink3,
    c4ElementTextColor: p.ink,
    c4ElementAltTextColor: p.ink2,
    c4BoundaryColor: p.ink2,
    c4TitleColor: p.ink,
    c4RelationColor: p.accent,
    c4EdgeLabelColor: p.ink,
    c4EdgeLabelBackground: p.paper,
    // Packet
    packetBlockFillColor: p.paper,
    packetBlockStrokeColor: borderSoft,
    packetLabelColor: p.ink,
    packetStartByteColor: p.ink2,
    packetEndByteColor: p.ink2,
    packetTitleColor: p.ink,
    // Kanban
    ...Object.fromEntries(softSeries.slice(0, 8).map((s, i) => [`kanbanColumn${i + 1}`, s])),
    ...Object.fromEntries(Array.from({ length: 8 }, (_, i) => [`kanbanColumnLabel${i + 1}`, p.ink])),
    // Radar & architecture
    radarAxisColor: p.ink3,
    radarGraticuleColor: p.line,
    archEdgeColor: p.accent,
    archEdgeArrowColor: p.chevronStroke,
    archEdgeWidth: "2px",
    archGroupBorderColor: p.line,
    archGroupBorderWidth: "1px",
    // XY chart: fills use --accent-strong (never --accent text ink for bars).
    xyChartPlotColorPalette: `${p.accentStrong},${p.series[1]},${p.series[2]},${p.ink2}`,
    xyChartBackgroundColor: p.surface,
    xyChartTitleColor: p.ink,
    xyChartXAxisLabelColor: p.ink2,
    xyChartYAxisLabelColor: p.ink2,
    xyChartLegendTextColor: p.ink2,
  };
}

/** Shared theme for on-screen blocks and print's light pass. */
export function mermaidEngineThemeForTier(tier: ThemeTier): MermaidEngineTheme {
  const fontFamily = resolveMermaidFontFamily();
  return {
    theme: "base",
    fontFamily,
    themeVariables: mermaidThemeVariablesForTier(tier, fontFamily),
  };
}
