import type { ChangeEvent } from "react";

import { cn, META } from "../../styles/index.ts";

export interface SliderProps {
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
  label: string;
  /** Optional right-side mono readout (e.g. `80%`) */
  display?: string;
  /** Non-interactive read-only state (the row stays at 50% ink) */
  disabled?: boolean;
  /** Committed at the END of a drag (pointer up) / keyboard step — the
   *  heavy-render contract (a 3D canvas or a filter chain re-runs once,
   *  not per pixel). Absent = live changes only. */
  onCommit?: () => void;
  className?: string;
}

/** Native range wearing the family skin (.zj-range from base.css: warm line
 *  track, accent-strong thumb) + optional right-side mono readout. */
export function Slider({
  value,
  min,
  max,
  step = 1,
  onChange,
  label,
  display,
  disabled = false,
  onCommit,
  className,
}: SliderProps) {
  const handle = (event: ChangeEvent<HTMLInputElement>) => onChange(Number(event.target.value));
  return (
    <div className={cn("flex items-center gap-3", disabled && "opacity-50", className)}>
      <input
        className="zj-range min-w-0 flex-1"
        disabled={disabled}
        max={max}
        min={min}
        onKeyUp={onCommit}
        onPointerUp={onCommit}
        step={step}
        title={label}
        type="range"
        value={value}
        aria-label={label}
        onChange={handle}
      />
      {display !== undefined && <span className={cn(META, "w-10 text-right tabular-nums")}>{display}</span>}
    </div>
  );
}
