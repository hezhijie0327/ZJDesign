import { Pipette } from "lucide-react";
import { useId, useRef, useState } from "react";

import { cn } from "../../styles/index.ts";
import { type ColorSwatch, ColorSwatches } from "../ColorSwatches/index.ts";
import { Popover } from "../Popover/index.ts";

export interface ColorPickerProps {
  /** The preset pad rows */
  colors: readonly ColorSwatch[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (color: string) => void;
  disabled?: boolean;
  className?: string;
  label: string;
}

/** Color picker: the swatch pad behind a trigger chip + a free-form hex
 *  field and the native eyedropper input. The swatches stay the primary
 *  face; the free field is the escape hatch. */
export function ColorPicker({
  colors,
  value,
  defaultValue,
  onValueChange,
  disabled,
  className,
  label,
}: ColorPickerProps) {
  const [inner, setInner] = useState(defaultValue ?? colors[0]?.color ?? "#8c6800");
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLButtonElement>(null);
  const id = useId();
  const current = value ?? inner;
  return (
    <span className={cn("relative inline-flex", className)}>
      <button
        aria-expanded={open}
        aria-haspopup="dialog"
        className="inline-flex h-10 items-center gap-2 rounded-lg border border-line bg-surface px-3 text-sm text-ink transition-colors hover:border-ink-3/40 disabled:pointer-events-none disabled:opacity-40"
        disabled={disabled}
        id={id}
        onClick={() => setOpen((v) => !v)}
        ref={ref}
        type="button"
      >
        <span className="size-4 rounded-full border border-line" style={{ background: current }} />
        <span className="font-mono text-xs">{current}</span>
      </button>
      <Popover align="start" anchorRef={ref} className="w-72 space-y-3 p-3" onClose={() => setOpen(false)} open={open}>
        <div aria-label={label} role="dialog" className="space-y-3">
          <ColorSwatches
            colors={colors}
            label={label}
            onValueChange={(c) => {
              if (value === undefined) setInner(c);
              onValueChange?.(c);
            }}
            value={current}
          />
          <div className="flex items-center gap-2">
            <Pipette aria-hidden="true" className="size-4 text-ink-3" />
            <input
              aria-label={label}
              className="h-8 w-full rounded border border-line bg-surface px-2 font-mono text-xs"
              onChange={(event) => {
                const c = event.target.value;
                if (value === undefined) setInner(c);
                onValueChange?.(c);
              }}
              value={current}
              type="color"
            />
          </div>
        </div>
      </Popover>
    </span>
  );
}
