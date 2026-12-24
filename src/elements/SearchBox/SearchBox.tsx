import { Search, X } from "lucide-react";
import type { CSSProperties, KeyboardEvent, ReactNode } from "react";
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";

import { TipTapEditor, type TipTapEditorProps } from "../../editor/tiptap/TipTapEditor.tsx";
import { useExitPresence } from "../../hooks/index.ts";
import { cn, ICON_BTN, MENU, MENU_ROW } from "../../styles/index.ts";

const PANEL_MAX = 384;

export interface SearchSuggestion {
  /** Suggestion value handed back through onChange / onSuggestionSelect */
  value: string;
  /** Primary text */
  label: string;
  /** Rich row: display title (defaults to label) */
  title?: string;
  /** Rich row: muted second line */
  subtitle?: string;
  /** Rich row: thumbnail URL */
  image?: string;
}

export interface SearchBoxProps {
  /** Controlled value (family contract: state stays with the caller) */
  value: string;
  onChange: (value: string) => void;
  /** Submit (Enter or the gold circle); the query is the current value */
  onSubmit?: (query: string) => void;
  /** Autocomplete suggestions; rendered as the listbox panel under the
   *  field (capsule and bare variants) */
  suggestions?: SearchSuggestion[];
  onSuggestionSelect?: (suggestion: SearchSuggestion) => void;
  /** The highlighted suggestion (the host's arrow-key walk; -1 = none) */
  activeIndex?: number;
  /** Hover over a suggestion row (the host mirrors the walk) */
  onSuggestionHover?: (index: number) => void;
  /** Controlled panel visibility (omit: the field's own focus/blur) */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** The listbox id (`aria-controls` / `aria-activedescendant` target) */
  listboxId?: string;
  /** The listbox's accessible label (defaults to "Suggestions") */
  suggestionsLabel?: string;
  placeholder?: string;
  /** Accessible label (defaults to "Search") */
  label?: string;
  /** Capsule only: hide the gold submit circle (inline form) */
  bare?: boolean;
  /** "capsule" (default): the h-12 pill with the leading magnifier, clear
   *  button and gold submit circle. "panel": the panel-scale filter field —
   *  a bordered rounded-field chip with the magnifier and a one-tap clear,
   *  13px type, no submit, no suggestion list. "bare": the inline form —
   *  no shell chrome, a bare editor surface a wrapping card dresses (the
   *  AI ask composer). */
  variant?: "capsule" | "panel" | "bare";
  /** The clear button's semantics; when provided the button calls this
   *  instead of the default onChange("") */
  onClear?: () => void;
  /** The clear button's accessible label (defaults to "Clear") */
  clearLabel?: string;
  /** The submit circle's accessible label (defaults to "Submit search") */
  submitLabel?: string;
  /** Extra key handling forwarded from the field (Escape clears, Enter
   *  submits — the consumer owns its own semantics). Runs in the capture
   *  phase before the field's own Enter submit. */
  onKeyDown?: (event: KeyboardEvent<HTMLElement>) => void;
  /** Capture-phase key handler with the full event (the combobox driver:
   *  arrows/Escape/Enter/Alt+Enter); runs BEFORE the editor's own keys. */
  onKeyDownCapture?: TipTapEditorProps["onKeyDownCapture"];
  /** Extra editor attributes merged over the defaults (combobox ARIA) */
  editableProps?: TipTapEditorProps["editableProps"];
  /** Callback ref to the contenteditable surface */
  editableRef?: (el: HTMLDivElement | null) => void;
  /** The keyboard-navigated candidate's remainder after the caret (the PM
   *  ghost decoration — it never enters the value) */
  ghostText?: string | null;
  /** Override the editor's single-line mode (default: true except bare) */
  singleLine?: boolean;
  /** Show the markdown toolbar (the bare variant's composer) */
  toolbar?: boolean;
  /** The editor's compact tier (default: true except bare) */
  compact?: boolean;
  /** Bare variant: the dense one-line row (min-h-9) instead of the tall
   *  composer row (min-h-[3.25rem]) */
  dense?: boolean;
  /** Editor max height (the bare variant's composer cap) */
  maxHeight?: string;
  /** The panel's trailing slot (the ask-AI hop row etc.) */
  footer?: ReactNode;
  /** Panel max height in px (default 384, tightened to the viewport) */
  panelMaxHeight?: number;
  className?: string;
}

/** The family search box: every input of the family is the ONE TipTap
 *  engine — this element is its single-line FORM (the ask surfaces in the
 *  apps are the composer forms of the same engine). Three variants: the
 *  h-12 capsule (leading magnifier, clear button, gold submit circle, the
 *  MENU suggestion listbox under it), the panel filter field
 *  (`variant="panel"`), and the chrome-less inline form (`variant="bare"`,
 *  a wrapping card dresses it). Hosts that drive a server-side suggestion
 *  stream wire the combobox state through: `open` / `activeIndex` /
 *  `ghostText` / `footer` / `editableProps` / `onKeyDownCapture`. */
