import { useId, useRef, useState } from "react";
import { useZjT } from "../../i18n/index.ts";
import { cn, SCROLLBAR_NONE } from "../../styles/index.ts";
import { Popover } from "../Popover/index.ts";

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

/** Paper time picker: a two-column hour + minute Popover over the trigger
 *  field (the same shell and warm accents as DatePicker). The value is a
 *  24-hour `HH:MM` string; clicking an hour keeps the panel open so the
 *  minute can follow, and clicking a minute commits and closes. */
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

  // the panel mounts one render after the trigger opens (Popover's exit
  // presence), so the selected row scrolls once the panel ref attaches
  const attachPanel = (node: HTMLDivElement | null) => {
    if (!node) return;
    const selected = node.querySelector('[aria-selected="true"]');
    if (selected instanceof HTMLElement) {
      selected.scrollIntoView({ block: "nearest", behavior: "instant" });
    }
  };

  return (
    <span className={cn("relative inline-flex w-full", className)}>
      <button
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={label}
        className={cn(
          "inline-flex h-10 w-full items-center justify-between gap-2 rounded-lg border bg-surface px-3 font-mono text-sm transition-colors",
          current ? "text-ink" : "text-ink-3",
          disabled && "pointer-events-none opacity-40",
        )}
        disabled={disabled}
        id={id}
        onClick={() => setOpen((v) => !v)}
        ref={ref}
        type="button"
      >
        {current || label}
      </button>
      <Popover align="start" anchorRef={ref} className="w-56 p-3" onClose={() => setOpen(false)} open={open}>
        <div aria-label={label} ref={attachPanel} role="dialog">
          <div className="mb-2 grid grid-cols-2 gap-2 text-center font-mono text-chip text-ink-3">
            <span>{t("timepicker.hour")}</span>
            <span>{t("timepicker.minute")}</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div
              aria-label={t("timepicker.hour")}
              className={cn("flex max-h-56 flex-col gap-0.5 overflow-y-auto", SCROLLBAR_NONE)}
              role="listbox"
            >
              {HOURS.map((h) => {
                const selected = parsed?.hour === h;
                return (
                  <button
                    aria-label={`${t("timepicker.hour")} ${pad(h)}`}
                    aria-selected={selected}
                    className={cn(
                      "mx-auto grid size-8 shrink-0 place-items-center rounded-full font-mono text-control transition-colors",
                      selected ? "bg-accent-strong font-medium text-accent-contrast" : "text-ink hover:bg-surface-2",
                    )}
                    key={h}
                    onClick={() => pickHour(h)}
                    role="option"
                    type="button"
                  >
                    {pad(h)}
                  </button>
                );
              })}
            </div>
            <div
              aria-label={t("timepicker.minute")}
              className={cn("flex max-h-56 flex-col gap-0.5 overflow-y-auto", SCROLLBAR_NONE)}
              role="listbox"
            >
              {minutes.map((m) => {
                const selected = parsed?.minute === m;
                return (
                  <button
                    aria-label={`${t("timepicker.minute")} ${pad(m)}`}
                    aria-selected={selected}
                    className={cn(
                      "mx-auto grid size-8 shrink-0 place-items-center rounded-full font-mono text-control transition-colors",
                      selected ? "bg-accent-strong font-medium text-accent-contrast" : "text-ink hover:bg-surface-2",
                    )}
                    key={m}
                    onClick={() => pickMinute(m)}
                    role="option"
                    type="button"
                  >
                    {pad(m)}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </Popover>
    </span>
  );
}
