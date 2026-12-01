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
  className,
}: SliderProps) {
  const handle = (event: ChangeEvent<HTMLInputElement>) => onChange(Number(event.target.value));
  return (
    <div className={cn("flex items-center gap-3", disabled && "opacity-50", className)}>
      <input
        type="range"
        className="zj-range min-w-0 flex-1"
        disabled={disabled}
        value={value}
        min={min}
        max={max}
        step={step}
        aria-label={label}
        title={label}
        onChange={handle}
      />
      {display !== undefined && <span className={cn(META, "w-10 text-right tabular-nums")}>{display}</span>}
    </div>
  );
}
