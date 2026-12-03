import { Search, X } from "lucide-react";
import type { KeyboardEvent } from "react";
import { useRef, useState } from "react";

import { cn } from "../../styles/index.ts";

const CARD_LIST = "rounded-2xl border border-line bg-surface divide-y divide-line/70";

export interface SearchSuggestion {
  /** Suggestion value handed back through onSelect */
  value: string;
  label: string;
}

export interface SearchBoxProps {
  /** Controlled value (family contract: state stays with the caller) */
  value: string;
  onChange: (value: string) => void;
  /** Submit (Enter or the gold circle); the query is the current value */
  onSubmit?: (query: string) => void;
  /** Autocomplete suggestions; rendered as the CARD list under the capsule
   *  (capsule variant only) */
  suggestions?: SearchSuggestion[];
  onSuggestionSelect?: (suggestion: SearchSuggestion) => void;
  placeholder?: string;
  /** Accessible label (defaults to "Search") */
  label?: string;
  /** Hide the gold submit circle (bare inline form) */
  bare?: boolean;
  /** "capsule" (default): the h-12 hero capsule with the gold submit
   *  circle. "panel": the panel-scale filter field — a bordered rounded-xl
   *  chip with the magnifier and a one-tap clear, 13px type, no submit,
   *  no suggestion list (the drawer/inspector search tier). */
  variant?: "capsule" | "panel";
  /** Panel variant: renders the in-field clear X while non-empty; the
   *  caller owns the semantics */
  onClear?: () => void;
  /** Panel variant: the clear X's accessible label (defaults to "Clear") */
  clearLabel?: string;
  /** Panel variant: extra key handling forwarded from the field (Escape
   *  clears, Enter submits — the consumer owns its own semantics) */
  onKeyDown?: (event: KeyboardEvent<HTMLInputElement>) => void;
  className?: string;
}

/** The family search box: the h-12 capsule (hairline + soft shadow) with a
 *  gold submit circle, clear button, and the CARD suggestion list under it
 *  (ghost-mirror styling stays app-side; the ZJSearch SearchBox extends
 *  this with its query mirrors and typed result panels) — or the panel
 *  filter field via variant="panel". */
export function SearchBox({
  value,
  onChange,
  onSubmit,
  suggestions,
  onSuggestionSelect,
  placeholder = "Search",
  label = "Search",
  bare = false,
  variant = "capsule",
  onClear,
  clearLabel = "Clear",
  onKeyDown,
  className,
}: SearchBoxProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const pick = (suggestion: NonNullable<SearchBoxProps["suggestions"]>[number]) => {
    onChange(suggestion.value);
    setOpen(false);
    onSuggestionSelect?.(suggestion);
  };

  const hasSuggestions = variant === "capsule" && (suggestions?.length ?? 0) > 0 && open;
  const panel = variant === "panel";

  return (
    <div className={cn("relative", className)} ref={rootRef}>
      <form
        className={cn(
          "flex items-center gap-1",
          panel
            ? "w-full gap-2 rounded-xl border border-line bg-surface px-3 py-2 transition-colors focus-within:border-accent"
            : "rounded-full border border-line bg-surface shadow-card transition-shadow focus-within:border-ink-3/40",
          !panel && (bare ? "pe-2 ps-4" : "h-12 w-full pe-2 ps-5"),
        )}
        onBlur={(event) => {
          if (!rootRef.current?.contains(event.relatedTarget as Node)) setOpen(false);
        }}
        onSubmit={(event) => {
          event.preventDefault();
          setOpen(false);
          onSubmit?.(value);
        }}
        role="search"
      >
        <Search
          aria-hidden="true"
          className={cn("shrink-0 text-ink-3", panel ? "size-3.5" : bare ? "size-4" : "size-4.5")}
        />
        <input
          aria-label={label}
          autoComplete="off"
          className={cn(
            "min-w-0 flex-1 bg-transparent text-ink outline-none placeholder:text-ink-3",
            panel ? "h-6 w-full text-[13px]" : bare ? "py-2 text-sm" : "h-full text-base",
          )}
          onBlur={() => setOpen(false)}
          onChange={(event) => {
            onChange(event.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
          type="search"
          value={value}
        />
        {panel
          ? onClear !== undefined &&
            value.length > 0 && (
              <button
                aria-label={clearLabel}
                className="grid size-5 shrink-0 place-items-center rounded-full text-ink-3 transition-colors hover:bg-surface-2 hover:text-ink"
                onClick={() => onClear?.()}
                title={clearLabel}
                type="button"
              >
                <X aria-hidden="true" className="size-3" />
              </button>
            )
          : value.length > 0 && (
              <button
                aria-label="Clear"
                className="grid size-7 shrink-0 place-items-center rounded-full text-ink-2 hover:bg-surface-2"
                onClick={() => {
                  onChange("");
                  setOpen(true);
                }}
                type="button"
              >
                <X aria-hidden="true" className="size-4" />
              </button>
            )}
        {!panel && !bare && (
          <button
            aria-label="Submit search"
            className="grid size-9 shrink-0 place-items-center rounded-full bg-accent-strong text-accent-contrast shadow-card transition-colors hover:bg-accent-strong-hover"
            type="submit"
          >
            <Search aria-hidden="true" className="size-4.5" />
          </button>
        )}
      </form>

      {hasSuggestions && (
        <div
          className={cn(
            CARD_LIST,
            "animate-fade-in absolute inset-x-0 top-[calc(100%+0.5rem)] z-90 overflow-y-auto overscroll-contain shadow-pop",
          )}
          role="listbox"
        >
          {suggestions!.map((suggestion) => (
            <button
              key={suggestion.value}
              className="group flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm text-ink transition-colors hover:bg-surface-2"
              onMouseDown={(event) => {
                // blur fires before click — keep the list mounted through the pick
                event.preventDefault();
                pick(suggestion);
              }}
              role="option"
              aria-selected={suggestion.value === value}
              type="button"
            >
              <Search aria-hidden="true" className="size-3.5 shrink-0 text-ink-3" />
              <span className="truncate">{suggestion.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
