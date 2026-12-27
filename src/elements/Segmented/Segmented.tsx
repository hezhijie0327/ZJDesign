import { type CSSProperties, type KeyboardEvent, type ReactNode, useRef } from "react";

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
 *  diagonally across wrapped rows). Bounded size-aware semantic tray radius
 *  (`rounded-field` 10.5px on md `p-1` 4px inset; `rounded-md` 6.5px on sm `p-0.5`
 *  2px inset) pairs concentrically with bounded option radii on selected AND
 *  idle/hover faces (`rounded-md` 6.5px on md = 10.5 − 4; exact
 *  `calc(var(--radius-md) - 2px)` = 4.5px on sm = 6.5 − 2, coincident arc centers)
 *  so inner and outer curves read as one concentric material family while
 *  multi-row trays keep >= padding clearance (`cn` local overrides leave exported
 *  `SEGMENT` / `SEGMENT_ITEM*` fragment strings untouched). */
export function Segmented<T extends string | number>({
  value,
  options,
  onChange,
  label,
  size = "md",
  className,
}: SegmentedProps<T>) {
  const groupRef = useRef<HTMLDivElement>(null);
  const hasSelected = options.some((option) => option.value === value);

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
      className={cn(SEGMENT, "max-w-full flex-wrap", size === "sm" ? "rounded-md p-0.5" : "rounded-field", className)}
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
              size === "sm" ? "h-6 rounded-[calc(var(--radius-md)-2px)] px-2.5" : "rounded-md",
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
