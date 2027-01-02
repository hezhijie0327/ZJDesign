import { Bug, ChevronDown } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "../../atoms/Button/Button.tsx";
import { IconButton } from "../../atoms/IconButton/IconButton.tsx";
import { Collapse } from "../../elements/Collapse/Collapse.tsx";
import { useMotionAllowed } from "../../hooks/motion.ts";
import { useShimmerRef } from "../../hooks/useStreamEffects.ts";
import { useZjT } from "../../i18n/context.tsx";
import { formatMs } from "../../lib/format.ts";
import { cn } from "../../styles/cn.ts";
import { SHIMMER_TEXT } from "../../styles/fragments.ts";
import { CallStatusIcon } from "./CallStatusIcon.tsx";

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
 *  metric behind the fold toggle (`Button variant="bare"` + aria-expanded
 *  when expandable, plain `<div>` when non-expandable — never a dead
 *  `<button>`), and — beside the toggle, NOT nested in it — an `IconButton`
 *  bug chip that reveals the debug panes. */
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
  const shimmerRef = useShimmerRef(status === "pending" && motionAllowed);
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
  const rowInner = (
    <>
      <CallStatusIcon status={status} />
      {icon}
      {/* The label owns the flexible middle; the metric + timing cluster
          sits flush RIGHT before the chevron (the family right-edge
          contract). */}
      <span className="min-w-0 flex-1 truncate text-start" dir="auto">
        {status === "pending" && motionAllowed ? (
          <span ref={shimmerRef} className={SHIMMER_TEXT}>
            {label}
          </span>
        ) : (
          label
        )}
      </span>
      <span className="ms-2 flex max-w-[55%] min-w-0 shrink items-center gap-1.5 font-mono text-xs tabular-nums">
        {rowMetric ? (
          <span
            className={cn("min-w-0 truncate", status === "error" ? "text-danger" : "text-ink-2")}
            title={typeof rowMetric === "string" ? rowMetric : undefined}
          >
            {rowMetric}
          </span>
        ) : null}
        {ms !== undefined ? (
          <>
            {rowMetric ? (
              <span aria-hidden="true" className="shrink-0 opacity-40">
                ·
              </span>
            ) : null}
            <span
              className={cn("shrink-0 whitespace-nowrap text-end", status === "error" ? "text-danger" : "text-ink-3")}
            >
              {formatMs(ms)}
            </span>
          </>
        ) : null}
      </span>
      {expandable ? (
        <span className="-my-1 ms-1 grid size-6 shrink-0 place-items-center text-ink-3">
          <ChevronDown
            aria-hidden="true"
            className={cn("size-3.5 transition-transform dur-base", open && "rotate-180")}
          />
        </span>
      ) : (
        <span aria-hidden="true" className="-my-1 ms-1 block size-6 shrink-0" />
      )}
    </>
  );

  return (
    <div className={cn("min-w-0 max-w-full", className)}>
      <div
        className={cn(
          "flex min-h-6 w-full animate-fade-in items-center gap-1.5 px-1 text-xs",
          status === "error" ? "text-danger" : "text-ink-3",
        )}
      >
        {expandable ? (
          <Button
            aria-expanded={open}
            className="flex min-w-0 flex-1 items-center gap-1.5 text-control text-start transition-colors dur-fast hover:text-ink"
            onClick={onToggle}
            variant="bare"
          >
            {rowInner}
          </Button>
        ) : (
          <div className="flex min-w-0 flex-1 items-center gap-1.5">{rowInner}</div>
        )}
        {debuggable ? (
          <IconButton
            active={debugOpen}
            className={cn(
              "ms-0.5 size-6 rounded-md text-ink-3 hover:bg-surface-2 hover:text-ink",
              status === "error" && "text-danger hover:text-danger",
            )}
            label={L.debug}
            onClick={onToggleDebug}
            shape="square"
            size="xs"
            variant="bare"
          >
            <Bug aria-hidden="true" className="size-3" />
          </IconButton>
        ) : null}
      </div>
      {/* The bug panes sit BESIDE the fold, not inside it. */}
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
