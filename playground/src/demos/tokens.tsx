import { cn } from "@hezhijie0327/zjdesign/styles";
import { useEffect, useState } from "react";
import { useT } from "../lib/i18n.tsx";
import { CodeSnippet, DemoCard, DemoRow } from "./shared.tsx";

/* The palette table reads the LIVE computed values (getComputedStyle on
   :root) — flipping the theme re-renders the swatches; no hardcoded hex
   column can drift from tokens.css again. */

const TOKEN_NAMES = [
  "bg",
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

/* The φ ladders (DESIGN.md §9): type, radius and durations live off the
   same golden-ratio geometry — each row shows the token, the computed
   value, and the step ratio to the previous rung. */

const TYPE_STEPS = ["micro", "chip", "xs", "control", "sm", "base", "lg", "xl", "2xl", "3xl", "4xl", "5xl"] as const;
const RADIUS_STEPS = ["sm", "md", "lg", "xl", "2xl", "3xl"] as const;

export function PhiDemo() {
  const { t } = useT();
  const [typeValues, setTypeValues] = useState<string[]>(() => TYPE_STEPS.map(() => "…"));
  const [radiusValues, setRadiusValues] = useState<string[]>(() => RADIUS_STEPS.map(() => "…"));
  const [durValues, setDurValues] = useState<string[]>(() => ["fast", "base", "slow", "elaborate"].map(() => "…"));
  useEffect(() => {
    const style = getComputedStyle(document.documentElement);
    setTypeValues(TYPE_STEPS.map((step) => style.getPropertyValue(`--text-${step}`).trim() || "—"));
    setRadiusValues(RADIUS_STEPS.map((step) => style.getPropertyValue(`--radius-${step}`).trim() || "—"));
    setDurValues(
      ["fast", "base", "slow", "elaborate"].map((step) => style.getPropertyValue(`--dur-${step}`).trim() || "—"),
    );
  }, []);
  const ratios = (values: string[]) =>
    values.map((value, i) => {
      if (i === 0) return "base";
      const prev = Number.parseFloat(values[i - 1] ?? "");
      const cur = Number.parseFloat(value);
      if (Number.isNaN(prev) || Number.isNaN(cur) || prev === 0) return "—";
      return `×${(cur / prev).toFixed(2)}`;
    });
  return (
    <DemoCard className="space-y-6">
      <DemoRow label={`--text-* · ${t("demo.tokens.phiNote")}`}>
        <div className="space-y-1.5">
          {TYPE_STEPS.map((step, i) => (
            <div className="flex items-baseline gap-4" key={step}>
              <span className="w-24 font-mono text-xs whitespace-nowrap text-ink-3">--text-{step}</span>
              <span className="w-14 font-mono text-xs text-ink-2">{typeValues[i]}</span>
              <span className="w-12 font-mono text-xs text-accent">{ratios(typeValues)[i]}</span>
              <span className="text-ink" style={{ fontSize: `var(--text-${step})` }}>
                {t("demo.tokens.specimen")} Ag
              </span>
            </div>
          ))}
        </div>
      </DemoRow>
      <DemoRow label="--radius-*">
        <div className="flex flex-wrap items-end gap-4">
          {RADIUS_STEPS.map((step, i) => (
            <div className="flex flex-col items-center gap-1.5" key={step}>
              <div
                aria-hidden="true"
                className="size-16 border-2 border-accent-strong/60 bg-accent-soft/40"
                style={{ borderRadius: `var(--radius-${step})` }}
              />
              <span className="font-mono text-xs text-ink-3">{radiusValues[i]}</span>
            </div>
          ))}
        </div>
      </DemoRow>
      <DemoRow label="--dur-* / --ease-*">
        <div className="space-y-1.5">
          {["fast", "base", "slow", "elaborate"].map((step, i) => (
            <div className="flex items-center gap-4" key={step}>
              <span className="w-28 font-mono text-xs text-ink-3">--dur-{step}</span>
              <span className="w-14 font-mono text-xs text-ink-2">{durValues[i]}</span>
              <span className="w-12 font-mono text-xs text-accent">{ratios(durValues)[i]}</span>
              <div className="h-1.5 w-40 overflow-hidden rounded-full bg-surface-2">
                <div className="h-full rounded-full bg-accent-strong" style={{ width: `${((i + 1) / 4) * 100}%` }} />
              </div>
            </div>
          ))}
          <p className="mt-2 font-mono text-xs text-ink-3">
            --ease-enter cubic-bezier(0.22, 1, 0.36, 1) · --ease-exit · --ease-standard
          </p>
        </div>
      </DemoRow>
      <DemoRow label="Usage">
        <CodeSnippet
          lang="css"
          code={`/* tokens.css @theme — every scale value derives from φ = 1.618 */
--dur-base: 0.26s;    /* 0.16 × φ */
--radius-xl: 17px;    /* 10.5 × φ */
--text-lg: 19.5px;    /* 16.5 × φ^(1/3) */`}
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
