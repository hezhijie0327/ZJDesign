import { type CSSProperties, type KeyboardEvent, type ReactNode, useLayoutEffect, useRef, useState } from "react";

import { Button } from "../../atoms/Button/Button.tsx";
import { cn } from "../../styles/cn.ts";
import { SEGMENT, SEGMENT_ITEM_OFF, SEGMENT_ITEM_ON } from "../../styles/fragments.ts";

export interface SegmentedProps<T extends string | number> {
  value: T;
  options: { value: T; label: string; icon?: ReactNode }[];
  onChange: (value: T) => void;
  label: string;
  /** Track density: "md" (default, h-7 options) or "sm" (compact h-6 options, same 13px control type) */
  size?: "sm" | "md";
  className?: string;
}

/** Family segmented control: warm surface-2 track + amber satin `ink-stamp`
 *  selected pill (`bg-accent-strong` + `text-accent-contrast` — static rest crest
 *  only, no pointer-tracked sheen over text-dense labels), monotonic non-overshooting
 *  `dur-fast` `ease-standard` chromatic transitions, and a full APG radiogroup
 *  pattern — one roving Tab stop on the selected option (first option when none
 *  selected) with Arrow keys / Home / End moving both focus and selection.
 *  Each option transitions in place (`flex-wrap` rows never fly a shared pill
 *  diagonally across wrapped rows). Geometry-driven radius family: a SINGLE-row
 *  tray is a full pill (`rounded-full` track + `rounded-full` options on static
 *  amber satin), while a WRAPPED multi-row tray switches to bounded semantic
 *  radii (`rounded-field` 10.5px on md `p-1` 4px inset / `rounded-md` 6.5px on sm
 *  `p-0.5` 2px inset) with concentric option radii (`rounded-md` 6.5px md /
 *  `calc(var(--radius-md) - 2px)` 4.5px sm) so inner = outer − inset holds on
 *  both capsule and rounded-rect tracks and multi-row trays avoid tall stadium
 *  cutouts. Row mode is measured from real height geometry (tray content height
 *  vs option height + vertical padding) on layout effect + local ResizeObserver,
 *  SSR-safe (`useState(false)` initial) and updated only on actual mode changes
 *  (`cn` local overrides leave exported `SEGMENT`/`SEGMENT_ITEM*` untouched). */

/** True when tray content wraps past one row (tray inner height > option height +
 *  vertical padding, 1px subpixel tolerance). Returns null when layout boxes are
 *  unmeasured (jsdom zero rects / hidden subtree) so mode never flaps on zeros. */
function measureSegmentedWrapped(group: HTMLElement): boolean | null {
  const option = group.querySelector<HTMLElement>('[role="radio"]');
  if (!option) return false;
  const trayH = group.getBoundingClientRect().height;
  const optH = option.getBoundingClientRect().height;
  if (trayH <= 0 || optH <= 0) return null;
  const cs = window.getComputedStyle(group);
  const padY = (Number.parseFloat(cs.paddingTop) || 0) + (Number.parseFloat(cs.paddingBottom) || 0);
  const borderY = (Number.parseFloat(cs.borderTopWidth) || 0) + (Number.parseFloat(cs.borderBottomWidth) || 0);
  return trayH - borderY > optH + padY + 1;
}
export function Segmented<T extends string | number>({
  value,
  options,
  onChange,
  label,
  size = "md",
  className,
}: SegmentedProps<T>) {
  const groupRef = useRef<HTMLDivElement>(null);
  const [wrapped, setWrapped] = useState(false);
  const modeRef = useRef(false);
  const hasSelected = options.some((option) => option.value === value);
  const optionsKey = options.map((o) => `${String(o.value)}:${o.label}:${o.icon ? "1" : "0"}`).join("\u0000");

  // biome-ignore lint/correctness/useExhaustiveDependencies: size/optionsKey are explicit re-measure triggers on top of local ResizeObserver
  useLayoutEffect(() => {
    const group = groupRef.current;
    if (!group) return;
    const applyMeasure = () => {
      const next = measureSegmentedWrapped(group);
      // Only schedule a React update when the actual row mode flips: unchanged RO
      // notifications never call setState -> zero re-renders, loops or oscillation.
      if (next === null || next === modeRef.current) return;
      modeRef.current = next;
      setWrapped(next);
    };
    applyMeasure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(applyMeasure);
    ro.observe(group);
    if (group.parentElement instanceof HTMLElement) ro.observe(group.parentElement);
    return () => ro.disconnect();
  }, [size, optionsKey]);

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
        "max-w-full flex-wrap",
        size === "sm" && "p-0.5",
        wrapped && (size === "sm" ? "rounded-md" : "rounded-field"),
        className,
      )}
    >
      {options.map((option, index) => {
        const selected = option.value === value;
        return (
          <Button
            key={String(option.value)}
            variant="bare"
            role="radio"
            aria-checked={selected}
            tabIndex={selected || (!hasSelected && index === 0) ? 0 : -1}
            style={selected ? ({ "--stamp-sheen": "0", "--sheen-alpha": "0" } as CSSProperties) : undefined}
            className={cn(
              selected ? cn(SEGMENT_ITEM_ON, "ink-stamp shadow-card") : SEGMENT_ITEM_OFF,
              "transition-[background-color,color,box-shadow] dur-fast ease-standard",
              size === "sm" && "h-6 px-2.5",
              wrapped && (size === "sm" ? "rounded-[calc(var(--radius-md)-2px)]" : "rounded-md"),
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
