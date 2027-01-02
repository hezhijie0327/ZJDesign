import type { ReactNode } from "react";
import { Meter } from "../../atoms/Meter/Meter.tsx";
import { RingProgress } from "../../atoms/RingProgress/RingProgress.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";

export interface ContextMeterSegment {
  key: string;
  label: string;
  tokens: number;
  tone?: "accent" | "warning" | "neutral" | "ok";
  /** Leading icon in list rows (falls back to a tone dot) */
  icon?: ReactNode;
  /** Small muted note before the mini bar (e.g. "73% input") */
  note?: string;
}

export interface ContextMeterGroup {
  key: string;
  /** Group header title (e.g. "Session" / "Rules & config"); omitted = headerless list */
  title?: string;
  /** Explicit group total on the header right; defaults to the sum of item tokens */
  totalTokens?: number;
  items: readonly ContextMeterSegment[];
}

export interface ContextMeterLabels {
  label?: string;
  usedPercent?: string;
  nearLimit?: string;
}

export interface ContextMeterProps {
  used: number;
  /** Context window or threshold ceiling; <= 0 renders nothing. */
  max: number;
  /** Flat breakdown rows (rendered as a list with mini meters) */
  breakdown?: readonly ContextMeterSegment[];
  /** Grouped breakdown sections (supersedes flat breakdown when non-empty) */
  groups?: readonly ContextMeterGroup[];
  showBreakdown?: boolean;
  /** Quiet rule: hide when used / max is at or below this ratio (0 = never hide on ratio). */
  hideBelowRatio?: number;
  formatTokens?: (n: number) => string;
  /** Extra header metric (e.g. cache hit rate "Cache hit 87.9%") */
  extraNote?: ReactNode;
  /** Extra header action slot on the far right (after extraNote) */
  headerExtra?: ReactNode;
  className?: string;
  labels?: ContextMeterLabels;
}

const TONE_BG: Record<NonNullable<ContextMeterSegment["tone"]>, string> = {
  accent: "bg-accent-strong",
  warning: "bg-warning",
  neutral: "bg-ink-3",
  ok: "bg-ok",
};

const DOT_BG: Record<NonNullable<ContextMeterSegment["tone"]>, string> = {
  accent: "bg-accent-strong",
  warning: "bg-warning",
  neutral: "bg-ink-3",
  ok: "bg-ok",
};

export function defaultFormatContextTokens(n: number): string {
  const formatScaled = (value: number) => String(Math.round(value * 10) / 10);
  const abs = Math.abs(n);
  if (abs >= 1_000_000) return `${formatScaled(n / 1_000_000)}M`;
  if (abs >= 1_000) return `${formatScaled(n / 1_000)}k`;
  return String(Number.isInteger(n) ? n : Math.round(n));
}

function rowPercentLabel(tokens: number, max: number): string {
  const raw = max > 0 ? (tokens / max) * 100 : 0;
  const safe = Math.max(0, raw);
  if (safe > 0 && safe < 10) return `${Math.round(safe * 10) / 10}%`;
  return `${Math.round(safe)}%`;
}

/** Context meter panel: a ring + percentage header over a segmented hairline
 *  strip and grouped detail rows (icon/label + mini Meter + tokens + percent),
 *  reusing the family RingProgress, Meter and i18n label contract. */
