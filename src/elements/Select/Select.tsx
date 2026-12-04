import { ChevronDown } from "lucide-react";
import { type ReactNode, useId, useRef, useState } from "react";

import { cn } from "../../styles/index.ts";
import { Popover } from "../Popover/index.ts";

export interface SelectOption {
  value: string;
  label: ReactNode;
  disabled?: boolean;
}

export interface SelectProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  options: readonly SelectOption[];
  placeholder?: string;
  disabled?: boolean;
  invalid?: boolean;
  className?: string;
  /** Accessible label */
  label: string;
}

/** Paper select: the trigger field + anchored popover option list (the
 *  Dropdown look at the form-control tier). Keyboard: Enter/Space opens,
 *  the list is plain buttons, Escape and outside clicks close. */
export function Select({
  value,
  defaultValue,
  onValueChange,
  options,
  placeholder,
  disabled,
  invalid,
  className,
  label,
}: SelectProps) {
  const [inner, setInner] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLButtonElement>(null);
  const id = useId();
  const current = value ?? inner;
  const currentOption = options.find((o) => o.value === current);
  return (
    <span className="relative inline-flex w-full">
      <button
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-invalid={invalid || undefined}
        className={cn(
          "inline-flex h-10 w-full min-w-32 items-center justify-between gap-2 rounded-lg border bg-surface px-3 text-sm transition-colors",
          invalid ? "border-danger/60" : "border-line hover:border-ink-3/40",
          "disabled:pointer-events-none disabled:opacity-40",
          className,
        )}
        disabled={disabled}
        id={id}
        onClick={() => setOpen((v) => !v)}
        ref={ref}
        type="button"
      >
        <span className={cn("truncate", currentOption ? "text-ink" : "text-ink-3")}>
          {currentOption ? currentOption.label : placeholder}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={cn("size-4 shrink-0 text-ink-3 transition-transform", open && "rotate-180")}
        />
      </button>
      <Popover
        align="start"
        anchorRef={ref}
        className="max-h-64 w-full min-w-max p-1"
        onClose={() => setOpen(false)}
        open={open}
        side="auto"
      >
        <div aria-label={label} role="listbox">
          {options.map((option) => (
            <button
              aria-selected={option.value === current}
              className={cn(
                "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-surface-2",
                option.value === current ? "bg-accent-soft text-accent" : "text-ink",
                option.disabled && "pointer-events-none opacity-40",
              )}
              disabled={option.disabled}
              key={option.value}
              onClick={() => {
                if (value === undefined) setInner(option.value);
                onValueChange?.(option.value);
                setOpen(false);
              }}
              role="option"
              type="button"
            >
              {option.label}
            </button>
          ))}
        </div>
      </Popover>
    </span>
  );
}
