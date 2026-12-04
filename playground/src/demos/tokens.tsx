import { cn } from "@hezhijie0327/zjdesign/styles";
import { useState } from "react";
import { useT } from "../lib/i18n.tsx";
import { DemoCard } from "./shared.tsx";

const TOKENS = [
  { name: "bg", light: "#faf9f6", dark: "#1b1a18", black: "#000000" },
  { name: "surface", light: "#ffffff", dark: "#232120", black: "#0b0b0c" },
  { name: "surface-2", light: "#f1efe8", dark: "#2c2a27", black: "#161617" },
  { name: "line", light: "#e6e2d7", dark: "#38342f", black: "#242426" },
  { name: "ink", light: "#201d17", dark: "#eceae4", black: "#ececec" },
  { name: "ink-2", light: "#6b675c", dark: "#a8a399", black: "#9a9a9a" },
  { name: "ink-3", light: "#716c61", dark: "#9b958a", black: "#828282" },
  { name: "accent", light: "#8c6800", dark: "#fec843", black: "#fec843" },
  { name: "accent-strong", light: "#f5c84c", dark: "#fec843", black: "#fec843" },
  { name: "accent-soft", light: "#faf0cf", dark: "#3a3320", black: "#292413" },
  { name: "danger", light: "#dc2626", dark: "#f87171", black: "#f87171" },
  { name: "warning", light: "#b45309", dark: "#fbbf24", black: "#fbbf24" },
  { name: "ok", light: "#15803d", dark: "#4ade80", black: "#4ade80" },
] as const;

export function PaletteDemo() {
  return (
    <DemoCard className="overflow-x-auto">
      <div className="min-w-[560px] overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-line/70 border-b">
              <th className="px-4 py-2.5 font-mono text-xs text-ink-3">token</th>
              <th className="px-4 py-2.5 font-mono text-xs text-ink-3">light</th>
              <th className="px-4 py-2.5 font-mono text-xs text-ink-3">dark</th>
              <th className="px-4 py-2.5 font-mono text-xs text-ink-3">black</th>
            </tr>
          </thead>
          <tbody className="divide-line/70 divide-y">
            {TOKENS.map((token) => (
              <tr key={token.name}>
                <td className="px-4 py-2.5 font-mono text-xs text-ink">--{token.name}</td>
                {([token.light, token.dark, token.black] as const).map((hex) => (
                  <td className="px-4 py-2.5" key={hex}>
                    <span className="inline-flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="border-line inline-block size-4 rounded border"
                        style={{ background: hex }}
                      />
                      <span className="font-mono text-xs text-ink-2">{hex}</span>
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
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
            <div className="border-line/60 border-x border-dashed p-1">
              <div className="bg-accent-soft/50 h-6 rounded" style={{ marginBottom: token.value }} />
              <div className="bg-accent-soft/50 h-6 rounded" style={{ marginBottom: token.value }} />
              <div className="bg-accent-soft/50 h-6 rounded" />
            </div>
          </div>
        ))}
      </div>
    </DemoCard>
  );
}

const MOTIONS = [
  { cls: "animate-fade-in", label: "fade-in" },
  { cls: "animate-fade-out", label: "fade-out" },
  { cls: "animate-fade-up", label: "fade-up" },
  { cls: "animate-slide-in-right", label: "slide-in-right" },
  { cls: "animate-slide-out-right", label: "slide-out-right" },
] as const;

export function MotionDemo() {
  const { t } = useT();
  const [nonce, setNonce] = useState(0);
  return (
    <DemoCard>
      <p className="mb-4 text-xs text-ink-3">{t("demo.tokens.motionNote")}</p>
      <div className="mb-5">
        <button
          className="inline-flex h-9 items-center rounded-full border border-line px-3 text-[13px] hover:border-accent hover:text-accent"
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
