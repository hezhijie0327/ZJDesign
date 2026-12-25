import { useRef, useState } from "react";

import { RingProgress } from "../../atoms/RingProgress/index.ts";
import { Popover } from "../../elements/Popover/index.ts";
import { Tooltip } from "../../elements/Tooltip/index.ts";
import { useZjT } from "../../i18n/index.ts";
import { cn } from "../../styles/index.ts";
import { ContextMeter, type ContextMeterProps, defaultFormatContextTokens } from "./ContextMeter.tsx";

export interface ContextMeterButtonProps {
  meter: ContextMeterProps;
  /** Trigger text mode: "percent" shows pct beside the ring (default), "ring" shows only the ring */
  display?: "percent" | "ring";
  className?: string;
  popoverClassName?: string;
}

/** Compact composer status trigger: a quiet ring gauge (+ optional pct) with
 *  a glass tooltip, opening the list-style ContextMeter in an upward Popover. */
export function ContextMeterButton({
  meter,
  display = "percent",
  className,
  popoverClassName,
}: ContextMeterButtonProps) {
  const t = useZjT();
  const [open, setOpen] = useState(false);
  const anchorRef = useRef<HTMLButtonElement | null>(null);
  const max = meter.max > 0 ? meter.max : 1;
  const ratio = Math.min(1, Math.max(0, meter.used / max));
  const pct = Math.round(ratio * 100);
  const nearLimit = ratio >= 0.9;
  const label = meter.labels?.label ?? t("chat.contextLabel");
  const fmt = meter.formatTokens ?? defaultFormatContextTokens;

  if (!(meter.max > 0)) return null;

  return (
    <>
      <Tooltip content={`${label} · ${fmt(meter.used)}/${fmt(meter.max)} (${pct}%)`}>
        <button
          ref={anchorRef}
          aria-expanded={open}
          aria-haspopup="dialog"
          aria-label={`${label} ${pct}%`}
          className={cn(
            "inline-flex h-8 items-center gap-1 rounded-full px-1.5 text-ink-2 transition-colors dur-base hover:bg-surface-2 hover:text-ink",
            nearLimit && "text-danger hover:text-danger",
            className,
          )}
          type="button"
          onClick={() => setOpen((prev) => !prev)}
        >
          <RingProgress
            fillClassName={nearLimit ? "stroke-danger" : "stroke-accent-strong"}
            max={max}
            size={16}
            strokeWidth={3}
            trackClassName="stroke-line"
            value={meter.used}
          />
          {display === "percent" ? <span className="font-mono text-xs tabular-nums">{pct}%</span> : null}
        </button>
      </Tooltip>
      <Popover
        align="end"
        anchorRef={anchorRef}
        className={cn("max-h-[min(72vh,30rem)] w-84 max-w-[calc(100vw-2rem)] p-3", popoverClassName)}
        onClose={() => setOpen(false)}
        open={open}
        side="top"
      >
        <ContextMeter {...meter} showBreakdown={meter.showBreakdown ?? true} />
      </Popover>
    </>
  );
}
