// Design Tokens reference pages (design-token navRole domain): grouped by role
// with split light/dark live swatches, paired local-scope UI scenes, matrices and
// playable motion curves — a long-form token specification, never a component bench.

import { Alert, Badge, Button, Input, Switch } from "@hezhijie0327/zjdesign";
import { useMotionAllowed, usePointerSheen } from "@hezhijie0327/zjdesign/hooks";
import { cn } from "@hezhijie0327/zjdesign/styles";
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

export function PhiDemo() {
  const { t } = useT();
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
          <div className={cn("grid items-baseline gap-y-1 py-1", SCALE_GRID_TRACKS)}>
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
          <div className={cn("grid items-center gap-y-2.5", SCALE_GRID_TRACKS)}>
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

export function MotionDemo() {
  const { t } = useT();
  const motionAllowed = useMotionAllowed();
  const easeVars = useLiveVarStrings(["ease-enter", "ease-exit", "ease-standard", "ease-spring"]);
  const [durMs, setDurMs] = useState<Record<string, number>>({});
  const easeTrackRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const durTrackRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const animsRef = useRef<Animation[]>([]);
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
      for (const a of animsRef.current) a.cancel();
      animsRef.current = [];
    };
  }, []);

  const animateTracks = (mode: "curves" | "durations") => {
    if (!motionAllowed) {
      setOffNote(true);
      return;
    }
    setOffNote(false);
    for (const a of animsRef.current) a.cancel();
    const created: Animation[] = [];

    if (mode === "curves") {
      EASE_ITEMS.forEach((item, idx) => {
        const track = easeTrackRefs.current[item.key];
        const dot = track?.querySelector<HTMLElement>("[data-motion-dot]");
        if (!track || !dot || typeof dot.animate !== "function") return;
        const travel = Math.max(120, track.clientWidth - 40);
        const css = easeVars.light[item.key] || item.fallback;
        const anim = dot.animate([{ transform: "translateX(0px)" }, { transform: `translateX(${travel}px)` }], {
          duration: 900,
          delay: idx * 40,
          easing: css,
          fill: "forwards",
        });
        created.push(anim);
      });
    } else {
      DUR_ITEMS.forEach((item) => {
        const track = durTrackRefs.current[item.step];
        const dot = track?.querySelector<HTMLElement>("[data-motion-dot]");
        if (!track || !dot || typeof dot.animate !== "function") return;
        const travel = Math.max(120, track.clientWidth - 40);
        const anim = dot.animate([{ transform: "translateX(0px)" }, { transform: `translateX(${travel}px)` }], {
          duration: durMs[item.step] ?? item.ms,
          easing: easeVars.light["ease-enter"] || EASE_ITEMS[0].fallback,
          fill: "forwards",
        });
        created.push(anim);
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
            const css = easeVars.light[item.key] || item.fallback;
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
