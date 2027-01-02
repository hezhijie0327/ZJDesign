import { Check, CircleAlert, CircleStop } from "lucide-react";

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

const iconLayerClass = (visible: boolean) =>
  cn(
    "absolute inset-0 grid place-items-center transition-[opacity,scale] dur-fast ease-standard",
    visible ? "scale-100 opacity-100" : "scale-75 opacity-0",
  );

/** The run's macro-stage spine (plan → research → write): ONE strip under
 *  the run title — the task card's own status language at strip scale:
 *  done = check, active = the accent ping on a soft accent pill, pending =
 *  the hollow dot. Label boxes keep one fixed geometry in every state while
 *  state glyphs crossfade in place and connector flow fills via scaleX.
 *  This only tells the user where in the run they are; the timeline below
 *  remains the full record. */
export function PhaseStrip({ segments, current, state = "streaming", className }: PhaseStripProps) {
  if (!current || segments.length === 0) {
    return null;
  }
  const done = state === "done";
  const failed = state === "stopped" || state === "error";
  const live = state === "streaming" || state === "awaiting";
  const found = segments.findIndex((segment) => segment.key === current);
  const active = done ? segments.length : Math.max(found, 0);
  return (
    <div className={cn("flex flex-wrap items-center gap-x-2 gap-y-1 px-1 text-xs", className)} role="status">
      {segments.map((segment, index) => {
        const isDone = done || (failed && index < active);
        const isFailedCurrent = failed && index === active;
        const isActive = !done && !failed && index === active;
        const isPending = !isDone && !isFailedCurrent && !isActive;
        const lit = index <= active;
        const toneClass = failed && index === active ? "bg-warning" : "bg-accent-strong";
        return (
          <span className="flex items-center gap-1.5" key={segment.key}>
            {index > 0 ? (
              /* connectors wet up to and into the current stage; the connector
                 entering a halted/warned stage carries the warning tone */
              <span aria-hidden="true" className="h-px w-5 shrink-0 overflow-hidden rounded-full bg-line">
                <span
                  className={cn(
                    "block h-full w-full origin-left rounded-full transition-transform dur-slow ease-enter rtl:origin-right",
                    lit ? "scale-x-100" : "scale-x-0",
                    toneClass,
                  )}
                />
              </span>
            ) : null}
            <span className="relative inline-flex items-center whitespace-nowrap rounded-full px-2 py-0.5 leading-4">
              {/* soft active pill is an absolute paint layer behind content —
                  zero box contribution, so labels never reflow on state flips */}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute inset-0 rounded-full bg-accent-soft transition-opacity dur-base ease-standard",
                  isActive ? "opacity-100" : "opacity-0",
                )}
              />
              <span aria-hidden="true" className="relative me-1.5 grid size-3.5 shrink-0 place-items-center">
                <span className={iconLayerClass(isDone)}>
                  <Check className="size-3.5 shrink-0 text-ok" />
                </span>
                <span className={iconLayerClass(isFailedCurrent)}>
                  {state === "error" ? (
                    <CircleAlert className="size-3.5 shrink-0 text-warning" />
                  ) : (
                    <CircleStop className="size-3.5 shrink-0 text-warning" />
                  )}
                </span>
                <span className={iconLayerClass(isActive)}>
                  <PingDot live={isActive && live} />
                </span>
                <span className={iconLayerClass(isPending)}>
                  <PingDot state="pending" />
                </span>
              </span>
              <span
                className={cn(
                  "relative whitespace-nowrap",
                  isActive
                    ? "font-medium text-accent"
                    : isDone
                      ? "text-ink-2"
                      : isFailedCurrent
                        ? "font-medium text-warning"
                        : "text-ink-3",
                )}
              >
                {segment.label}
              </span>
            </span>
          </span>
        );
      })}
    </div>
  );
}
