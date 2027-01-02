import { ChevronLeft, ChevronRight } from "lucide-react";
import { Fragment, type KeyboardEvent, useId, useMemo, useRef, useState } from "react";

import { Button } from "../../atoms/Button/Button.tsx";
import { IconButton } from "../../atoms/IconButton/IconButton.tsx";
import { useZjLocale, useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { Popover } from "../Popover/Popover.tsx";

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

const iso = (d: Date): string =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/** ISO-8601 week number (Monday first; week 1 holds the first Thursday). */
const isoWeek = (d: Date): number => {
  const target = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  target.setDate(target.getDate() + 4 - ((target.getDay() + 6) % 7));
  const yearStart = new Date(target.getFullYear(), 0, 1);
  return Math.ceil(((target.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
};

/** Paper date picker: a month-grid popover over the `Button variant="field"`
 *  trigger. Sunday first; locale-aware narrow weekday labels via
 *  `Intl.DateTimeFormat` (zero hardcoded English letters); today a hollow ring;
 *  cross-month days use solid `text-ink-3` (no stacked alpha text) and stay
 *  clickable so ranges span months; `min`/`max` out-of-range days carry the
 *  native `disabled` attribute (keyboard Enter can never pick them). Range
 *  mode: first click seats `from`, second `to`; `weekNumbers` adds a W##
 *  gutter that selects the whole Sun–Sat row. */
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
  const { locale } = useZjLocale();
  const [innerDay, setInnerDay] = useState(defaultValue ?? "");
  const [innerRange, setInnerRange] = useState<DateRange>({ from: "", to: "" });
  const [open, setOpen] = useState(false);
  const [view, setView] = useState(() => {
    const base = (value ?? defaultValue) ? new Date(`${value ?? defaultValue}T12:00:00`) : new Date();
    return { y: base.getFullYear(), m: base.getMonth() };
  });
  const ref = useRef<HTMLButtonElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const id = useId();
  const current = value ?? innerDay;
  const today = iso(new Date());

  const narrowWeekdays = useMemo(() => {
    const formatter = new Intl.DateTimeFormat(locale, { weekday: "narrow" });
    // 2024-01-07 is a Sunday — matches the Sunday-first grid
    return Array.from({ length: 7 }, (_, i) => formatter.format(new Date(2024, 0, 7 + i)));
  }, [locale]);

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

  const outOfRange = (d: Date) => Boolean((min && iso(d) < min) || (max && iso(d) > max));
  const isoOutOfRange = (day: string) => Boolean((min && day < min) || (max && day > max));

  const pickDay = (day: string) => {
    if (isoOutOfRange(day)) return;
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

  const rovingIso = (() => {
    const anchor = range ? selFrom || selTo : current;
    if (anchor && grid.some((d) => iso(d) === anchor) && !isoOutOfRange(anchor)) return anchor;
    if (grid.some((d) => iso(d) === today) && !isoOutOfRange(today)) return today;
    const firstEnabled = grid.find((d) => !outOfRange(d));
    return firstEnabled ? iso(firstEnabled) : "";
  })();

  /** Roving day-grid keys: Arrow keys step +-1 / +-7 visual cells (clamped to the
   *  rendered month grid, skipping disabled days), Home/End jump to the start /
   *  end of the current Sun-Sat row. Selection stays on click / Enter / Space. */
  const onDayKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const key = event.key;
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(key)) return;
    const container = gridRef.current;
    if (!container) return;
    const cells = Array.from(container.querySelectorAll<HTMLButtonElement>("button[data-date]"));
    const currentIdx = cells.indexOf(event.currentTarget);
    if (currentIdx < 0 || cells.length === 0) return;

    let targetIdx = currentIdx;
    if (key === "ArrowLeft") targetIdx = currentIdx - 1;
    else if (key === "ArrowRight") targetIdx = currentIdx + 1;
    else if (key === "ArrowUp") targetIdx = currentIdx - 7;
    else if (key === "ArrowDown") targetIdx = currentIdx + 7;
    else if (key === "Home") targetIdx = Math.floor(currentIdx / 7) * 7;
    else targetIdx = Math.floor(currentIdx / 7) * 7 + 6;
    targetIdx = Math.max(0, Math.min(cells.length - 1, targetIdx));
    event.preventDefault();

    const scanDir = key === "ArrowLeft" || key === "ArrowUp" || key === "End" ? -1 : 1;
    let cursor = targetIdx;
    while (cursor >= 0 && cursor < cells.length && cells[cursor]?.disabled) cursor += scanDir;
    if (cursor < 0 || cursor >= cells.length) {
      cursor = targetIdx;
      while (cursor >= 0 && cursor < cells.length && cells[cursor]?.disabled) cursor -= scanDir;
    }
    cells[cursor]?.focus();
  };

  const dayCell = (d: Date) => {
    const day = iso(d);
    const outside = d.getMonth() !== view.m;
    const isEndpoint = (range && (day === selFrom || (selTo && day === selTo))) || (!range && day === current);
    const inSpan = range && selFrom && selTo ? day > selFrom && day < selTo : false;
    const isOut = outOfRange(d);
    return (
      <Button
        variant="bare"
        aria-current={day === today ? "date" : undefined}
        aria-pressed={isEndpoint}
        data-date={day}
        disabled={isOut}
        tabIndex={day === rovingIso ? 0 : -1}
        className={cn(
          "mx-auto grid size-8 place-items-center rounded-full text-control transition-colors",
          isEndpoint
            ? "bg-accent-strong font-medium text-accent-contrast"
            : inSpan
              ? "bg-accent-soft text-accent"
              : day === today && !outside
                ? "text-accent ring-1 ring-accent/40"
                : outside
                  ? "text-ink-3 hover:bg-surface-2 hover:text-ink"
                  : "text-ink hover:bg-surface-2",
          isOut && "disabled:opacity-30",
        )}
        key={day}
        onClick={() => pickDay(day)}
        onKeyDown={onDayKeyDown}
        type="button"
      >
        {d.getDate()}
      </Button>
    );
  };

  /** The W gutter cell for a row (its own column — never replaces a date
   *  slot): same `size-8` box, `text-control` size and font face as `dayCell`
   *  (`tabular-nums` alignment, muted `text-ink-3` color), so week numbers and
   *  day digits share one exact baseline. */
  const weekCell = (rowDays: Date[], fallback: Date, keyBase: string) => {
    const sunday: Date = rowDays[0] ?? fallback;
    const saturday: Date = rowDays[rowDays.length - 1] ?? fallback;
    return (
      <Button
        variant="bare"
        aria-label={`${t("datepicker.isoWeek")} ${isoWeek(sunday)}`}
        className={cn(
          "mx-auto grid size-8 place-items-center text-control tabular-nums transition-colors",
          weekHoldsSelection(sunday, saturday) ? "text-accent" : "text-ink-3 hover:text-accent",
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
      </Button>
    );
  };

  return (
    <span className={cn("relative inline-flex w-full", className)}>
      <Button
        variant="field"
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={label}
        className={cn("w-full font-mono", (range ? selFrom : current) ? "text-ink" : "text-ink-3")}
        disabled={disabled}
        id={id}
        onClick={() => setOpen((v) => !v)}
        ref={ref}
        type="button"
      >
        {triggerText}
      </Button>
      <Popover
        align="start"
        anchorRef={ref}
        className="w-72 p-3"
        focusOnOpen
        onClose={() => setOpen(false)}
        open={open}
      >
        <div aria-label={label} role="dialog">
          <div className="mb-2 flex items-center justify-between">
            <IconButton
              size="sm"
              label={t("datepicker.prevMonth")}
              onClick={() => setView((v) => (v.m === 0 ? { y: v.y - 1, m: 11 } : { ...v, m: v.m - 1 }))}
            >
              <ChevronLeft aria-hidden="true" className="size-4" />
            </IconButton>
            <span className="font-mono text-sm text-ink">
              {view.y}-{String(view.m + 1).padStart(2, "0")}
            </span>
            <IconButton
              size="sm"
              label={t("datepicker.nextMonth")}
              onClick={() => setView((v) => (v.m === 11 ? { y: v.y + 1, m: 0 } : { ...v, m: v.m + 1 }))}
            >
              <ChevronRight aria-hidden="true" className="size-4" />
            </IconButton>
          </div>
          <div ref={gridRef} className={cn("grid gap-y-0.5 text-center", weekNumbers ? "grid-cols-8" : "grid-cols-7")}>
            {weekNumbers ? (
              <span
                className="mx-auto grid h-6 w-8 place-items-center font-mono text-chip text-ink-3"
                title={t("datepicker.isoWeek")}
              >
                W
              </span>
            ) : null}
            {narrowWeekdays.map((w, i) => (
              <span
                className={cn(
                  "mx-auto grid h-6 w-8 place-items-center font-mono text-chip text-ink-3",
                  (i === 0 || i === 6) && "text-warning",
                )}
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
