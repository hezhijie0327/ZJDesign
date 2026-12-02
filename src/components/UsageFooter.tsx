import type { ReactNode } from "react";

import { cn, SCROLLBAR_NONE } from "../styles/index.ts";

/** Compact token count ("12", "18.4k", "1.2M") — the usage stats' display
 *  tier; mono tabular figures ride the row's class. */
export function formatTokens(count: number): string {
  const round1 = (value: number): string => {
    const rounded = Math.round(value * 10) / 10;
    return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
  };
  if (count >= 1_000_000) {
    return `${round1(count / 1_000_000)}M`;
  }
  if (count >= 1000) {
    return `${round1(count / 1000)}k`;
  }
  return String(count);
}

/** One icon+tooltip+figure cluster of the row. */
export interface UsageSegment {
  icon: ReactNode;
  /** The localized tooltip (the label lives there — numbers only inline) */
  title: string;
  /** The pre-formatted figure (formatTokens) */
  value: string;
}

/** The run's visible outcome badge — every finish state gets one (truncation
 *  and friends are warnings the user must see, never silently swallowed). */
export interface UsageOutcome {
  tone: "ok" | "warn" | "danger" | "neutral";
  text: string;
  /** The host's glyph (check / triangle / block — lucide marks) */
  icon?: ReactNode;
}

export interface UsageFooterProps {
  /** The model the API response reported (the left chip); the host names
   *  the glyph (lucide brand/brain marks) — a built-in neuron falls back */
  model?: { name: string; title?: string; icon?: ReactNode } | null;
  /** The token / spend clusters next to the chip */
  segments?: UsageSegment[];
  /** A guard-caused early end (the short label inline, the full sentence on
   *  hover — a guard note must not stretch the meta row) */
  halt?: { label: string; detail?: string; icon?: ReactNode } | null;
  outcome?: UsageOutcome | null;
  className?: string;
}

/** The run's quiet meta line at the END of an answer (lobehub's message
 *  footer, family-wide — AI answers, agent runs, studio job sheets): the
 *  model chip on the left, the token cluster next to it, the transport
 *  outcome on the right. One line that SWIPES horizontally on narrow
 *  screens (overflow-x + hidden scrollbar + shrink-0 children) — wrapping
 *  a token cluster reads as broken layout. Strings arrive localized from
 *  the host; `.zjs-print-hide` keeps the row off the paper. */
export function UsageFooter({ model, segments, halt, outcome, className }: UsageFooterProps) {
  const outcomeCls =
    outcome?.tone === "ok"
      ? "text-ok"
      : outcome?.tone === "warn"
        ? "text-accent"
        : outcome?.tone === "danger"
          ? "text-danger"
          : "";
  return (
    <div
      className={cn(
        "zjs-print-hide flex items-center gap-x-3 overflow-x-auto whitespace-nowrap text-xs text-ink-3",
        SCROLLBAR_NONE,
        "[&>*]:shrink-0",
        className,
      )}
    >
      {model?.name ? (
        <span className="inline-flex min-h-6 items-center gap-1.5 rounded-full bg-surface-2 px-2.5" title={model.title}>
          {model.icon ?? (
            <svg
              aria-hidden="true"
              className="size-3 shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
            >
              <path
                d="M12 4a4 4 0 0 0-4 4v1a3 3 0 0 0-2 5.4V16a4 4 0 0 0 4 4h4a4 4 0 0 0 4-4v-1.6A3 3 0 0 0 16 9V8a4 4 0 0 0-4-4Z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
          <span className="truncate">{model.name}</span>
        </span>
      ) : null}
      {segments?.length ? (
        <span className="inline-flex items-center gap-x-3 tabular-nums">
          {segments.map(({ icon, title, value }) => (
            <span className="inline-flex min-h-6 items-center gap-1" key={title} title={title}>
              {icon}
              {value}
            </span>
          ))}
        </span>
      ) : null}
      {halt ? (
        <span
          className="inline-flex min-h-6 items-center gap-1 text-accent"
          title={halt.label === halt.detail ? undefined : halt.detail}
        >
          {halt.icon ?? (
            <svg
              aria-hidden="true"
              className="size-3 shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
            >
              <path d="M5 21V4m0 0h11l-2 4 2 4H5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
          <span>{halt.label}</span>
        </span>
      ) : null}
      {outcome ? (
        // ms-auto from sm up only: at 390px the pushed-right badge sat past
        // the viewport (the swipe row hid the outcome — the one segment the
        // user is there for); in the flow it is visible, the right alignment
        // stays a wide-screen nicety (audit round 2026-11)
        <span className={`inline-flex min-h-6 items-center gap-1 sm:ms-auto ${outcomeCls}`} title={outcome.text}>
          {outcome.icon}
          {outcome.text}
        </span>
      ) : null}
    </div>
  );
}
