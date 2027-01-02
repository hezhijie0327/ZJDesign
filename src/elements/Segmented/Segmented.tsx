import { type CSSProperties, type KeyboardEvent, type ReactNode, useRef } from "react";

import { Button } from "../../atoms/Button/Button.tsx";
import { useLiquidStampThumb } from "../../hooks/useLiquidStampThumb.ts";
import { cn } from "../../styles/cn.ts";
import { SCROLLBAR_NONE, SEGMENT, SEGMENT_ITEM_OFF, SEGMENT_ITEM_ON } from "../../styles/fragments.ts";

export interface SegmentedProps<T extends string | number> {
  value: T;
  options: { value: T; label: string; icon?: ReactNode }[];
  onChange: (value: T) => void;
  label: string;
  /** Track density: "md" (default, h-7 options) or "sm" (compact h-6 options, same 13px control type) */
  size?: "sm" | "md";
  className?: string;
}

/** Family segmented control: ONE eternal single-row capsule DNA — `rounded-full`
 *  surface-2 track (`flex-nowrap`) holding `rounded-full` options, with ONE shared
 *  liquid ink-stamp thumb gliding between selected options on anime.js springs
 *  (droplet stretch + directional lean + volume-conserving rebound). Never wraps
 *  into multi-row boxy trays: overlong labels or narrow containers scroll inside
 *  the capsule (`overflow-x-auto` hidden scrollbar) and reel the selected option
 *  into view. Full APG radiogroup: one roving Tab stop on selected option (first
 *  when none) with Arrow keys / Home / End moving both focus and selection. */
export function Segmented<T extends string | number>({
  value,
  options,
  onChange,
  label,
  size = "md",
  className,
}: SegmentedProps<T>) {
  const groupRef = useRef<HTMLDivElement>(null);
  const stampThumbRef = useRef<HTMLSpanElement>(null);
  const hasSelected = options.some((option) => option.value === value);
  const optionsKey = options.map((o) => `${String(o.value)}:${o.label}:${o.icon ? "1" : "0"}`).join("\u0000");

  useLiquidStampThumb({
    containerRef: groupRef,
    thumbRef: stampThumbRef,
    targetSelector: '[role="radio"][aria-checked="true"]',
    valueKey: value,
    enabled: true,
    checkWrap: false,
    reelIntoView: true,
    deps: [size, optionsKey],
  });

  const onOptionKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = options.length;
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
    const target = options[next];
    if (!target) return;
    onChange(target.value);
    groupRef.current?.querySelectorAll<HTMLButtonElement>('[role="radio"]')[next]?.focus();
  };

  return (
    <div
      role="radiogroup"
      aria-label={label}
      ref={groupRef}
      className={cn(
        SEGMENT,
        "relative max-w-full flex-nowrap overflow-x-auto overscroll-contain",
        SCROLLBAR_NONE,
        size === "sm" && "p-0.5",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute rounded-full bg-accent-strong ink-stamp"
        data-stamp-thumb=""
        ref={stampThumbRef}
        style={{ opacity: 0, transformOrigin: "50% 50%" }}
      />
      {options.map((option, index) => {
        const selected = option.value === value;
        return (
          <Button
            variant="bare"
            key={String(option.value)}
            role="radio"
            aria-checked={selected}
            tabIndex={selected || (!hasSelected && index === 0) ? 0 : -1}
            style={selected ? ({ "--stamp-sheen": "0", "--sheen-alpha": "0" } as CSSProperties) : undefined}
            className={cn(
              "relative shrink-0",
              selected ? cn(SEGMENT_ITEM_ON, "ink-stamp shadow-card") : SEGMENT_ITEM_OFF,
              "transition-[background-color,color,box-shadow] dur-fast ease-standard",
              size === "sm" && "h-6 px-2.5",
            )}
            onClick={() => onChange(option.value)}
            onKeyDown={(event) => onOptionKeyDown(event, index)}
          >
            {option.icon ? (
              <span aria-hidden="true" className="inline-flex shrink-0 items-center">
                {option.icon}
              </span>
            ) : null}
            {option.label}
          </Button>
        );
      })}
    </div>
  );
}
