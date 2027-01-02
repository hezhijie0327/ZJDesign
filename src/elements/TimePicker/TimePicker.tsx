import { useId, useMemo, useRef, useState } from "react";

import { Button } from "../../atoms/Button/Button.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { LoopList } from "../List/LoopList.tsx";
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
 *  Columns are compact infinite wheels (`LoopList` at 32px rows and `text-control`
 *  mono digits, matching DatePicker's 32px cell geometry) sharing a center
 *  accent-soft band and anime.js spring snap. Clicking or rolling an
 *  hour keeps the panel open; clicking a minute commits and closes, while
 *  wheel-scrolling or arrow-stepping minutes updates the value in place. */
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
  const parsedMinute = parsed?.minute;
  const step = normalizeStep(minuteStep);

  const hourItems = useMemo(() => HOURS.map((h) => ({ id: String(h), title: pad(h) })), []);
  const minuteItems = useMemo(() => {
    const list = Array.from({ length: Math.ceil(60 / step) }, (_, i) => i * step);
    if (parsedMinute !== undefined && !list.includes(parsedMinute)) {
      list.push(parsedMinute);
      list.sort((a, b) => a - b);
    }
    return list.map((m) => ({ id: String(m), title: pad(m) }));
  }, [step, parsedMinute]);

  const apply = (next: string) => {
    if (value === undefined) setInner(next);
    onValueChange?.(next);
  };

  const pickHour = (nextHour: number) => {
    apply(formatTime(nextHour, parsed ? minute : 0));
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
        className="float-w-xs p-2"
        focusOnOpen
        onClose={() => setOpen(false)}
        open={open}
      >
        <div aria-label={label} role="dialog">
          <div className="mb-1 grid grid-cols-2 gap-2 text-center font-mono text-chip text-ink-3">
            <span>{t("timepicker.hour")}</span>
            <span>{t("timepicker.minute")}</span>
          </div>
          <div className="grid grid-cols-2 items-start gap-2">
            <LoopList
              items={hourItems}
              label={t("timepicker.hour")}
              onValueChange={(id) => {
                pickHour(Number(id));
              }}
              rowFontClass="font-mono text-control"
              rowHeight={32}
              value={String(hour)}
            />
            <LoopList
              items={minuteItems}
              label={t("timepicker.minute")}
              onValueChange={(id, detail) => {
                const m = Number(id);
                apply(formatTime(parsed ? hour : 0, m));
                if (detail?.source === "click") setOpen(false);
              }}
              rowFontClass="font-mono text-control"
              rowHeight={32}
              value={String(minute)}
            />
          </div>
        </div>
      </Popover>
    </span>
  );
}
