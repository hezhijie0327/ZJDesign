import { CopyButton } from "@hezhijie0327/zjdesign";
import {
  CARD,
  CHIP_OUTLINE,
  CHIP_OUTLINE_ACTIVE,
  CHIP_OUTLINE_IDLE,
  cn,
  INPUT,
  INPUT_IDLE,
  META,
} from "@hezhijie0327/zjdesign/styles";
import type { ReactNode } from "react";
import { useState } from "react";

/** One demo per page (the lobehub component-page rhythm): the page header
 *  (title + description) is rendered by the App from the demo registry —
 *  a page's body is just the demo, sitting in a paper card. */
export function DemoCard({ children, className }: { children: ReactNode; className?: string }) {
  return <section className={cn(CARD, "min-w-0 p-4 sm:p-6", className)}>{children}</section>;
}

/** A labelled subsection inside a demo (variant groups, states rows). */
export function DemoRow({ label, children }: { label?: string; children: ReactNode }) {
  return (
    <div className="border-t border-line/70 pt-5 [&:first-child]:border-t-0 [&:first-child]:pt-0">
      {label ? (
        <p className={cn(META, "mb-3 flex items-center gap-2 text-ink-2")}>
          <span aria-hidden="true" className="h-3 w-0.5 shrink-0 rounded-full bg-accent-strong" />
          <span className="min-w-0 break-words">{label}</span>
        </p>
      ) : null}
      {children}
    </div>
  );
}

/** The variant matrix: a labelled grid of specimen cells (variant × state),
 *  the standard shape every component page sweeps its variants with. */
export function VariantGrid({
  cols = 3,
  items,
}: {
  /** Column tiers for the responsive grid (default 3) */
  cols?: 2 | 3 | 4;
  items: readonly { readonly caption: string; readonly node: ReactNode }[];
}) {
  const tier =
    cols === 2
      ? "grid-cols-1 sm:grid-cols-2"
      : cols === 4
        ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
        : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";
  return (
    <div className={cn("grid gap-4", tier)}>
      {items.map((item) => (
        <figure
          className="flex min-w-0 flex-col items-center gap-3 rounded-field border border-line bg-surface-2/35 p-4"
          key={item.caption}
        >
          <div className="flex min-h-20 w-full flex-1 flex-wrap items-center justify-center gap-2.5">{item.node}</div>
          <figcaption className="rounded-full border border-line/70 bg-surface px-2.5 py-0.5 text-center font-mono text-xs text-ink-3">
            {item.caption}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

/* ── The knob row: live props, real controls ──────────────────────────────
   The controls ride the family chip language — the playground dogfoods the
   fragments while tuning the library. A demo owns a config object; knobs
   read and write its keys. */

export interface KnobConfig {
  [key: string]: boolean | number | string;
}

export interface KnobSpec {
  key: string;
  label: string;
  type: "boolean" | "select" | "text" | "number";
  options?: readonly string[];
  /** Number knob bounds */
  min?: number;
  max?: number;
  step?: number;
}

/** The interactive props row: one knob per spec, values written straight
 *  into the demo's config object. */
export function KnobPanel({
  config,
  onConfigChange,
  specs,
}: {
  config: KnobConfig;
  onConfigChange: (next: KnobConfig) => void;
  specs: readonly KnobSpec[];
}) {
  const set = (key: string, value: boolean | number | string) => {
    onConfigChange({ ...config, [key]: value });
  };
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-card border border-line bg-surface-2/40 p-3">
      {specs.map((spec) => {
        if (spec.type === "boolean") {
          const on = Boolean(config[spec.key]);
          return (
            <button
              aria-pressed={on}
              className={cn(CHIP_OUTLINE, on ? CHIP_OUTLINE_ACTIVE : CHIP_OUTLINE_IDLE)}
              key={spec.key}
              onClick={() => set(spec.key, !on)}
              type="button"
            >
              {spec.label}
            </button>
          );
        }
        if (spec.type === "select") {
          const value = String(config[spec.key] ?? spec.options?.[0] ?? "");
          return (
            <div className="flex items-center gap-1.5" key={spec.key}>
              <span className={META}>{spec.label}</span>
              <div className="flex flex-wrap gap-1">
                {spec.options?.map((option) => (
                  <button
                    aria-pressed={option === value}
                    className={cn(
                      CHIP_OUTLINE,
                      option === value ? CHIP_OUTLINE_ACTIVE : CHIP_OUTLINE_IDLE,
                      "px-2.5 py-1",
                    )}
                    key={option}
                    onClick={() => set(spec.key, option)}
                    type="button"
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          );
        }
        if (spec.type === "number") {
          return (
            <label className="flex items-center gap-1.5" key={spec.key}>
              <span className={META}>{spec.label}</span>
              <input
                className={cn(INPUT, INPUT_IDLE, "h-8 w-20 px-2 font-mono text-control")}
                max={spec.max}
                min={spec.min}
                onChange={(event) => set(spec.key, Number(event.target.value))}
                step={spec.step ?? 1}
                type="number"
                value={String(config[spec.key] ?? "")}
              />
            </label>
          );
        }
        return (
          <label className="flex items-center gap-1.5" key={spec.key}>
            <span className={META}>{spec.label}</span>
            <input
              className={cn(INPUT, INPUT_IDLE, "h-8 w-36 px-2.5 text-control")}
              onChange={(event) => set(spec.key, event.target.value)}
              type="text"
              value={String(config[spec.key] ?? "")}
            />
          </label>
        );
      })}
    </div>
  );
}

/** Hook sugar for the KnobPanel contract: typed accessors over the config. */
export function useKnobs<T extends KnobConfig>(
  initial: T,
): {
  config: T;
  setConfig: (next: KnobConfig) => void;
  bool: (key: keyof T & string) => boolean;
  str: (key: keyof T & string) => string;
  num: (key: keyof T & string) => number;
} {
  const [config, setConfig] = useState<KnobConfig>(initial);
  return {
    config: config as T,
    setConfig,
    bool: (key) => Boolean(config[key]),
    str: (key) => String(config[key] ?? ""),
    num: (key) => Number(config[key] ?? 0),
  };
}

/** The usage snippet: a plain family code block + CopyButton (no shiki on
 *  demo pages — the markdown stack stays off the playground's hot path). */
export function CodeSnippet({ code, lang }: { code: string; lang?: string }) {
  return (
    <div className="overflow-hidden rounded-card border border-line bg-code-bg">
      <div className="flex h-9 items-center justify-between border-b border-line/60 px-3">
        <span className="font-mono text-xs text-ink-3">{lang ?? "tsx"}</span>
        <CopyButton value={code} variant="icon" />
      </div>
      <pre className="m-0 overflow-x-auto bg-transparent p-3 font-mono text-xs leading-relaxed text-code-fg">
        <code>{code}</code>
      </pre>
    </div>
  );
}
