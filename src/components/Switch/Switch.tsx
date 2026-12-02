import { cn } from "../../styles/index.ts";

export interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  className?: string;
  disabled?: boolean;
}

/** Family switch: hairline pill track, accent-strong when on. The knob
 *  keeps >=3:1 against its track in every palette (the ZJSearch contrast
 *  audit): light pairs the amber track with the dark accent-contrast knob,
 *  dark and black invert it — dark amber track with the amber knob on top;
 *  off reads as the ink-3 knob on the surface-2 track. translate-x is
 *  physical: RTL tracks move the knob the other way. */
export function Switch({ checked, onChange, label, className, disabled }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative inline-flex h-5.5 w-10 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent",
        checked ? "bg-accent-strong dark:bg-accent-soft" : "bg-surface-2 ring-1 ring-line",
        disabled && "cursor-default opacity-50",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "size-4 rounded-full shadow transition-transform",
          checked
            ? "translate-x-5 bg-accent-contrast rtl:-translate-x-5 dark:bg-accent-strong"
            : "translate-x-0 bg-ink-3",
        )}
      />
    </button>
  );
}
