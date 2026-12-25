import { Check, CircleAlert, CircleStop } from "lucide-react";

import { Badge } from "../../atoms/Badge/Badge.tsx";
import { cn } from "../../styles/cn.ts";
import { PingDot } from "./PingDot.tsx";

export type PhaseStripState = "streaming" | "awaiting" | "done" | "stopped" | "error";

export interface PhaseStripProps {
  /** The macro stages in order (a single-stage run passes ONE segment —
   *  rendering a three-segment spine with two dead segments would read as
   *  a search that never searched). */
  segments: readonly { key: string; label: string }[];
  /** The segment the run is currently in (key); omit to hide the strip
   *  entirely (a run with no phase events keeps the timeline below as the
   *  full record). */
  current?: string;
  /** streaming/awaiting = live ping on the current segment; done = every
   *  segment green; stopped/error = reached segments green + the current
   *  segment warned (a halt is not completion — all green would lie). */
  state?: PhaseStripState;
  className?: string;
}

/** The run's macro-stage spine (plan → research → write): ONE strip under
 *  the run title — the task card's own status language at strip scale:
 *  done = check, active = the accent ping, pending = the hollow dot. This
 *  only tells the user where in the run they are; the timeline below
 *  remains the full record. */
export function PhaseStrip({ segments, current, state = "streaming", className }: PhaseStripProps) {
  if (!current || segments.length === 0) {
    return null;
  }
  const done = state === "done";
  const failed = state === "stopped" || state === "error";
  const live = state === "streaming" || state === "awaiting";
  const active = done ? segments.length : segments.findIndex((segment) => segment.key === current);
  return (
    <div className={cn("flex flex-wrap items-center gap-x-2 gap-y-1 px-1 text-xs", className)} role="status">
      {segments.map((segment, index) => {
        const isDone = done || (failed && index < active);
        const isFailedCurrent = failed && index === active;
        const isActive = !done && !failed && index === active;
        return (
          <span className="flex items-center gap-1.5" key={segment.key}>
            {index > 0 ? (
              /* the connector lights up once the segment BEFORE it lands —
                 the run's progress literally flows through the spine */
              <span
                aria-hidden="true"
                className={cn(
                  "h-px w-5 rounded-full transition-colors dur-slow",
                  index <= active && (done || failed || index - 1 < active)
                    ? state === "error" && index === active + 1
                      ? "bg-warning"
                      : "bg-accent-strong"
                    : "bg-line",
                )}
              />
            ) : null}
            {isDone || isFailedCurrent || isActive ? null : <PingDot state="pending" />}
            {isActive ? (
              /* current stage wears one quiet soft-gold pill (-my-0.5 keeps
                 the strip's outer line height identical in every state) */
              <Badge
                className="-my-0.5 min-h-0 gap-1.5 px-2 py-0.5 leading-4 whitespace-nowrap"
                tone="accent"
                variant="soft"
              >
                <PingDot live={live} />
                {segment.label}
              </Badge>
            ) : isDone ? (
              <>
                <Check aria-hidden="true" className="size-3.5 shrink-0 text-ok" />
                <span className="whitespace-nowrap text-ink-2">{segment.label}</span>
              </>
            ) : isFailedCurrent ? (
              <>
                {state === "error" ? (
                  <CircleAlert aria-hidden="true" className="size-3.5 shrink-0 text-warning" />
                ) : (
                  <CircleStop aria-hidden="true" className="size-3.5 shrink-0 text-warning" />
                )}
                <span className="font-medium whitespace-nowrap text-warning">{segment.label}</span>
              </>
            ) : (
              <span className="whitespace-nowrap text-ink-3">{segment.label}</span>
            )}
          </span>
        );
      })}
    </div>
  );
}
