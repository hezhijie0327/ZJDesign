import { type KeyboardEvent, useCallback, useId, useRef, useState } from "react";

import { Button } from "../../atoms/Button/Button.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { SCROLLBAR_NONE } from "../../styles/fragments.ts";
import { Popover } from "../Popover/Popover.tsx";

export interface TimePickerProps {
  /** Controlled 24-hour time, `HH:MM` */
  value?: string;
  defaultValue?: string;
  /** Emits the picked 24-hour time, `HH:MM` */
  onValueChange?: (value: string) => void;
  /** Minute-list granularity (default 1 = every minute; 5/10/15/30 are useful) */
  minuteStep?: number;
  disabled?: boolean;
  className?: string;
  label: string;
}

const HOURS = Array.from({ length: 24 }, (_, i) => i);

const pad = (n: number): string => String(n).padStart(2, "0");

function normalizeStep(raw?: number): number {
  const value = Math.floor(raw ?? 1);
  if (!Number.isFinite(value) || value < 1) return 1;
  return Math.min(60, value);
}

function parseTime(raw: string): { hour: number; minute: number } | null {
  const match = /^(\d{1,2}):(\d{2})$/.exec(raw.trim());
  if (!match) return null;
  const hour = Number(match[1]);
  const minute = Number(match[2]);
  if (hour < 0 || hour > 23 || minute < 0 || minute > 59) return null;
  return { hour, minute };
}

function formatTime(hour: number, minute: number): string {
  return `${pad(hour)}:${pad(minute)}`;
}

/** Paper time picker: a two-column hour + minute Popover over the `Button
 *  variant="field"` trigger (the same shell and warm accents as DatePicker).
 *  The value is a 24-hour `HH:MM` string; clicking an hour keeps the panel
 *  open so the minute can follow, and clicking a minute commits and closes.
 *  Columns use roving tabindex (selected option or first when none) with
 *  ArrowUp/ArrowDown moving focus without auto-committing minutes. */
export function TimePicker({
  value,
  defaultValue,
  onValueChange,
  minuteStep,
  disabled,
  className,
  label,
}: TimePickerProps) {
  const t = useZjT();
  const [inner, setInner] = useState(defaultValue ?? "");
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLButtonElement>(null);
  const id = useId();

  const current = value ?? inner;
  const parsed = parseTime(current);
  const hour = parsed?.hour ?? 0;
  const minute = parsed?.minute ?? 0;
  const step = normalizeStep(minuteStep);
  const minutes = Array.from({ length: Math.ceil(60 / step) }, (_, i) => i * step);
  if (parsed && !minutes.includes(parsed.minute)) {
    minutes.push(parsed.minute);
    minutes.sort((a, b) => a - b);
  }

  const apply = (next: string) => {
    if (value === undefined) setInner(next);
    onValueChange?.(next);
  };

  const pickHour = (nextHour: number) => {
    apply(formatTime(nextHour, parsed ? minute : 0));
  };

  const pickMinute = (nextMinute: number) => {
    apply(formatTime(parsed ? hour : 0, nextMinute));
    setOpen(false);
  };

  // Stable ref callback: runs ONCE when the Popover panel mounts on open
  // (an inline ref function would detach/reattach — and re-scroll — on every render).
  const attachPanel = useCallback((node: HTMLDivElement | null) => {
    if (!node) return;
    const selected = node.querySelector('[aria-selected="true"]');
    if (selected instanceof HTMLElement) {
      selected.scrollIntoView({ block: "nearest", behavior: "instant" });
    }
  }, []);

  const onOptionKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    const listbox = event.currentTarget.closest('[role="listbox"]');
    const options = Array.from(listbox?.querySelectorAll<HTMLButtonElement>('[role="option"]:not([disabled])') ?? []);
    const currentIdx = options.indexOf(event.currentTarget);
    if (currentIdx < 0 || options.length === 0) return;
    const nextIdx =
      event.key === "ArrowDown"
        ? (currentIdx + 1) % options.length
        : (currentIdx - 1 + options.length) % options.length;
    options[nextIdx]?.focus();
  };

  return (
    <span className={cn("relative inline-flex w-full", className)}>
      <Button
        variant="field"
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={label}
        className={cn("w-full font-mono", current ? "text-ink" : "text-ink-3")}
        disabled={disabled}
        id={id}
        onClick={() => setOpen((v) => !v)}
        ref={ref}
        type="button"
      >
        {current || label}
      </Button>
      <Popover
        align="start"
        anchorRef={ref}
        className="w-56 p-3"
        focusOnOpen
        onClose={() => setOpen(false)}
        open={open}
      >
        <div aria-label={label} ref={attachPanel} role="dialog">
          <div className="mb-2 grid grid-cols-2 gap-2 text-center font-mono text-chip text-ink-3">
            <span>{t("timepicker.hour")}</span>
            <span>{t("timepicker.minute")}</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div
              aria-label={t("timepicker.hour")}
              className={cn("flex max-h-56 flex-col items-center gap-0.5 overflow-y-auto", SCROLLBAR_NONE)}
              role="listbox"
            >
              {HOURS.map((h) => {
                const selected = parsed?.hour === h;
                return (
                  <Button
                    variant="bare"
                    aria-label={`${t("timepicker.hour")} ${pad(h)}`}
                    aria-selected={selected}
                    tabIndex={selected || (!parsed && h === 0) ? 0 : -1}
                    className={cn(
                      "mx-auto grid size-8 shrink-0 place-items-center rounded-full font-mono text-control transition-colors",
                      selected ? "bg-accent-strong font-medium text-accent-contrast" : "text-ink hover:bg-surface-2",
                    )}
                    key={h}
                    onClick={() => pickHour(h)}
                    onKeyDown={onOptionKeyDown}
                    role="option"
                    type="button"
                  >
                    {pad(h)}
                  </Button>
                );
              })}
            </div>
            <div
              aria-label={t("timepicker.minute")}
              className={cn("flex max-h-56 flex-col items-center gap-0.5 overflow-y-auto", SCROLLBAR_NONE)}
              role="listbox"
            >
              {minutes.map((m, index) => {
                const selected = parsed?.minute === m;
                const firstTabStop = !selected && !minutes.includes(parsed?.minute ?? -1) && index === 0;
                return (
                  <Button
                    variant="bare"
                    aria-label={`${t("timepicker.minute")} ${pad(m)}`}
                    aria-selected={selected}
                    tabIndex={selected || firstTabStop ? 0 : -1}
                    className={cn(
                      "mx-auto grid size-8 shrink-0 place-items-center rounded-full font-mono text-control transition-colors",
                      selected ? "bg-accent-strong font-medium text-accent-contrast" : "text-ink hover:bg-surface-2",
                    )}
                    key={m}
                    onClick={() => pickMinute(m)}
                    onKeyDown={onOptionKeyDown}
                    role="option"
                    type="button"
                  >
                    {pad(m)}
                  </Button>
                );
              })}
            </div>
          </div>
        </div>
      </Popover>
    </span>
  );
}
