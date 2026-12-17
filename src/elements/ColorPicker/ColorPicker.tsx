import { Check } from "lucide-react";
import { useId, useMemo, useRef, useState } from "react";

import { type Hsv, hexToHsv, hsvToHex } from "../../lib/color.ts";
import { cn, INPUT } from "../../styles/index.ts";
import { type ColorSwatch, ColorSwatches } from "../ColorSwatches/index.ts";
import { Popover } from "../Popover/index.ts";

export interface ColorPickerProps {
  /** The preset pad rows */
  colors: readonly ColorSwatch[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (color: string) => void;
  /** Controlled open state (the docs/demo and hosts that orchestrate the
   *  panel themselves); omit to keep it internal */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
  className?: string;
  label: string;
}

/** Color picker: the swatch pad behind a trigger chip, and INSIDE the
 *  popover a paper-skinned saturation/value square + hue bar (the native
 *  color popup is deliberately absent — it cannot wear the paper skin) —
 *  drag inside the square for S/V, the bar for the hue, or type the hex. */
export function ColorPicker({
  colors,
  value,
  defaultValue,
  onValueChange,
  open,
  onOpenChange,
  disabled,
  className,
  label,
}: ColorPickerProps) {
  const [inner, setInner] = useState(defaultValue ?? colors[0]?.color ?? "#8c6800");
  const [innerOpen, setInnerOpen] = useState(false);
  const [hexDraft, setHexDraft] = useState<string | null>(null);
  const ref = useRef<HTMLButtonElement>(null);
  const id = useId();
  const current = value ?? inner;
  const isOpen = open ?? innerOpen;
  const setOpen = (next: boolean | ((v: boolean) => boolean)) => {
    const resolved = typeof next === "function" ? next(isOpen) : next;
    if (open === undefined) setInnerOpen(resolved);
    onOpenChange?.(resolved);
  };
  const hsv = useMemo(() => hexToHsv(current || "#8c6800"), [current]);
  const hexValid = hexDraft === null || /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(hexDraft.trim());

  const emit = (next: string) => {
    if (value === undefined) setInner(next);
    onValueChange?.(next);
  };

  const setHsv = (next: Hsv) => {
    emit(hsvToHex(next));
  };

  /** pointer drag on the SV square: x = saturation, y = value */
  const svRef = useRef<HTMLDivElement>(null);
  const applySv = (clientX: number, clientY: number) => {
    const rect = svRef.current?.getBoundingClientRect();
    if (!rect) return;
    const s = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const v = Math.max(0, Math.min(1, 1 - (clientY - rect.top) / rect.height));
    setHsv({ ...hsv, s, v });
  };
  const onSvPointerDown = (event: React.PointerEvent) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    applySv(event.clientX, event.clientY);
  };
  const onSvPointerMove = (event: React.PointerEvent) => {
    if (event.buttons & 1) applySv(event.clientX, event.clientY);
  };

  const hueRef = useRef<HTMLDivElement>(null);
  const applyHue = (clientX: number) => {
    const rect = hueRef.current?.getBoundingClientRect();
    if (!rect) return;
    const h = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width)) * 360;
    setHsv({ ...hsv, h });
  };
  const onHuePointerDown = (event: React.PointerEvent) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    applyHue(event.clientX);
  };
  const onHuePointerMove = (event: React.PointerEvent) => {
    if (event.buttons & 1) applyHue(event.clientX);
  };

  return (
    <span className={cn("relative inline-flex", className)}>
      <button
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        className={cn(INPUT, "inline-flex h-10 items-center gap-2 px-3 hover:border-ink-3/40")}
        disabled={disabled}
        id={id}
        onClick={() => setOpen((v) => !v)}
        ref={ref}
        type="button"
      >
        <span className="size-4 rounded-full border border-line" style={{ background: current }} />
        <span className="font-mono text-xs">{current}</span>
      </button>
      <Popover
        align="start"
        anchorRef={ref}
        className="w-72 space-y-3 p-3"
        onClose={() => setOpen(false)}
        open={isOpen}
      >
        <div aria-label={label} className="space-y-3" role="dialog">
          <ColorSwatches
            colors={colors}
            label={label}
            onValueChange={(c) => {
              setHexDraft(null);
              emit(c);
            }}
            value={current}
          />
          {/* the SV square: hue-tinted, white → transparent across, black down */}
          <div
            className="relative h-36 cursor-crosshair overflow-hidden rounded-lg border border-line"
            onPointerDown={onSvPointerDown}
            onPointerMove={onSvPointerMove}
            ref={svRef}
            style={{
              background: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, hsl(${hsv.h} 100% 50%))`,
            }}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-surface shadow-card"
              style={{
                left: `${hsv.s * 100}%`,
                top: `${(1 - hsv.v) * 100}%`,
                background: current,
              }}
            />
          </div>
          {/* the hue bar */}
          <div
            className="relative h-3 cursor-ew-resize overflow-hidden rounded-full border border-line"
            onPointerDown={onHuePointerDown}
            onPointerMove={onHuePointerMove}
            ref={hueRef}
            style={{
              background: "linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00)",
            }}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-surface shadow-card"
              style={{ left: `${(hsv.h / 360) * 100}%`, background: `hsl(${hsv.h} 100% 50%)` }}
            />
          </div>
          <form
            className="flex items-center gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              setHexDraft(null);
            }}
          >
            <input
              aria-label={label}
              className={cn(
                "h-8 w-full min-w-0 rounded-lg border bg-surface px-2 font-mono text-xs uppercase transition-colors outline-none focus:ring-2 focus:ring-accent/30",
                hexValid === false ? "border-danger/60" : "border-line focus:border-ink-3/40",
              )}
              onChange={(event) => {
                setHexDraft(event.target.value);
                const c = event.target.value.trim();
                if (/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(c)) {
                  emit(c);
                }
              }}
              placeholder="#8c6800"
              value={hexDraft ?? current}
            />
            <span
              aria-hidden="true"
              className="grid size-8 shrink-0 place-items-center rounded-lg border border-line"
              style={{ background: current }}
            >
              {hexValid ? <Check className="size-3.5 text-accent-contrast" /> : null}
            </span>
          </form>
        </div>
      </Popover>
    </span>
  );
}
