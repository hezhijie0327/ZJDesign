import { ChevronLeft, ChevronRight } from "lucide-react";
import { Fragment, useId, useMemo, useRef, useState } from "react";

import { cn } from "../../styles/index.ts";
import { Popover } from "../Popover/index.ts";

export interface DateRange {
  from: string;
  to: string;
}

export interface DatePickerProps {
  /** Single-day mode: the picked ISO day */
  value?: string;
  defaultValue?: string;
  /** Emits the ISO `YYYY-MM-DD` of the picked day (single-day mode) */
  onValueChange?: (value: string) => void;
  /** Range mode: the first click seats `from`, the second `to` (ordered);
   *  the span paints the accent-soft sweep with gold circle endpoints; the
   *  next click restarts. Half-open states report too (`to: ""`). */
  range?: boolean;
  /** Range mode value */
  rangeValue?: DateRange;
  onRangeChange?: (range: DateRange) => void;
  /** Lower bound (inclusive, ISO) */
  min?: string;
  /** Upper bound (inclusive, ISO) */
  max?: string;
  /** Show the ISO week-number gutter (W## column, quiet mono digits) */
  weekNumbers?: boolean;
  /** Clicking a week number selects that whole week (the displayed
   *  Sun–Sat row): range mode fills from+to directly; single-day mode
   *  lands on the row's Sunday and the caller receives the full range
   *  (the range-picker building block). */
  onWeekSelect?: (range: DateRange & { sunday: string }) => void;
  disabled?: boolean;
  className?: string;
  label: string;
}

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];

