import { Search, X } from "lucide-react";
import { type KeyboardEvent, type ReactNode, useCallback, useEffect, useId, useRef, useState } from "react";

import { Button } from "../../atoms/Button/Button.tsx";
import { IconButton } from "../../atoms/IconButton/IconButton.tsx";
import { Image } from "../../atoms/Image/Image.tsx";
import type { TipTapEditorProps } from "../../editor/tiptap/TipTapEditor.tsx";
import { TipTapEditor } from "../../editor/tiptap/TipTapEditor.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { INPUT, INPUT_FOCUS_WITHIN, INPUT_INVALID, MENU_ROW } from "../../styles/fragments.ts";
import { useOverlayPanel } from "../Drawer/overlayPanel.ts";
import { Popover } from "../Popover/Popover.tsx";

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
  value: string;
  onChange: (value: string) => void;
  /** Submit (Enter on a single-line field or the gold circle); query is current value */
  onSubmit?: (query: string) => void;
  suggestions?: SearchSuggestion[];
  onSuggestionSelect?: (suggestion: SearchSuggestion) => void;
  activeIndex?: number;
  onSuggestionHover?: (index: number) => void;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  listboxId?: string;
  suggestionsLabel?: string;
  placeholder?: string;
  label?: string;
  /** Capsule only: hide the gold submit circle (replaces the ambiguous boolean `bare` prop) */
  hideSubmit?: boolean;
  /** "capsule": h-12 search pill (form role=search, magnifier, clear, gold submit).
   *  "panel": bordered field filter with magnifier + clear (no form element).
   *  "bare": chrome-less inline composer surface dressed by a wrapping card.
   *  "field": generic TipTap single/multi-line text input on the INPUT optical
   *  field shell (prefix/suffix slots, invalid/disabled, no search role or
   *  magnifier by default — prompt, quantity, title, clarify inputs). */
  variant?: "capsule" | "panel" | "bare" | "field";
  /** Field variant leading slot (icon/unit) */
  prefix?: ReactNode;
  /** Field variant trailing slot (unit/action — plus clear when value non-empty? Clear renders beside suffix) */
  suffix?: ReactNode;
  /** Field variant invalid ring */
  invalid?: boolean;
  /** Disabled input (native field state + TipTap editable=false) */
  disabled?: boolean;
  /** Text serialization on multi-line surfaces ("field" defaults to "text";
   *  "bare" composer defaults to TipTap markdown so its toolbar works). */
  format?: TipTapEditorProps["format"];
  /** DOM id placed on the contenteditable surface */
  id?: string;
  onClear?: () => void;
  clearLabel?: string;
  submitLabel?: string;
  onKeyDown?: (event: KeyboardEvent<HTMLElement>) => void;
  onKeyDownCapture?: TipTapEditorProps["onKeyDownCapture"];
  editableProps?: TipTapEditorProps["editableProps"];
  editableRef?: (el: HTMLDivElement | null) => void;
  ghostText?: string | null;
  singleLine?: boolean;
  toolbar?: boolean;
  compact?: boolean;
  dense?: boolean;
  maxHeight?: string;
  footer?: ReactNode;
  panelMaxHeight?: number;
  className?: string;
}

/** The family's ONE TipTap field derivative: search capsules, filter fields,
 *  inline ask composers and generic pure-text fields all mount this TipTap
 *  engine on shared optical field shells (`INPUT` / `INPUT_FOCUS_WITHIN`).
 *  Buttons compose `IconButton`/`Button`, thumbnails compose `Image`, and the
 *  suggestion listbox floats in a portaled `Popover` (never clipped by
 *  overflow-hidden cards, never nested inside host `<form>` elements). */