export function SearchBox({
  value,
  onChange,
  onSubmit,
  suggestions,
  onSuggestionSelect,
  activeIndex = -1,
  onSuggestionHover,
  open,
  onOpenChange,
  listboxId,
  suggestionsLabel = "Suggestions",
  placeholder = "Search",
  label = "Search",
  bare = false,
  variant = "capsule",
  onClear,
  clearLabel = "Clear",
  submitLabel = "Submit search",
  onKeyDown,
  onKeyDownCapture,
  editableProps,
  editableRef,
  ghostText = null,
  singleLine,
  toolbar,
  compact,
  dense = false,
  maxHeight,
  footer,
  panelMaxHeight = PANEL_MAX,
  className,
}: SearchBoxProps) {
  const autoListboxId = useId();
  const listId = listboxId ?? autoListboxId;
  const [innerOpen, setInnerOpen] = useState(false);
  const isOpen = open ?? innerOpen;
  const setOpen = useCallback(
    (next: boolean) => {
      if (open === undefined) {
        setInnerOpen(next);
      }
      onOpenChange?.(next);
    },
    [open, onOpenChange],
  );
  const rootRef = useRef<HTMLDivElement>(null);
  const editableDom = useRef<HTMLDivElement | null>(null);
  const [editableEl, setEditableEl] = useState<HTMLDivElement | null>(null);
  const editableRefProp = useRef(editableRef);
  editableRefProp.current = editableRef;
  const setEditable = useCallback((el: HTMLDivElement | null) => {
    editableDom.current = el;
    setEditableEl(el);
    editableRefProp.current?.(el);
  }, []);

  const isPanel = variant === "panel";
  const isBareVariant = variant === "bare";
  const singleLineFinal = singleLine ?? !isBareVariant;
  const toolbarFinal = toolbar ?? (isBareVariant && !singleLineFinal);
  const compactFinal = compact ?? !isBareVariant;

  const pick = (suggestion: SearchSuggestion) => {
    onChange(suggestion.value);
    setOpen(false);
    onSuggestionSelect?.(suggestion);
  };

  // the dropdown rides the editable's focus (the engine owns the surface)
  useEffect(() => {
    if (isPanel || !editableEl) {
      return;
    }
    const onFocus = () => setOpen(true);
    const onBlur = () => setOpen(false);
    editableEl.addEventListener("focus", onFocus);
    editableEl.addEventListener("blur", onBlur);
    return () => {
      editableEl.removeEventListener("focus", onFocus);
      editableEl.removeEventListener("blur", onBlur);
    };
  }, [editableEl, isPanel, setOpen]);

  // the panel shows while there are suggestions OR the trailing slot; the
  // list stays mounted through its fade-out window (the exit presence)
  const showPanel = !isPanel && isOpen && ((suggestions?.length ?? 0) > 0 || Boolean(footer));
  const { render: renderPanel, closing } = useExitPresence(showPanel);
  const lastSuggestions = useRef<SearchSuggestion[]>(suggestions ?? []);
  if (suggestions && suggestions.length > 0) {
    lastSuggestions.current = suggestions;
  }
  const panelSuggestions = closing ? lastSuggestions.current : (suggestions ?? []);
  const panelRef = useRef<HTMLDivElement>(null);
  const [panelMax, setPanelMax] = useState(panelMaxHeight);
  useLayoutEffect(() => {
    if (!showPanel) {
      return;
    }
    const measure = () => {
      const panel = panelRef.current;
      const anchor = (panel?.offsetParent ?? null) as HTMLElement | null;
      if (!panel || !anchor) {
        return;
      }
      const rect = anchor.getBoundingClientRect();
      setPanelMax(Math.max(96, Math.min(panelMaxHeight, window.innerHeight - rect.bottom - 24)));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("resize", measure);
    };
  }, [showPanel, panelMaxHeight]);

  const clear = () => {
    if (onClear) {
      onClear();
    } else {
      onChange("");
      setOpen(true);
    }
    editableDom.current?.focus();
  };

  return (
    <div
      className={cn(
        isBareVariant ? "w-full" : "relative w-full",
        // the type tiers the retired input carried: the panel filter reads
        // 13px, the bare capsule 14px — the editor's compact base is 16px
        isPanel ? "[&_.zjs-editor]:text-control" : bare ? "[&_.zjs-editor]:text-sm" : "",
        className,
      )}
      ref={rootRef}
    >
      <form
        className={cn(
          "flex items-center gap-1",
          isPanel
            ? "w-full gap-2 rounded-field border border-line bg-surface px-3 py-2 transition-colors focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/25"
            : isBareVariant
              ? cn(
                  "relative w-full gap-1",
                  singleLineFinal
                    ? dense
                      ? "min-h-9 items-center"
                      : "min-h-[3.25rem] items-center"
                    : "min-h-9 items-start",
                )
              : cn(
                  "rounded-full border border-line bg-surface shadow-card transition-shadow focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/25",
                  bare ? "pe-2 ps-4 py-2" : "h-12 w-full pe-2 ps-5",
                ),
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
        {isBareVariant ? null : (
          <Search
            aria-hidden="true"
            className={cn("shrink-0 text-ink-3", isPanel ? "size-3.5" : bare ? "size-4" : "size-4.5")}
          />
        )}
        <TipTapEditor
          className="min-w-0 flex-1 rounded-none border-transparent bg-transparent shadow-none focus-within:border-transparent"
          compact={compactFinal}
          // the filter field is a PLAIN single-line surface: no toolbar, no
          // slash palette, no bubble (the composer hosts opt into those)
          editableProps={{
            "aria-label": label,
            autoCapitalize: "none",
            role: "searchbox",
            spellCheck: false,
            ...editableProps,
          }}
          editableRef={setEditable}
          ghostText={ghostText}
          label={label}
          maxHeight={maxHeight}
          onChange={onChange}
          onKeyDownCapture={(event) => {
            onKeyDown?.(event as KeyboardEvent<HTMLElement>);
            onKeyDownCapture?.(event);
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
          singleLine={singleLineFinal}
          toolbar={toolbarFinal}
          value={value}
        />
        {isPanel
          ? onClear !== undefined &&
            value.length > 0 && (
              <button
                aria-label={clearLabel}
                className="grid size-5 shrink-0 place-items-center rounded-full text-ink-3 transition-colors hover:bg-surface-2 hover:text-ink"
                onClick={clear}
                title={clearLabel}
                type="button"
              >
                <X aria-hidden="true" className="size-3" />
              </button>
            )
          : value.length > 0 && (
              <button
                aria-label={clearLabel}
                className={
                  isBareVariant
                    ? cn(ICON_BTN, "mt-1 shrink-0")
                    : "grid size-7 shrink-0 place-items-center rounded-full text-ink-2 hover:bg-surface-2"
                }
                onClick={clear}
                title={clearLabel}
                type="button"
              >
                <X aria-hidden="true" className={isBareVariant ? "size-4.5" : "size-4"} />
              </button>
            )}
        {!isPanel && !isBareVariant && !bare && (
          <button
            aria-label={submitLabel}
            className="grid size-9 shrink-0 place-items-center rounded-full bg-accent-strong text-accent-contrast shadow-card transition-all dur-base ease-spring hover:bg-accent-strong-hover active:scale-[0.975]"
            type="submit"
          >
            <Search aria-hidden="true" className="size-4.5" />
          </button>
        )}
      </form>

      {renderPanel && (panelSuggestions.length > 0 || footer) && (
        <div
          className={cn(
            "absolute inset-x-0 top-full z-90 mt-2 flex origin-top flex-col overflow-hidden",
            MENU,
            closing ? "pointer-events-none animate-glass-out" : "animate-glass-in",
          )}
          ref={panelRef}
          style={
            {
              maxHeight: panelMax,
              "--glass-in-x": "0px",
              "--glass-in-y": "-0.25rem",
            } as CSSProperties
          }
        >
          {panelSuggestions.length > 0 ? (
            <div
              aria-label={suggestionsLabel}
              className="min-h-0 flex-1 overflow-auto"
              id={listId}
              inert={closing || undefined}
              role="listbox"
            >
              {panelSuggestions.map((suggestion, index) => (
                <div key={suggestion.value}>
                  {/* option role on the button: role=option must not nest
                      interactive descendants (activedescendant targets this id) */}
                  <button
                    aria-selected={index === activeIndex}
                    className={cn(MENU_ROW, "gap-2.5", index === activeIndex && "bg-surface-2/60")}
                    id={`${listId}-${index}`}
                    onMouseDown={(event) => {
                      // blur fires before click — keep the list mounted through the pick
                      event.preventDefault();
                      pick(suggestion);
                    }}
                    onMouseEnter={() => onSuggestionHover?.(index)}
                    role="option"
                    type="button"
                  >
                    {suggestion.image ? (
                      <img
                        alt=""
                        className="size-9 shrink-0 rounded-lg object-cover"
                        onError={(event) => {
                          // a dead thumbnail never leaves a broken-image glyph
                          event.currentTarget.style.visibility = "hidden";
                        }}
                        referrerPolicy="no-referrer"
                        src={suggestion.image}
                      />
                    ) : (
                      <Search aria-hidden="true" className="size-3.5 shrink-0 text-ink-3" />
                    )}
                    <span className="flex min-w-0 flex-col">
                      <span className="truncate" dir="auto">
                        {suggestion.title ?? suggestion.label}
                      </span>
                      {suggestion.subtitle ? (
                        <span className="truncate text-xs text-ink-3" dir="auto">
                          {suggestion.subtitle}
                        </span>
                      ) : null}
                    </span>
                  </button>
                </div>
              ))}
            </div>
          ) : null}
          {footer}
        </div>
      )}
    </div>
  );
}
