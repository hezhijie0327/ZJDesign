import { ChevronLeft, ChevronRight } from "lucide-react";
import { useId, useMemo, useRef, useState } from "react";

import { cn } from "../../styles/index.ts";
import { Popover } from "../Popover/index.ts";

export interface DatePickerProps {
  value?: string;
  defaultValue?: string;
  /** Emits the ISO `YYYY-MM-DD` of the picked day */
  onValueChange?: (value: string) => void;
  /** Lower bound (inclusive, ISO) */
  min?: string;
  /** Upper bound (inclusive, ISO) */
  max?: string;
  disabled?: boolean;
  className?: string;
  label: string;
}

const WEEKDAYS = ["M", "T", "W", "T", "F", "S", "S"];

const iso = (d: Date): string =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/** Paper date picker: a month-grid popover over the trigger field. Monday
 *  first (the family calendar convention); out-month days render muted;
 *  today carries a hollow ring, the picked day the gold fill. */
export function DatePicker({
  value,
  defaultValue,
  onValueChange,
  min,
  max,
  disabled,
  className,
  label,
}: DatePickerProps) {
  const [inner, setInner] = useState(defaultValue ?? "");
  const [open, setOpen] = useState(false);
  const [view, setView] = useState(() => {
    const base = (value ?? defaultValue) ? new Date(`${value ?? defaultValue}T12:00:00`) : new Date();
    return { y: base.getFullYear(), m: base.getMonth() };
  });
  const ref = useRef<HTMLButtonElement>(null);
  const id = useId();
  const current = value ?? inner;
  const today = iso(new Date());

  const grid = useMemo(() => {
    const first = new Date(view.y, view.m, 1);
    const offset = (first.getDay() + 6) % 7; // Monday-first
    const cells: (Date | null)[] = Array.from({ length: offset }, () => null);
    const last = new Date(view.y, view.m + 1, 0).getDate();
    for (let d = 1; d <= last; d++) cells.push(new Date(view.y, view.m, d));
    while (cells.length % 7 !== 0) cells.push(null);
    return cells;
  }, [view]);

  const outOfRange = (d: Date) => (min && iso(d) < min) || (max && iso(d) > max);

  return (
    <span className={cn("relative inline-flex w-full", className)}>
      <button
        aria-expanded={open}
        aria-haspopup="dialog"
        className={cn(
          "inline-flex h-10 w-full items-center justify-between gap-2 rounded-lg border bg-surface px-3 font-mono text-sm transition-colors",
          current ? "text-ink" : "text-ink-3",
          disabled && "pointer-events-none opacity-40",
        )}
        id={id}
        onClick={() => setOpen((v) => !v)}
        ref={ref}
        type="button"
      >
        {current || label}
      </button>
      <Popover align="start" anchorRef={ref} className="w-72 p-3" onClose={() => setOpen(false)} open={open}>
        <div aria-label={label} role="dialog">
          <div className="mb-2 flex items-center justify-between">
            <button
              aria-label="prev month"
              className="grid size-7 place-items-center rounded-md text-ink-2 transition-colors hover:bg-surface-2 hover:text-ink"
              onClick={() => setView((v) => (v.m === 0 ? { y: v.y - 1, m: 11 } : { ...v, m: v.m - 1 }))}
              type="button"
            >
              <ChevronLeft className="size-4" />
            </button>
            <span className="font-mono text-sm text-ink">
              {view.y}-{String(view.m + 1).padStart(2, "0")}
            </span>
            <button
              aria-label="next month"
              className="grid size-7 place-items-center rounded-md text-ink-2 transition-colors hover:bg-surface-2 hover:text-ink"
              onClick={() => setView((v) => (v.m === 11 ? { y: v.y + 1, m: 0 } : { ...v, m: v.m + 1 }))}
              type="button"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
          <div className="grid grid-cols-7 gap-y-0.5 text-center">
            {WEEKDAYS.map((w, i) => (
              <span className={cn("font-mono text-[11px] text-ink-3", i > 4 && "text-warning/80")} key={`${w}${i}`}>
                {w}
              </span>
            ))}
            {grid.map((d, i) =>
              d ? (
                <button
                  className={cn(
                    "mx-auto grid size-8 place-items-center rounded-full text-[13px] transition-colors",
                    iso(d) === current
                      ? "bg-accent-strong font-medium text-accent-contrast"
                      : iso(d) === today
                        ? "text-accent ring-1 ring-accent/40"
                        : "text-ink hover:bg-surface-2",
                    outOfRange(d) && "pointer-events-none opacity-30",
                  )}
                  key={iso(d)}
                  onClick={() => {
                    if (value === undefined) setInner(iso(d));
                    onValueChange?.(iso(d));
                    setOpen(false);
                  }}
                  type="button"
                >
                  {d.getDate()}
                </button>
              ) : (
                <span key={`pad-${i}`} />
              ),
            )}
          </div>
        </div>
      </Popover>
    </span>
  );
}
