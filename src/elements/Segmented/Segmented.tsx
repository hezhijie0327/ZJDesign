import { cn, SEGMENT, SEGMENT_ITEM_OFF, SEGMENT_ITEM_ON } from "../../styles/index.ts";

export interface SegmentedProps<T extends string | number> {
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
  label: string;
  /** Track density: "md" (default, h-7 options) or "sm" (compact h-6 options, same 13px control type) */
  size?: "sm" | "md";
  className?: string;
}

/** Family segmented control: warm surface-2 track + gold `accent-strong`
 *  selected pill (`text-accent-contrast`), smooth `dur-base ease-enter`
 *  state transitions on the option buttons. */
export function Segmented<T extends string | number>({
  value,
  options,
  onChange,
  label,
  size = "md",
  className,
}: SegmentedProps<T>) {
  return (
    <div role="radiogroup" aria-label={label} className={cn(SEGMENT, size === "sm" && "p-0.5", className)}>
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <button
            key={String(option.value)}
            type="button"
            role="radio"
            aria-checked={selected}
            className={cn(
              selected ? SEGMENT_ITEM_ON : SEGMENT_ITEM_OFF,
              "transition-all dur-base ease-enter",
              size === "sm" && "h-6 px-2.5",
            )}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