export function ContextMeter({
  used,
  max,
  breakdown,
  groups,
  showBreakdown = true,
  hideBelowRatio = 0,
  formatTokens,
  extraNote,
  headerExtra,
  className,
  labels,
}: ContextMeterProps) {
  const t = useZjT();
  const label = labels?.label ?? t("chat.contextLabel");
  if (!(max > 0)) return null;

  const rawRatio = used / max;
  if (hideBelowRatio > 0 && rawRatio <= hideBelowRatio) return null;

  const ratio = Math.min(Math.max(rawRatio, 0), 1);
  const percent = Math.round(ratio * 100);
  const nearLimit = ratio >= 0.9;
  const fmt = formatTokens ?? defaultFormatContextTokens;

  const resolvedGroups: readonly ContextMeterGroup[] =
    groups && groups.length > 0
      ? groups
      : breakdown && breakdown.length > 0
        ? [{ key: "default", items: breakdown }]
        : [];
  const stripItems = resolvedGroups.flatMap((group) => group.items);
  const stripSegments = stripItems.length > 0 ? stripItems : null;

  return (
    <div className={cn("flex min-w-0 flex-col gap-2.5", className)} role="group" aria-label={label}>
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <div className="flex min-w-0 items-center gap-2">
          <RingProgress
            fillClassName={cn(
              "transition-[stroke-dashoffset,stroke] dur-base ease-standard",
              nearLimit ? "stroke-danger" : "stroke-accent-strong",
            )}
            max={max}
            size={24}
            strokeWidth={2.6}
            trackClassName="stroke-surface-2"
            value={used}
          />
          <span
            className={cn(
              "text-base font-semibold tabular-nums transition-colors dur-base ease-standard",
              nearLimit ? "text-danger" : "text-ink",
            )}
          >
            {percent}%
          </span>
          <span className="font-mono text-xs tabular-nums text-ink-3">
            {fmt(used)}/{fmt(max)}
          </span>
        </div>
        {extraNote || nearLimit || headerExtra ? (
          <div className="flex shrink-0 items-center gap-2 text-xs">
            {extraNote ? <span className="text-ink-3">{extraNote}</span> : null}
            {nearLimit ? <span className="text-danger">{labels?.nearLimit ?? t("chat.contextNearLimit")}</span> : null}
            {headerExtra}
          </div>
        ) : null}
      </div>

      <div aria-hidden="true" className="flex h-1 w-full gap-px overflow-hidden rounded-full bg-surface-2">
        {stripSegments ? (
          stripSegments.map((seg) => {
            const width = Math.min(100, Math.max(0, (seg.tokens / max) * 100));
            if (width <= 0) return null;
            return (
              <span
                key={seg.key}
                className={cn(
                  "h-full shrink-0 transition-colors dur-base ease-standard",
                  nearLimit ? "bg-danger" : TONE_BG[seg.tone ?? "neutral"],
                )}
                style={{ width: `${width}%` }}
              />
            );
          })
        ) : (
          <span
            className={cn(
              "h-full w-full origin-left rounded-full transition-transform dur-base ease-standard rtl:origin-right",
              nearLimit ? "bg-danger" : "bg-accent-strong",
            )}
            style={{ transform: `scaleX(${ratio})` }}
          />
        )}
      </div>

      {showBreakdown && resolvedGroups.length > 0 ? (
        <div className="flex min-w-0 flex-col gap-3">
          {resolvedGroups.map((group) => {
            const total = group.totalTokens ?? group.items.reduce((sum, item) => sum + item.tokens, 0);
            const groupMax = Math.max(1, ...group.items.map((item) => item.tokens));
            return (
              <div className="flex min-w-0 flex-col gap-1.5" key={group.key}>
                {group.title !== undefined ? (
                  <div className="flex items-center justify-between px-0.5 text-xs text-ink-3">
                    <span>{group.title}</span>
                    <span className="font-mono tabular-nums">{fmt(total)}</span>
                  </div>
                ) : null}
                <div className="divide-y divide-line/70 overflow-hidden rounded-field border border-line bg-surface-2/60">
                  {group.items.map((item) => (
                    <div className="flex items-center gap-1.5 px-2.5 py-2 text-xs" key={item.key}>
                      {item.icon ? (
                        <span className="grid size-4 shrink-0 place-items-center text-ink-2">{item.icon}</span>
                      ) : (
                        <span
                          aria-hidden="true"
                          className={cn("size-1.5 shrink-0 rounded-full", DOT_BG[item.tone ?? "neutral"])}
                        />
                      )}
                      <span className="min-w-0 flex-1 truncate text-ink">{item.label}</span>
                      {item.note ? <span className="shrink-0 text-micro text-ink-3">{item.note}</span> : null}
                      <Meter
                        ariaLabel={item.label}
                        fillClassName={TONE_BG[item.tone ?? "neutral"]}
                        max={groupMax}
                        trackClassName="h-1 w-14 shrink-0 bg-line/60"
                        value={item.tokens}
                      />
                      <span className="w-11 shrink-0 text-right font-mono tabular-nums text-ink-2">
                        {fmt(item.tokens)}
                      </span>
                      <span className="w-9 shrink-0 text-right font-mono tabular-nums text-ink-3">
                        {rowPercentLabel(item.tokens, max)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
