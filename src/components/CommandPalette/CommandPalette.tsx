import { ArrowUpRight, Search } from "lucide-react";
import {
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";

import { useDialogFocus, useExitPresence } from "../../hooks/index.ts";
import { useZjT } from "../../i18n/index.ts";
import { CARD, CHIP, cn, META, MODAL_SCRIM } from "../../styles/index.ts";
import { Kbd } from "../Kbd/index.ts";

export interface CommandPaletteItem {
  id: string;
  title: string;
  description?: string;
  tags?: string[];
  /** Right-aligned mono badge (e.g. "Blog" / "Project") */
  badge?: string;
  /** Leading icon rendered before the title */
  icon?: ReactNode;
}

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

/** Match location → relevance rank (title > tags > description); null = no match. */
function matchRank(item: CommandPaletteItem, q: string): number | null {
  const needle = q.toLowerCase();
  if (item.title.toLowerCase().includes(needle)) {
    return 0;
  }
  if (item.tags?.some((tag) => tag.toLowerCase().includes(needle))) {
    return 1;
  }
  if (item.description?.toLowerCase().includes(needle)) {
    return 2;
  }
  return null;
}

/** Splits text by q (case-insensitive) into hit/miss segments for `<mark>` highlighting. */
function highlightParts(text: string, q: string): { offset: number; text: string; hit: boolean }[] {
  const lower = text.toLowerCase();
  const needle = q.toLowerCase();
  const parts: { offset: number; text: string; hit: boolean }[] = [];
  let from = 0;
  while (needle && from <= text.length) {
    const at = lower.indexOf(needle, from);
    if (at === -1) {
      break;
    }
    if (at > from) {
      parts.push({ offset: from, text: text.slice(from, at), hit: false });
    }
    parts.push({ offset: at, text: text.slice(at, at + needle.length), hit: true });
    from = at + needle.length;
  }
  if (from < text.length) {
    parts.push({ offset: from, text: text.slice(from), hit: false });
  }
  return parts;
}

/** Excerpt around the hit in the description (48 chars before / 64 after). */
function excerptAround(text: string, q: string): string {
  const at = text.toLowerCase().indexOf(q.toLowerCase());
  const start = Math.max(0, at - 48);
  const end = Math.min(text.length, at + q.length + 64);
  return `${start > 0 ? "…" : ""}${text.slice(start, end)}${end < text.length ? "…" : ""}`;
}

/** Hit context for the result's second line: prefers a description excerpt;
 *  when only tags match, lists the matching `#tags`. */
function buildContext(item: CommandPaletteItem, q: string): string | null {
  if (!q) {
    return null;
  }
  if (item.description?.toLowerCase().includes(q.toLowerCase())) {
    return excerptAround(item.description, q);
  }
  const tags = item.tags?.filter((tag) => tag.toLowerCase().includes(q.toLowerCase())) ?? [];
  return tags.length > 0 ? tags.map((tag) => `#${tag}`).join("  ") : null;
}

/** `<mark>` highlight for hits (bg-highlight is the selection/highlight token). */
function Highlight({ text, q }: { text: string; q: string }) {
  return (
    <>
      {highlightParts(text, q.trim()).map((part) =>
        part.hit ? (
          <mark className="rounded-xs bg-highlight px-0.5 text-ink" key={part.offset}>
            {part.text}
          </mark>
        ) : (
          <span key={part.offset}>{part.text}</span>
        ),
      )}
    </>
  );
}

/** Family command palette (Ctrl/⌘+K quick jump): top-anchored MODAL_SCRIM +
 *  combobox/listbox with aria-activedescendant, relevance ranking, `<mark>` hit
 *  highlighting, 240ms exit animation, focus trap & scroll lock. */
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

  const { render, closing } = useExitPresence(open, 240);
  const dialogRef = useDialogFocus<HTMLDivElement>(render);
  const inputRef = useRef<HTMLInputElement>(null);

  const [query, setQuery] = useState("");
  const [loadedItems, setLoadedItems] = useState<T[] | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Focus the search input once mounted/opened (declared after useDialogFocus
  // so input focus wins over the dialog container fallback).
  useEffect(() => {
    if (!open) {
      return;
    }
    const raf = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(raf);
  }, [open]);

  // Clear query after exit animation completes so text never flashes blank mid-fade.
  useEffect(() => {
    if (!render) {
      setQuery("");
      setActiveIndex(0);
    }
  }, [render]);

  // Lock background scroll while mounted.
  useEffect(() => {
    if (!render) {
      return;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [render]);

  // Global Ctrl/⌘+K toggle, Escape close, and optional custom open event.
  useEffect(() => {
    const onKeydown = (e: KeyboardEvent) => {
      if (hotkey && (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(!open);
      } else if (open && e.key === "Escape") {
        e.stopPropagation();
        setOpen(false);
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

  const active = Math.min(activeIndex, Math.max(results.length - 1, 0));

  const choose = useCallback(
    (item: T) => {
      setOpen(false);
      onSelect(item);
    },
    [setOpen, onSelect],
  );

  const onInputKeydown = (e: ReactKeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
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
      className={cn(MODAL_SCRIM, "items-start pt-[12vh]", closing ? "animate-fade-out" : "animate-fade-in")}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          setOpen(false);
        }
      }}
      role="presentation"
    >
      <div
        aria-label={L.title}
        aria-modal="true"
        className={cn("w-full max-w-xl overflow-hidden", CARD, "shadow-pop", className)}
        ref={dialogRef}
        role="dialog"
        tabIndex={-1}
      >
        {/* Input */}
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Search aria-hidden="true" className="size-4 shrink-0 text-ink-3" />
          <input
            aria-activedescendant={results.length > 0 ? `${optionPrefix}-${active}` : undefined}
            aria-autocomplete="list"
            aria-controls={listId}
            aria-expanded="true"
            aria-label={L.inputLabel}
            autoComplete="off"
            className="h-12 min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-ink-3"
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={onInputKeydown}
            placeholder={L.placeholder}
            ref={inputRef}
            role="combobox"
            type="text"
            value={query}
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
                <button
                  aria-selected={i === active}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",
                    i === active ? "bg-surface-2" : "bg-transparent",
                  )}
                  id={`${optionPrefix}-${i}`}
                  key={item.id}
                  onClick={() => {
                    choose(item);
                  }}
                  onMouseEnter={() => {
                    setActiveIndex(i);
                  }}
                  ref={(el) => {
                    if (i === active && el) {
                      el.scrollIntoView({ block: "nearest" });
                    }
                  }}
                  role="option"
                  tabIndex={-1}
                  type="button"
                >
                  {item.icon}
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-ink">
                      <Highlight q={q} text={item.title} />
                    </span>
                    {context && (
                      <span className="mt-0.5 block truncate text-xs leading-4 text-ink-3">
                        <Highlight q={q} text={context} />
                      </span>
                    )}
                  </span>
                  {item.badge && <span className={cn(CHIP, "shrink-0 font-mono text-xs")}>{item.badge}</span>}
                  <ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0 text-ink-3" />
                </button>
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
    document.body,
  );
}
