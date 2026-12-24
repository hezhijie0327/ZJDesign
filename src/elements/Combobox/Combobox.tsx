import { type ReactNode, useId, useRef, useState } from "react";

import { cn, INPUT, INPUT_IDLE, INPUT_INVALID, MENU_ROW } from "../../styles/index.ts";
import { Popover } from "../Popover/index.ts";

export interface ComboboxOption {
  value: string;
  label: ReactNode;
}

export interface ComboboxProps {
  /** The static option list (omit when `suggestions` drives the list) */
  options?: readonly ComboboxOption[];
  /** The suggestion source, called per keystroke — the caller filters
   *  (the type-ahead mode; exactly one of `options` / `suggestions`) */
  suggestions?: (query: string) => readonly ComboboxOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Free text typed with no matching option is committed on blur */
  allowFreeText?: boolean;
  /** Fired with the picked value (alongside onValueChange) */
  onPick?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  invalid?: boolean;
  className?: string;
  label: string;
}

/** Combobox: the family typeahead — type-to-filter over a static option
 *  list (`options`) or ask a per-keystroke source (`suggestions`). Arrow
 *  keys move the highlight, Enter commits it (or the raw text with
 *  `allowFreeText`), Escape closes; picking fires onValueChange + onPick
 *  and closes the list. The SearchBox rides the same suggestion rhythm
 *  with its own chrome; this is the form-control tier. */
export function Combobox({
  options,
  suggestions,
  value,
  defaultValue,
  onValueChange,
  allowFreeText,
  onPick,
  placeholder,
  disabled,
  invalid,
  className,
  label,
}: ComboboxProps) {
  const [inner, setInner] = useState(defaultValue ?? "");
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const ref = useRef<HTMLInputElement>(null);
  const inputId = useId();
  const listboxId = `${inputId}-listbox`;
  const current = value ?? inner;
  const source = options ?? [];
  const list = suggestions ? suggestions(text) : source;
  const filtered = suggestions
    ? list
    : text
      ? list.filter((o) =>
          typeof o.label === "string"
            ? o.label.toLowerCase().includes(text.toLowerCase())
            : o.value.toLowerCase().includes(text.toLowerCase()),
        )
      : list;
  const currentLabel = source.find((o) => o.value === current)?.label;
  const display = text || (typeof currentLabel === "string" ? currentLabel : current);

  const commit = (option: ComboboxOption) => {
    setText("");
    setActive(-1);
    if (value === undefined) setInner(option.value);
    onValueChange?.(option.value);
    onPick?.(option.value);
    setOpen(false);
    ref.current?.focus();
  };

  return (
    <span className={cn("relative inline-flex w-full", className)}>
      <input
        role="combobox"
        aria-activedescendant={active >= 0 && filtered[active] ? `${listboxId}-${active}` : undefined}
        aria-autocomplete="list"
        aria-controls={open && filtered.length > 0 ? listboxId : undefined}
        aria-expanded={open && filtered.length > 0}
        aria-haspopup="listbox"
        aria-invalid={invalid || undefined}
        aria-label={label}
        className={cn(INPUT, "h-10 w-full", invalid ? INPUT_INVALID : INPUT_IDLE, disabled && "opacity-40")}
        disabled={disabled}
        id={inputId}
        onBlur={() => {
          const free = text.trim();
          if (allowFreeText && free) {
            commit({ value: free, label: free });
          } else {
            setText("");
            setActive(-1);
            setOpen(false);
          }
        }}
        onChange={(event) => {
          setText(event.target.value);
          setActive(-1);
          setOpen(true);
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown") {
            event.preventDefault();
            setOpen(true);
            setActive((a) => Math.min(a + 1, filtered.length - 1));
          } else if (event.key === "ArrowUp") {
            event.preventDefault();
            setActive((a) => Math.max(a - 1, -1));
          } else if (event.key === "Enter") {
            const option = active >= 0 ? filtered[active] : filtered[0];
            if (option) {
              event.preventDefault();
              commit(option);
            }
          } else if (event.key === "Escape") {
            setOpen(false);
            setText("");
            setActive(-1);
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
        matchAnchorWidth
        variant="strong"
        className="max-h-64 p-1"
        onClose={() => setOpen(false)}
        open={open && filtered.length > 0}
      >
        <div aria-label={label} id={listboxId} role="listbox">
          {filtered.map((option, i) => (
            <button
              aria-selected={i === active}
              className={cn(MENU_ROW, i === active ? "bg-accent-soft text-accent" : "text-ink")}
              id={`${listboxId}-${i}`}
              key={option.value}
              onMouseDown={(event) => {
                event.preventDefault();
                commit(option);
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
