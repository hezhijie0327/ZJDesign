// The ONE lazy mermaid engine for the family. `mermaid` is an OPTIONAL peer:
// it is dynamically imported ONLY inside `loadMermaid()` when a diagram (or a
// print diagram batch) actually renders. All `initialize` + `parse`/`render`
// calls are serialized on ONE module-level promise queue so concurrent
// diagrams and the print pipeline's temporary light theme can never interleave
// global mermaid config, and the engine tracks which theme key is ACTUALLY
// applied on the global instance (never a stale component-local key).

import type { ThemeTier } from "../hooks/theme.ts";
import { tokenValue } from "../hooks/tokenValue.ts";

export interface MermaidApi {
  initialize(config: Record<string, unknown>): void;
  parse(code: string): Promise<unknown>;
  render(id: string, code: string): Promise<{ svg: string }>;
}

export interface MermaidEngineTheme {
  theme: string;
  themeVariables?: Record<string, string>;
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

function themeKeyOf(theme: MermaidEngineTheme): string {
  return JSON.stringify([theme.theme, theme.themeVariables ?? null, theme.fontFamily ?? null]);
}

function fullConfigOf(theme: MermaidEngineTheme): Record<string, unknown> {
  return {
    startOnLoad: false,
    securityLevel: "strict",
    fontFamily: theme.fontFamily ?? "var(--font-sans)",
    theme: theme.theme,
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

interface PaletteFallbacks {
  surface: string;
  surface2: string;
  accentStrong: string;
  accentSoft: string;
  ink: string;
  ink2: string;
  ink3: string;
  line: string;
  danger: string;
  dangerSoft: string;
  accent: string;
}

// Fallback mirrors of tokens.css `:root` / `.dark` / `.black` hex values for
// non-stylesheet environments (jsdom where document.styleSheets has no rules).
const LIGHT_FALLBACKS: PaletteFallbacks = {
  surface: "#fcfcfa",
  surface2: "#efede7",
  accentStrong: "#e2b13c",
  accentSoft: "#f5eedb",
  ink: "#1e1b16",
  ink2: "#5f5a50",
  ink3: "#686257",
  line: "#e3e0d8",
  danger: "#b83b2e",
  dangerSoft: "#f7e8e4",
  accent: "#875b06",
};

const DARK_FALLBACKS: PaletteFallbacks = {
  surface: "#1f1d19",
  surface2: "#2a2722",
  accentStrong: "#e6b94a",
  accentSoft: "#3b311d",
  ink: "#eee9de",
  ink2: "#b4aea1",
  ink3: "#a39d90",
  line: "#3c372e",
  danger: "#ee8575",
  dangerSoft: "#2e1e1b",
  accent: "#ebc264",
};

const BLACK_FALLBACKS: PaletteFallbacks = {
  ...DARK_FALLBACKS,
  surface: "#0b0b0c",
  surface2: "#171614",
  accentSoft: "#302715",
  ink: "#eeeae1",
  ink2: "#aba59a",
  ink3: "#969084",
  line: "#2b2822",
  danger: "#ee8575",
  dangerSoft: "#261614",
  accent: "#ebc264",
};

/** Warm paper + amber `themeVariables` derived from family color tokens (no
 *  stock mermaid blue/purple/cool-gray hexes). `tier` selects exact light /
 *  dark / OLED values via `tokenValue` with tokens.css mirror fallbacks. */
export function mermaidThemeVariablesForTier(tier: ThemeTier): Record<string, string> {
  const fb = tier === "black" ? BLACK_FALLBACKS : tier === "dark" ? DARK_FALLBACKS : LIGHT_FALLBACKS;
  const read = (name: string, fallback: string): string => tokenValue(name, tier) || fallback;
  const surface = read("--surface", fb.surface);
  const surface2 = read("--surface-2", fb.surface2);
  const accentStrong = read("--accent-strong", fb.accentStrong);
  const accentSoft = read("--accent-soft", fb.accentSoft);
  const ink = read("--ink", fb.ink);
  const ink2 = read("--ink-2", fb.ink2);
  const ink3 = read("--ink-3", fb.ink3);
  const line = read("--line", fb.line);
  const danger = read("--danger", fb.danger);
  const dangerSoft = read("--danger-soft", fb.dangerSoft);
  const accent = read("--accent", fb.accent);
  return {
    fontFamily: "var(--font-sans)",
    primaryColor: surface2,
    primaryBorderColor: accentStrong,
    primaryTextColor: ink,
    secondaryColor: accentSoft,
    secondaryBorderColor: line,
    secondaryTextColor: ink,
    tertiaryColor: surface,
    tertiaryBorderColor: line,
    tertiaryTextColor: ink,
    lineColor: ink3,
    textColor: ink,
    mainBkg: surface2,
    nodeBorder: accentStrong,
    clusterBkg: surface,
    clusterBorder: line,
    edgeLabelBackground: surface,
    labelTextColor: ink,
    actorBkg: surface2,
    actorBorder: accentStrong,
    actorTextColor: ink,
    signalColor: ink2,
    signalTextColor: ink,
    noteBkgColor: accentSoft,
    noteTextColor: ink,
    noteBorderColor: accentStrong,
    activationBkgColor: accentSoft,
    activationBorderColor: accentStrong,
    // Gantt diagram variables — base theme otherwise falls back to stock white task
    // labels over bright bars in dark tiers. Same node skin as flowchart nodes.
    taskBkgColor: surface2,
    taskBorderColor: accentStrong,
    taskTextColor: ink,
    taskTextLightColor: ink,
    taskTextOutsideColor: ink,
    activeTaskBkgColor: accentSoft,
    activeTaskBorderColor: accentStrong,
    activeTaskTextColor: ink,
    doneTaskBkgColor: accentSoft,
    doneTaskBorderColor: line,
    doneTaskTextColor: ink,
    critBkgColor: dangerSoft,
    critBorderColor: danger,
    critTextColor: ink,
    sectionBkgColor: surface,
    sectionBkgColor2: surface2,
    altSectionBkgColor: surface,
    gridColor: line,
    todayLineColor: danger,
    // xychart-beta palette & canvas (mermaid 13 flat xyChart* theme vars): family amber + ink
    xyChartPlotColorPalette: `${accent},${ink2}`,
    xyChartBackgroundColor: surface,
    xyChartTitleColor: ink,
    xyChartXAxisLabelColor: ink2,
    xyChartYAxisLabelColor: ink2,
    xyChartLegendTextColor: ink2,
  };
}
