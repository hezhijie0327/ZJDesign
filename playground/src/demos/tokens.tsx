import { cn } from "@hezhijie0327/zjdesign/styles";
import { Fragment, useEffect, useState } from "react";
import { useT } from "../lib/i18n.tsx";
import { CodeSnippet, DemoCard, DemoRow } from "./shared.tsx";

/* The palette table reads the LIVE computed values (getComputedStyle on
   :root) — flipping the theme re-renders the swatches; no hardcoded hex
   column can drift from tokens.css again. */

const TOKEN_NAMES = [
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
  "brand-period",
  "chart-gold",
  "glass-bg",
  "glass-strong",
  "glass-line",
  "code-bg",
  "code-fg",
  "scrim",
] as const;

function readTokens(): string[] {
  const style = getComputedStyle(document.documentElement);
  return TOKEN_NAMES.map((name) => style.getPropertyValue(`--${name}`).trim() || "—");
}

export function PaletteDemo() {
  const [values, setValues] = useState<string[]>(() => TOKEN_NAMES.map(() => "…"));
  useEffect(() => {
    setValues(readTokens());
  }, []);
  return (
    <DemoCard className="overflow-x-auto">
      <table className="w-full min-w-[420px] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-line/70">
            <th className="px-4 py-2.5 font-mono text-xs text-ink-3">token</th>
            <th className="px-4 py-2.5 font-mono text-xs text-ink-3">live value</th>
            <th className="px-4 py-2.5 font-mono text-xs text-ink-3">swatch</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line/70">
          {TOKEN_NAMES.map((name, i) => (
            <tr key={name}>
              <td className="px-4 py-2.5 font-mono text-xs text-ink">--{name}</td>
              <td className="px-4 py-2.5 font-mono text-xs text-ink-2">{values[i]}</td>
              <td className="px-4 py-2.5">
                <span
                  aria-hidden="true"
                  className="inline-block size-4 rounded border border-line"
                  style={{ background: `var(--${name})` }}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </DemoCard>
  );
}

/* Perceptual φ ladders (DESIGN.md §9): display type (base–6xl) steps by φ^(1/3)
   from the 1rem anchor while micro–sm stay ergonomic contract tiers; radii and
   durations step by φ. Values are read live and ratios compare like units only
   (px against px for type, seconds against seconds for durations). */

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
/* Literal rounded-* utilities keep every @theme --radius-* rung emitted on :root
   (Tailwind tree-shakes unused theme variables, which otherwise resolves to 0px). */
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

const PHI_GRID_TRACKS = "grid-cols-[7rem_3.75rem_2.75rem_minmax(0,1fr)] gap-x-2";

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
    // Probe resolves rem/var() to used px and durations through var() chains; inline
    // !important keeps token durations readable under prefers-reduced-motion overrides.
    const probe = document.createElement("div");
    probe.style.position = "fixed";
    probe.style.visibility = "hidden";
    probe.style.pointerEvents = "none";
    document.body.appendChild(probe);
    // Global theme/palette transitions on the probe otherwise report the
    // start-of-transition font-size during synchronous reads.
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
    <DemoCard className="min-w-0 space-y-6">
      <p className="text-xs leading-relaxed text-ink-2">{t("demo.tokens.phiNote")}</p>
      <DemoRow label="--text-*">
        <div className={cn("grid items-baseline", PHI_GRID_TRACKS, "gap-y-2")}>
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
                  className="min-w-0 whitespace-nowrap leading-none text-ink"
                  style={{ fontSize: `var(--text-${step})` }}
                  title={t("demo.tokens.specimen")}
                >
                  Ag
                </span>
              </Fragment>
            );
          })}
        </div>
      </DemoRow>
      <DemoRow label="--radius-*">
        <div className="flex flex-wrap items-end gap-4">
          {RADIUS_STEPS.map((step, i) => (
            <div className="flex flex-col items-center gap-1.5" key={step}>
              <div
                aria-hidden="true"
                className={cn("size-16 border-2 border-accent-strong/60 bg-accent-soft/40", RADIUS_CLASSES[step])}
              />
              <span className="font-mono text-xs whitespace-nowrap text-ink-3">{radiusValues[i]}</span>
            </div>
          ))}
        </div>
      </DemoRow>
      <DemoRow label="--dur-* / --ease-*">
        <div>
          <div className={cn("grid items-center", PHI_GRID_TRACKS, "gap-y-2")}>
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
          <div className="mt-3 space-y-0.5 font-mono text-xs leading-relaxed text-ink-3">
            <p>--ease-enter cubic-bezier(0.16, 1, 0.3, 1)</p>
            <p>--ease-exit cubic-bezier(0.4, 0, 1, 1)</p>
            <p>--ease-spring cubic-bezier(0.32, 1.28, 0.64, 1)</p>
          </div>
        </div>
      </DemoRow>
      <DemoRow label="Usage">
        <CodeSnippet
          lang="css"
          code={`/* tokens.css @theme — micro–sm are ergonomic tiers; base–6xl step by φ^(1/3) */
--dur-press: calc(var(--dur-fast) / var(--phi)); /* fast / φ */
--dur-base: 0.243s;    /* 0.15s x φ */
--radius-card: var(--radius-xl); /* 17px — radii step by φ */
--text-base: 1rem;     /* 16px root anchor */
--text-lg: 1.1746rem;  /* base x φ^(1/3) */`}
        />
      </DemoRow>
    </DemoCard>
  );
}

const GAP_TOKENS = [
  { name: "--card-gap", value: "var(--card-gap)" },
  { name: "--section-gap", value: "var(--section-gap)" },
] as const;

export function SpacingDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="space-y-6">
        {GAP_TOKENS.map((token) => (
          <div key={token.name}>
            <p className="mb-2 font-mono text-xs text-ink-3">
              {token.name} {t("demo.tokens.spacingNote")}
            </p>
            <div className="border-x border-dashed border-line/60 p-1">
              <div className="h-6 rounded bg-accent-soft/50" style={{ marginBottom: token.value }} />
              <div className="h-6 rounded bg-accent-soft/50" style={{ marginBottom: token.value }} />
              <div className="h-6 rounded bg-accent-soft/50" />
            </div>
          </div>
        ))}
      </div>
    </DemoCard>
  );
}

const MOTIONS = [
  { cls: "animate-fade-in", label: "fade-in · --dur-base" },
  { cls: "animate-fade-out", label: "fade-out · --dur-fast" },
  { cls: "animate-fade-up", label: "fade-up · --dur-slow" },
  { cls: "animate-slide-in-right", label: "slide-in-right · --dur-base" },
  { cls: "animate-slide-out-right", label: "slide-out-right · --dur-fast" },
] as const;

export function MotionDemo() {
  const { t } = useT();
  const [nonce, setNonce] = useState(0);
  return (
    <DemoCard>
      <p className="mb-4 text-xs text-ink-3">{t("demo.tokens.motionNote")}</p>
      <div className="mb-5">
        <button
          className="inline-flex h-9 items-center rounded-full border border-line px-3 text-control hover:border-accent hover:text-accent"
          onClick={() => {
            setNonce((n) => n + 1);
          }}
          type="button"
        >
          {t("demo.tokens.replay")}
        </button>
      </div>
      <div className="flex flex-wrap gap-3">
        {MOTIONS.map((motion) => (
          <span
            className={cn(
              "rounded-lg border border-line bg-surface-2/60 px-3 py-2 font-mono text-xs text-ink-2",
              motion.cls,
            )}
            key={`${nonce}-${motion.cls}`}
          >
            {motion.label}
          </span>
        ))}
      </div>
    </DemoCard>
  );
}
