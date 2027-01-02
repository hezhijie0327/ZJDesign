// Design Tokens reference pages (design-token navRole domain): grouped by role
// with split light/dark live swatches, paired local-scope UI scenes, matrices and
// playable motion curves — a long-form token specification, never a component bench.

import {
  Alert,
  AnimatedNumber,
  Badge,
  Button,
  CHART_SERIES,
  Checkbox,
  ColorSwatches,
  CopyButton,
  DonutChart,
  Input,
  LineChart,
  Meter,
  ProgressBar,
  Radio,
  RadioGroup,
  Rate,
  Segmented,
  Slider,
  Switch,
  Tabs,
  ToggleGroup,
  Typewriter,
} from "@hezhijie0327/zjdesign";
import { FAMILY_MARK_KEYS, FAMILY_MARKS, FamilyMark, type FamilyMarkKey } from "@hezhijie0327/zjdesign/brand";
import { useMotionAllowed, usePointerSheen } from "@hezhijie0327/zjdesign/hooks";
import { StreamingMarkdown } from "@hezhijie0327/zjdesign/markdown";
import { cn, FLOAT_WIDTHS, MODULOR_SIZES, SCALE_CONSTANTS, TYPE_ROLES } from "@hezhijie0327/zjdesign/styles";
import { type WAAPIAnimation, waapi } from "animejs/waapi";
import { Play } from "lucide-react";
import { Fragment, useEffect, useRef, useState } from "react";
import { RefSection } from "../lib/docsOutline.tsx";
import type { StringKey } from "../lib/i18n/en.ts";
import { useT } from "../lib/i18n.tsx";
import {
  type LiveColorEntry,
  type LiveColorMap,
  ScopePair,
  SplitTokenCard,
  TOKEN_GLASS_BACKDROP,
  TokenGrid,
  useLiveColorTokens,
  useLiveLengthPx,
  useLiveVarStrings,
} from "../lib/tokenReference.tsx";
import { CodeSnippet } from "./shared.tsx";

function MiniSwitch({ label, initial = true }: { label: string; initial?: boolean }) {
  const [on, setOn] = useState(initial);
  return <Switch checked={on} label={label} onChange={setOn} />;
}

function PointerSheenCard({ text }: { text: string }) {
  const sheen = usePointerSheen<HTMLDivElement>();
  return (
    <div
      className="rounded-card border border-line bg-paper p-4 shadow-card card-sheen"
      onPointerLeave={sheen.onPointerLeave}
      onPointerMove={sheen.onPointerMove}
    >
      <p className="text-xs leading-relaxed text-ink-2">{text}</p>
    </div>
  );
}

/* ── Palette: color roles, status matrix, charts, materials & shadows ─────── */

const PALETTE_VARS = [
  "bg",
  "paper",
  "surface",
  "surface-2",
  "line",
  "ink",
  "ink-2",
  "ink-3",
  "accent",
  "accent-hover",
  "accent-strong",
  "accent-strong-hover",
  "accent-soft",
  "accent-contrast",
  "highlight-bg",
  "danger",
  "warning",
  "ok",
  "danger-soft",
  "warning-soft",
  "ok-soft",
  "on-danger",
  "on-warning",
  "on-ok",
  "brand-period",
  "paper-shadow-near",
  "paper-shadow-far",
  "paper-rim",
  "chart-blue",
  "chart-teal",
  "chart-rust",
  "chart-plum",
  "chart-green",
  "chart-slate",
  "chart-gold",
  "chart-clay",
  "chart-iris",
  "code-bg",
  "code-fg",
  "glass-bg",
  "glass-strong",
  "glass-line",
  "scrim",
  "scrim-modal",
] as const;

const USAGE_CSS = `@import "tailwindcss";
@import "@hezhijie0327/zjdesign/tokens";

/* Plain CSS: read role variables directly */
.card {
  background: var(--paper);
  color: var(--ink);
  border: 1px solid var(--line);
  border-radius: var(--radius-card);
}`;

const USAGE_TSX = `import { Button } from "@hezhijie0327/zjdesign";

export function Card() {
  // Semantic Tailwind roles over raw hex values
  return (
    <div className="rounded-card bg-paper p-4 text-ink">
      <Button variant="primary">Save</Button>
    </div>
  );
}`;

const STATUS_MATRIX: readonly {
  key: string;
  labelKey: StringKey;
  tone: "accent" | "danger" | "warning" | "ok";
  softBg: string;
  softText: string;
  solidBg: string;
  solidText: string;
  textVar: string;
  softVar: string;
  solidVar: string;
  outlineClass: string;
}[] = [
  {
    key: "accent",
    labelKey: "tokenRef.toneInfo",
    tone: "accent",
    softBg: "accent-soft",
    softText: "accent",
    solidBg: "accent-strong",
    solidText: "accent-contrast",
    textVar: "accent",
    softVar: "accent-soft",
    solidVar: "accent-strong",
    outlineClass: "border-accent-strong/40 text-accent",
  },
  {
    key: "danger",
    labelKey: "tokenRef.toneDanger",
    tone: "danger",
    softBg: "danger-soft",
    softText: "danger",
    solidBg: "danger",
    solidText: "on-danger",
    textVar: "danger",
    softVar: "danger-soft",
    solidVar: "danger",
    outlineClass: "border-danger/40 text-danger",
  },
  {
    key: "warning",
    labelKey: "tokenRef.toneWarning",
    tone: "warning",
    softBg: "warning-soft",
    softText: "warning",
    solidBg: "warning",
    solidText: "on-warning",
    textVar: "warning",
    softVar: "warning-soft",
    solidVar: "warning",
    outlineClass: "border-warning/40 text-warning",
  },
  {
    key: "ok",
    labelKey: "tokenRef.toneOk",
    tone: "ok",
    softBg: "ok-soft",
    softText: "ok",
    solidBg: "ok",
    solidText: "on-ok",
    textVar: "ok",
    softVar: "ok-soft",
    solidVar: "ok",
    outlineClass: "border-ok/40 text-ok",
  },
];

const CHART_VARS: readonly { bare: string; tw: string; roleKey: StringKey }[] = [
  { bare: "chart-gold", tw: "bg-chart-gold", roleKey: "tokenRef.rChartGold" },
  { bare: "chart-blue", tw: "bg-chart-blue", roleKey: "tokenRef.rChartBlue" },
  { bare: "chart-teal", tw: "bg-chart-teal", roleKey: "tokenRef.rChartTeal" },
  { bare: "chart-rust", tw: "bg-chart-rust", roleKey: "tokenRef.rChartRust" },
  { bare: "chart-plum", tw: "bg-chart-plum", roleKey: "tokenRef.rChartPlum" },
  { bare: "chart-green", tw: "bg-chart-green", roleKey: "tokenRef.rChartGreen" },
  { bare: "chart-slate", tw: "bg-chart-slate", roleKey: "tokenRef.rChartSlate" },
  { bare: "chart-clay", tw: "bg-chart-clay", roleKey: "tokenRef.rChartClay" },
  { bare: "chart-iris", tw: "bg-chart-iris", roleKey: "tokenRef.rChartIris" },
];

function shadowLayerCount(css: string | undefined): string {
  if (!css) return "—";
  const count = css.split(/,(?![^(]*\))/).length;
  return `×${count}`;
}

function StatusMatrixCard({ spec, colors }: { spec: (typeof STATUS_MATRIX)[number]; colors: LiveColorMap }) {
  const { t } = useT();
  const row = (labelKey: StringKey, previewClass: string, monoA: string, monoB: string, valVar: string) => {
    const v = colors[valVar];
    const valText = v
      ? v.light === v.dark
        ? `${v.light} · ${t("docs.bothThemes")}`
        : `L ${v.light} · D ${v.dark}`
      : "…";
    return (
      <div className="flex min-w-0 items-center gap-3 border-t border-line/60 py-2.5">
        <span
          className={cn(
            "flex size-10 shrink-0 items-center justify-center rounded-field text-xs font-semibold",
            previewClass,
          )}
        >
          Aa
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-micro font-medium text-ink-3">{t(labelKey)}</p>
          <p className="break-all font-mono text-micro leading-snug text-ink-2">
            <span>{monoA}</span> <span className="text-ink-3">{monoB}</span>
          </p>
          <p className="font-mono text-micro leading-snug tabular-nums text-ink-3" title={valText}>
            {valText}
          </p>
        </div>
      </div>
    );
  };
  return (
    <div className="min-w-0 rounded-card border border-line bg-surface p-3.5">
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="text-sm font-semibold text-ink">{t(spec.labelKey)}</span>
        <code className="rounded-xs bg-surface-2 px-1.5 py-0.5 font-mono text-micro text-ink-2">{spec.key}</code>
      </div>
      {row(
        "tokenRef.statusSoftPair",
        SOFT_CHIP_CLASS[spec.key]!,
        `bg-${spec.softBg}`,
        `text-${spec.softText}`,
        spec.softVar,
      )}
      {row(
        "tokenRef.statusSolidPair",
        SOLID_CHIP_CLASS[spec.key]!,
        `bg-${spec.solidBg}`,
        `text-${spec.solidText}`,
        spec.solidVar,
      )}
      {row(
        "tokenRef.statusOutlinePair",
        cn("border", spec.outlineClass, "bg-surface"),
        `text-${spec.textVar}`,
        `border-${spec.key === "accent" ? "accent-strong" : spec.key}/40`,
        spec.textVar,
      )}
    </div>
  );
}

/* Literal Tailwind class strings so @source picks up every status utility. */
const SOFT_CHIP_CLASS: Record<string, string> = {
  accent: "bg-accent-soft text-accent",
  danger: "bg-danger-soft text-danger",
  warning: "bg-warning-soft text-warning",
  ok: "bg-ok-soft text-ok",
};
const SOLID_CHIP_CLASS: Record<string, string> = {
  accent: "bg-accent-strong text-accent-contrast",
  danger: "bg-danger text-on-danger",
  warning: "bg-warning text-on-warning",
  ok: "bg-ok text-on-ok",
};

const CHART_PREFIX_WEIGHTS = [46, 34, 27, 22, 18, 14, 11, 9] as const;
const CHART_LINE_SERIES: readonly (readonly number[])[] = [
  [42, 48, 45, 56, 62, 58, 68, 72, 70, 78],
  [30, 34, 39, 37, 44, 49, 47, 54, 58, 61],
  [22, 27, 25, 31, 36, 33, 40, 38, 45, 50],
  [18, 22, 28, 24, 30, 35, 32, 38, 42, 40],
  [12, 16, 21, 19, 26, 24, 31, 29, 34, 39],
  [16, 20, 18, 25, 22, 29, 27, 33, 31, 36],
  [9, 14, 12, 18, 23, 20, 26, 30, 28, 32],
  [14, 11, 17, 15, 21, 27, 24, 29, 35, 33],
];
const HEAT_STEPS = Array.from({ length: 10 }, (_, i) => i / 9);

function heatRampColor(tVal: number, curved: boolean): string {
  const power = curved ? tVal ** SCALE_CONSTANTS.phi : tVal;
  return `color-mix(in oklab, var(--accent-strong) ${Math.round(power * 100)}%, var(--surface-2))`;
}

