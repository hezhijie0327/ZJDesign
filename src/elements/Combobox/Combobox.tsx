import { type ReactNode, useEffect, useId, useRef, useState } from "react";

import { Button } from "../../atoms/Button/Button.tsx";
import { cn } from "../../styles/cn.ts";
import { INPUT, INPUT_IDLE, INPUT_INVALID, MENU_ROW } from "../../styles/fragments.ts";
import { Popover } from "../Popover/Popover.tsx";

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
  /** DOM id on the input (`<Field htmlFor>` association) */
  id?: string;
}

/** Combobox: the family typeahead — type-to-filter over a static option
 *  list (`options`) or ask a per-keystroke source (`suggestions`). Arrow
 *  keys move the highlight, Enter commits it (or the raw text with
 *  `allowFreeText`), Escape closes; picking fires onValueChange + onPick
 *  and closes the list.
 *
 *  Engine note (Q2 native exception for form-contract comboboxes): APG
 *  comboboxes expose `HTMLInputElement.value`, `name` form submission and
 *  input `ref` contracts that hosts and `<Field htmlFor>` rely on — a
 *  contenteditable surface has no `.value` property. So the input stays
 *  native on the shared `INPUT` optical shell (shared focus-within /
 *  invalid rings), and options ride `<Button variant="bare">`. */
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
  id,
}: ComboboxProps) {
  const [inner, setInner] = useState(defaultValue ?? "");
  /** null = idle (show committed label); string (including "") = live user draft */
  const [text, setText] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const ref = useRef<HTMLInputElement>(null);
  const rootRef = useRef<HTMLSpanElement>(null);
  const autoId = useId();
  const inputId = id ?? autoId;
  const listboxId = `${inputId}-listbox`;
  const current = value ?? inner;
  const source = options ?? [];
  const list = suggestions ? suggestions(text ?? "") : source;
  const filtered = suggestions
    ? list
    : text
      ? list.filter((o) =>
          typeof o.label === "string"
            ? o.label.toLowerCase().includes(text.toLowerCase())
            : o.value.toLowerCase().includes(text.toLowerCase()),
        )
      : list;

  // Remember labels of values seen in options or fetched suggestions so a
  // committed suggestion value displays its label even after `text` clears
  // and the next `suggestions(text)` call no longer returns that row.
  const labelCacheRef = useRef<Map<string, ReactNode>>(new Map());
  for (const option of source) {
    labelCacheRef.current.set(option.value, option.label);
  }
  for (const option of list) {
    labelCacheRef.current.set(option.value, option.label);
  }

  const lastPropValueRef = useRef(value);
  useEffect(() => {
    if (value !== undefined && lastPropValueRef.current !== value) {
      lastPropValueRef.current = value;
      setText(null);
      setActive(-1);
    }
  }, [value]);

  const cachedLabel = labelCacheRef.current.get(current);
  const display = text ?? (typeof cachedLabel === "string" ? cachedLabel : current);

  const commit = (option: ComboboxOption, focusBack = true) => {
    setText(null);
    setActive(-1);
    if (value === undefined) setInner(option.value);
    onValueChange?.(option.value);
    onPick?.(option.value);
    setOpen(false);
    if (focusBack) ref.current?.focus();
  };

  return (
    <span className={cn("relative inline-flex w-full", className)} ref={rootRef}>
      <input
        role="combobox"
        aria-activedescendant={open && active >= 0 && filtered[active] ? `${listboxId}-${active}` : undefined}
        aria-autocomplete="list"
        aria-controls={open && filtered.length > 0 ? listboxId : undefined}
        aria-expanded={open && filtered.length > 0}
        aria-haspopup="listbox"
        aria-invalid={invalid || undefined}
        aria-label={label}
        className={cn(
          INPUT,
          "h-10 w-full",
          invalid ? cn(INPUT_INVALID, "focus:border-danger focus:ring-2 focus:ring-danger/20") : INPUT_IDLE,
          disabled && "opacity-40",
        )}
        disabled={disabled}
        id={inputId}
        onBlur={(event) => {
          const next = event.relatedTarget as Node | null;
          if (
            next &&
            (rootRef.current?.contains(next) ||
              document.getElementById(listboxId)?.contains(next) ||
              next === ref.current)
          ) {
            return;
          }
          const free = (text ?? "").trim();
          if (allowFreeText && free && text !== null) {
            commit({ value: free, label: free }, false);
          } else {
            setText(null);
            setActive(-1);
            setOpen(false);
          }
        }}
        onChange={(event) => {
          setText(event.target.value);
          setActive(-1);
          setOpen(true);
        }}
        onFocus={() => {
          if (!disabled) setOpen(true);
        }}
        onKeyDown={(event) => {
          if (event.nativeEvent.isComposing || event.keyCode === 229) return;
          if (event.key === "ArrowDown") {
            event.preventDefault();
            setOpen(true);
            setActive((a) => (filtered.length === 0 ? -1 : (a + 1) % filtered.length));
          } else if (event.key === "ArrowUp") {
            event.preventDefault();
            setOpen(true);
            setActive((a) => (filtered.length === 0 ? -1 : a <= 0 ? filtered.length - 1 : a - 1));
          } else if (event.key === "Enter") {
            const option = active >= 0 ? filtered[active] : open ? filtered[0] : undefined;
            if (option) {
              event.preventDefault();
              commit(option);
            }
          } else if (event.key === "Escape") {
            setOpen(false);
            setText(null);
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
        className="p-1"
        style={{ maxHeight: 256 }}
        onClose={() => {
          setOpen(false);
          setText(null);
          setActive(-1);
        }}
        open={open && filtered.length > 0}
      >
        <div aria-label={label} id={listboxId} role="listbox">
          {filtered.map((option, i) => (
            <Button
              aria-selected={i === active}
              className={cn(MENU_ROW, i === active ? "bg-accent-soft text-accent" : "text-ink")}
              id={`${listboxId}-${i}`}
              key={option.value}
              onMouseDown={(event) => {
                event.preventDefault();
                commit(option);
              }}
              role="option"
              tabIndex={-1}
              type="button"
              variant="bare"
            >
              {option.label}
            </Button>
          ))}
        </div>
      </Popover>
    </span>
  );
}
