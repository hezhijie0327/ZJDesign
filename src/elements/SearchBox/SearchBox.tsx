import { Search, X } from "lucide-react";
import type { KeyboardEvent } from "react";
import { useEffect, useRef, useState } from "react";

import { TipTapEditor } from "../../editor/tiptap/TipTapEditor.tsx";
import { CARD_FLAT, cn, DIVIDE_LIST } from "../../styles/index.ts";

const CARD_LIST = cn(CARD_FLAT, DIVIDE_LIST);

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
  /** Extra key handling forwarded from the field (Escape clears, Enter
   *  submits — the consumer owns its own semantics). Runs in the capture
   *  phase before the field's own Enter submit. */
  onKeyDown?: (event: KeyboardEvent<HTMLElement>) => void;
  className?: string;
}

/** The family search box: every input of the family is the ONE TipTap
 *  engine — this element is its single-line FORM (the ask surfaces in the
 *  apps are the composer forms of the same engine). The h-12 capsule
 *  (hairline + soft shadow) with a gold submit circle, clear button, and
 *  the CARD suggestion list under it — or the panel filter field via
 *  variant="panel". The public contract is unchanged from the retired
 *  native-input version; only the surface moved to the editor. */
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
  const editableRef = useRef<HTMLDivElement | null>(null);

  const pick = (suggestion: NonNullable<SearchBoxProps["suggestions"]>[number]) => {
    onChange(suggestion.value);
    setOpen(false);
    onSuggestionSelect?.(suggestion);
  };

  // the dropdown rides the editable's focus (the engine owns the surface)
  useEffect(() => {
    const dom = editableRef.current;
    if (!dom) {
      return;
    }
    const onFocus = () => setOpen(true);
    const onBlur = () => setOpen(false);
    dom.addEventListener("focus", onFocus);
    dom.addEventListener("blur", onBlur);
    return () => {
      dom.removeEventListener("focus", onFocus);
      dom.removeEventListener("blur", onBlur);
    };
  }, []);

  const panel = variant === "panel";

  return (
    <div
      className={cn(
        "relative",
        // the type tiers the retired input carried: the panel filter reads
        // 13px, the bare capsule 14px — the editor's compact base is 16px
        panel ? "[&_.zjs-editor]:text-control" : bare ? "[&_.zjs-editor]:text-sm" : "",
        className,
      )}
      ref={rootRef}
    >
      <form
        className={cn(
          "flex items-center gap-1",
          panel
            ? "w-full gap-2 rounded-xl border border-line bg-surface px-3 py-2 transition-colors focus-within:border-accent"
            : "rounded-full border border-line bg-surface shadow-card transition-shadow focus-within:border-ink-3/40",
          !panel && (bare ? "pe-2 ps-4 py-2" : "h-12 w-full pe-2 ps-5"),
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
        <TipTapEditor
          className="min-w-0 flex-1 rounded-none border-transparent bg-transparent shadow-none focus-within:border-transparent"
          compact={true}
          // the filter field is a PLAIN single-line surface: no toolbar, no
          // slash palette, no bubble (the composer hosts opt into those)
          toolbar={false}
          editableProps={{
            "aria-label": label,
            autoCapitalize: "none",
            role: "searchbox",
            spellCheck: false,
          }}
          editableRef={editableRef}
          label={label}
          onChange={onChange}
          onKeyDownCapture={(event) => {
            onKeyDown?.(event as KeyboardEvent<HTMLElement>);
            // the consumer's forwarded handler owns its Enter semantics when
            // it prevents the default (TagGraphView's graph jump); otherwise
            // the capsule's Enter submits
            if (event.key === "Enter" && !event.defaultPrevented && onSubmit) {
              event.preventDefault();
              setOpen(false);
              onSubmit(value);
            }
          }}
          placeholder={placeholder}
          singleLine={true}
          value={value}
        />
        {panel
          ? onClear !== undefined &&
            value.length > 0 && (
              <button
                aria-label={clearLabel}
                className="grid size-5 shrink-0 place-items-center rounded-full text-ink-3 transition-colors hover:bg-surface-2 hover:text-ink"
                onClick={() => {
                  onClear?.();
                  editableRef.current?.focus();
                }}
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
                  editableRef.current?.focus();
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

      {hasSuggestionsUi(variant, suggestions, open) && (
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

function hasSuggestionsUi(
  variant: SearchBoxProps["variant"],
  suggestions: SearchBoxProps["suggestions"],
  open: boolean,
): boolean {
  return variant === "capsule" && (suggestions?.length ?? 0) > 0 && open;
}
