import type { ReactNode } from "react";

import { Button } from "../../atoms/Button/Button.tsx";
import { cn } from "../../styles/cn.ts";
import { CHIP_OUTLINE, CHIP_OUTLINE_ACTIVE, CHIP_OUTLINE_IDLE, DISABLED } from "../../styles/fragments.ts";

export interface ToggleGroupItem {
  value: string;
  label: ReactNode;
  /** Leading icon */
  icon?: ReactNode;
  disabled?: boolean;
}

export interface ToggleGroupProps {
  /** Selected values — single string (one-of) or array (multi-of) */
  value: string | readonly string[];
  options: readonly ToggleGroupItem[];
  /** Fires with the next value: for multi groups the whole next array */
  onValueChange?: (value: string | readonly string[]) => void;
  /** Allow several toggles on at once */
  multiple?: boolean;
  className?: string;
  /** Accessible group label */
  label: string;
}

/** Toggle group: the choice-chip strip (CHIP_OUTLINE family) — one-of or
 *  multi-of selection over option chips. The selected chip wears the
 *  accent-soft active face; the rest stay outlined. */
export function ToggleGroup({ value, options, onValueChange, multiple, className, label }: ToggleGroupProps) {
  const selected = typeof value === "string" ? [value] : value;
  const toggle = (option: ToggleGroupItem) => {
    const on = selected.includes(option.value);
    if (multiple) {
      const next = on ? selected.filter((v) => v !== option.value) : [...selected, option.value];
      onValueChange?.(next);
    } else if (!on) {
      onValueChange?.(option.value);
    }
  };
  return (
    <div aria-label={label} className={cn("flex flex-wrap items-center gap-2", className)} role="group">
      {options.map((option) => {
        const on = selected.includes(option.value);
        return (
          <Button
            variant="bare"
            aria-pressed={on}
            className={cn(CHIP_OUTLINE, on ? CHIP_OUTLINE_ACTIVE : CHIP_OUTLINE_IDLE, option.disabled && DISABLED)}
            disabled={option.disabled}
            key={option.value}
            onClick={() => toggle(option)}
            type="button"
          >
            {option.icon}
            {option.label}
          </Button>
        );
      })}
    </div>
  );
}
