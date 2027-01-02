import { Check, ChevronDown, Cpu, Search } from "lucide-react";
import { type KeyboardEvent, type ReactNode, useEffect, useId, useMemo, useRef, useState } from "react";

import { Button } from "../../atoms/Button/Button.tsx";
import { Tag } from "../../atoms/Tag/Tag.tsx";
import { useOverlayPanel } from "../../elements/Drawer/overlayPanel.ts";
import { Popover } from "../../elements/Popover/Popover.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { MENU_ROW } from "../../styles/fragments.ts";
import { ChatFieldEditor } from "../ChatFieldEditor.tsx";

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

function isImeEvent(event: KeyboardEvent<HTMLElement>): boolean {
  return Boolean(event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229);
}

/** Step `delta` rows from `from` (wrapping modulo `list.length`), skipping
 *  disabled options; returns `-1` when every option is disabled. */
function nextEnabledIndex(list: readonly ModelSelectOption[], from: number, delta: number): number {
  const len = list.length;
  if (len === 0) return -1;
  for (let step = 1; step <= len; step++) {
    const idx = (((from + delta * step) % len) + len) % len;
    if (!list[idx]?.disabled) return idx;
  }
  return -1;
}

/** LobeHub-style model selector on elements/Popover + atoms/Tag: a quiet
 *  outlined text capsule trigger (`icon Label ⌄`) opening a clean list with
 *  a TipTap single-line `Search` combobox bar on top, single-line model rows
 *  (icon + name + tags + optional right meta + selection check) and full
 *  Arrow/Enter/Escape keys. Instance-scoped useId listbox/option ids keep
 *  multiple simultaneous ModelSelects collision-free. */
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
  const listboxId = useId();
  const overlayPanel = useOverlayPanel();

  const resolvedLabel = label ?? t("chat.composerModel");
  const searchLabel = searchPlaceholder ?? labels?.placeholder ?? t("chat.searchModels");
  const current = options.find((o) => o.value === value) ?? options[0];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [...options];
    return options.filter((o) => `${o.label} ${o.value} ${o.hint ?? ""}`.toLowerCase().includes(q));
  }, [options, query]);

  const clampedActive = filtered.length > 0 ? Math.min(Math.max(0, active), filtered.length - 1) : 0;
  const activeOptionId = filtered[clampedActive] ? `${listboxId}-opt-${clampedActive}` : undefined;

  useEffect(() => {
    if (open && filtered.length > 0 && active >= filtered.length) setActive(filtered.length - 1);
  }, [active, filtered.length, open]);

  useEffect(() => {
    if (!open || !activeOptionId) return;
    document.getElementById(activeOptionId)?.scrollIntoView({ block: "nearest", behavior: "instant" });
  }, [activeOptionId, open]);

  const pick = (option: ModelSelectOption | undefined) => {
    if (!option || option.disabled) return;
    onChange(option.value);
    setOpen(false);
    setQuery("");
    anchorRef.current?.focus();
  };

  const handleNavKey = (event: KeyboardEvent<HTMLElement>) => {
    if (event.defaultPrevented || isImeEvent(event)) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      event.stopPropagation();
      if (filtered.length > 0) {
        const next = nextEnabledIndex(filtered, clampedActive, 1);
        if (next >= 0) setActive(next);
      }
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      event.stopPropagation();
      if (filtered.length > 0) {
        const next = nextEnabledIndex(filtered, clampedActive, -1);
        if (next >= 0) setActive(next);
      }
      return;
    }
    if (event.key === "Home" && filtered.length > 0) {
      event.preventDefault();
      event.stopPropagation();
      const firstEnabled = filtered.findIndex((o) => !o.disabled);
      if (firstEnabled >= 0) setActive(firstEnabled);
      return;
    }
    if (event.key === "End" && filtered.length > 0) {
      event.preventDefault();
      event.stopPropagation();
      for (let i = filtered.length - 1; i >= 0; i--) {
        if (!filtered[i]?.disabled) {
          setActive(i);
          break;
        }
      }
      return;
    }
    if (event.key === "Enter") {
      event.preventDefault();
      event.stopPropagation();
      const enabledStart = filtered.findIndex((o) => !o.disabled);
      const candidate =
        filtered[clampedActive] && !filtered[clampedActive]?.disabled
          ? filtered[clampedActive]
          : filtered[enabledStart];
      pick(candidate);
    }
  };

  const handlePopoverKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      setOpen(false);
      setQuery("");
      setActive(0);
      return;
    }
    handleNavKey(event);
  };

  return (
    <div className={cn("inline-flex shrink-0 items-center", className)}>
      <Button
        ref={anchorRef}
        aria-activedescendant={open && !searchable ? activeOptionId : undefined}
        aria-controls={open ? listboxId : undefined}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={resolvedLabel}
        className={cn(
          "inline-flex h-8 items-center gap-1.5 rounded-field border border-line bg-surface px-2.5 text-control text-ink-2 transition-colors dur-base hover:border-accent-strong/40 hover:text-ink disabled:pointer-events-none disabled:opacity-50",
          open && "border-accent-strong/40 text-ink",
        )}
        disabled={disabled}
        onKeyDown={(event) => {
          if (disabled || isImeEvent(event) || event.defaultPrevented) return;
          if (!open) {
            if (event.key === "ArrowDown" || event.key === "ArrowUp") {
              event.preventDefault();
              event.stopPropagation();
              setQuery("");
              setActive(
                Math.max(
                  0,
                  options.findIndex((o) => o.value === current?.value),
                ),
              );
              setOpen(true);
            }
            return;
          }
          handleNavKey(event);
        }}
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
        variant="bare"
      >
        {current?.icon ?? triggerIcon ?? <Cpu aria-hidden="true" className="size-3.5 shrink-0 text-accent" />}
        <span className="max-w-28 truncate sm:max-w-40">{current?.label ?? value}</span>
        <ChevronDown
          aria-hidden="true"
          className={cn("size-3.5 shrink-0 text-ink-3 transition-transform dur-base", open && "rotate-180")}
        />
      </Button>

      <Popover
        align="start"
        anchorRef={anchorRef}
        className="w-72 max-w-[calc(100vw-2rem)] overflow-hidden p-0"
        container={overlayPanel}
        onClose={() => {
          setOpen(false);
          setQuery("");
          setActive(0);
        }}
        onKeyDown={handlePopoverKeyDown}
        open={open}
        side="auto"
      >
        {searchable ? (
          <div className="flex items-center gap-2 border-b border-line px-3 py-2.5">
            <Search aria-hidden="true" className="size-4 shrink-0 text-ink-3" />
            <ChatFieldEditor
              autoFocus
              className="min-w-0 flex-1 [&_.zjs-editor]:p-0 [&_.zjs-editor]:text-control"
              compact
              editableProps={{
                role: "combobox",
                "aria-autocomplete": "list",
                "aria-controls": listboxId,
                "aria-expanded": open,
                "aria-activedescendant": activeOptionId,
                autoCapitalize: "none",
                spellCheck: false,
              }}
              fallbackClassName="py-0 text-control"
              label={searchLabel}
              onChange={(next) => {
                setQuery(next);
                setActive(0);
              }}
              onKeyDownCapture={handleNavKey}
              placeholder={searchLabel}
              singleLine
              value={query}
            />
            {headerExtra ? <div className="flex shrink-0 items-center">{headerExtra}</div> : null}
          </div>
        ) : null}
        <div className="max-h-72 overflow-y-auto overscroll-contain p-1.5" id={listboxId} role="listbox">
          {filtered.map((option, index) => {
            const selected = option.value === current?.value;
            return (
              <Button
                aria-selected={selected}
                className={cn(
                  MENU_ROW,
                  "gap-2.5 py-2",
                  index === clampedActive && "bg-surface-2/60",
                  option.disabled && "pointer-events-none opacity-40",
                )}
                disabled={option.disabled}
                id={`${listboxId}-opt-${index}`}
                key={option.value}
                onClick={() => pick(option)}
                onMouseDown={(event) => event.preventDefault()}
                onMouseEnter={() => {
                  if (!option.disabled) setActive(index);
                }}
                role="option"
                tabIndex={-1}
                title={option.hint}
                variant="bare"
              >
                <span aria-hidden="true" className="grid size-5 shrink-0 place-items-center text-ink-2">
                  {option.icon ?? <Cpu aria-hidden="true" className="size-4 text-ink-3" />}
                </span>
                <span
                  className={cn("min-w-0 flex-1 truncate text-control", selected ? "font-medium text-ink" : "text-ink")}
                  dir="auto"
                >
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
                <Check aria-hidden="true" className={cn("size-4 shrink-0 text-accent", !selected && "invisible")} />
              </Button>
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
