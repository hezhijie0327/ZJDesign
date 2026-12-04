import { type ReactNode, useState } from "react";

import { cn } from "../../styles/index.ts";

export interface ColorSwatch {
  /** Any CSS color the family tokens allow (usually a hex) */
  color: string;
  name?: ReactNode;
}

export interface ColorSwatchesProps {
  colors: readonly ColorSwatch[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (color: string) => void;
  className?: string;
  label: string;
}

/** Color swatches: the ink-pad row — round pads, the picked one wearing the
 *  gold ring. A cheap, opinionated color picker (no HSL editor). */
export function ColorSwatches({ colors, value, defaultValue, onValueChange, className, label }: ColorSwatchesProps) {
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  return (
    <div aria-label={label} className={cn("flex flex-wrap items-center gap-2", className)} role="radiogroup">
      {colors.map((swatch) => (
        <button
          aria-checked={swatch.color === current}
          aria-label={typeof swatch.name === "string" ? swatch.name : swatch.color}
          className={cn(
            "size-7 rounded-full border border-line transition-all hover:scale-110",
            swatch.color === current ? "ring-2 ring-accent ring-offset-2 ring-offset-bg" : "",
          )}
          key={swatch.color}
          onClick={() => {
            if (value === undefined) setInner(swatch.color);
            onValueChange?.(swatch.color);
          }}
          role="radio"
          style={{ background: swatch.color }}
          title={typeof swatch.name === "string" ? swatch.name : swatch.color}
          type="button"
        />
      ))}
    </div>
  );
}
