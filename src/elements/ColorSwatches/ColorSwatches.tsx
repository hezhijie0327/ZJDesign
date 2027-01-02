import { type KeyboardEvent, type ReactNode, useEffect, useRef, useState } from "react";
import { Button } from "../../atoms/Button/Button.tsx";
import { useMotionAllowed } from "../../hooks/motion.ts";
import { animateSwatchPick } from "../../lib/signatureMotion.ts";
import { cn } from "../../styles/cn.ts";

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
 *  gold ring, roving radiogroup Tab stop and Arrow/Home/End keys; press
 *  feedback via `active:scale-95` (never a hover-scale growth). A cheap,
 *  opinionated color picker (no HSL editor). */
export function ColorSwatches({ colors, value, defaultValue, onValueChange, className, label }: ColorSwatchesProps) {
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  const groupRef = useRef<HTMLDivElement>(null);
  const motionAllowed = useMotionAllowed();
  const swatchRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const prevColorRef = useRef<string | undefined>(current);
  useEffect(() => {
    const prev = prevColorRef.current;
    prevColorRef.current = current;
    if (prev === current || !current || !motionAllowed) return;
    return animateSwatchPick(swatchRefs.current.get(current) ?? null);
  }, [current, motionAllowed]);
  const currentIndex = colors.findIndex((swatch) => swatch.color === current);
  const tabIndexFor = (index: number) => (index === Math.max(currentIndex, 0) ? 0 : -1);

  const select = (color: string) => {
    if (value === undefined) setInner(color);
    onValueChange?.(color);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = colors.length;
    if (count === 0) return;
    let next: number;
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        next = (index + 1) % count;
        break;
      case "ArrowLeft":
      case "ArrowUp":
        next = (index - 1 + count) % count;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = count - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    const swatch = colors[next];
    if (!swatch) return;
    select(swatch.color);
    groupRef.current?.querySelectorAll<HTMLButtonElement>('[role="radio"]')[next]?.focus();
  };

  // p-1 reserves 4px around every pad so the 2px ring-offset + 2px selected ring
  // (and the 4px focus outline) stay inside overflow-clipped popover scrollports.
  return (
    <div
      aria-label={label}
      ref={groupRef}
      className={cn("flex flex-wrap items-center gap-2 p-1", className)}
      role="radiogroup"
    >
      {colors.map((swatch, index) => {
        const selected = swatch.color === current;
        return (
          <Button
            ref={(node) => {
              if (node) swatchRefs.current.set(swatch.color, node);
              else swatchRefs.current.delete(swatch.color);
            }}
            variant="bare"
            aria-checked={selected}
            aria-label={typeof swatch.name === "string" ? swatch.name : swatch.color}
            tabIndex={tabIndexFor(index)}
            className={cn(
              "size-7 rounded-full border border-line transition-[box-shadow,scale] dur-base ease-enter active:scale-95 active:dur-press",
              selected ? "ring-2 ring-accent ring-offset-2 ring-offset-surface" : "",
            )}
            key={swatch.color}
            onClick={() => select(swatch.color)}
            onKeyDown={(event) => onKeyDown(event, index)}
            role="radio"
            style={{ background: swatch.color }}
            title={typeof swatch.name === "string" ? swatch.name : swatch.color}
            type="button"
          />
        );
      })}
    </div>
  );
}
