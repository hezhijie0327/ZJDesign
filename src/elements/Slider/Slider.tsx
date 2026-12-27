import type { ChangeEvent, CSSProperties, InputHTMLAttributes, Ref } from "react";

import { cn } from "../../styles/cn.ts";
import { META } from "../../styles/fragments.ts";

export interface SliderProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "min" | "max" | "onChange" | "size"> {
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
  label: string;
  /** Optional right-side mono readout (e.g. `80%`) */
  display?: string;
  /** Non-interactive disabled state (row dims to 70% so thumb/track stay legible) */
  disabled?: boolean;
  /** Committed at the END of a drag (pointer up) / keyboard step — the
   *  heavy-render contract (a 3D canvas or a filter chain re-runs once,
   *  not per pixel). Absent = live changes only. */
  onCommit?: () => void;
  className?: string;
  /** Ref to the native `input[type="range"]` */
  ref?: Ref<HTMLInputElement>;
}

/** Native range wearing the family skin (.zj-range from base.css: 4px gold
 *  progress track driven by `--range-progress`, 20px surface thumb with token
 *  `shadow-keycap` lip/contact depth and hover/focus ring on border/shadow tracks
 *  only — never on thumb position, so 1:1 native drag and `--range-progress`
 *  never lag) + optional right-side mono tabular readout. Forwards
 *  `id`/`name`/`form` and standard native input attributes. */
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
  ref,
  ...rest
}: SliderProps) {
  const handle = (event: ChangeEvent<HTMLInputElement>) => onChange(Number(event.target.value));
  const pct = max > min ? Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100)) : 0;
  return (
    <div className={cn("flex min-w-0 flex-1 items-center gap-3", disabled && "opacity-70", className)}>
      <input
        {...rest}
        aria-label={label}
        className="zj-range min-w-0 flex-1"
        disabled={disabled}
        max={max}
        min={min}
        onKeyUp={onCommit}
        onPointerUp={onCommit}
        ref={ref}
        step={step}
        style={{ "--range-progress": `${pct}%` } as CSSProperties}
        title={label}
        type="range"
        value={value}
        onChange={handle}
      />
      {display !== undefined && (
        <span className={cn(META, "min-w-10 shrink-0 text-end font-mono tabular-nums")}>{display}</span>
      )}
    </div>
  );
}
