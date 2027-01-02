import { type ReactNode, useEffect, useRef } from "react";

import { Button } from "../../atoms/Button/Button.tsx";
import { useMotionAllowed } from "../../hooks/motion.ts";
import { animateChipStamp } from "../../lib/signatureMotion.ts";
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
 *  accent-soft active face; newly pressed chips play an anime.js stamp
 *  rebound (`animateChipStamp`) and the rest stay outlined. */
export function ToggleGroup({ value, options, onValueChange, multiple, className, label }: ToggleGroupProps) {
  const motionAllowed = useMotionAllowed();
  const groupRef = useRef<HTMLDivElement>(null);
  const selected = typeof value === "string" ? [value] : value;
  const selectedKey = selected.join("\u0000");
  const prevSelectedRef = useRef<readonly string[]>(selected);

  // biome-ignore lint/correctness/useExhaustiveDependencies: re-run only when selection key or motion gate changes
  useEffect(() => {
    const prev = new Set(prevSelectedRef.current);
    prevSelectedRef.current = selected;
    if (!motionAllowed) return;
    const chips = groupRef.current?.querySelectorAll<HTMLElement>("[data-toggle-chip]");
    if (!chips) return;
    const cleanups: Array<() => void> = [];
    options.forEach((option, idx) => {
      const nowOn = selected.includes(option.value);
      if (nowOn && !prev.has(option.value)) {
        cleanups.push(animateChipStamp(chips[idx] ?? null));
      }
    });
    return () => {
      for (const c of cleanups) c();
    };
  }, [selectedKey, motionAllowed]);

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
    <div aria-label={label} className={cn("flex flex-wrap items-center gap-2", className)} ref={groupRef} role="group">
      {options.map((option) => {
        const on = selected.includes(option.value);
        return (
          <Button
            variant="bare"
            aria-pressed={on}
            className={cn(CHIP_OUTLINE, on ? CHIP_OUTLINE_ACTIVE : CHIP_OUTLINE_IDLE, option.disabled && DISABLED)}
            data-toggle-chip=""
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