function MineralChartShowcase() {
  const { t } = useT();
  const [seriesCount, setSeriesCount] = useState<number>(5);
  const donutData = CHART_PREFIX_WEIGHTS.slice(0, seriesCount).map((value, i) => ({
    label: t("tokenRef.chartSeriesName", { n: i + 1 }),
    value,
  }));
  const lineSeries = CHART_LINE_SERIES.slice(0, seriesCount).map((values, i) => ({
    name: t("tokenRef.chartSeriesName", { n: i + 1 }),
    values: [...values],
  }));
  const lineLabels = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"];

  return (
    <div className="space-y-5 rounded-card border border-line bg-surface p-4">
      <div>
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-serif text-base font-semibold text-ink">{t("tokenRef.chartMineralTitle")}</h3>
          <code className="font-mono text-micro text-ink-3">CHART_SERIES.length = {CHART_SERIES.length}</code>
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          {CHART_SERIES.map((seriesColor, i) => {
            const tokenLabel = seriesColor.replace(/^var\(|\)$/g, "");
            return (
              <div className="min-w-0 overflow-hidden rounded-field border border-line bg-paper" key={seriesColor}>
                <div className="h-11 w-full" style={{ background: seriesColor }} />
                <div className="space-y-1 border-t border-line/60 p-2">
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-mono text-micro tabular-nums text-ink-3">#{i}</span>
                    <CopyButton
                      className="-my-1 size-6 shrink-0"
                      label={t("docs.copyCssVar")}
                      value={seriesColor}
                      variant="icon"
                    />
                  </div>
                  <p className="truncate font-mono text-micro font-medium text-ink" title={tokenLabel}>
                    {tokenLabel}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
        <p className="mt-3 text-xs leading-relaxed text-ink-2">{t("tokenRef.chartMineralNote")}</p>
      </div>

      <div className="border-t border-line/60 pt-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-serif text-base font-semibold text-ink">{t("tokenRef.chartPrefixTitle")}</h3>
          <Segmented
            label={t("tokenRef.chartPrefixLabel")}
            onChange={setSeriesCount}
            options={[
              { value: 2, label: "2" },
              { value: 3, label: "3" },
              { value: 5, label: "5" },
              { value: 8, label: "8" },
            ]}
            size="sm"
            value={seriesCount}
          />
        </div>
        <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-2">
          <div className="min-w-0 rounded-field border border-line/60 bg-paper p-3.5">
            <DonutChart data={donutData} label={t("tokenRef.chartDonutLabel")} />
          </div>
          <div className="min-w-0 rounded-field border border-line/60 bg-paper p-3.5">
            <LineChart label={t("tokenRef.chartLineLabel")} labels={lineLabels} series={lineSeries} />
          </div>
        </div>
      </div>

      <div className="border-t border-line/60 pt-4">
        <h3 className="font-serif text-base font-semibold text-ink">{t("tokenRef.chartHeatTitle")}</h3>
        <div className="mt-3 space-y-3">
          {(
            [
              { curved: true, labelKey: "tokenRef.chartHeatPhi" },
              { curved: false, labelKey: "tokenRef.chartHeatLinear" },
            ] as const
          ).map((row) => (
            <div className="flex items-center gap-3" key={row.labelKey}>
              <span className="w-20 shrink-0 font-mono text-micro text-ink-2">{t(row.labelKey)}</span>
              <div className="min-w-0 flex-1 space-y-1">
                <div className="grid grid-cols-10 gap-1">
                  {HEAT_STEPS.map((tVal) => (
                    <div
                      className="h-9 rounded-xs border border-line/40"
                      key={tVal}
                      style={{ background: heatRampColor(tVal, row.curved) }}
                      title={`t=${tVal.toFixed(2)} · ${heatRampColor(tVal, row.curved)}`}
                    />
                  ))}
                </div>
                <div className="grid grid-cols-10 gap-1 text-center font-mono text-micro tabular-nums text-ink-3">
                  {HEAT_STEPS.map((tVal) => (
                    <span key={tVal}>{tVal.toFixed(1)}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs leading-relaxed text-ink-2">{t("tokenRef.chartHeatNote")}</p>
      </div>
    </div>
  );
}

export function PaletteDemo() {
  const { t } = useT();
  const colors = useLiveColorTokens(PALETTE_VARS, false);
  const inkContrastColors = useLiveColorTokens(["ink", "ink-2", "ink-3", "accent", "accent-hover"], true);
  const shadowRaw = useLiveVarStrings(["shadow-card", "shadow-pop", "shadow-glass", "shadow-pressed"]);
  const knobVars = useLiveVarStrings(["specular-k", "paper-diffuse-specular", "paper-warm-alpha", "paper-shade-alpha"]);

  const inkCard = (bare: string, tw: string, role: string) => (
    <SplitTokenCard cssVar={bare} kind="text" role={role} tw={tw} values={inkContrastColors[bare]} />
  );

  return (
    <div className="min-w-0 space-y-4">
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        <CodeSnippet code={USAGE_CSS} lang="css" />
        <CodeSnippet code={USAGE_TSX} lang="tsx" />
      </div>

      <RefSection id="surface" labelKey="tokenRef.secSurface" leadKey="tokenRef.leadSurface">
        <TokenGrid>
          <SplitTokenCard cssVar="bg" ground="bg-surface" role={t("tokenRef.rBg")} tw="bg-bg" values={colors.bg} />
          <SplitTokenCard cssVar="paper" role={t("tokenRef.rPaper")} tw="bg-paper" values={colors.paper} />
          <SplitTokenCard cssVar="surface" role={t("tokenRef.rSurface")} tw="bg-surface" values={colors.surface} />
          <SplitTokenCard
            cssVar="surface-2"
            role={t("tokenRef.rSurface2")}
            tw="bg-surface-2"
            values={colors["surface-2"]}
          />
        </TokenGrid>
        <ScopePair ground="bg-bg" tiers={["light", "dark", "black"]}>
          {() => (
            <div className="space-y-3">
              <div className="rounded-card border border-line bg-surface p-4 shadow-card paper-optics">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-serif text-sm font-semibold text-ink">{t("tokenRef.scSettings")}</span>
                  <code className="font-mono text-micro text-ink-3">bg-surface</code>
                </div>
                <div className="mt-3 rounded-field bg-surface-2 p-3">
                  <code className="font-mono text-micro text-ink-3">bg-surface-2</code>
                  <div className="mt-2 rounded-field border border-line bg-paper p-2.5 paper-optics">
                    <span className="font-serif text-xs font-semibold text-ink">bg-paper</span>
                  </div>
                </div>
              </div>
              <p className="font-mono text-micro text-ink-3">bg-bg</p>
            </div>
          )}
        </ScopePair>
      </RefSection>

      <RefSection id="ink" labelKey="tokenRef.secInk" leadKey="tokenRef.leadInk">
        <TokenGrid>
          {inkCard("ink", "text-ink", t("tokenRef.rInk"))}
          {inkCard("ink-2", "text-ink-2", t("tokenRef.rInk2"))}
          {inkCard("ink-3", "text-ink-3", t("tokenRef.rInk3"))}
        </TokenGrid>
        <ScopePair>
          {() => (
            <div className="rounded-card border border-line bg-surface p-4 paper-optics shadow-card">
              <p className="font-serif text-lg font-semibold text-ink">{t("tokenRef.scSettings")}</p>
              <p className="mt-1 text-xs leading-relaxed text-ink-2">{t("tokenRef.scSettingsBody")}</p>
              <p className="mt-3 text-xs font-medium text-ink-2">{t("tokenRef.scFieldLabel")}</p>
              <Input className="mt-1.5 w-full min-w-0" defaultValue={t("tokenRef.scPlaceholder")} />
              <p className="mt-1.5 text-micro text-ink-3">{t("tokenRef.scHelpText")}</p>
              <div className="mt-3 flex items-center justify-between gap-2">
                <span className="text-xs text-ink-2">{t("tokenRef.scNotifications")}</span>
                <MiniSwitch label={t("tokenRef.scNotifications")} />
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <Button size="sm" type="button" variant="primary">
                  {t("tokenRef.scSave")}
                </Button>
                <Button size="sm" type="button" variant="ghost">
                  {t("tokenRef.scCancel")}
                </Button>
              </div>
            </div>
          )}
        </ScopePair>
      </RefSection>

      <RefSection id="accent" labelKey="tokenRef.secAccent" leadKey="tokenRef.leadAccent">
        <TokenGrid>
          <SplitTokenCard
            cssVar="accent"
            kind="text"
            role={t("tokenRef.rAccent")}
            tw="text-accent"
            values={inkContrastColors.accent}
          />
          <SplitTokenCard
            cssVar="accent-hover"
            kind="text"
            role={t("tokenRef.rAccentHover")}
            tw="text-accent-hover"
            values={inkContrastColors["accent-hover"]}
          />
          <SplitTokenCard
            cssVar="accent-strong"
            role={t("tokenRef.rAccentStrong")}
            tw="bg-accent-strong"
            values={colors["accent-strong"]}
          />
          <SplitTokenCard
            cssVar="accent-strong-hover"
            role={t("tokenRef.rAccentStrongHover")}
            tw="bg-accent-strong-hover"
            values={colors["accent-strong-hover"]}
          />
          <SplitTokenCard
            cssVar="accent-soft"
            role={t("tokenRef.rAccentSoft")}
            tw="bg-accent-soft"
            values={colors["accent-soft"]}
          />
          <SplitTokenCard
            cssVar="accent-contrast"
            ground="bg-accent-strong"
            kind="text"
            showContrast={false}
            role={t("tokenRef.rAccentContrast")}
            tw="text-accent-contrast"
            values={colors["accent-contrast"]}
          />
          <SplitTokenCard
            cssVar="highlight-bg"
            role={t("tokenRef.rHighlight")}
            tw="mark-highlight"
            values={colors["highlight-bg"]}
          />
          <SplitTokenCard
            cssVar="brand-period"
            role={t("tokenRef.rBrandPeriod")}
            tw="bg-brand-period"
            values={colors["brand-period"]}
          />
        </TokenGrid>
        <ScopePair>
          {() => (
            <div className="space-y-4 rounded-card border border-line bg-paper p-4 paper-optics shadow-card">
              <div className="flex flex-wrap items-center gap-2.5">
                <Button size="sm" type="button" variant="primary">
                  {t("tokenRef.scSave")}
                </Button>
                <Button size="sm" type="button" variant="outline">
                  {t("tokenRef.scCancel")}
                </Button>
                <span className="font-medium text-accent text-xs underline decoration-accent/40 underline-offset-4">
                  {t("nav.components")}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-field bg-accent-soft px-3 py-2 text-xs font-medium text-accent">
                <span>{t("tokenRef.scAppearance")}</span>
                <span className="font-mono text-micro">bg-accent-soft</span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-ink-2">
                <p>
                  <span className="mark-highlight">{t("tokenRef.scProseTitle")}</span>
                </p>
                <p className="font-serif text-base font-semibold text-ink">
                  ZJDesign<span className="text-brand-period">.</span>
                </p>
              </div>
            </div>
          )}
        </ScopePair>
      </RefSection>

      <RefSection id="line" labelKey="tokenRef.secLine" leadKey="tokenRef.leadLine">
        <TokenGrid>
          <SplitTokenCard cssVar="line" kind="line" role={t("tokenRef.rLine")} tw="border-line" values={colors.line} />
          <SplitTokenCard
            cssVar="code-bg"
            ground="bg-paper"
            role={t("tokenRef.rCodeBg")}
            tw="bg-code-bg"
            values={colors["code-bg"]}
          />
          <SplitTokenCard
            cssVar="code-fg"
            ground="bg-code-bg"
            kind="text"
            showContrast={false}
            role={t("tokenRef.rCodeFg")}
            tw="text-code-fg"
            values={colors["code-fg"]}
          />
        </TokenGrid>
        <ScopePair>
          {() => (
            <div className="space-y-3">
              <div className="divide-y divide-line rounded-card border border-line bg-surface px-3.5">
                {[t("tokenRef.scAppearance"), t("tokenRef.scNotifications"), t("tokenRef.scMembers")].map(
                  (rowLabel) => (
                    <div className="flex items-center justify-between py-2.5 text-xs text-ink-2" key={rowLabel}>
                      <span>{rowLabel}</span>
                      <code className="rounded-xs bg-code-bg px-1.5 py-0.5 font-mono text-micro text-code-fg">
                        var(--line)
                      </code>
                    </div>
                  ),
                )}
              </div>
              <Input className="w-full min-w-0" placeholder={t("tokenRef.scSearchPh")} />
              <pre className="m-0 overflow-x-auto rounded-field bg-code-bg p-3 font-mono text-xs text-code-fg">
                <code>{"background: var(--code-bg);\ncolor: var(--code-fg);"}</code>
              </pre>
            </div>
          )}
        </ScopePair>
      </RefSection>

      <RefSection id="status" labelKey="tokenRef.secStatus" leadKey="tokenRef.leadStatus">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {STATUS_MATRIX.map((spec) => (
            <StatusMatrixCard colors={colors} key={spec.key} spec={spec} />
          ))}
        </div>
        <ScopePair>
          {() => (
            <div className="space-y-2.5">
              <Alert title={t("tokenRef.alertInfoTitle")} tone="info">
                {t("tokenRef.alertInfoBody")}
              </Alert>
              <Alert title={t("tokenRef.alertWarnTitle")} tone="warning">
                {t("tokenRef.alertWarnBody")}
              </Alert>
              <Alert title={t("tokenRef.alertOkTitle")} tone="ok">
                {t("tokenRef.alertOkBody")}
              </Alert>
              <Alert title={t("tokenRef.alertDangerTitle")} tone="danger">
                {t("tokenRef.alertDangerBody")}
              </Alert>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <Badge tone="accent" variant="soft">
                  {t("tokenRef.toneInfo")}
                </Badge>
                <Badge tone="danger" variant="solid">
                  {t("tokenRef.toneDanger")}
                </Badge>
                <Badge tone="warning" variant="outline">
                  {t("tokenRef.toneWarning")}
                </Badge>
                <Badge tone="ok" variant="soft">
                  {t("tokenRef.toneOk")}
                </Badge>
                <Button size="xs" type="button" variant="danger">
                  {t("tokenRef.toneDanger")}
                </Button>
              </div>
            </div>
          )}
        </ScopePair>
      </RefSection>

      <RefSection id="chart" labelKey="tokenRef.secChart" leadKey="tokenRef.leadChart">
        <TokenGrid dense>
          {CHART_VARS.map((c) => (
            <SplitTokenCard cssVar={c.bare} dense key={c.bare} role={t(c.roleKey)} tw={c.tw} values={colors[c.bare]} />
          ))}
        </TokenGrid>
        <ScopePair ground="bg-surface">
          {() => {
            const bars = [0.62, 0.84, 0.48, 0.35, 0.72, 0.55, 0.28, 0.66, 0.78];
            return (
              <div className="rounded-field border border-line bg-paper p-3.5">
                <div className="grid h-32 grid-cols-9 items-end gap-1.5 sm:gap-2">
                  {CHART_VARS.map((c, i) => (
                    <div className="flex h-full min-w-0 items-end" key={c.bare}>
                      <div
                        className="w-full rounded-t-sm"
                        style={{
                          background: `var(--${c.bare})`,
                          height: `${Math.round((bars[i] ?? 0.5) * 100)}%`,
                        }}
                        title={c.bare}
                      />
                    </div>
                  ))}
                </div>
                <div className="mt-2 grid grid-cols-9 gap-1.5 text-center font-mono text-micro text-ink-3 sm:gap-2">
                  {CHART_VARS.map((c) => (
                    <span className="truncate" key={c.bare}>
                      {c.bare.replace("chart-", "")}
                    </span>
                  ))}
                </div>
              </div>
            );
          }}
        </ScopePair>
        <MineralChartShowcase />
      </RefSection>

      <RefSection id="materials" labelKey="tokenRef.secMaterials" leadKey="tokenRef.leadMaterials">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {(
            [
              { key: "paper", title: "paper-optics", roleKey: "tokenRef.mPaper", frag: "PAPER_CARD" },
              { key: "glass", title: "glass-optics", roleKey: "tokenRef.mGlass", frag: "GLASS" },
              { key: "ink", title: "ink-stamp", roleKey: "tokenRef.mInk", frag: "BTN_PRIMARY" },
              { key: "field", title: "field-optics", roleKey: "tokenRef.mField", frag: "INPUT" },
            ] as const
          ).map((mat) => (
            <div className="min-w-0 overflow-hidden rounded-card border border-line bg-surface" key={mat.key}>
              <div className="grid grid-cols-2">
                {(["light", "dark"] as const).map((tier) => (
                  <div
                    className={cn(
                      "flex min-w-0 items-center justify-center p-3",
                      tier === "light" ? "theme-light bg-bg" : "dark bg-bg",
                      tier === "dark" && "border-l border-line/60",
                    )}
                    key={tier}
                    style={mat.key === "glass" ? { backgroundImage: TOKEN_GLASS_BACKDROP } : undefined}
                  >
                    {mat.key === "paper" ? (
                      <div className="w-full rounded-card border border-line bg-paper p-3 paper-optics shadow-card">
                        <span className="font-serif text-sm font-semibold text-ink">Aa</span>
                        <p className="mt-0.5 font-mono text-micro text-ink-3">paper</p>
                      </div>
                    ) : mat.key === "glass" ? (
                      <div className="w-full rounded-card border border-glass-line bg-glass p-3 glass-optics shadow-glass backdrop-blur-glass backdrop-saturate-125">
                        <span className="text-xs font-medium text-ink">glass</span>
                      </div>
                    ) : mat.key === "ink" ? (
                      <span className="ink-stamp inline-flex rounded-full bg-accent-strong px-3 py-1.5 text-xs font-semibold text-accent-contrast">
                        ink-stamp
                      </span>
                    ) : (
                      <div className="field-optics w-full rounded-field border border-line bg-surface px-3 py-2 text-xs text-ink-3">
                        field
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <div className="border-t border-line/60 p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-ink">{mat.title}</span>
                  <code className="rounded-xs bg-surface-2 px-1.5 py-0.5 font-mono text-micro text-ink-2">
                    {mat.frag}
                  </code>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-2">{t(mat.roleKey)}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-field border border-line bg-surface-2/40 p-3">
          <p className="mb-2 text-xs font-medium text-ink-2">{t("tokenRef.optKnobs")}</p>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {(
              [
                { name: "specular-k", label: t("tokenRef.specularK") },
                { name: "paper-diffuse-specular", label: "--paper-diffuse-specular" },
                { name: "paper-warm-alpha", label: "--paper-warm-alpha" },
                { name: "paper-shade-alpha", label: "--paper-shade-alpha" },
              ] as const
            ).map((k) => (
              <div className="min-w-0 font-mono text-micro" key={k.name}>
                <p className="truncate text-ink-2" title={k.label}>
                  {k.label}
                </p>
                <p className="tabular-nums text-ink-3">
                  L {knobVars.light[k.name] || "…"} · D {knobVars.dark[k.name] || "…"}
                </p>
              </div>
            ))}
          </div>
        </div>

        <TokenGrid>
          <SplitTokenCard
            cssVar="glass-bg"
            kind="glass"
            role={t("tokenRef.rGlassBg")}
            tw="bg-glass"
            values={colors["glass-bg"]}
          />
          <SplitTokenCard
            cssVar="glass-strong"
            kind="glass"
            role={t("tokenRef.rGlassStrong")}
            tw="bg-glass-strong"
            values={colors["glass-strong"]}
          />
          <SplitTokenCard
            cssVar="glass-line"
            kind="glass"
            role={t("tokenRef.rGlassLine")}
            tw="border-glass-line"
            values={colors["glass-line"]}
          />
        </TokenGrid>

        <ScopePair tiers={["light", "dark", "black"]}>
          {() => (
            <div
              className="relative rounded-field border border-line bg-bg p-3"
              style={{ backgroundImage: TOKEN_GLASS_BACKDROP }}
            >
              <div className="rounded-card border border-line bg-paper p-3.5 paper-optics shadow-card">
                <p className="font-serif text-sm font-semibold text-ink">{t("tokenRef.scSettings")}</p>
                <Input className="mt-2.5 w-full min-w-0" placeholder={t("tokenRef.scSearchPh")} />
                <div className="mt-2.5 flex flex-wrap gap-2">
                  <Button size="xs" type="button" variant="primary">
                    {t("tokenRef.scSave")}
                  </Button>
                  <MiniSwitch label={t("tokenRef.scNotifications")} />
                </div>
              </div>
              <div className="mt-3 rounded-menu border border-glass-line bg-glass-strong p-2 glass-optics shadow-glass backdrop-blur-glass backdrop-saturate-125">
                <p className="px-2 py-0.5 font-mono text-micro text-ink-3">glass · bg-glass-strong</p>
                <div className="mt-1 rounded-field bg-accent-soft px-2.5 py-1.5 text-xs font-medium text-accent">
                  {t("tokenRef.scAppearance")}
                </div>
                <div className="px-2.5 py-1.5 text-xs text-ink-2">{t("tokenRef.scMembers")}</div>
              </div>
            </div>
          )}
        </ScopePair>
        <PointerSheenCard text={t("tokenRef.sheenNote")} />

        <TokenGrid>
          <SplitTokenCard
            cssVar="scrim-modal"
            role={t("tokenRef.rScrimModal")}
            tw="bg-scrim-modal"
            values={colors["scrim-modal"]}
          />
          <SplitTokenCard cssVar="scrim" role={t("tokenRef.rScrim")} tw="bg-scrim" values={colors.scrim} />
        </TokenGrid>
        <ScopePair ground="bg-paper">
          {() => (
            <div className="relative min-h-44 overflow-hidden rounded-field border border-line bg-paper p-4">
              <div className="space-y-2" aria-hidden="true">
                <div className="h-3 w-1/2 rounded-full bg-surface-2" />
                <div className="h-3 w-3/4 rounded-full bg-surface-2" />
                <div className="h-3 w-2/3 rounded-full bg-surface-2" />
              </div>
              <div
                className="absolute inset-0 flex items-center justify-center p-4"
                style={{ background: "var(--scrim-modal)" }}
              >
                <div className="w-full max-w-56 rounded-card border border-line bg-surface p-4 shadow-pop">
                  <p className="font-serif text-sm font-semibold text-ink">{t("tokenRef.scModalTitle")}</p>
                  <p className="mt-1 text-xs text-ink-2">{t("tokenRef.scModalBody")}</p>
                </div>
              </div>
            </div>
          )}
        </ScopePair>
      </RefSection>

      <RefSection id="shadow" labelKey="tokenRef.secShadow" leadKey="tokenRef.leadShadow">
        <TokenGrid>
          {(
            [
              { bare: "shadow-card", roleKey: "tokenRef.shadowCardRole" },
              { bare: "shadow-pop", roleKey: "tokenRef.shadowPopRole" },
              { bare: "shadow-glass", roleKey: "tokenRef.shadowGlassRole" },
              { bare: "shadow-pressed", roleKey: "tokenRef.shadowPressedRole" },
            ] as const
          ).map((s) => {
            const lVal = shadowRaw.light[s.bare];
            const dVal = shadowRaw.dark[s.bare];
            const valueLabel = `L ${shadowLayerCount(lVal)} · D ${shadowLayerCount(dVal)}`;
            const entry: LiveColorEntry = { light: lVal ?? "", dark: dVal ?? "" };
            return (
              <SplitTokenCard
                cssVar={s.bare}
                kind="shadow"
                key={s.bare}
                role={t(s.roleKey)}
                tw={s.bare}
                valueLabel={valueLabel}
                values={entry}
              />
            );
          })}
        </TokenGrid>
        <ScopePair>
          {() => (
            <div className="space-y-4 rounded-field border border-line bg-bg p-4">
              <div className="rounded-card border border-line/60 bg-surface p-3.5 shadow-card">
                <span className="font-mono text-xs text-ink">shadow-card</span>
              </div>
              <div className="w-3/4 rounded-card border border-line/60 bg-surface p-3.5 shadow-pop">
                <span className="font-mono text-xs text-ink">shadow-pop</span>
              </div>
              <div className="w-1/2 rounded-field bg-surface-2 px-3.5 py-2.5 shadow-pressed">
                <span className="font-mono text-xs text-ink-2">shadow-pressed</span>
              </div>
            </div>
          )}
        </ScopePair>
        <div className="rounded-field border border-line bg-surface p-3 font-mono text-xs text-ink-2">
          {["paper-shadow-near", "paper-shadow-far", "paper-rim"].map((k) => (
            <p className="flex flex-wrap justify-between gap-2 py-1" key={k}>
              <span>--{k}</span>
              <span className="tabular-nums text-ink-3">
                L {colors[k]?.light ?? "…"} · D {colors[k]?.dark ?? "…"}
              </span>
            </p>
          ))}
        </div>
      </RefSection>
    </div>
  );
}

/* ── Golden-ratio scales: fonts, type, radius and duration ───────────────── */

const TYPE_STEPS = [
  "micro",
  "chip",
  "xs",
  "control",
  "sm",
  "base",
  "lg",
  "xl",
  "2xl",
  "3xl",
  "4xl",
  "5xl",
  "6xl",
] as const;
const RADIUS_STEPS = ["xs", "sm", "md", "lg", "xl", "2xl", "3xl", "4xl"] as const;
const RADIUS_CLASSES: Record<(typeof RADIUS_STEPS)[number], string> = {
  xs: "rounded-xs",
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  xl: "rounded-xl",
  "2xl": "rounded-2xl",
  "3xl": "rounded-3xl",
  "4xl": "rounded-4xl",
};
const DUR_STEPS = ["press", "fast", "base", "slow", "elaborate"] as const;
const SCALE_GRID_TRACKS = "grid-cols-[5.75rem_3.5rem_2.75rem_minmax(0,1fr)] gap-x-2";

const SEMANTIC_RADII: readonly { cls: string; varName: string; roleKey: StringKey }[] = [
  { cls: "rounded-card", varName: "--radius-card", roleKey: "tokenRef.radSemanticCard" },
  { cls: "rounded-panel", varName: "--radius-panel", roleKey: "tokenRef.radSemanticPanel" },
  { cls: "rounded-menu", varName: "--radius-menu", roleKey: "tokenRef.radSemanticMenu" },
  { cls: "rounded-field", varName: "--radius-field", roleKey: "tokenRef.radSemanticField" },
  { cls: "rounded-sheet", varName: "--radius-sheet", roleKey: "tokenRef.radSemanticSheet" },
];

function stepRatios(values: number[]): string[] {
  return values.map((cur, i) => {
    if (i === 0) return "base";
    const prev = values[i - 1] ?? Number.NaN;
    if (!Number.isFinite(prev) || !Number.isFinite(cur) || prev <= 0) return "—";
    return `×${(cur / prev).toFixed(2)}`;
  });
}

function durationSeconds(computed: string): number {
  const value = Number.parseFloat(computed);
  if (Number.isNaN(value)) return Number.NaN;
  return computed.trim().endsWith("ms") ? value / 1000 : value;
}

const CONSTANT_CARDS: readonly {
  key: string;
  symbol: string;
  value: string;
  vars: readonly string[];
  extraUtil: string;
  bodyKeys: readonly StringKey[];
}[] = [
  {
    key: "phi",
    symbol: "φ",
    value: SCALE_CONSTANTS.phi.toFixed(11),
    vars: ["--phi", "--phi-fr"],
    extraUtil: "GRID_PHI",
    bodyKeys: ["demo.tokens.phiCardBody1", "demo.tokens.phiCardBody2", "demo.tokens.phiCardBody3"],
  },
  {
    key: "silver",
    symbol: "√2",
    value: SCALE_CONSTANTS.silver.toFixed(10),
    vars: ["--silver-ratio", "--silver-fr"],
    extraUtil: "aspect-silver · grid-silver",
    bodyKeys: ["demo.tokens.silverCardBody1", "demo.tokens.silverCardBody2", "demo.tokens.silverCardBody3"],
  },
  {
    key: "sqrtPhi",
    symbol: "√φ",
    value: SCALE_CONSTANTS.sqrtPhi.toFixed(10),
    vars: ["--sqrt-phi"],
    extraUtil: "leading-heading",
    bodyKeys: ["demo.tokens.sqrtPhiCardBody1", "demo.tokens.sqrtPhiCardBody2", "demo.tokens.sqrtPhiCardBody3"],
  },
];

const MODULOR_ROLE_KEYS: Record<(typeof MODULOR_SIZES)[number]["name"], StringKey> = {
  xs: "demo.tokens.modRoleXs",
  sm: "demo.tokens.modRoleSm",
  md: "demo.tokens.modRoleMd",
  lg: "demo.tokens.modRoleLg",
  xl: "demo.tokens.modRoleXl",
  "2xl": "demo.tokens.modRole2xl",
};

const FLOAT_ROLE_KEYS: Record<(typeof FLOAT_WIDTHS)[number]["name"], StringKey> = {
  xs: "demo.tokens.floatRoleXs",
  sm: "demo.tokens.floatRoleSm",
  md: "demo.tokens.floatRoleMd",
  lg: "demo.tokens.floatRoleLg",
  xl: "demo.tokens.floatRoleXl",
};

const FAVICON_PHI_FACT_KEYS: Record<FamilyMarkKey, readonly [StringKey, StringKey]> = {
  blog: ["demo.tokens.faviconPhiBlogA", "demo.tokens.faviconPhiBlogB"],
  search: ["demo.tokens.faviconPhiSearchA", "demo.tokens.faviconPhiSearchB"],
  kvm: ["demo.tokens.faviconPhiKvmA", "demo.tokens.faviconPhiKvmB"],
  studio: ["demo.tokens.faviconPhiStudioA", "demo.tokens.faviconPhiStudioB"],
  design: ["demo.tokens.faviconPhiDesignA", "demo.tokens.faviconPhiDesignB"],
};

function SilverFoldDemo() {
  const { t } = useT();
  const [folded, setFolded] = useState(false);
  const sheetRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [rectInfo, setRectInfo] = useState<{ w: number; h: number } | null>(null);
  const [colWidths, setColWidths] = useState<{ main: number; side: number } | null>(null);

  useEffect(() => {
    const measure = () => {
      const sheet = sheetRef.current;
      if (sheet) {
        const r = sheet.getBoundingClientRect();
        setRectInfo((prev) => (prev && prev.w === r.width && prev.h === r.height ? prev : { w: r.width, h: r.height }));
      }
      const grid = gridRef.current;
      if (grid && grid.children.length >= 2) {
        const first = (grid.children[0] as HTMLElement).getBoundingClientRect().width;
        const second = (grid.children[1] as HTMLElement).getBoundingClientRect().width;
        setColWidths((prev) =>
          prev && prev.main === first && prev.side === second ? prev : { main: first, side: second },
        );
      }
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    if (sheetRef.current) ro.observe(sheetRef.current);
    if (gridRef.current) ro.observe(gridRef.current);
    return () => ro.disconnect();
  }, []);

  const hasRect = rectInfo !== null && rectInfo.w > 0 && rectInfo.h > 0;
  const ratioText = hasRect && rectInfo ? (rectInfo.w / rectInfo.h).toFixed(4) : SCALE_CONSTANTS.silver.toFixed(4);

  return (
    <div className="space-y-4 rounded-card border border-line bg-surface p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Switch checked={folded} label={t("demo.tokens.silverFoldLabel")} onChange={setFolded} />
          <span className="text-xs font-medium text-ink-2">{t("demo.tokens.silverFoldLabel")}</span>
        </div>
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs tabular-nums">
          <code className="rounded-xs bg-surface-2 px-2 py-1 text-ink-2">
            w = {hasRect && rectInfo ? `${Math.round(rectInfo.w * 10) / 10}px` : "—"}
          </code>
          <code className="rounded-xs bg-surface-2 px-2 py-1 text-ink-2">
            h = {hasRect && rectInfo ? `${Math.round(rectInfo.h * 10) / 10}px` : "—"}
          </code>
          <code className="rounded-xs bg-accent-soft px-2 py-1 text-accent">w/h = {ratioText}</code>
        </div>
      </div>

      <div className="flex min-h-60 items-center justify-center rounded-field border border-line bg-surface-2/40 p-6">
        <div
          className="aspect-silver flex items-center justify-center rounded-card border border-accent-strong/60 bg-paper paper-optics shadow-card"
          ref={sheetRef}
          style={{ width: folded ? "8rem" : "16rem", maxWidth: "100%" }}
        >
          <span className="px-2 text-center font-mono text-xs text-ink-2">
            {folded ? t("demo.tokens.silverFoldHalf") : t("demo.tokens.silverFoldFull")}
          </span>
        </div>
      </div>
      <p className="text-xs leading-relaxed text-ink-2">{t("demo.tokens.silverFoldNote")}</p>

      <div className="border-t border-line/60 pt-4">
        <div className="grid-silver gap-3" ref={gridRef}>
          <div className="rounded-field border border-accent-strong/40 bg-accent-soft/35 p-3 font-mono text-xs text-accent">
            1.414214fr · {colWidths && colWidths.main > 0 ? `${Math.round(colWidths.main)}px` : "—"}
            <span className="ml-2 font-sans text-ink-2">{t("demo.tokens.silverMainCol")}</span>
          </div>
          <div className="rounded-field border border-line bg-surface-2/60 p-3 font-mono text-xs text-ink-2">
            1fr · {colWidths && colWidths.side > 0 ? `${Math.round(colWidths.side)}px` : "—"}
            <span className="ml-2 font-sans text-ink-3">{t("demo.tokens.silverSideCol")}</span>
          </div>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-ink-3">{t("demo.tokens.silverGridNote")}</p>
      </div>
    </div>
  );
}

function ModulorBoxesGrid() {
  const { t } = useT();
  const boxRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const [measured, setMeasured] = useState<Record<string, number>>({});

  useEffect(() => {
    const measure = () => {
      const next: Record<string, number> = {};
      for (const r of MODULOR_SIZES) {
        const el = boxRefs.current[r.name];
        if (!el) continue;
        const w = el.getBoundingClientRect().width;
        if (w > 0) next[r.name] = Math.round(w * 100) / 100;
      }
      setMeasured(next);
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    for (const r of MODULOR_SIZES) {
      const el = boxRefs.current[r.name];
      if (el) ro.observe(el);
    }
    return () => ro.disconnect();
  }, []);

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
      {MODULOR_SIZES.map((r) => (
        <div
          className="flex min-w-0 flex-col items-center rounded-card border border-line bg-surface p-3 text-center"
          key={r.name}
        >
          <div className="flex h-20 items-end justify-center">
            <div
              className={cn(r.utility, "rounded-sm border border-accent-strong/50 bg-accent-soft/40")}
              ref={(el) => {
                boxRefs.current[r.name] = el;
              }}
            />
          </div>
          <p className="mt-2 font-mono text-xs font-semibold text-ink">{r.utility}</p>
          <p className="font-mono text-micro tabular-nums text-accent">{measured[r.name] ?? r.px}px</p>
          <p className="mt-0.5 font-mono text-micro text-ink-3">{r.token}</p>
          <p className="mt-1 text-micro leading-snug text-ink-2">{t(MODULOR_ROLE_KEYS[r.name])}</p>
        </div>
      ))}
    </div>
  );
}

function FamilyGoldenOverlay() {
  return (
    <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100">
      <line
        opacity="0.6"
        stroke="var(--accent)"
        strokeDasharray="2 2"
        strokeWidth="0.5"
        x1="38.2"
        x2="38.2"
        y1="0"
        y2="100"
      />
      <line
        opacity="0.6"
        stroke="var(--accent)"
        strokeDasharray="2 2"
        strokeWidth="0.5"
        x1="61.8"
        x2="61.8"
        y1="0"
        y2="100"
      />
      <line
        opacity="0.6"
        stroke="var(--accent)"
        strokeDasharray="2 2"
        strokeWidth="0.5"
        x1="0"
        x2="100"
        y1="38.2"
        y2="38.2"
      />
      <line
        opacity="0.6"
        stroke="var(--accent)"
        strokeDasharray="2 2"
        strokeWidth="0.5"
        x1="0"
        x2="100"
        y1="61.8"
        y2="61.8"
      />
      <rect fill="none" height="68" opacity="0.65" stroke="var(--ink-3)" strokeWidth="0.5" width="68" x="16" y="16" />
      <line stroke="var(--accent)" strokeWidth="0.8" x1="50" x2="81" y1="50" y2="81" />
      <circle cx="81" cy="81" fill="none" r="8" stroke="var(--accent)" strokeDasharray="2 2" strokeWidth="0.6" />
      <circle cx="81" cy="81" fill="var(--accent)" r="1.2" />
    </svg>
  );
}

export function PhiDemo() {
  const { t } = useT();
  const [showFaviconOverlay, setShowFaviconOverlay] = useState(true);
  const [typeRaw, setTypeRaw] = useState<string[]>(() => TYPE_STEPS.map(() => ""));
  const [typePx, setTypePx] = useState<number[]>(() => TYPE_STEPS.map(() => Number.NaN));
  const [radiusValues, setRadiusValues] = useState<string[]>(() => RADIUS_STEPS.map(() => "…"));
  const [durRaw, setDurRaw] = useState<string[]>(() => DUR_STEPS.map(() => ""));
  const [durSeconds, setDurSeconds] = useState<number[]>(() => DUR_STEPS.map(() => Number.NaN));

  useEffect(() => {
    const style = getComputedStyle(document.documentElement);
    const probe = document.createElement("div");
    probe.style.position = "fixed";
    probe.style.visibility = "hidden";
    probe.style.pointerEvents = "none";
    document.body.appendChild(probe);
    probe.style.setProperty("transition-property", "none", "important");

    const nextTypeRaw: string[] = [];
    const nextTypePx: number[] = [];
    for (const step of TYPE_STEPS) {
      const raw = style.getPropertyValue(`--text-${step}`).trim();
      nextTypeRaw.push(raw || "—");
      probe.style.fontSize = raw || "";
      const computedPx = raw ? Number.parseFloat(getComputedStyle(probe).fontSize) : Number.NaN;
      nextTypePx.push(Number.isNaN(computedPx) ? Number.NaN : computedPx);
    }
    probe.style.fontSize = "";

    const nextDurRaw: string[] = [];
    const nextDurSeconds: number[] = [];
    probe.style.setProperty("transition-property", "opacity", "important");
    for (const step of DUR_STEPS) {
      probe.style.setProperty("transition-duration", `var(--dur-${step})`, "important");
      const computedDuration = getComputedStyle(probe).transitionDuration;
      nextDurRaw.push(computedDuration || "—");
      nextDurSeconds.push(durationSeconds(computedDuration));
    }
    probe.remove();

    setTypeRaw(nextTypeRaw);
    setTypePx(nextTypePx);
    setRadiusValues(RADIUS_STEPS.map((step) => style.getPropertyValue(`--radius-${step}`).trim() || "—"));
    setDurRaw(nextDurRaw);
    setDurSeconds(nextDurSeconds);
  }, []);

  const typeRatios = stepRatios(typePx);
  const durRatios = stepRatios(durSeconds);
  const maxDur = Math.max(...durSeconds.filter((n) => Number.isFinite(n)), 0);

  return (
    <div className="min-w-0">
      <RefSection first id="font" labelKey="tokenRef.secFont" leadKey="tokenRef.leadFont">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {(
            [
              { name: "--font-serif", utility: "font-serif", roleKey: "tokenRef.fontSerifRole" },
              { name: "--font-sans", utility: "font-sans", roleKey: "tokenRef.fontSansRole" },
              { name: "--font-mono", utility: "font-mono", roleKey: "tokenRef.fontMonoRole" },
            ] as const
          ).map((font) => (
            <div className="min-w-0 overflow-hidden rounded-card border border-line bg-surface" key={font.name}>
              <div className="grid grid-cols-2">
                {(["theme-light", "dark"] as const).map((scope) => (
                  <div
                    className={cn("bg-paper p-3.5 text-ink", scope)}
                    key={scope}
                    style={{ fontFamily: `var(${font.name})` }}
                  >
                    <span className="block text-2xl leading-tight">Ag 0123</span>
                    <span className="mt-1 block text-xs">{t("demo.tokens.specimen")}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-1 border-t border-line/60 p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-ink">{font.name}</span>
                  <code className="rounded-xs bg-surface-2 px-1.5 py-0.5 font-mono text-micro text-ink-2">
                    {font.utility}
                  </code>
                </div>
                <p className="text-xs text-ink-2">{t(font.roleKey)}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="rounded-field border border-line bg-surface p-3.5">
          <div className="flex flex-wrap items-baseline gap-5">
            {(
              [
                { cls: "font-normal", w: "400" },
                { cls: "font-medium", w: "500" },
                { cls: "font-semibold", w: "600" },
                { cls: "font-bold", w: "700" },
              ] as const
            ).map((item) => (
              <div className="flex items-baseline gap-2" key={item.w}>
                <span className={cn("font-serif text-2xl text-ink", item.cls)}>Aa</span>
                <span className="font-mono text-xs text-ink-3">{item.w}</span>
              </div>
            ))}
          </div>
          <p className="mt-2 text-xs text-ink-3">{t("tokenRef.normWeights")}</p>
        </div>
      </RefSection>

      <RefSection id="constants" labelKey="tokenRef.secConstants" leadKey="tokenRef.leadConstants">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {CONSTANT_CARDS.map((card) => (
            <div className="flex min-w-0 flex-col rounded-card border border-line bg-surface p-4" key={card.key}>
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-serif text-3xl font-semibold text-accent">{card.symbol}</span>
                <span className="font-mono text-sm tabular-nums text-ink">{card.value}</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {card.vars.map((v) => (
                  <code className="rounded-xs bg-surface-2 px-1.5 py-0.5 font-mono text-micro text-ink-2" key={v}>
                    {v}
                  </code>
                ))}
              </div>
              <ul className="mt-3 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-ink-2">
                {card.bodyKeys.map((bk) => (
                  <li key={bk}>{t(bk)}</li>
                ))}
              </ul>
              <p className="mt-auto pt-3 font-mono text-micro text-ink-3">{card.extraUtil}</p>
            </div>
          ))}
        </div>
        <SilverFoldDemo />
      </RefSection>

      <RefSection id="type-scale" labelKey="tokenRef.secTypeScale" leadKey="tokenRef.leadTypeScale">
        <p className="text-xs leading-relaxed text-ink-2">{t("demo.tokens.phiNote")}</p>
        <div className="rounded-card border border-line bg-surface px-3.5 py-1">
          <div
            className={cn(
              "grid items-baseline border-b border-line/60 py-2 text-micro font-medium text-ink-3",
              SCALE_GRID_TRACKS,
            )}
          >
            <span>token</span>
            <span>px</span>
            <span>{t("tokenRef.colRatio")}</span>
            <span>{t("tokenRef.colSpecimen")}</span>
          </div>
          <div className={cn("grid grid-cols-1 items-baseline gap-y-1 py-1", SCALE_GRID_TRACKS)}>
            {TYPE_STEPS.map((step, i) => {
              const px = typePx[i];
              return (
                <Fragment key={step}>
                  <span className="min-w-0 font-mono text-xs whitespace-nowrap text-ink-3">--text-{step}</span>
                  <span
                    className="min-w-0 font-mono text-xs whitespace-nowrap tabular-nums text-ink-2"
                    title={typeRaw[i]}
                  >
                    {px !== undefined && Number.isFinite(px) ? `${Number(px.toFixed(2))}px` : "…"}
                  </span>
                  <span className="min-w-0 font-mono text-xs whitespace-nowrap tabular-nums text-accent">
                    {typeRatios[i]}
                  </span>
                  <span
                    className="min-w-0 truncate whitespace-nowrap leading-tight text-ink"
                    style={{ fontSize: `var(--text-${step})` }}
                    title={t("demo.tokens.specimen")}
                  >
                    {t("demo.tokens.specimen")}
                  </span>
                </Fragment>
              );
            })}
          </div>
        </div>
        <ScopePair>
          {() => (
            <div className="rounded-card border border-line bg-paper p-4 paper-optics shadow-card">
              <p className="font-serif text-2xl font-semibold tracking-tight text-ink">{t("tokenRef.scProseTitle")}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-2">{t("tokenRef.scProseBody")}</p>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs text-ink-3">{t("tokenRef.scProseCaption")}</span>
                <code className="rounded-xs bg-code-bg px-1.5 py-0.5 font-mono text-xs text-code-fg">
                  text-base · φ^(1/3)
                </code>
              </div>
            </div>
          )}
        </ScopePair>
      </RefSection>

      <RefSection id="type-roles" labelKey="tokenRef.secTypeRoles" leadKey="tokenRef.leadTypeRoles">
        <p className="text-xs leading-relaxed text-ink-2">{t("demo.tokens.legoNote")}</p>
        <div className="divide-y divide-line/60 rounded-card border border-line bg-surface px-4">
          {TYPE_ROLES.map((r) => {
            const legoClass = cn(r.fontUtility, r.utility);
            return (
              <div
                className="grid grid-cols-1 items-center gap-3 py-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] xl:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_auto]"
                key={r.name}
              >
                <div className="min-w-0 text-ink">
                  <p className={legoClass}>{t("demo.tokens.typeRoleSpecimen")}</p>
                  <p className="mt-1 font-mono text-micro text-ink-3">{legoClass}</p>
                </div>
                <div className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-micro text-ink-2">
                  <code className="rounded-xs bg-surface-2 px-1.5 py-0.5 text-ink">{r.token}</code>
                  <span className="text-ink-3">
                    {t("demo.tokens.legoLadder")} {r.ladder}
                  </span>
                  <span className="tabular-nums">
                    {r.sizePx}px / {r.lineHeightPx}px · {r.weight}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <code className="hidden max-w-64 truncate rounded-xs bg-code-bg px-2 py-1 font-mono text-micro text-code-fg xl:inline-block">
                    className="{legoClass}"
                  </code>
                  <CopyButton className="size-7 shrink-0" label={t("label.copy")} value={legoClass} variant="icon" />
                </div>
              </div>
            );
          })}
        </div>
        <ScopePair>
          {() => (
            <div className="rounded-card border border-line bg-paper p-4 paper-optics shadow-card">
              <p className="text-caption font-sans text-ink-3">{t("tokenRef.scProseCaption")}</p>
              <p className="mt-1 text-title font-serif text-ink">{t("tokenRef.scProseTitle")}</p>
              <p className="mt-2 text-lead font-sans text-ink-2">{t("tokenRef.scProseBody")}</p>
              <p className="mt-2 text-body font-sans text-ink-2">{t("demo.tokens.legoNote")}</p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <span className="text-label font-sans text-accent">{t("tokenRef.secTypeRoles")}</span>
                <span className="font-serif text-xl leading-heading text-ink">{t("demo.tokens.typeRoleSpecimen")}</span>
              </div>
            </div>
          )}
        </ScopePair>
      </RefSection>

      <RefSection id="modulor" labelKey="tokenRef.secModulor" leadKey="tokenRef.leadModulor">
        <ModulorBoxesGrid />
        <div className="space-y-2.5 overflow-hidden rounded-card border border-line bg-surface p-4">
          {FLOAT_WIDTHS.map((r) => (
            <div className="flex flex-wrap items-center gap-3" key={r.name}>
              <div
                className={cn(
                  r.utility,
                  "flex h-9 items-center justify-between gap-2 rounded-field border border-line bg-surface-2 px-3 font-mono text-xs text-ink-2",
                )}
              >
                <span className="truncate">{r.utility}</span>
                <span className="shrink-0 tabular-nums text-ink-3">{r.rem}rem</span>
              </div>
              <span className="font-mono text-micro text-ink-3">
                {r.token} · {r.px}px · {t(FLOAT_ROLE_KEYS[r.name])}
              </span>
            </div>
          ))}
          <p className="pt-1 text-xs leading-relaxed text-ink-2">{t("demo.tokens.floatWidthNote")}</p>
        </div>
      </RefSection>

      <RefSection id="radius" labelKey="tokenRef.secRadius" leadKey="tokenRef.leadRadius">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {RADIUS_STEPS.map((step, i) => (
            <div
              className="flex min-w-0 flex-col items-center rounded-card border border-line bg-surface p-3"
              key={step}
            >
              <div
                aria-hidden="true"
                className={cn("size-14 border-2 border-accent-strong/60 bg-accent-soft/50", RADIUS_CLASSES[step])}
              />
              <span className="mt-2 font-mono text-micro font-medium text-ink">--radius-{step}</span>
              <span className="font-mono text-micro tabular-nums text-ink-3">{radiusValues[i]}</span>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {SEMANTIC_RADII.map((r) => (
            <div className="min-w-0 rounded-card border border-line bg-surface p-3" key={r.cls}>
              <div
                className={cn(
                  "flex h-20 items-center justify-center border border-accent-strong/50 bg-accent-soft/40 text-xs font-medium text-accent",
                  r.cls,
                )}
              >
                {r.cls}
              </div>
              <p className="mt-2 font-mono text-micro text-ink-3">{r.varName}</p>
              <p className="text-xs text-ink-2">{t(r.roleKey)}</p>
            </div>
          ))}
        </div>
        <ScopePair>
          {() => (
            <div className="rounded-card border border-line bg-paper p-4 shadow-card">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-ink-2">rounded-card · 17px</span>
                <span className="rounded-full bg-accent-soft px-2 py-0.5 text-micro text-accent">chip</span>
              </div>
              <Input className="mt-3 w-full" placeholder={t("tokenRef.scPlaceholder")} />
            </div>
          )}
        </ScopePair>
      </RefSection>

      <RefSection id="duration" labelKey="tokenRef.secDuration" leadKey="tokenRef.leadDuration">
        <div className="rounded-card border border-line bg-surface p-3.5">
          <div className={cn("grid grid-cols-1 items-center gap-y-2.5", SCALE_GRID_TRACKS)}>
            {DUR_STEPS.map((step, i) => {
              const sec = durSeconds[i] ?? Number.NaN;
              const pct = Number.isFinite(sec) && maxDur > 0 ? Math.round((sec / maxDur) * 100) : 0;
              return (
                <Fragment key={step}>
                  <span className="min-w-0 font-mono text-xs whitespace-nowrap text-ink-3">--dur-{step}</span>
                  <span
                    className="min-w-0 font-mono text-xs whitespace-nowrap tabular-nums text-ink-2"
                    title={durRaw[i]}
                  >
                    {Number.isFinite(sec) ? `${Math.round(sec * 1000)}ms` : "…"}
                  </span>
                  <span className="min-w-0 font-mono text-xs whitespace-nowrap tabular-nums text-accent">
                    {durRatios[i]}
                  </span>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-2">
                    <div className="h-full rounded-full bg-accent-strong" style={{ width: `${pct}%` }} />
                  </div>
                </Fragment>
              );
            })}
          </div>
        </div>
        <CodeSnippet
          code={`/* tokens.css @theme — micro–sm are ergonomic tiers; base–6xl step by φ^(1/3) */
--dur-press: calc(var(--dur-fast) / var(--phi)); /* fast / φ ≈ 93ms */
--dur-base: 0.243s;    /* 0.15s × φ */
--radius-card: var(--radius-xl); /* 17px */
--text-base: 1rem;     /* 16px root anchor */`}
          lang="css"
        />
      </RefSection>

      <RefSection id="brand-phi" labelKey="tokenRef.secBrandPhi" leadKey="tokenRef.leadBrandPhi">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-card border border-line bg-surface p-3.5">
          <div className="flex items-center gap-2.5">
            <Switch
              checked={showFaviconOverlay}
              label={t("demo.tokens.faviconOverlayLabel")}
              onChange={setShowFaviconOverlay}
            />
            <span className="text-xs font-medium text-ink-2">{t("demo.tokens.faviconOverlayLabel")}</span>
          </div>
          <p className="min-w-0 text-xs text-ink-3">{t("demo.tokens.faviconLegend")}</p>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
          {FAMILY_MARK_KEYS.map((key) => {
            const factKeys = FAVICON_PHI_FACT_KEYS[key];
            return (
              <div className="flex min-w-0 flex-col rounded-card border border-line bg-surface p-4" key={key}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-serif text-base font-semibold text-ink">{FAMILY_MARKS[key].name}</span>
                  <code className="font-mono text-micro text-ink-3">favicons/{key}.svg</code>
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-around gap-4 rounded-field border border-line bg-paper p-4 paper-optics">
                  <div className="flex flex-col items-center gap-1.5">
                    <div className="relative size-28 shrink-0">
                      <FamilyMark label={FAMILY_MARKS[key].name} product={key} size={112} />
                      {showFaviconOverlay ? <FamilyGoldenOverlay /> : null}
                    </div>
                    <span className="font-mono text-micro text-ink-3">FamilyMark 112</span>
                  </div>
                  <div className="flex flex-col items-center gap-1.5">
                    <img alt={FAMILY_MARKS[key].name} height={56} src={`/favicons/${key}.svg`} width={56} />
                    <span className="font-mono text-micro text-ink-3">{t("demo.tokens.faviconStaticLabel")} 56</span>
                  </div>
                </div>
                <ul className="mt-3 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-ink-2">
                  <li>{t("demo.tokens.faviconPhiDot")}</li>
                  <li>{t(factKeys[0])}</li>
                  <li>{t(factKeys[1])}</li>
                </ul>
              </div>
            );
          })}
          <div className="flex min-w-0 items-center rounded-card border border-line bg-surface p-4">
            <p className="text-xs leading-relaxed text-ink-2">{t("demo.tokens.faviconGroundNote")}</p>
          </div>
        </div>
      </RefSection>
    </div>
  );
}

/* ── Spacing & frame proportions ─────────────────────────────────────────── */

const GRID_PX_STEPS = [4, 8, 12, 16, 20, 24, 32, 40, 48, 64] as const;

export function SpacingDemo() {
  const { t } = useT();
  const gapPx = useLiveLengthPx(["card-gap", "section-gap"]);
  const rawVars = useLiveVarStrings([
    "card-gap",
    "section-gap",
    "phi",
    "frame-measure",
    "band-phi",
    "aspect-phi",
    "aspect-phi-portrait",
  ]);
  const cardGapPx = gapPx["card-gap"] ?? 16;
  const sectionGapPx = gapPx["section-gap"] ?? 41.89;

  return (
    <div className="min-w-0">
      <RefSection first id="rhythm" labelKey="tokenRef.secRhythm" leadKey="tokenRef.leadRhythm">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-card border border-line bg-surface p-4">
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-mono text-xs font-semibold text-ink">--card-gap</span>
              <span className="font-mono text-xs tabular-nums text-accent">{cardGapPx.toFixed(2)}px</span>
            </div>
            <p className="mt-1 font-mono text-micro text-ink-3">{rawVars.light["card-gap"] || "1rem"}</p>
            <p className="mt-1 text-xs text-ink-2">{t("tokenRef.cardGapRole")}</p>
          </div>
          <div className="rounded-card border border-line bg-surface p-4">
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-mono text-xs font-semibold text-ink">--section-gap</span>
              <span className="font-mono text-xs tabular-nums text-accent">{sectionGapPx.toFixed(2)}px</span>
            </div>
            <p className="mt-1 font-mono text-micro text-ink-3">
              {rawVars.light["section-gap"] || "calc(card-gap × φ²)"}
            </p>
            <p className="mt-1 text-xs text-ink-2">{t("tokenRef.sectionGapRole")}</p>
          </div>
        </div>
        <ScopePair>
          {() => (
            <div className="rounded-field border border-line bg-bg p-3.5">
              <p className="mb-2 font-mono text-micro text-ink-3">--card-gap</p>
              <div
                className="h-8 rounded-field border border-line bg-surface"
                style={{ marginBottom: "var(--card-gap)" }}
              />
              <div className="h-8 rounded-field border border-line bg-surface" />
              <div
                className="mt-2 flex items-center justify-center rounded-xs border border-dashed border-accent-strong/50 bg-accent-soft/25 font-mono text-micro text-accent"
                style={{ height: "var(--section-gap)" }}
              >
                --section-gap
              </div>
              <div className="mt-2 h-8 rounded-field border border-line bg-surface" />
            </div>
          )}
        </ScopePair>
      </RefSection>

      <RefSection id="grid" labelKey="tokenRef.secGrid" leadKey="tokenRef.leadGrid">
        <div className="space-y-2 rounded-card border border-line bg-surface p-4">
          <p className="mb-3 text-xs font-medium text-ink-2">{t("tokenRef.gridSpacingU")}</p>
          {GRID_PX_STEPS.map((px) => (
            <div className="flex items-center gap-3" key={px}>
              <span className="w-10 shrink-0 font-mono text-xs tabular-nums text-ink-3">{px}px</span>
              <div className="h-3 flex-1 rounded-xs bg-surface-2">
                <div className="h-full rounded-xs bg-accent-strong" style={{ width: `${px}px` }} />
              </div>
              <code className="w-12 shrink-0 text-right font-mono text-micro text-ink-2">p-{px / 4}</code>
            </div>
          ))}
        </div>
        <div className="rounded-card border border-line bg-surface p-4">
          <p className="mb-3 text-xs font-medium text-ink-2">{t("tokenRef.gridControlH")}</p>
          <div className="flex flex-wrap items-end gap-4">
            {(
              [
                { cls: "h-8", px: 32, size: "xs" as const },
                { cls: "h-9", px: 36, size: "sm" as const },
                { cls: "h-10", px: 40, size: "md" as const },
                { cls: "h-11", px: 44, size: "md" as const },
              ] as const
            ).map((h) => (
              <div className="flex flex-col items-center gap-1.5" key={h.cls}>
                <div
                  className={cn(
                    "flex w-24 items-center justify-center rounded-field border border-accent-strong/50 bg-accent-soft/50 font-mono text-micro text-ink-2",
                    h.cls,
                  )}
                >
                  {h.cls}
                </div>
                <span className="font-mono text-micro text-ink-3">{h.px}px</span>
              </div>
            ))}
          </div>
        </div>
      </RefSection>

      <RefSection id="frame" labelKey="tokenRef.secFrame" leadKey="tokenRef.leadFrame">
        <ScopePair>
          {() => (
            <div className="space-y-4">
              <div className="mx-auto w-full max-w-56 overflow-hidden rounded-field border border-accent-strong/60 bg-accent-soft/30">
                <div className="grid" style={{ gridTemplateColumns: "1.618fr 1fr", aspectRatio: "1.618034 / 1" }}>
                  <div className="border-r border-accent-strong/40 bg-accent-soft/60 p-2 font-mono text-micro text-accent">
                    φ
                  </div>
                  <div className="grid grid-rows-2">
                    <div className="border-b border-accent-strong/40 bg-paper p-1.5 font-mono text-micro text-ink-3">
                      1/φ
                    </div>
                    <div className="bg-surface-2 p-1.5 font-mono text-micro text-ink-3">φ²</div>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap items-end justify-center gap-4">
                <div
                  className="w-28 border border-accent-strong/50 bg-paper p-2 font-mono text-micro text-ink-2"
                  style={{ aspectRatio: "var(--aspect-phi)" }}
                >
                  --aspect-phi
                </div>
                <div
                  className="w-20 border border-accent-strong/50 bg-paper p-2 font-mono text-micro text-ink-2"
                  style={{ aspectRatio: "var(--aspect-phi-portrait)" }}
                >
                  1 : φ
                </div>
              </div>
            </div>
          )}
        </ScopePair>
        <div className="rounded-card border border-line bg-surface p-3.5 font-mono text-xs">
          {(
            [
              { bare: "phi", roleKey: "tokenRef.phiVarRole" },
              { bare: "frame-measure", roleKey: "tokenRef.frameMeasureRole" },
              { bare: "band-phi", roleKey: "tokenRef.bandPhiRole" },
              { bare: "aspect-phi", roleKey: "tokenRef.aspectPhiRole" },
              { bare: "aspect-phi-portrait", roleKey: "tokenRef.aspectPortraitRole" },
            ] as const
          ).map((row) => (
            <div
              className="flex flex-wrap items-baseline justify-between gap-2 border-t border-line/50 py-2 first:border-t-0"
              key={row.bare}
            >
              <span className="text-ink">--{row.bare}</span>
              <span className="text-ink-2 break-all" title={rawVars.light[row.bare]}>
                {rawVars.light[row.bare] || "…"}
              </span>
              <span className="w-full text-micro text-ink-3">{t(row.roleKey)}</span>
            </div>
          ))}
        </div>
      </RefSection>
    </div>
  );
}

/* ── Motion: easing curves, duration tracks, keyframes & springs ──────────── */

const EASE_ITEMS = [
  {
    key: "enter",
    name: "--ease-enter",
    fallback: "cubic-bezier(0.16, 1, 0.3, 1)",
    roleKey: "tokenRef.easeEnterRole" as StringKey,
  },
  {
    key: "exit",
    name: "--ease-exit",
    fallback: "cubic-bezier(0.4, 0, 1, 1)",
    roleKey: "tokenRef.easeExitRole" as StringKey,
  },
  {
    key: "standard",
    name: "--ease-standard",
    fallback: "cubic-bezier(0, 0, 0.2, 1)",
    roleKey: "tokenRef.easeStandardRole" as StringKey,
  },
  {
    key: "spring",
    name: "--ease-spring",
    fallback: "cubic-bezier(0.32, 1.28, 0.64, 1)",
    roleKey: "tokenRef.easeSpringRole" as StringKey,
  },
  {
    key: "color",
    name: "--ease-color",
    fallback: "cubic-bezier(0.381966, 0, 0.618034, 1)",
    roleKey: "demo.tokens.easeColorRole" as StringKey,
  },
] as const;

const DUR_ITEMS = [
  { step: "press", ms: 93, roleKey: "tokenRef.durPressRole" as StringKey },
  { step: "fast", ms: 150, roleKey: "tokenRef.durFastRole" as StringKey },
  { step: "base", ms: 243, roleKey: "tokenRef.durBaseRole" as StringKey },
  { step: "slow", ms: 393, roleKey: "tokenRef.durSlowRole" as StringKey },
  { step: "elaborate", ms: 635, roleKey: "tokenRef.durElabRole" as StringKey },
] as const;

const KEYFRAME_ITEMS = [
  { name: "--animate-fade-up", cls: "animate-fade-up", roleKey: "tokenRef.keyFadeUp" as StringKey },
  { name: "--animate-fade-in", cls: "animate-fade-in", roleKey: "tokenRef.keyFadeIn" as StringKey },
  { name: "--animate-paper-in", cls: "animate-paper-in", roleKey: "tokenRef.keyPaperIn" as StringKey },
  { name: "--animate-glass-in", cls: "animate-glass-in", roleKey: "tokenRef.keyGlassIn" as StringKey },
  { name: "--animate-pop", cls: "animate-pop", roleKey: "tokenRef.keyPop" as StringKey },
  { name: "--animate-stamp", cls: "animate-stamp", roleKey: "tokenRef.keyStamp" as StringKey },
  { name: "--animate-slide-in-right", cls: "animate-slide-in-right", roleKey: "tokenRef.keySlideRight" as StringKey },
] as const;

const SPRING_ROWS = [
  { name: "press", k: 540, zeta: "0.8", roleKey: "tokenRef.springUsePress" as StringKey },
  { name: "settle", k: 360, zeta: "0.88", roleKey: "tokenRef.springUseSettle" as StringKey },
  { name: "lift", k: 280, zeta: "0.8", roleKey: "tokenRef.springUseLift" as StringKey },
  { name: "light", k: 1080, zeta: "1", roleKey: "tokenRef.springUseLight" as StringKey },
  { name: "boundary", k: 420, zeta: "0.8", roleKey: "tokenRef.springUseBoundary" as StringKey },
] as const;

function curvePoints(css: string): { x1: number; y1: number; x2: number; y2: number } {
  const nums = css.match(/[-+]?\d*\.?\d+/g)?.map(Number) ?? [];
  if (nums.length < 4 || nums.some((n) => !Number.isFinite(n))) {
    return { x1: 0.16, y1: 1, x2: 0.3, y2: 1 };
  }
  return { x1: nums[0]!, y1: nums[1]!, x2: nums[2]!, y2: nums[3]! };
}

/** Parse CSS linear(...) easing stops (used by --ease-spring) into SVG polyline points. */
function linearCurvePoints(css: string): string | null {
  if (!css.trim().startsWith("linear(")) return null;
  const open = css.indexOf("(");
  const close = css.lastIndexOf(")");
  if (open === -1 || close <= open) return null;
  const values = css
    .slice(open + 1, close)
    .split(",")
    .map((part) => Number.parseFloat(part.trim()))
    .filter((n) => Number.isFinite(n));
  if (values.length < 2) return null;
  return values
    .map((v, i) => `${((i / (values.length - 1)) * 100).toFixed(2)},${(100 - v * 100).toFixed(2)}`)
    .join(" ");
}

export function MotionDemo() {
  const { t } = useT();
  const motionAllowed = useMotionAllowed();
  const easeVars = useLiveVarStrings(["ease-enter", "ease-exit", "ease-standard", "ease-spring", "ease-color"]);
  const [durMs, setDurMs] = useState<Record<string, number>>({});
  const easeTrackRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const durTrackRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const animsRef = useRef<WAAPIAnimation[]>([]);
  const [keyframesNonce, setKeyframesNonce] = useState(0);
  const [offNote, setOffNote] = useState(false);

  useEffect(() => {
    const host = document.createElement("div");
    host.style.cssText = "position:fixed;left:-10000px;visibility:hidden;pointer-events:none;";
    document.body.appendChild(host);
    try {
      const next: Record<string, number> = {};
      for (const d of DUR_ITEMS) {
        host.style.setProperty("transition-property", "opacity", "important");
        host.style.setProperty("transition-duration", `var(--dur-${d.step})`, "important");
        const sec = durationSeconds(getComputedStyle(host).transitionDuration);
        next[d.step] = Number.isFinite(sec) && sec > 0.001 ? Math.round(sec * 1000) : d.ms;
      }
      setDurMs(next);
    } finally {
      host.remove();
    }
  }, []);

  useEffect(() => {
    return () => {
      for (const w of animsRef.current) w.cancel();
      animsRef.current = [];
    };
  }, []);

  useEffect(() => {
    if (!motionAllowed) {
      for (const w of animsRef.current) w.cancel();
      animsRef.current = [];
    }
  }, [motionAllowed]);

  const animateTracks = (mode: "curves" | "durations") => {
    if (!motionAllowed) {
      setOffNote(true);
      return;
    }
    setOffNote(false);
    for (const w of animsRef.current) w.cancel();
    const created: WAAPIAnimation[] = [];

    if (mode === "curves") {
      EASE_ITEMS.forEach((item, idx) => {
        const track = easeTrackRefs.current[item.key];
        const dot = track?.querySelector<HTMLElement>("[data-motion-dot]");
        if (!track || !dot || typeof dot.animate !== "function") return;
        const travel = Math.max(120, track.clientWidth - 40);
        const css = easeVars.light[`ease-${item.key}`] || item.fallback;
        const w = waapi.animate(dot, {
          transform: ["translateX(0px)", `translateX(${travel}px)`],
          duration: 900,
          delay: idx * 40,
          ease: css,
          playbackRate: 1,
          persist: true,
        });
        created.push(w);
      });
    } else {
      DUR_ITEMS.forEach((item) => {
        const track = durTrackRefs.current[item.step];
        const dot = track?.querySelector<HTMLElement>("[data-motion-dot]");
        if (!track || !dot || typeof dot.animate !== "function") return;
        const travel = Math.max(120, track.clientWidth - 40);
        const w = waapi.animate(dot, {
          transform: ["translateX(0px)", `translateX(${travel}px)`],
          duration: durMs[item.step] ?? item.ms,
          ease: easeVars.light["ease-enter"] || EASE_ITEMS[0].fallback,
          playbackRate: 1,
          persist: true,
        });
        created.push(w);
      });
    }
    animsRef.current = created;
  };

  return (
    <div className="min-w-0">
      <RefSection first id="easing" labelKey="tokenRef.secEasing" leadKey="tokenRef.leadEasing">
        <div className="flex flex-wrap items-center gap-3">
          <Button onClick={() => animateTracks("curves")} type="button" variant="primary">
            <Play aria-hidden="true" className="size-3.5" />
            {t("tokenRef.playCurves")}
          </Button>
          {offNote || !motionAllowed ? <span className="text-xs text-ink-3">{t("tokenRef.motionOffHint")}</span> : null}
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {EASE_ITEMS.map((item) => {
            const css = easeVars.light[`ease-${item.key}`] || item.fallback;
            const linearPts = linearCurvePoints(css);
            const p = curvePoints(css);
            const pt = (x: number, y: number) => `${(x * 100).toFixed(1)},${(100 - y * 100).toFixed(1)}`;
            return (
              <div className="min-w-0 rounded-card border border-line bg-surface p-4" key={item.key}>
                <div className="flex items-start gap-4">
                  <svg
                    aria-hidden="true"
                    className="size-28 shrink-0 overflow-visible rounded-field bg-surface-2/50"
                    viewBox="-18 -38 136 176"
                  >
                    <line stroke="var(--line)" strokeWidth="1" x1="0" x2="100" y1="100" y2="100" />
                    <line stroke="var(--line)" strokeWidth="1" x1="100" x2="100" y1="0" y2="100" />
                    {linearPts ? (
                      <polyline
                        fill="none"
                        points={linearPts}
                        stroke="var(--accent-strong)"
                        strokeLinejoin="round"
                        strokeWidth="2.5"
                      />
                    ) : (
                      <>
                        <path
                          d={`M 0 100 C ${pt(p.x1, p.y1)} ${pt(p.x2, p.y2)} 100 0`}
                          fill="none"
                          stroke="var(--accent-strong)"
                          strokeWidth="2.5"
                        />
                        <line
                          stroke="var(--accent)"
                          strokeDasharray="3 3"
                          strokeWidth="1.2"
                          x1="0"
                          x2={p.x1 * 100}
                          y1="100"
                          y2={100 - p.y1 * 100}
                        />
                        <line
                          stroke="var(--accent)"
                          strokeDasharray="3 3"
                          strokeWidth="1.2"
                          x1={p.x2 * 100}
                          x2="100"
                          y1={100 - p.y2 * 100}
                          y2="0"
                        />
                        <circle cx={p.x1 * 100} cy={100 - p.y1 * 100} fill="var(--accent)" r="3.5" />
                        <circle cx={p.x2 * 100} cy={100 - p.y2 * 100} fill="var(--accent)" r="3.5" />
                      </>
                    )}
                  </svg>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-xs font-semibold text-ink">{item.name}</p>
                    <p className="mt-1 break-all font-mono text-micro text-ink-2">{css}</p>
                    <p className="mt-2 text-xs leading-relaxed text-ink-2">{t(item.roleKey)}</p>
                  </div>
                </div>
                <div
                  className="relative mt-3 h-9 overflow-hidden rounded-field bg-surface-2/70"
                  ref={(el) => {
                    easeTrackRefs.current[item.key] = el;
                  }}
                >
                  <span
                    className="absolute top-1.5 left-1.5 size-6 rounded-md bg-accent-strong shadow-card"
                    data-motion-dot=""
                  />
                </div>
              </div>
            );
          })}
        </div>
      </RefSection>

      <RefSection id="duration-tracks" labelKey="tokenRef.secMotionDur" leadKey="tokenRef.leadMotionDur">
        <div>
          <Button onClick={() => animateTracks("durations")} size="sm" type="button" variant="outline">
            <Play aria-hidden="true" className="size-3.5" />
            {t("tokenRef.playDurations")}
          </Button>
        </div>
        <div className="space-y-2.5 rounded-card border border-line bg-surface p-4">
          {DUR_ITEMS.map((item) => (
            <div
              className="grid grid-cols-1 items-center gap-2 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-4"
              key={item.step}
            >
              <div className="min-w-0">
                <span className="font-mono text-xs font-medium text-ink">--dur-{item.step}</span>
                <span className="ml-2 font-mono text-xs tabular-nums text-accent">{durMs[item.step] ?? item.ms}ms</span>
                <p className="text-micro text-ink-3">{t(item.roleKey)}</p>
              </div>
              <div
                className="relative h-8 overflow-hidden rounded-field bg-surface-2/70"
                ref={(el) => {
                  durTrackRefs.current[item.step] = el;
                }}
              >
                <span
                  className="absolute top-1 left-1 size-6 rounded-md bg-accent-strong shadow-card"
                  data-motion-dot=""
                />
              </div>
            </div>
          ))}
        </div>
      </RefSection>

      <RefSection id="keyframes" labelKey="tokenRef.secKeyframes" leadKey="tokenRef.leadKeyframes">
        <div>
          <Button onClick={() => setKeyframesNonce((n) => n + 1)} size="sm" type="button" variant="outline">
            <Play aria-hidden="true" className="size-3.5" />
            {t("tokenRef.replayKeyframes")}
          </Button>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {KEYFRAME_ITEMS.map((k) => (
            <div className="min-w-0 rounded-card border border-line bg-surface p-3.5" key={k.name}>
              <div className="flex h-16 items-center justify-center rounded-field border border-dashed border-line/70 bg-bg">
                <span
                  className={cn(
                    k.cls,
                    "rounded-field bg-accent-soft px-3 py-1.5 font-mono text-xs font-medium text-accent",
                  )}
                  key={`${keyframesNonce}-${k.cls}`}
                >
                  {k.cls}
                </span>
              </div>
              <p className="mt-2.5 break-all font-mono text-xs font-semibold text-ink">{k.name}</p>
              <p className="mt-0.5 text-xs text-ink-2">{t(k.roleKey)}</p>
            </div>
          ))}
        </div>
        <div className="rounded-card border border-line bg-surface p-3.5">
          <p className="mb-2 text-xs font-semibold text-ink-2">{t("tokenRef.springTableTitle")}</p>
          <div className="hidden grid-cols-[5.5rem_3rem_3rem_minmax(0,1fr)] gap-2 border-b border-line/60 pb-1.5 font-mono text-micro text-ink-3 sm:grid">
            <span>{t("tokenRef.springVoice")}</span>
            <span>k</span>
            <span>ζ</span>
            <span>{t("tokenRef.springUse")}</span>
          </div>
          {SPRING_ROWS.map((row) => (
            <div
              className="grid grid-cols-[4.5rem_2.5rem_2.5rem_minmax(0,1fr)] items-baseline gap-2 border-t border-line/50 py-2 text-xs first:border-t-0 sm:grid-cols-[5.5rem_3rem_3rem_minmax(0,1fr)]"
              key={row.name}
            >
              <span className="font-mono text-ink">{row.name}</span>
              <span className="font-mono tabular-nums text-ink-2">{row.k}</span>
              <span className="font-mono tabular-nums text-ink-2">{row.zeta}</span>
              <span className="min-w-0 text-ink-2">{t(row.roleKey)}</span>
            </div>
          ))}
        </div>
      </RefSection>
    </div>
  );
}

/* ── Liquid: state transfer between paper, ink and glass on anime.js ───────── */

const LIQUID_VOICES: readonly { name: string; spec: string; roleKey: StringKey }[] = [
  { name: "liquid", spec: "k=370 · ζ=0.88", roleKey: "demo.tokens.voiceLiquid" },
  { name: "press", spec: "k=420 · ζ=0.82", roleKey: "demo.tokens.voicePress" },
  { name: "streamFloat", spec: "k=280 · ζ=0.86", roleKey: "demo.tokens.voiceStream" },
];

const LIQUID_FLOW_STEPS = [24, 52, 78, 100] as const;

const LIQUID_USAGE_TSX = `import { Meter, MotionProvider, Switch, Tabs } from "@hezhijie0327/zjdesign";
import { useMotionAllowed } from "@hezhijie0327/zjdesign/hooks";
import { StreamingMarkdown } from "@hezhijie0327/zjdesign/markdown";

type Props = {
  on: boolean;
  onChange: (on: boolean) => void;
  level: number;
  streaming: boolean;
  markdownWire: string;
};

export function LiquidPanel({ on, onChange, level, streaming, markdownWire }: Props) {
  const motionAllowed = useMotionAllowed();

  // MotionProvider speed (0.5 / 1 / 2) retunes every package anime.js flight & ticker.
  return (
    <MotionProvider enabled={motionAllowed} speed={1}>
      <Tabs variant="underline" selected="a" onSelect={() => {}} tabs={[{ id: "a", label: "A" }]} />
      <Switch checked={on} onChange={onChange} label="Liquid" />
      <Meter value={level} max={100} trackClassName="h-2 w-full" />
      <StreamingMarkdown content={markdownWire} settled={!streaming} />
    </MotionProvider>
  );
}`;

export function LiquidDemo() {
  const { t } = useT();
  const motionAllowed = useMotionAllowed();
  const [tab, setTab] = useState<string>("paper");
  const [switchOn, setSwitchOn] = useState(true);
  const [flowLevel, setFlowLevel] = useState(64);
  const [level, setLevel] = useState(38);
  const [typeNonce, setTypeNonce] = useState(0);
  const [streamText, setStreamText] = useState("");
  const [playing, setPlaying] = useState(false);
  const [streamStarted, setStreamStarted] = useState(false);
  const [sigSeg, setSigSeg] = useState("balanced");
  const [sigTabTouch, setSigTabTouch] = useState("alpha");
  const [sigSwitch, setSigSwitch] = useState(true);
  const [sigTabPill, setSigTabPill] = useState("a");
  const [sigToggles, setSigToggles] = useState<string[]>(["b"]);
  const [sigCheck, setSigCheck] = useState(true);
  const [sigRadio, setSigRadio] = useState("a");
  const [sigRate, setSigRate] = useState(3);
  const [sigColor, setSigColor] = useState("var(--accent-strong)");
  const streamTimerRef = useRef<number | null>(null);
  const streamSample = t("demo.tokens.streamSample");

  const clearStreamTimer = () => {
    if (streamTimerRef.current !== null) {
      window.clearInterval(streamTimerRef.current);
      streamTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      if (streamTimerRef.current !== null) {
        window.clearInterval(streamTimerRef.current);
        streamTimerRef.current = null;
      }
    };
  }, []);

  const startStream = () => {
    clearStreamTimer();
    setStreamText("");
    setStreamStarted(true);
    if (!streamSample) {
      setPlaying(false);
      return;
    }
    setPlaying(true);
    let cursor = 0;
    // Simulated network arrival only: package useStreamReveal drives DOM reveal on anime.js.
    streamTimerRef.current = window.setInterval(() => {
      cursor = Math.min(streamSample.length, cursor + 3);
      setStreamText(streamSample.slice(0, cursor));
      if (cursor >= streamSample.length) {
        clearStreamTimer();
        setPlaying(false);
      }
    }, 40);
  };

  const resetStream = () => {
    clearStreamTimer();
    setStreamText("");
    setPlaying(false);
    setStreamStarted(false);
  };

  return (
    <div className="min-w-0">
      <RefSection first id="transfer" labelKey="tokenRef.secLiquidTransfer" leadKey="tokenRef.leadLiquidTransfer">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Badge tone={motionAllowed ? "accent" : "neutral"} variant="soft">
            {motionAllowed ? t("demo.tokens.liquidMotionOn") : t("demo.tokens.liquidMotionOff")}
          </Badge>
          <div className="flex flex-wrap gap-2">
            {LIQUID_VOICES.map((v) => (
              <span
                className="rounded-full border border-line bg-surface px-2.5 py-1 font-mono text-micro text-ink-2"
                key={v.name}
              >
                <span className="text-accent">{v.name}</span> · {v.spec} · {t(v.roleKey)}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-card border border-line bg-surface p-4 sm:p-5">
          <Tabs
            ariaLabel={t("demo.tokens.liquidTabsAria")}
            onSelect={setTab}
            selected={tab}
            tabs={[
              { id: "paper", label: t("demo.tokens.liquidTabPaper") },
              { id: "glass", label: t("demo.tokens.liquidTabGlass") },
              { id: "ink", label: t("demo.tokens.liquidTabInk") },
            ]}
            variant="underline"
          />
          <div className="mt-4">
            {tab === "glass" ? (
              <div
                className="rounded-card border border-line bg-bg p-5"
                style={{ backgroundImage: TOKEN_GLASS_BACKDROP }}
              >
                <div className="rounded-card border border-glass-line bg-glass-strong p-4 glass-optics shadow-glass backdrop-blur-glass backdrop-saturate-125">
                  <p className="font-mono text-xs font-semibold text-ink">glass-optics · bg-glass-strong</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-2">{t("demo.tokens.liquidPanelGlass")}</p>
                </div>
              </div>
            ) : tab === "ink" ? (
              <div className="space-y-3 rounded-card border border-line bg-surface-2/30 p-5">
                <span className="ink-stamp inline-flex rounded-field bg-accent-strong px-3.5 py-2 text-sm font-semibold text-accent-contrast">
                  ink-stamp · bg-accent-strong
                </span>
                <p className="text-xs leading-relaxed text-ink-2">{t("demo.tokens.liquidPanelInk")}</p>
              </div>
            ) : (
              <div className="rounded-card border border-line bg-paper p-5 paper-optics shadow-card">
                <p className="font-serif text-base font-semibold text-ink">paper-optics · bg-paper</p>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-2">{t("demo.tokens.liquidPanelPaper")}</p>
              </div>
            )}
          </div>
        </div>
        <div className="rounded-card border border-line bg-surface p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-serif text-base font-semibold text-ink">{t("demo.tokens.sigGalleryTitle")}</h3>
            <span className="font-mono text-micro text-ink-3">anime.js · MotionProvider</span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-ink-2">{t("demo.tokens.sigGalleryLead")}</p>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <div className="space-y-3 rounded-field border border-line bg-paper p-3.5 paper-optics">
              <div>
                <p className="font-mono text-xs font-semibold text-ink">Segmented</p>
                <p className="mt-0.5 text-micro text-ink-3">{t("demo.tokens.sigSubStampGlide")}</p>
              </div>
              <Segmented
                label={t("demo.tokens.sigSubStampGlide")}
                onChange={setSigSeg}
                options={[
                  { value: "classic", label: "Classic" },
                  { value: "balanced", label: "Balanced" },
                  { value: "deep", label: "Deep" },
                ]}
                value={sigSeg}
              />
            </div>
            <div className="space-y-3 rounded-field border border-line bg-paper p-3.5 paper-optics">
              <div>
                <p className="font-mono text-xs font-semibold text-ink">Tabs · touch</p>
                <p className="mt-0.5 text-micro text-ink-3">{t("demo.tokens.sigSubStampGlide")}</p>
              </div>
              <Tabs
                ariaLabel={t("demo.tokens.sigSubStampGlide")}
                onSelect={(id) => setSigTabTouch(id)}
                selected={sigTabTouch}
                tabs={[
                  { id: "alpha", label: "Alpha" },
                  { id: "beta", label: "Beta" },
                  { id: "gamma", label: "Gamma" },
                ]}
                variant="touch"
              />
            </div>
            <div className="space-y-3 rounded-field border border-line bg-paper p-3.5 paper-optics">
              <div>
                <p className="font-mono text-xs font-semibold text-ink">Switch</p>
                <p className="mt-0.5 text-micro text-ink-3">{t("demo.tokens.sigSubDroplet")}</p>
              </div>
              <Switch checked={sigSwitch} label="Switch" onChange={setSigSwitch} />
            </div>
            <div className="space-y-3 rounded-field border border-line bg-paper p-3.5 paper-optics">
              <div>
                <p className="font-mono text-xs font-semibold text-ink">Tabs · pill</p>
                <p className="mt-0.5 text-micro text-ink-3">{t("demo.tokens.sigSubChipPop")}</p>
              </div>
              <Tabs
                ariaLabel="pill signature"
                onSelect={(id) => setSigTabPill(id)}
                selected={sigTabPill}
                tabs={[
                  { id: "a", label: "Chip A" },
                  { id: "b", label: "Chip B" },
                  { id: "c", label: "Chip C" },
                ]}
                variant="pill"
              />
            </div>
            <div className="space-y-3 rounded-field border border-line bg-paper p-3.5 paper-optics">
              <div>
                <p className="font-mono text-xs font-semibold text-ink">ToggleGroup</p>
                <p className="mt-0.5 text-micro text-ink-3">{t("demo.tokens.sigSubChipPop")}</p>
              </div>
              <ToggleGroup
                label="ToggleGroup signature"
                multiple
                onValueChange={(next) => setSigToggles(typeof next === "string" ? [next] : [...next])}
                options={[
                  { value: "b", label: "Bold" },
                  { value: "i", label: "Italic" },
                  { value: "u", label: "Underline" },
                ]}
                value={sigToggles}
              />
            </div>
            <div className="space-y-3 rounded-field border border-line bg-paper p-3.5 paper-optics">
              <div>
                <p className="font-mono text-xs font-semibold text-ink">Checkbox</p>
                <p className="mt-0.5 text-micro text-ink-3">{t("demo.tokens.sigSubImprint")}</p>
              </div>
              <Checkbox checked={sigCheck} onCheckedChange={setSigCheck}>
                Ink imprint
              </Checkbox>
            </div>
            <div className="space-y-3 rounded-field border border-line bg-paper p-3.5 paper-optics">
              <div>
                <p className="font-mono text-xs font-semibold text-ink">Radio</p>
                <p className="mt-0.5 text-micro text-ink-3">{t("demo.tokens.sigSubInkDrop")}</p>
              </div>
              <RadioGroup label="Radio signature" onValueChange={setSigRadio} value={sigRadio} className="gap-3">
                <Radio value="a">A</Radio>
                <Radio value="b">B</Radio>
                <Radio value="c">C</Radio>
              </RadioGroup>
            </div>
            <div className="space-y-3 rounded-field border border-line bg-paper p-3.5 paper-optics">
              <div>
                <p className="font-mono text-xs font-semibold text-ink">Rate</p>
                <p className="mt-0.5 text-micro text-ink-3">{t("demo.tokens.sigSubStarWave")}</p>
              </div>
              <Rate onChange={setSigRate} value={sigRate} />
            </div>
            <div className="space-y-3 rounded-field border border-line bg-paper p-3.5 paper-optics">
              <div>
                <p className="font-mono text-xs font-semibold text-ink">ColorSwatches</p>
                <p className="mt-0.5 text-micro text-ink-3">{t("demo.tokens.sigSubSwatchPick")}</p>
              </div>
              <ColorSwatches
                colors={[
                  { color: "var(--accent-strong)", name: "amber" },
                  { color: "var(--ok)", name: "ok" },
                  { color: "var(--chart-blue)", name: "blue" },
                  { color: "var(--chart-rust)", name: "rust" },
                  { color: "var(--ink)", name: "ink" },
                ]}
                label="ColorSwatches signature"
                onValueChange={setSigColor}
                value={sigColor}
              />
            </div>
          </div>
        </div>
        <p className="text-xs leading-relaxed text-ink-2">{t("demo.tokens.liquidPrincipleNote")}</p>
      </RefSection>

      <RefSection id="meniscus" labelKey="tokenRef.secLiquidMeniscus" leadKey="tokenRef.leadLiquidMeniscus">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="flex min-w-0 flex-col justify-between space-y-4 rounded-card border border-line bg-surface p-4 sm:p-5">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-serif text-base font-semibold text-ink">{t("demo.tokens.dropletCardTitle")}</h3>
                <code className="font-mono text-micro text-ink-3">useLiquidSwitchThumb · waapi</code>
              </div>
              <div className="flex items-center justify-between rounded-field border border-line bg-paper p-3.5 paper-optics">
                <span className="text-xs font-medium text-ink-2">{t("demo.tokens.dropletSwitchLabel")}</span>
                <Switch
                  checked={switchOn}
                  label={t("demo.tokens.dropletSwitchLabel")}
                  onChange={(on) => {
                    setSwitchOn(on);
                    setFlowLevel(on ? 88 : 34);
                  }}
                />
              </div>
              <div className="space-y-2 rounded-field border border-line bg-paper p-3.5">
                <div className="flex items-center justify-between font-mono text-xs text-ink-2">
                  <span>.liquid-progress-fill</span>
                  <span className="tabular-nums text-accent">{flowLevel}%</span>
                </div>
                <Meter
                  ariaLabel={t("demo.tokens.liquidLevelLabel")}
                  fillClassName="bg-accent-strong"
                  max={100}
                  trackClassName="h-2.5 w-full"
                  value={flowLevel}
                />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Button
                  onClick={() => {
                    const idx = LIQUID_FLOW_STEPS.indexOf(flowLevel as (typeof LIQUID_FLOW_STEPS)[number]);
                    setFlowLevel(LIQUID_FLOW_STEPS[(idx + 1) % LIQUID_FLOW_STEPS.length] ?? 24);
                  }}
                  size="sm"
                  type="button"
                  variant="outline"
                >
                  {t("demo.tokens.flowStepLabel")}
                </Button>
                <span className="font-mono text-micro text-ink-3">{switchOn ? "on" : "off"}</span>
              </div>
              <p className="text-xs leading-relaxed text-ink-3">{t("demo.tokens.dropletNote")}</p>
            </div>
          </div>

          <div className="flex min-w-0 flex-col justify-between space-y-4 rounded-card border border-line bg-surface p-4 sm:p-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-serif text-base font-semibold text-ink">{t("demo.tokens.meniscusCardTitle")}</h3>
                <span className="font-serif text-3xl font-semibold text-accent">
                  <AnimatedNumber suffix="%" value={level} />
                </span>
              </div>
              <Slider label={t("demo.tokens.liquidLevelLabel")} max={100} min={0} onChange={setLevel} value={level} />
              <Meter
                ariaLabel={t("demo.tokens.liquidLevelLabel")}
                fillClassName="bg-accent-strong"
                max={100}
                trackClassName="h-3.5 w-full"
                value={level}
              />
              <div className="pt-1">
                <ProgressBar className="static h-1 w-full rounded-full" value={level} />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <Button onClick={() => setLevel(100)} size="sm" type="button" variant="primary">
                  {t("demo.tokens.surgeFull")}
                </Button>
                <Button onClick={() => setLevel(0)} size="sm" type="button" variant="ghost">
                  {t("demo.tokens.drainEmpty")}
                </Button>
              </div>
              <p className="text-xs leading-relaxed text-ink-3">{t("demo.tokens.meniscusNote")}</p>
            </div>
          </div>
        </div>
      </RefSection>

      <RefSection id="streaming" labelKey="tokenRef.secLiquidStream" leadKey="tokenRef.leadLiquidStream">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <div className="min-w-0 space-y-3 rounded-card border border-line bg-surface p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <Button onClick={startStream} size="sm" type="button" variant="primary">
                  <Play aria-hidden="true" className="size-3.5" />
                  {streamStarted ? t("demo.tokens.streamReplay") : t("demo.tokens.streamPlay")}
                </Button>
                <Button onClick={resetStream} size="sm" type="button" variant="ghost">
                  {t("demo.tokens.streamReset")}
                </Button>
              </div>
              <code className="font-mono text-micro text-ink-3">{playing ? "streaming" : "settled"}</code>
            </div>
            <div className="min-h-32 rounded-field border border-line bg-paper p-4 paper-optics text-body text-ink">
              {streamText === "" ? <p className="text-xs text-ink-3">{t("demo.tokens.streamIdleHint")}</p> : null}
              <StreamingMarkdown content={streamText} settled={!playing} />
            </div>
            <p className="text-xs leading-relaxed text-ink-2">{t("demo.tokens.streamSpeedNote")}</p>
          </div>

          <div className="flex min-w-0 flex-col justify-between space-y-4 rounded-card border border-line bg-surface p-4 sm:p-5">
            <div className="space-y-3">
              <h3 className="font-serif text-base font-semibold text-ink">{t("demo.tokens.typewriterTitle")}</h3>
              <div className="min-h-24 rounded-field border border-line bg-paper p-4 paper-optics">
                <Typewriter
                  className="text-body text-ink"
                  interval={70}
                  key={`${typeNonce}-${t("demo.tokens.typewriterSample")}`}
                  text={t("demo.tokens.typewriterSample")}
                />
              </div>
            </div>
            <Button onClick={() => setTypeNonce((n) => n + 1)} size="sm" type="button" variant="outline">
              <Play aria-hidden="true" className="size-3.5" />
              {t("demo.tokens.typewriterReplay")}
            </Button>
          </div>
        </div>
      </RefSection>

      <RefSection id="compose" labelKey="tokenRef.secLiquidCompose" leadKey="tokenRef.leadLiquidCompose">
        <CodeSnippet code={LIQUID_USAGE_TSX} lang="tsx" />
      </RefSection>
    </div>
  );
}
