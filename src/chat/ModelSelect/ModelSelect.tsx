import { Check, ChevronDown, Cpu, Search } from "lucide-react";
import { type KeyboardEvent as ReactKeyboardEvent, type ReactNode, useMemo, useRef, useState } from "react";

import { Tag } from "../../atoms/Tag/index.ts";
import { Popover } from "../../elements/Popover/index.ts";
import { useZjT } from "../../i18n/index.ts";
import { cn, MENU_ROW } from "../../styles/index.ts";

export interface ModelSelectOption {
  value: string;
  label: string;
  /** Tooltip note on the row (kept out of the layout so rows stay single-line) */
  hint?: string;
  icon?: ReactNode;
  /** Short tag badges rendered after the model name via the family Tag atom */
  tags?: readonly string[];
  /** Right-aligned meta (e.g. price multiplier "0.3x") before the selection check */
  meta?: ReactNode;
  disabled?: boolean;
}

export interface ModelSelectLabels {
  placeholder?: string;
  noMatches?: string;
}

export interface ModelSelectProps {
  value: string;
  options: readonly ModelSelectOption[];
  onChange: (value: string) => void;
  /** Accessible name / tooltip of the trigger (defaults to t("chat.composerModel")) */
  label?: string;
  triggerIcon?: ReactNode;
  /** Show the top search input inside the menu (default true) */
  searchable?: boolean;
  searchPlaceholder?: string;
  /** Right-side slot on the search bar (e.g. provider filter chip) */
  headerExtra?: ReactNode;
  /** Optional bottom footer row (e.g. model settings button) */
  footer?: ReactNode;
  disabled?: boolean;
  labels?: ModelSelectLabels;
  className?: string;
}

/** LobeHub-style model selector on elements/Popover + atoms/Tag: a quiet
 *  outlined text capsule trigger (`icon Label ⌄`) opening a clean list with
 *  a `Search` filter bar on top, single-line model rows (icon + name + tags +
 *  optional right meta + selection check) and full Arrow/Enter/Escape keys. */
export function ModelSelect({
  value,
  options,
  onChange,
  label,
  triggerIcon,
  searchable = true,
  searchPlaceholder,
  headerExtra,
  footer,
  disabled = false,
  labels,
  className,
}: ModelSelectProps) {
  const t = useZjT();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const anchorRef = useRef<HTMLButtonElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const resolvedLabel = label ?? t("chat.composerModel");
  const searchLabel = searchPlaceholder ?? labels?.placeholder ?? t("chat.searchModels");
  const current = options.find((o) => o.value === value) ?? options[0];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [...options];
    return options.filter((o) => `${o.label} ${o.value} ${o.hint ?? ""}`.toLowerCase().includes(q));
  }, [options, query]);

  const pick = (option: ModelSelectOption | undefined) => {
    if (!option || option.disabled) return;
    onChange(option.value);
    setOpen(false);
    setQuery("");
  };

  const handleSearchKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      setOpen(false);
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (filtered.length > 0) setActive((prev) => (prev + 1) % filtered.length);
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (filtered.length > 0) setActive((prev) => (prev - 1 + filtered.length) % filtered.length);
      return;
    }
    if (event.key === "Enter") {
      event.preventDefault();
      const target = filtered[active] ?? filtered[0];
      pick(target);
    }
  };

  return (
    <div className={cn("inline-flex shrink-0 items-center", className)}>
      <button
        ref={anchorRef}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={resolvedLabel}
        className={cn(
          "inline-flex h-8 items-center gap-1.5 rounded-field border border-line bg-surface px-2.5 text-sm text-ink-2 transition-colors dur-base hover:border-accent-strong/40 hover:text-ink disabled:pointer-events-none disabled:opacity-50",
          open && "border-accent-strong/40 text-ink",
        )}
        disabled={disabled}
        type="button"
        onClick={() => {
          setOpen((prev) => !prev);
          if (!open) {
            setQuery("");
            setActive(
              Math.max(
                0,
                options.findIndex((o) => o.value === current?.value),
              ),
            );
          }
        }}
      >
        {current?.icon ?? triggerIcon ?? <Cpu aria-hidden="true" className="size-3.5 shrink-0 text-accent" />}
        <span className="max-w-40 truncate">{current?.label ?? value}</span>
        <ChevronDown
          aria-hidden="true"
          className={cn("size-3.5 shrink-0 text-ink-3 transition-transform dur-base", open && "rotate-180")}
        />
      </button>

      <Popover
        align="start"
        anchorRef={anchorRef}
        className="w-72 max-w-[calc(100vw-2rem)] overflow-hidden p-0"
        onClose={() => setOpen(false)}
        open={open}
        side="top"
      >
        {searchable ? (
          <div className="flex items-center gap-2 border-b border-line px-3 py-2.5">
            <Search aria-hidden="true" className="size-4 shrink-0 text-ink-3" />
            <input
              aria-label={searchLabel}
              aria-activedescendant={filtered[active] ? `model-opt-${filtered[active].value}` : undefined}
              aria-controls="model-select-listbox"
              aria-expanded={open}
              className="min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-ink-3"
              placeholder={searchLabel}
              ref={inputRef}
              role="combobox"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setActive(0);
              }}
              onKeyDown={handleSearchKeyDown}
              onMouseDown={(event) => event.stopPropagation()}
            />
            {headerExtra ? <div className="flex shrink-0 items-center">{headerExtra}</div> : null}
          </div>
        ) : null}
        <div className="max-h-72 overflow-y-auto overscroll-contain p-1.5" id="model-select-listbox" role="listbox">
          {filtered.map((option, index) => {
            const selected = option.value === current?.value;
            return (
              <button
                aria-selected={selected}
                className={cn(
                  MENU_ROW,
                  "gap-2.5 py-2",
                  (index === active || selected) && "bg-surface-2/50",
                  option.disabled && "pointer-events-none opacity-40",
                )}
                disabled={option.disabled}
                id={`model-opt-${option.value}`}
                key={option.value}
                role="option"
                title={option.hint}
                type="button"
                onClick={() => pick(option)}
                onMouseEnter={() => setActive(index)}
              >
                <span className="grid size-5 shrink-0 place-items-center text-ink-2">
                  {option.icon ?? <Cpu aria-hidden="true" className="size-4 text-ink-3" />}
                </span>
                <span className="min-w-0 flex-1 truncate text-sm text-ink" dir="auto">
                  {option.label}
                </span>
                {option.tags && option.tags.length > 0 ? (
                  <span className="flex shrink-0 items-center gap-1">
                    {option.tags.map((tag) => (
                      <Tag className="px-1.5 py-0 text-micro leading-4" key={tag}>
                        {tag}
                      </Tag>
                    ))}
                  </span>
                ) : null}
                {option.meta !== undefined && option.meta !== null ? (
                  <span className="shrink-0 font-mono text-xs tabular-nums text-ink-3">{option.meta}</span>
                ) : null}
                {selected ? <Check aria-hidden="true" className="size-4 shrink-0 text-ink" /> : null}
              </button>
            );
          })}
          {filtered.length === 0 ? (
            <p className="px-3 py-4 text-center text-xs text-ink-3">
              {labels?.noMatches ?? t("chat.noMatchingModels")}
            </p>
          ) : null}
        </div>
        {footer ? <div className="border-t border-line p-1.5">{footer}</div> : null}
      </Popover>
    </div>
  );
}