export function SearchBox(props: SearchBoxProps) {
  const {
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
    suggestionsLabel,
    placeholder,
    label,
    hideSubmit = false,
    variant = "capsule",
    prefix,
    suffix,
    invalid = false,
    disabled = false,
    format,
    id,
    onClear,
    clearLabel,
    submitLabel,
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
    panelMaxHeight = 384,
    className,
  } = props;
  const t = useZjT();
  const autoListboxId = useId();
  const listId = listboxId ?? autoListboxId;
  const panelDomId = `${listId}-popover`;
  const overlayPanel = useOverlayPanel();
  const [innerOpen, setInnerOpen] = useState(false);
  const [innerActive, setInnerActive] = useState(-1);
  const isOpen = open ?? innerOpen;
  const activeControlled = props.activeIndex !== undefined;
  const active = activeControlled ? activeIndex : innerActive;
  const setOpen = useCallback(
    (next: boolean) => {
      if (!next) setInnerActive(-1);
      if (open === undefined) {
        setInnerOpen(next);
      }
      onOpenChange?.(next);
    },
    [open, onOpenChange],
  );

  const rootRef = useRef<HTMLDivElement>(null);
  const editableDom = useRef<HTMLDivElement | null>(null);
  const setEditable = useCallback(
    (el: HTMLDivElement | null) => {
      editableDom.current = el;
      editableRef?.(el);
    },
    [editableRef],
  );

  const isPanel = variant === "panel";
  const isBareVariant = variant === "bare";
  const isField = variant === "field";
  const singleLineFinal = singleLine ?? !isBareVariant;
  const toolbarFinal = toolbar ?? (isBareVariant && !singleLineFinal);
  const compactFinal = compact ?? !isBareVariant;

  const resolvedPlaceholder = placeholder ?? (isField ? "" : t("search.placeholder"));
  const resolvedLabel = label ?? t("search.inputLabel");
  const resolvedClearLabel = clearLabel ?? t("searchbox.clear");
  const resolvedSubmitLabel = submitLabel ?? t("searchbox.submit");
  const resolvedSuggestionsLabel = suggestionsLabel ?? t("searchbox.suggestions");

  const setActive = (next: number) => {
    if (!activeControlled) setInnerActive(next);
  };

  const pick = (suggestion: SearchSuggestion) => {
    setActive(-1);
    onChange(suggestion.value);
    setOpen(false);
    onSuggestionSelect?.(suggestion);
  };

  const suggestionCount = suggestions?.length ?? 0;
  const hasSuggestions = !isField && !isPanel && suggestionCount > 0;
  const showPanel = !isPanel && isOpen && (suggestionCount > 0 || Boolean(footer));
  const lastSuggestions = useRef<SearchSuggestion[]>(suggestions ?? []);
  if (suggestions && suggestions.length > 0) {
    lastSuggestions.current = suggestions;
  }
  const panelSuggestions = showPanel ? (suggestions ?? []) : lastSuggestions.current;

  const prevSuggestionCountRef = useRef(suggestionCount);
  useEffect(() => {
    if (prevSuggestionCountRef.current !== suggestionCount) {
      prevSuggestionCountRef.current = suggestionCount;
      setInnerActive(-1);
    }
  }, [suggestionCount]);

  const suggestionListProps: TipTapEditorProps["editableProps"] = hasSuggestions
    ? {
        role: "combobox",
        "aria-autocomplete": "list",
        "aria-controls": listId,
        "aria-expanded": showPanel,
        "aria-activedescendant":
          showPanel && active >= 0 && active < panelSuggestions.length ? `${listId}-${active}` : undefined,
      }
    : {};

  const clear = () => {
    if (onClear) {
      onClear();
    } else {
      onChange("");
      setOpen(true);
    }
    editableDom.current?.focus();
  };

  const onRootBlur = (event: React.FocusEvent<HTMLDivElement>) => {
    const next = event.relatedTarget as Node | null;
    if (next && rootRef.current?.contains(next)) return;
    if (next && document.getElementById(panelDomId)?.contains(next)) return;
    setOpen(false);
  };

  const handleEditorCapture = (event: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event as KeyboardEvent<HTMLElement>);
    onKeyDownCapture?.(event);
    const composing = event.nativeEvent.isComposing || event.keyCode === 229;
    if (event.defaultPrevented || composing || disabled) return;

    if (hasSuggestions && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
      event.preventDefault();
      if (!isOpen) setOpen(true);
      if (suggestionCount === 0) return;
      const next =
        event.key === "ArrowDown"
          ? active < 0
            ? 0
            : (active + 1) % suggestionCount
          : active < 0
            ? suggestionCount - 1
            : (active - 1 + suggestionCount) % suggestionCount;
      setActive(next);
      return;
    }

    if (hasSuggestions && event.key === "Enter" && !event.shiftKey && showPanel && active >= 0) {
      const suggestion = suggestions?.[active];
      if (suggestion) {
        event.preventDefault();
        pick(suggestion);
        return;
      }
    }

    if (!onSubmit) return;
    const enterSubmits =
      singleLineFinal || isPanel || variant === "capsule"
        ? event.key === "Enter"
        : event.key === "Enter" && (event.metaKey || event.ctrlKey);
    if (enterSubmits && !event.shiftKey) {
      event.preventDefault();
      setOpen(false);
      onSubmit(value);
    }
  };

  const shellFocusClass = invalid
    ? cn(INPUT_INVALID, "focus-within:border-danger focus-within:ring-2 focus-within:ring-danger/20")
    : INPUT_FOCUS_WITHIN;

  const fieldChrome = isBareVariant
    ? cn("relative w-full", singleLineFinal ? (dense ? "min-h-9" : "min-h-[3.25rem]") : "min-h-9")
    : isField
      ? cn(
          INPUT,
          "flex w-full gap-2",
          singleLineFinal ? "min-h-10 items-center py-1" : "min-h-16 items-start py-1",
          shellFocusClass,
          disabled && "pointer-events-none opacity-40",
        )
      : null;

  const controls = (
    <>
      <TipTapEditor
        className={cn(
          "min-w-0 flex-1",
          isPanel || (isField && singleLineFinal)
            ? "[&_.zjs-editor]:p-0"
            : !isBareVariant && "[&_.zjs-editor]:px-0 [&_.zjs-editor]:py-0.5",
        )}
        compact={compactFinal}
        disabled={disabled}
        editableProps={{
          ...(isField ? {} : { role: "searchbox" }),
          ...(id ? { id } : {}),
          "aria-label": resolvedLabel,
          ...(invalid ? { "aria-invalid": "true" } : {}),
          autoCapitalize: "none",
          spellCheck: false,
          ...suggestionListProps,
          ...editableProps,
        }}
        editableRef={setEditable}
        format={format ?? (isField ? "text" : undefined)}
        ghostText={ghostText}
        label={resolvedLabel}
        maxHeight={maxHeight}
        onChange={onChange}
        onKeyDownCapture={handleEditorCapture}
        placeholder={resolvedPlaceholder}
        singleLine={singleLineFinal}
        toolbar={toolbarFinal}
        value={value}
      />
      {suffix ? <span className="shrink-0 text-ink-3 [&>svg]:size-4">{suffix}</span> : null}
      {isPanel
        ? onClear !== undefined &&
          value.length > 0 && (
            <IconButton
              label={resolvedClearLabel}
              onClick={clear}
              size="xs"
              variant="bare"
              className="size-5 shrink-0 bg-transparent hover:bg-surface-2 hover:text-ink"
            >
              <X aria-hidden="true" className="size-3" />
            </IconButton>
          )
        : value.length > 0 && (
            <IconButton
              className={cn("shrink-0", isBareVariant && "mt-1", isField && "size-6")}
              label={resolvedClearLabel}
              onClick={clear}
              size={isField ? "xs" : "sm"}
            >
              <X aria-hidden="true" className={isBareVariant ? "size-4" : "size-3.5"} />
            </IconButton>
          )}
      {variant === "capsule" && !hideSubmit && (
        <IconButton label={resolvedSubmitLabel} type="submit" variant="primary">
          <Search aria-hidden="true" className="size-4" />
        </IconButton>
      )}
    </>
  );

  const leadingIcon =
    !isBareVariant && !isField ? (
      <Search aria-hidden="true" className={cn("shrink-0 text-ink-3", isPanel ? "size-3.5" : "size-4")} />
    ) : prefix ? (
      <span className="shrink-0 text-ink-3 [&>svg]:size-4">{prefix}</span>
    ) : null;

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: focus containment wrapper — inner TipTap contenteditable owns input role
    <div
      ref={rootRef}
      className={cn("w-full", variant === "capsule" || variant === "field" ? "relative" : "relative", className)}
      onBlur={onRootBlur}
      onFocus={() => {
        if (!isPanel && !disabled) setOpen(true);
      }}
    >
      {variant === "capsule" ? (
        <form
          role="search"
          className={cn(
            INPUT,
            shellFocusClass,
            "flex w-full items-center gap-1 rounded-full bg-surface shadow-card",
            hideSubmit ? "py-2 pe-2 ps-4" : "h-12 pe-2 ps-5",
            disabled && "pointer-events-none opacity-40",
          )}
          onSubmit={(event) => {
            event.preventDefault();
            if (disabled) return;
            setOpen(false);
            onSubmit?.(value);
          }}
        >
          {leadingIcon}
          {controls}
        </form>
      ) : variant === "bare" ? (
        <div className={cn("flex items-center gap-1", fieldChrome)}>{controls}</div>
      ) : (
        <div
          className={cn(
            "flex items-center gap-1",
            isPanel &&
              cn(
                INPUT,
                "w-full gap-2 px-3 py-2 text-control",
                shellFocusClass,
                disabled && "pointer-events-none opacity-40",
              ),
            fieldChrome,
          )}
        >
          {leadingIcon}
          {controls}
        </div>
      )}

      {!isPanel ? (
        <Popover
          align="start"
          anchorRef={rootRef}
          className="overflow-y-auto"
          container={overlayPanel}
          id={panelDomId}
          matchAnchorWidth
          onClose={() => setOpen(false)}
          open={showPanel}
          side="auto"
          style={{ maxHeight: panelMaxHeight }}
          variant="strong"
        >
          {panelSuggestions.length > 0 ? (
            <div aria-label={resolvedSuggestionsLabel} id={listId} role="listbox">
              {panelSuggestions.map((suggestion, index) => (
                <Button
                  aria-selected={index === active}
                  className={cn(MENU_ROW, "gap-2.5", index === active && "bg-surface-2/60")}
                  id={`${listId}-${index}`}
                  key={suggestion.value}
                  onMouseDown={(event) => {
                    event.preventDefault();
                    pick(suggestion);
                  }}
                  onMouseEnter={() => {
                    setActive(index);
                    onSuggestionHover?.(index);
                  }}
                  role="option"
                  tabIndex={-1}
                  variant="bare"
                >
                  {suggestion.image ? (
                    <Image
                      alt=""
                      className="size-9 shrink-0 rounded-lg object-cover"
                      fallback={<Search aria-hidden="true" className="size-3.5" />}
                      fallbackClassName="size-9 shrink-0 rounded-lg"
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
                </Button>
              ))}
            </div>
          ) : null}
          {footer}
        </Popover>
      ) : null}
    </div>
  );
}
