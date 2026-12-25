import { Bug, Check, ChevronDown, CircleAlert, Hourglass, LoaderCircle, Minus } from "lucide-react";
import type { ReactNode } from "react";
import { Collapse } from "../../elements/Collapse/index.ts";
import { useMotionAllowed } from "../../hooks/motion.ts";
import { useZjT } from "../../i18n/index.ts";
import { formatMs } from "../../lib/format.ts";
import { cn } from "../../styles/index.ts";

export type CallRowStatus = "pending" | "ok" | "approval" | "interrupted" | "duplicate" | "error";

export interface CallRowLabels {
  /** The bug chip's label ("Debug call") */
  debug?: string;
  /** The settled-state tails (the metric slot's shared suffix) */
  interrupted?: string;
  duplicate?: string;
  approval?: string;
  failed?: string;
}

/** The row-leading status mark: the pending spinner, the settled check,
 *  the interrupted/duplicate minus, the held-for-approval hourglass (the
 *  paid gate's parked state is a row the user must ACT on — it does not
 *  read as a skipped row), the error alert. */
export function CallStatusIcon({ status }: { status: CallRowStatus }) {
  return status === "pending" ? (
    <LoaderCircle aria-hidden="true" className="size-3 shrink-0 animate-spin" />
  ) : status === "ok" ? (
    <Check aria-hidden="true" className="size-3 shrink-0 text-ok" />
  ) : status === "approval" ? (
    <Hourglass aria-hidden="true" className="size-3 shrink-0" />
  ) : status === "interrupted" || status === "duplicate" ? (
    <Minus aria-hidden="true" className="size-3 shrink-0" />
  ) : (
    <CircleAlert aria-hidden="true" className="size-3 shrink-0 text-danger" />
  );
}

export interface CallRowProps {
  status: CallRowStatus;
  /** The tool's own glyph */
  icon: ReactNode;
  /** The row label (the tool's human summary) */
  label: ReactNode;
  /** The result metric ("3 hits", "128×212") — right-aligned with the
   *  timing in one mono token */
  metric?: string;
  /** The call's wall time (rendered through formatMs) */
  ms?: number;
  /** The rendered result body — folded behind the chevron with the
   *  family 0fr → 1fr animation */
  open?: boolean;
  onToggle?: () => void;
  children?: ReactNode;
  /** Reveal the BUG chip (the model's raw args / receipt panes live in
   *  `debugContent`) */
  debuggable?: boolean;
  debugOpen?: boolean;
  onToggleDebug?: () => void;
  /** Panes shown beside the body while the debug chip is pressed */
  debugContent?: ReactNode;
  /** Localized labels (defaults from the built-in run.* catalog) */
  labels?: CallRowLabels;
  className?: string;
}

/** The shared tool-call row skeleton: status mark + tool icon, label and
 *  metric behind the fold toggle (aria-expanded + the rotating chevron),
 *  and — beside the toggle, NOT nested in it — the BUG chip that reveals
 *  the debug panes. The chevron shows the RENDERED result; the bug shows
 *  how it was made. Every per-tool row composes from this so rows can only
 *  drift in their own icon/label/metric/body, never in the row language. */
export function CallRow({
  status,
  icon,
  label,
  metric,
  ms,
  open = false,
  onToggle,
  children,
  debuggable = false,
  debugOpen = false,
  onToggleDebug,
  debugContent,
  labels,
  className,
}: CallRowProps) {
  const t = useZjT();
  const motionAllowed = useMotionAllowed();
  const L = {
    debug: labels?.debug ?? t("run.debug"),
    interrupted: labels?.interrupted ?? t("run.settled.interrupted"),
    duplicate: labels?.duplicate ?? t("run.settled.duplicate"),
    approval: labels?.approval ?? t("run.settled.approval"),
    failed: labels?.failed ?? t("run.settled.failed"),
  };
  const settledText =
    status === "interrupted"
      ? L.interrupted
      : status === "duplicate"
        ? L.duplicate
        : status === "approval"
          ? L.approval
          : status === "error"
            ? L.failed
            : undefined;
  const rowMetric = metric ?? settledText;
  const expandable = Boolean(children) && Boolean(onToggle);
  return (
    <div className={className}>
      <div
        className={cn(
          "flex min-h-6 w-full animate-fade-in items-center gap-1 px-1 text-xs",
          status === "error" ? "text-danger" : "text-ink-3",
        )}
      >
        <button
          aria-expanded={expandable ? open : undefined}
          className={cn("flex min-w-0 flex-1 items-center gap-1.5", expandable && "transition-colors hover:text-ink")}
          onClick={() => {
            if (expandable) {
              onToggle?.();
            }
          }}
          type="button"
        >
          <CallStatusIcon status={status} />
          {icon}
          {/* The label owns the flexible middle; the metric + timing cluster
              sits flush RIGHT before the chevron (the family right-edge
              contract). The timing cell has a fixed min-width and right-aligned
              tabular numerals so durations — and the metrics beside them —
              line up in straight columns across sibling rows. */}
          <span className="min-w-0 flex-1 truncate text-start" dir="auto">
            {status === "pending" && motionAllowed ? <span className="zjs-shimmer-text">{label}</span> : label}
          </span>
          <span className="ms-2 flex shrink-0 items-center gap-1.5 font-mono text-xs tabular-nums">
            {rowMetric ? <span className={status === "error" ? "text-danger" : "text-ink-2"}>{rowMetric}</span> : null}
            {ms !== undefined ? (
              <>
                {rowMetric ? (
                  <span aria-hidden="true" className="opacity-40">
                    ·
                  </span>
                ) : null}
                <span className={cn("min-w-[3.75rem] text-end", status === "error" ? "text-danger" : "text-ink-3")}>
                  {formatMs(ms)}
                </span>
              </>
            ) : null}
          </span>
          {expandable ? (
            <ChevronDown
              aria-hidden="true"
              className={cn("size-3 shrink-0 transition-transform dur-base", open ? "rotate-180" : "")}
            />
          ) : (
            // the empty chevron slot keeps the outside debug chip on one
            // aligned right column across expandable and plain rows alike
            <span aria-hidden="true" className="size-3 shrink-0" />
          )}
        </button>
        {debuggable ? (
          <button
            aria-label={L.debug}
            aria-pressed={debugOpen}
            className={cn(
              "grid size-6 shrink-0 place-items-center rounded-md transition-colors hover:bg-surface-2/50 hover:text-ink",
              status === "error" ? "text-danger" : debugOpen ? "text-accent" : "",
            )}
            onClick={onToggleDebug}
            title={L.debug}
            type="button"
          >
            <Bug aria-hidden="true" className="size-3" />
          </button>
        ) : null}
      </div>
      {/* the bug panes sit BESIDE the fold, not inside it — the debug view
          must survive the result body being folded away. The mt-1 rides the
          open state: a folded 0fr grid row must not leave a margin seam. */}
      {debuggable && debugContent ? (
        <Collapse className={debugOpen ? "mt-1" : ""} open={debugOpen}>
          {debugContent}
        </Collapse>
      ) : null}
      {expandable ? (
        <Collapse className={open ? "mt-1" : ""} open={open}>
          {children}
        </Collapse>
      ) : null}
    </div>
  );
}

/** The model's raw tool-call arguments pane (the debug chip's first pane). */
