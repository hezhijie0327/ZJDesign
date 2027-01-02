import { useRef, useState } from "react";

import { Button } from "../../atoms/Button/Button.tsx";
import { RingProgress } from "../../atoms/RingProgress/RingProgress.tsx";
import { Popover } from "../../elements/Popover/Popover.tsx";
import { Tooltip } from "../../elements/Tooltip/Tooltip.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import type { ContextMeterProps } from "../ContextMeter/ContextMeter.tsx";
import { ContextMeter, defaultFormatContextTokens } from "../ContextMeter/ContextMeter.tsx";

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
        <Button
          ref={anchorRef}
          aria-expanded={open}
          aria-haspopup="dialog"
          aria-label={`${label} ${pct}%`}
          className={cn(
            "inline-flex h-8 items-center gap-1 rounded-full px-1.5 text-ink-2 transition-colors dur-base hover:bg-surface-2 hover:text-ink",
            nearLimit && "text-danger hover:text-danger",
            className,
          )}
          onClick={() => setOpen((prev) => !prev)}
          variant="bare"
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
        </Button>
      </Tooltip>
      <Popover
        align="end"
        anchorRef={anchorRef}
        className={cn("w-84 max-w-[calc(100vw-2rem)] p-3", popoverClassName)}
        style={{ maxHeight: "min(72vh, 30rem)" }}
        onClose={() => setOpen(false)}
        open={open}
        role="dialog"
        side="top"
      >
        <ContextMeter {...meter} showBreakdown={meter.showBreakdown ?? true} />
      </Popover>
    </>
  );
}
