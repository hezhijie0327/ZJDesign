import { ArrowUpRight, Search } from "lucide-react";
import {
  type KeyboardEvent as ReactKeyboardEvent,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";

import { Badge } from "../../atoms/Badge/Badge.tsx";
import { Button } from "../../atoms/Button/Button.tsx";
import { Kbd } from "../../atoms/Kbd/Kbd.tsx";
import { useOverlayPanel } from "../../elements/Drawer/overlayPanel.ts";
import { SearchBox } from "../../elements/SearchBox/SearchBox.tsx";
import { useDialogFocus } from "../../hooks/useDialogFocus.ts";
import { useExitPresence } from "../../hooks/useExitPresence.ts";
import { useScrollLock } from "../../hooks/useScrollLock.ts";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { MENU, META, MODAL_SCRIM, MODAL_SCRIM_PANEL } from "../../styles/fragments.ts";
import type { CommandPaletteItem } from "./paletteMatch.ts";
import { buildContext, highlightParts, matchRank } from "./paletteMatch.ts";

export interface CommandPaletteLabels {
  title: string;
  inputLabel: string;
  placeholder: string;
  results: string;
  loading: string;
  noResults: string;
  empty: string;
  hintSelect: string;
  hintOpen: string;
  hintClose: string;
}

export interface CommandPaletteProps<T extends CommandPaletteItem = CommandPaletteItem> {
  /** Static item list; omit when supplying `loadItems` for lazy loading on first open */
  items?: T[];
  /** Lazy item loader invoked once on first open */
  loadItems?: () => Promise<T[]>;
  /** Called when an item is chosen via click or Enter */
  onSelect: (item: T) => void;
  /** Controlled open state; omit for uncontrolled hotkey/event mode */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Register global Ctrl/⌘+K shortcut (default true) */
  hotkey?: boolean;
  /** Optional window CustomEvent name that opens the palette */
  openEvent?: string;
  /** Localized labels (defaults to package i18n catalog) */
  labels?: Partial<CommandPaletteLabels>;
  /** Max items shown when query is empty (default 8) */
  emptyLimit?: number;
  /** Max items shown when query is non-empty (default 12) */
  resultLimit?: number;
  className?: string;
}

/** Query-hit emphasis: true inline accent-semibold `<mark>` (overrides the
 *  global `<mark>` `inline-block` + `0.1em` padding strip via utility layer) so
 *  single-letter hits never split word kerning or leave horizontal gaps. */
function Highlight({ text, q }: { text: string; q: string }) {
  return (
    <>
      {highlightParts(text, q.trim()).map((part) =>
        part.hit ? (
          <mark className="inline bg-transparent p-0 font-semibold text-accent before:hidden" key={part.offset}>
            {part.text}
          </mark>
        ) : (
          <span key={part.offset}>{part.text}</span>
        ),
      )}
    </>
  );
}

/** Family command palette (Ctrl/⌘+K quick jump): top-anchored modal scrim +
 *  strong-glass combobox/listbox (`MENU` + `glass-in`/`glass-out`) with the
 *  TipTap `SearchBox` (`format="text"`, `role="combobox"` + aria-activedescendant
 *  co-located on wrapper), IME-guarded key navigation, relevance ranking,
 *  `<mark>` hit highlight, shared overlay-stack Escape/focus trap, and
 *  reference-counted scroll lock. */
export function CommandPalette<T extends CommandPaletteItem = CommandPaletteItem>({
  items: staticItems,
  loadItems,
  onSelect,
  open: openProp,
  onOpenChange,
  hotkey = true,
  openEvent,
  labels,
  emptyLimit = 8,
  resultLimit = 12,
  className,
}: CommandPaletteProps<T>) {
  const t = useZjT();
  const L: CommandPaletteLabels = {
    title: labels?.title ?? t("search.title"),
    inputLabel: labels?.inputLabel ?? t("search.inputLabel"),
    placeholder: labels?.placeholder ?? t("search.placeholder"),
    results: labels?.results ?? t("search.results"),
    loading: labels?.loading ?? t("search.loading"),
    noResults: labels?.noResults ?? t("search.noResults"),
    empty: labels?.empty ?? t("search.empty"),
    hintSelect: labels?.hintSelect ?? t("search.hintSelect"),
    hintOpen: labels?.hintOpen ?? t("search.hintOpen"),
    hintClose: labels?.hintClose ?? t("search.hintClose"),
  };
  const listId = useId();
  const optionPrefix = `${listId}-opt`;
  const [internalOpen, setInternalOpen] = useState(false);
  const isControlled = openProp !== undefined;
  const open = isControlled ? openProp : internalOpen;

  const setOpen = useCallback(
    (next: boolean) => {
      if (!isControlled) {
        setInternalOpen(next);
      }
      onOpenChange?.(next);
    },
    [isControlled, onOpenChange],
  );

  const { render, closing } = useExitPresence(open);
  const overlayPanel = useOverlayPanel();
  const handleEscape = useCallback(() => {
    setOpen(false);
  }, [setOpen]);
  const dialogRef = useDialogFocus<HTMLDivElement>(render && !closing, {
    onEscape: handleEscape,
    escapeEnabled: true,
  });
  const inputElRef = useRef<HTMLDivElement | null>(null);
  const handleEditableRef = useCallback((el: HTMLDivElement | null) => {
    inputElRef.current = el;
  }, []);

  const [query, setQuery] = useState("");
  const [loadedItems, setLoadedItems] = useState<T[] | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Focus the TipTap contenteditable once the portal surface mounts (`render`
  // flips one commit after `open`). Runs after useDialogFocus's container
  // focus and after child TipTap mount effects; rAF fallback covers late init.
  useEffect(() => {
    if (!open || !render || closing) return;
    const focusInput = () => {
      inputElRef.current?.focus();
    };
    focusInput();
    const frame = requestAnimationFrame(focusInput);
    return () => cancelAnimationFrame(frame);
  }, [open, render, closing]);

  // Clear query after exit animation completes so text never flashes blank mid-fade.
  useEffect(() => {
    if (!render) {
      setQuery("");
      setActiveIndex(0);
    }
  }, [render]);

  // Lock background scroll while mounted (shared reference-counted lock).
  useScrollLock(render);

  // Global Ctrl/⌘+K toggle and optional custom open event. Escape is owned by
  // the shared overlay stack (useDialogFocus above) — no window Escape listener
  // here so Escape never double-fires or bubbles to page handlers.
  useEffect(() => {
    const onKeydown = (e: KeyboardEvent) => {
      if (hotkey && (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(!open);
      }
    };
    const onCustomOpen = () => {
      setOpen(true);
    };
    window.addEventListener("keydown", onKeydown);
    if (openEvent) {
      window.addEventListener(openEvent, onCustomOpen);
    }
    return () => {
      window.removeEventListener("keydown", onKeydown);
      if (openEvent) {
        window.removeEventListener(openEvent, onCustomOpen);
      }
    };
  }, [hotkey, open, openEvent, setOpen]);

  // Lazily load items on first open when `loadItems` is provided.
  useEffect(() => {
    if (!open || staticItems !== undefined || !loadItems || loadedItems !== null) {
      return;
    }
    let cancelled = false;
    loadItems()
      .then((items) => {
        if (!cancelled) {
          setLoadedItems(items);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setLoadedItems([]);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [open, staticItems, loadItems, loadedItems]);

  const source = staticItems ?? loadedItems;

  const results = useMemo(() => {
    if (!source) {
      return [];
    }
    const q = query.trim();
    if (!q) {
      return source.slice(0, emptyLimit);
    }
    return source
      .map((item) => ({ item, rank: matchRank(item, q) }))
      .filter((entry): entry is { item: T; rank: number } => entry.rank !== null)
      .sort((a, b) => a.rank - b.rank)
      .slice(0, resultLimit)
      .map((entry) => entry.item);
  }, [source, query, emptyLimit, resultLimit]);

  const active = results.length === 0 ? 0 : Math.min(Math.max(activeIndex, 0), results.length - 1);

  useEffect(() => {
    if (!render || closing || results.length === 0) return;
    const el = document.getElementById(`${optionPrefix}-${active}`);
    el?.scrollIntoView({ block: "nearest" });
  }, [active, render, closing, results.length, optionPrefix]);

  const choose = useCallback(
    (item: T) => {
      setOpen(false);
      onSelect(item);
    },
    [setOpen, onSelect],
  );

  const onInputKeyDownCapture = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    // CJK IME candidate selection: never preventDefault or select an item on
    // the composition-confirming Enter/Arrow keypress.
    if (e.nativeEvent.isComposing || e.keyCode === 229) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => (results.length === 0 ? 0 : Math.min(i + 1, results.length - 1)));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(0, i - 1));
    } else if (e.key === "Home" && results.length > 0) {
      e.preventDefault();
      setActiveIndex(0);
    } else if (e.key === "End" && results.length > 0) {
      e.preventDefault();
      setActiveIndex(results.length - 1);
    } else if (e.key === "Enter") {
      // Always preventDefault on Enter (even with no match) so TipTap never
      // inserts a newline and SearchBox never runs its own submit branch
      // (SearchBox checks `event.defaultPrevented` after our capture hook).
      e.preventDefault();
      const item = results[active];
      if (item) {
        choose(item);
      }
    }
  };

  if (!render || typeof document === "undefined") {
    return null;
  }

  return createPortal(
    // biome-ignore lint/a11y/noStaticElementInteractions: the scrim itself is the click-to-dismiss affordance (family modal language)
    <div
      className={cn(
        overlayPanel ? MODAL_SCRIM_PANEL : MODAL_SCRIM,
        "items-start pt-[12vh]",
        closing ? "pointer-events-none animate-fade-out" : "animate-fade-in",
      )}
      onMouseDown={(event) => {
        if (!closing && event.target === event.currentTarget) {
          setOpen(false);
        }
      }}
      role="presentation"
    >
      <div
        aria-label={L.title}
        aria-modal="true"
        className={cn(
          "w-full max-w-xl overflow-hidden",
          MENU,
          closing ? "animate-glass-out pointer-events-none" : "animate-glass-in",
          className,
        )}
        inert={closing}
        ref={dialogRef}
        role="dialog"
        tabIndex={-1}
      >
        {/* TipTap combobox input (SearchBox variant="bare": no form, chrome-less
            on glass with the header hairline carrying the seam) */}
        <div className="flex items-center gap-3 border-b border-line px-4 py-1.5">
          <Search aria-hidden="true" className="size-4 shrink-0 text-ink-3" />
          <SearchBox
            className="min-w-0 flex-1 [&_.zjs-editor]:py-1 [&_.zjs-editor]:text-sm"
            compact
            dense
            editableProps={{
              role: "combobox",
              "aria-autocomplete": "list",
              "aria-expanded": true,
              "aria-controls": listId,
              "aria-activedescendant": results.length > 0 ? `${optionPrefix}-${active}` : undefined,
            }}
            editableRef={handleEditableRef}
            format="text"
            label={L.inputLabel}
            onChange={(next) => {
              setQuery(next);
              setActiveIndex(0);
            }}
            onKeyDownCapture={onInputKeyDownCapture}
            placeholder={L.placeholder}
            singleLine
            value={query}
            variant="bare"
          />
          <Kbd>ESC</Kbd>
        </div>

        {/* Result list: listbox semantics; active entry announced via aria-activedescendant */}
        <div aria-label={L.results} className="max-h-80 overflow-y-auto p-2" id={listId} role="listbox">
          {source === null ? (
            <p className={cn(META, "px-3 py-6 text-center")}>{L.loading}</p>
          ) : results.length === 0 ? (
            <p className="px-3 py-6 text-center text-sm text-ink-3">{query.trim() ? L.noResults : L.empty}</p>
          ) : (
            results.map((item, i) => {
              const q = query.trim();
              const context = buildContext(item, q);
              return (
                <Button
                  aria-selected={i === active}
                  className={cn(
                    "group flex w-full items-center gap-3 rounded-field px-3 py-2.5 text-start transition-colors dur-fast ease-standard",
                    i === active ? "bg-accent-soft text-accent" : "bg-transparent hover:bg-surface-2",
                  )}
                  id={`${optionPrefix}-${i}`}
                  key={item.id}
                  onClick={() => {
                    choose(item);
                  }}
                  onMouseEnter={() => {
                    setActiveIndex(i);
                  }}
                  role="option"
                  tabIndex={-1}
                  variant="bare"
                >
                  {item.icon}
                  <span className="min-w-0 flex-1">
                    <span
                      className={cn(
                        "block truncate text-sm font-medium transition-colors dur-fast ease-standard",
                        i === active ? "text-accent" : "text-ink",
                      )}
                    >
                      <Highlight q={q} text={item.title} />
                    </span>
                    {context && (
                      <span className="mt-0.5 block truncate text-xs leading-4 text-ink-3">
                        <Highlight q={q} text={context} />
                      </span>
                    )}
                  </span>
                  {item.badge && (
                    <Badge
                      className="shrink-0"
                      mono
                      size="xs"
                      tone={i === active ? "accent" : "neutral"}
                      variant={i === active ? "soft" : "outline"}
                    >
                      {item.badge}
                    </Badge>
                  )}
                  <ArrowUpRight
                    aria-hidden="true"
                    className={cn(
                      "size-3.5 shrink-0 transition-colors dur-fast ease-standard",
                      i === active ? "text-accent" : "text-ink-3 group-hover:text-accent",
                    )}
                  />
                </Button>
              );
            })
          )}
        </div>

        {/* Footer keyboard hints */}
        <div className={cn(META, "flex items-center gap-4 border-t border-line px-4 py-2.5 text-xs")}>
          <span className="flex items-center gap-1.5">
            <Kbd className="font-sans">↑</Kbd>
            <Kbd className="font-sans">↓</Kbd>
            {L.hintSelect}
          </span>
          <span className="flex items-center gap-1.5">
            <Kbd className="font-sans">↵</Kbd>
            {L.hintOpen}
          </span>
          <span className="flex items-center gap-1.5">
            <Kbd className="font-sans">ESC</Kbd>
            {L.hintClose}
          </span>
        </div>
      </div>
    </div>,
    overlayPanel ?? document.body,
  );
}