const iso = (d: Date): string =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/** ISO-8601 week number (Monday first; week 1 holds the first Thursday). */
const isoWeek = (d: Date): number => {
  const target = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  target.setDate(target.getDate() + 4 - ((target.getDay() + 6) % 7));
  const yearStart = new Date(target.getFullYear(), 0, 1);
  return Math.ceil(((target.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
};

/** Paper date picker: a month-grid popover over the trigger field. Sunday
 *  first; weekend columns carry the warm tint; today a hollow ring; the
 *  leading/trailing cross-month days render muted but stay clickable
 *  (ranges span months). Single-day mode: the picked day wears the gold
 *  circle. Range mode: first click seats `from`, second `to`, the span
 *  paints the accent-soft sweep with gold circle endpoints. With
 *  `weekNumbers` a quiet W## gutter rides the left — clicking one selects
 *  that whole row (Sun–Sat), and the selected week's number highlights. */
export function DatePicker({
  value,
  defaultValue,
  onValueChange,
  range,
  rangeValue,
  onRangeChange,
  min,
  max,
  weekNumbers,
  onWeekSelect,
  disabled,
  className,
  label,
}: DatePickerProps) {
  const t = useZjT();
  const [innerDay, setInnerDay] = useState(defaultValue ?? "");
  const [innerRange, setInnerRange] = useState<DateRange>({ from: "", to: "" });
  const [open, setOpen] = useState(false);
  const [view, setView] = useState(() => {
    const base = (value ?? defaultValue) ? new Date(`${value ?? defaultValue}T12:00:00`) : new Date();
    return { y: base.getFullYear(), m: base.getMonth() };
  });
  const ref = useRef<HTMLButtonElement>(null);
  const id = useId();
  const current = value ?? innerDay;
  const today = iso(new Date());

  const selected = range ? (rangeValue ?? innerRange) : null;
  const selFrom = selected?.from ?? "";
  const selTo = selected?.to ?? "";

  /** The full Sun..Sat grid INCLUDING the cross-month head/tail days. */
  const grid = useMemo(() => {
    const first = new Date(view.y, view.m, 1);
    const offset = first.getDay(); // Sunday-first
    const cells: Date[] = [];
    for (let k = offset; k > 0; k--) {
      const d = new Date(first);
      d.setDate(d.getDate() - k);
      cells.push(d);
    }
    const last = new Date(view.y, view.m + 1, 0).getDate();
    for (let day = 1; day <= last; day++) cells.push(new Date(view.y, view.m, day));
    const tail = (7 - (cells.length % 7)) % 7;
    for (let k = 1; k <= tail; k++) {
      const d = new Date(view.y, view.m + 1, k);
      cells.push(d);
    }
    return cells;
  }, [view]);

  const outOfRange = (d: Date) => (min && iso(d) < min) || (max && iso(d) > max);

  const pickDay = (day: string) => {
    if (!range) {
      if (value === undefined) setInnerDay(day);
      onValueChange?.(day);
      setOpen(false);
      return;
    }
    let next: DateRange;
    if (!selFrom || (selFrom && selTo)) {
      next = { from: day, to: "" };
    } else {
      next = day >= selFrom ? { from: selFrom, to: day } : { from: day, to: selFrom };
    }
    if (rangeValue === undefined) setInnerRange(next);
    // the half-open state ALSO reports ({from, to: ""}) so the host's
    // trigger shows `from → …` while the second click is pending
    onRangeChange?.(next);
    if (next.to) setOpen(false);
  };

  /** The week row (Sunday..Saturday) holding the current selection. */
  const weekHoldsSelection = (sunday: Date, saturday: Date): boolean => {
    const anchor = range ? selFrom || selTo : current;
    if (!anchor) return false;
    return anchor >= iso(sunday) && anchor <= iso(saturday);
  };

  const triggerText = range
    ? selFrom && selTo
      ? `${selFrom} → ${selTo}`
      : selFrom
        ? `${selFrom} → …`
        : label
    : current || label;

  const dayCell = (d: Date) => {
    const day = iso(d);
    const outside = d.getMonth() !== view.m;
    const isEndpoint = (range && (day === selFrom || (selTo && day === selTo))) || (!range && day === current);
    const inSpan = range && selFrom && selTo ? day > selFrom && day < selTo : false;
    return (
      <button
        className={cn(
          "mx-auto grid size-8 place-items-center rounded-full text-[13px] transition-colors",
          isEndpoint
            ? "bg-accent-strong font-medium text-accent-contrast"
            : inSpan
              ? "bg-accent-soft text-accent"
              : iso(d) === today && !outside
                ? "text-accent ring-1 ring-accent/40"
                : outside
                  ? "text-ink-3/45 hover:text-ink-2"
                  : "text-ink hover:bg-surface-2",
          outOfRange(d) && "pointer-events-none opacity-30",
        )}
        key={day}
        onClick={() => pickDay(day)}
        type="button"
      >
        {d.getDate()}
      </button>
    );
  };

  /** The W gutter cell for a row (its own column — never replaces a date
   *  slot): quiet mono digits, no box. */
  const weekCell = (rowDays: Date[], fallback: Date, keyBase: string) => {
    const sunday: Date = rowDays[0] ?? fallback;
    const saturday: Date = rowDays[rowDays.length - 1] ?? fallback;
    return (
      <button
        aria-label={`week ${isoWeek(sunday)}`}
        className={cn(
          "mx-auto grid h-8 w-7 place-items-center font-mono text-[10px] transition-colors",
          weekHoldsSelection(sunday, saturday) ? "text-accent" : "text-ink-3/45 hover:text-accent",
        )}
        key={`w-${keyBase}`}
        onClick={() => {
          const full = { from: iso(sunday), to: iso(saturday), sunday: iso(sunday) };
          if (range) {
            const next = { from: full.from, to: full.to };
            if (rangeValue === undefined) setInnerRange(next);
            onRangeChange?.(next);
            setOpen(false);
          } else {
            if (value === undefined) setInnerDay(full.sunday);
            onValueChange?.(full.sunday);
            onWeekSelect?.(full);
            setOpen(false);
          }
        }}
        title={`W${isoWeek(sunday)}`}
        type="button"
      >
        {isoWeek(sunday)}
      </button>
    );
  };

  return (
    <span className={cn("relative inline-flex w-full", className)}>
      <button
        aria-expanded={open}
        aria-haspopup="dialog"
        className={cn(
          "inline-flex h-10 w-full items-center justify-between gap-2 rounded-lg border bg-surface px-3 font-mono text-sm transition-colors",
          (range ? selFrom : current) ? "text-ink" : "text-ink-3",
          disabled && "pointer-events-none opacity-40",
        )}
        id={id}
        onClick={() => setOpen((v) => !v)}
        ref={ref}
        type="button"
      >
        {triggerText}
      </button>
      <Popover align="start" anchorRef={ref} className="w-72 p-3" onClose={() => setOpen(false)} open={open}>
        <div aria-label={label} role="dialog">
          <div className="mb-2 flex items-center justify-between">
            <button
              aria-label={t("datepicker.prevMonth")}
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
              aria-label={t("datepicker.nextMonth")}
              className="grid size-7 place-items-center rounded-md text-ink-2 transition-colors hover:bg-surface-2 hover:text-ink"
              onClick={() => setView((v) => (v.m === 11 ? { y: v.y + 1, m: 0 } : { ...v, m: v.m + 1 }))}
              type="button"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
          <div className={cn("grid gap-y-0.5 text-center", weekNumbers ? "grid-cols-8" : "grid-cols-7")}>
            {weekNumbers ? (
              <span
                className="mx-auto grid h-6 w-7 place-items-center font-mono text-[10px] text-ink-3/45"
                title={t("datepicker.isoWeek")}
              >
                W
              </span>
            ) : null}
            {WEEKDAYS.map((w, i) => (
              <span
                className={cn("font-mono text-[11px] text-ink-3", (i === 0 || i === 6) && "text-warning/80")}
                key={`${w}${i}`}
              >
                {w}
              </span>
            ))}
            {grid.map((d, i) => {
              const isRowStart = i % 7 === 0;
              if (weekNumbers && isRowStart) {
                const rowDays: Date[] = [];
                for (let k = 0; k < 7; k++) {
                  const cell = grid[i + k];
                  if (cell) rowDays.push(cell);
                }
                const week = weekCell(rowDays, d, d ? iso(d) : `pad-${i}`);
                return (
                  <Fragment key={`wrow-${d ? iso(d) : `pad-${i}`}`}>
                    {week}
                    {dayCell(d)}
                  </Fragment>
                );
              }
              return dayCell(d);
            })}
          </div>
        </div>
      </Popover>
    </span>
  );
}

import { useZjT } from "../../i18n/index.ts";
