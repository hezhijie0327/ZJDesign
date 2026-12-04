import { type ReactNode, useId, useRef, useState } from "react";

import { cn } from "../../styles/index.ts";
import { Popover } from "../Popover/index.ts";

export interface ComboboxOption {
  value: string;
  label: ReactNode;
}

export interface ComboboxProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  options: readonly ComboboxOption[];
  /** Free text typed with no matching option is committed on blur */
  allowFreeText?: boolean;
  placeholder?: string;
  disabled?: boolean;
  invalid?: boolean;
  className?: string;
  label: string;
}

/** Combobox: type-to-filter over an option list (SearchBox's suggestion
 *  rhythm at the form-control tier). Enter commits the highlighted option
 *  (or the raw text with allowFreeText); the list closes on pick. */
export function Combobox({
  value,
  defaultValue,
  onValueChange,
  options,
  allowFreeText,
  placeholder,
  disabled,
  invalid,
  className,
  label,
}: ComboboxProps) {
  const [inner, setInner] = useState(defaultValue ?? "");
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLInputElement>(null);
  const id = useId();
  const current = value ?? inner;
  const currentLabel = options.find((o) => o.value === current)?.label;
  const display = text || (typeof currentLabel === "string" ? currentLabel : current);
  const filtered = text
    ? options.filter((o) =>
        typeof o.label === "string"
          ? o.label.toLowerCase().includes(text.toLowerCase())
          : o.value.toLowerCase().includes(text.toLowerCase()),
      )
    : options;
  const commit = (option: ComboboxOption) => {
    setText("");
    if (value === undefined) setInner(option.value);
    onValueChange?.(option.value);
    setOpen(false);
    ref.current?.focus();
  };
  return (
    <span className={cn("relative inline-flex w-full", className)}>
      <input
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-invalid={invalid || undefined}
        aria-label={label}
        className={cn(
          "h-10 w-full rounded-lg border bg-surface px-3 text-sm text-ink transition-colors outline-none placeholder:text-ink-3 focus:ring-2 focus:ring-accent/30",
          invalid ? "border-danger/60" : "border-line focus:border-ink-3/40",
          disabled && "opacity-40",
        )}
        disabled={disabled}
        id={id}
        onBlur={() => {
          if (allowFreeText && text.trim()) commit({ value: text.trim(), label: text.trim() });
          else setText("");
        }}
        onChange={(event) => {
          setText(event.target.value);
          setOpen(true);
        }}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            const first = filtered[0];
            if (first) {
              event.preventDefault();
              commit(first);
            }
          } else if (event.key === "Escape") {
            setOpen(false);
            setText("");
          }
        }}
        placeholder={placeholder}
        ref={ref}
        value={display}
        type="text"
      />
      <Popover
        align="start"
        anchorRef={ref}
        className="max-h-64 w-full p-1"
        onClose={() => setOpen(false)}
        open={open && filtered.length > 0}
      >
        <div aria-label={label} role="listbox">
          {filtered.map((option) => (
            <button
              aria-selected={option.value === current}
              className="flex w-full items-center rounded-lg px-3 py-2 text-left text-sm text-ink transition-colors hover:bg-surface-2"
              key={option.value}
              onClick={() => commit(option)}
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
