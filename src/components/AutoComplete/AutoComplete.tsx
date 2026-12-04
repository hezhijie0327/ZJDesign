import { type ReactNode, useId, useRef, useState } from "react";

import { cn } from "../../styles/index.ts";
import { Popover } from "../Popover/index.ts";

export interface AutoCompleteOption {
  value: string;
  label: ReactNode;
}

export interface AutoCompleteProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** The suggestion source (called per keystroke — the caller filters) */
  suggestions: (query: string) => readonly AutoCompleteOption[];
  onPick?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  label: string;
}

/** AutoComplete: the generic type-ahead input (the SearchBox rhythm minus
 *  the search chrome) — suggestions from a per-keystroke callback, Enter
 *  commits the highlighted option, plain typing stays the value. */
export function AutoComplete({
  value,
  defaultValue,
  onValueChange,
  suggestions,
  onPick,
  placeholder,
  disabled,
  className,
  label,
}: AutoCompleteProps) {
  const [inner, setInner] = useState(defaultValue ?? "");
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const ref = useRef<HTMLInputElement>(null);
  const id = useId();
  const current = value ?? inner;
  const options = suggestions(text);

  const commit = (option: AutoCompleteOption) => {
    setText("");
    if (value === undefined) setInner(option.value);
    onValueChange?.(option.value);
    onPick?.(option.value);
    setOpen(false);
    setActive(-1);
    ref.current?.focus();
  };

  return (
    <span className={cn("relative inline-flex w-full", className)}>
      <input
        aria-activedescendant={active >= 0 && options[active] ? `${id}-${active}` : undefined}
        aria-autocomplete="list"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={label}
        className={cn(
          "h-10 w-full rounded-lg border bg-surface px-3 text-sm text-ink transition-colors outline-none placeholder:text-ink-3 focus:ring-2 focus:ring-accent/30",
          "border-line focus:border-ink-3/40",
          disabled && "opacity-40",
        )}
        disabled={disabled}
        onBlur={() => {
          setOpen(false);
          setActive(-1);
        }}
        onChange={(event) => {
          setText(event.target.value);
          setOpen(true);
          setActive(-1);
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown") {
            event.preventDefault();
            setOpen(true);
            setActive((a) => Math.min(a + 1, options.length - 1));
          } else if (event.key === "ArrowUp") {
            event.preventDefault();
            setActive((a) => Math.max(a - 1, -1));
          } else if (event.key === "Enter") {
            const option = active >= 0 ? options[active] : options[0];
            if (option) {
              event.preventDefault();
              commit(option);
            }
          } else if (event.key === "Escape") {
            setOpen(false);
          }
        }}
        placeholder={placeholder}
        ref={ref}
        type="text"
        value={text || (typeof current === "string" ? current : "")}
      />
      <Popover
        align="start"
        anchorRef={ref}
        className="max-h-64 w-full min-w-max p-1"
        onClose={() => setOpen(false)}
        open={open && options.length > 0}
      >
        <div aria-label={label} id={id} role="listbox">
          {options.map((option, i) => (
            <button
              aria-selected={i === active}
              className={cn(
                "flex w-full items-center rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-surface-2",
                i === active ? "bg-accent-soft text-accent" : "text-ink",
              )}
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
