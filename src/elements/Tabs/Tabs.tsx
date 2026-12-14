import type { ComponentType, MouseEvent, ReactNode } from "react";
import { useEffect, useRef } from "react";

import { cn } from "../../styles/index.ts";

export interface TabItem<Id extends string> {
  id: Id;
  label: string;
  /** Leading icon (a Lucide component — receives size/class from the tab) */
  icon?: ComponentType<{ className?: string }>;
  title?: string;
  /** pill variant: content after the label — a count, a status dot (the
   *  ZJStudio registry strip's numbers and gap dots) */
  badge?: ReactNode;
}

export interface TabButtonProps {
  /** Leading icon (a Lucide component — receives size/class from the tab) */
  icon?: ComponentType<{ className?: string }>;
  label: string;
  title?: string;
  selected?: boolean;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  className?: string;
}

/** One underline-language tab button — the atom the Tabs row maps
 *  through; hosts that lay their tabs out themselves (a wrapping grid of
 *  category toggles) compose it directly. */
export function TabButton({ icon: Icon, label, title, selected = false, onClick, className }: TabButtonProps) {
  return (
    <button
      aria-pressed={selected}
      className={cn(
        "relative flex min-w-0 shrink-0 items-start gap-1.5 px-4 py-2 text-control transition-colors",
        selected ? "font-medium text-accent" : "text-ink-2 hover:text-ink",
        className,
      )}
      onClick={onClick}
      title={title}
      type="button"
    >
      {Icon ? <Icon className="mt-[3px] size-3.5 shrink-0" /> : null}
      {/* min-w-0 + text-balance: squeezed hosts (a wrapping category grid)
          wrap a long label into two even lines instead of breaking the row
          rhythm; roomier hosts (a scrolling tab row) never shrink, so
          single-line labels render untouched. items-start + the icon's 3px
          inset keep the glyph on the FIRST text line (centering put a
          two-line label's icon at the block's middle — the preferences
          category grid's "Software wikis" rows); leading-5 squares the
          single-line case (icon center == text center). */}
      <span className="min-w-0 leading-5 text-balance">{label}</span>
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-accent-strong transition-opacity",
          selected ? "opacity-100" : "opacity-0",
        )}
      />
    </button>
  );
}

export interface TabsProps<Id extends string> {
  tabs: Array<TabItem<Id>>;
  selected: Id;
  onSelect: (id: Id, event: MouseEvent<HTMLButtonElement>) => void;
  /** "underline" (default — the ZJSearch results-tab language) or "pill"
   *  (the ZJStudio registry strip: rounded chips with the active one
   *  ink-filled) */
  variant?: "underline" | "pill";
  /** accessibility label for the row (a tablist of one) */
  ariaLabel?: string;
  className?: string;
}

/** The family tab row: "underline" (icon + label, the selected tab in
 *  accent text over the amber underline — the ZJSearch results-tab
 *  language) or "pill" (rounded chips, the active one ink-filled — the
 *  ZJStudio registry strip). The row itself is a shrink-0 horizontal
 *  strip inside whatever scroller the host provides; the role=tablist
 *  semantics ride either variant. */
export function Tabs<Id extends string>({
  tabs,
  selected,
  onSelect,
  variant = "underline",
  ariaLabel,
  className,
}: TabsProps<Id>) {
  // the row lives in whatever scroller the host provides — when that row
  // overflows, the selected tab can sit outside the visible strip (the
  // ZJStudio bench tabs cut their last tab mid-glyph at 375px). Reel it in
  // after every render (the DOM carries the selection); nearest means a
  // visible tab costs no movement.
  const rowRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const current = rowRef.current?.querySelector<HTMLElement>('[aria-selected="true"], [aria-pressed="true"]');
    current?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
  });
  if (variant === "pill") {
    return (
      <div
        ref={rowRef}
        aria-label={ariaLabel}
        className={cn("flex shrink-0 items-center gap-2", className)}
        role="tablist"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = tab.id === selected;
          return (
            <button
              aria-selected={active}
              className={cn(
                "flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2 text-sm transition-colors",
                active
                  ? "border-accent-strong bg-accent-soft text-accent"
                  : "border-line text-ink-2 hover:border-accent hover:text-ink",
              )}
              key={tab.id}
              onClick={(event) => onSelect(tab.id, event)}
              role="tab"
              title={tab.title}
              type="button"
            >
              {Icon ? <Icon className="size-4" /> : null}
              {tab.label}
              {tab.badge}
            </button>
          );
        })}
      </div>
    );
  }
  return (
    <div ref={rowRef} className={cn("flex shrink-0 items-center", className)}>
      {tabs.map((tab) => (
        <TabButton
          icon={tab.icon}
          key={tab.id}
          label={tab.label}
          onClick={(event) => onSelect(tab.id, event)}
          selected={tab.id === selected}
          title={tab.title}
        />
      ))}
    </div>
  );
}
