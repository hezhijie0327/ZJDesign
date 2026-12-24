import type { ComponentType, KeyboardEvent, MouseEvent, ReactNode } from "react";
import { isValidElement, useEffect, useRef } from "react";

import { useMotionAllowed } from "../../hooks/motion.ts";
import { cn, SEGMENT_TOUCH, SEGMENT_TOUCH_ACTIVE, SEGMENT_TOUCH_IDLE, TABLIST } from "../../styles/index.ts";

/** The tab icon: a Lucide component (receives the size/class from the tab)
 *  or an already-rendered node (the hosts' translated icon elements). */
export type TabIcon = ComponentType<{ className?: string }> | ReactNode;

export interface TabItem<Id extends string> {
  id: Id;
  label: ReactNode;
  /** Leading icon — a component receives size/class from the tab; a node
   *  renders as-is */
  icon?: TabIcon;
  title?: string;
  /** pill variant: content after the label — a count, a status dot (the
   *  ZJStudio registry strip's numbers and gap dots) */
  badge?: ReactNode;
  /** React key when ids repeat across sections (defaults to the id) */
  key?: string;
  /** touch variant: the panel this tab controls (aria-controls) */
  controls?: string;
}

export interface TabButtonProps {
  /** Leading icon (a Lucide component — receives size/class from the tab) */
  icon?: ComponentType<{ className?: string }>;
  label: ReactNode;
  title?: string;
  selected?: boolean;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  className?: string;
}

/** Whether the tab icon is a component (a function component or a
 *  forwardRef/memo object — lucide icons are forwardRef) rather than an
 *  already-rendered node. */
function isTabIconComponent(icon: TabIcon | undefined): icon is ComponentType<{ className?: string }> {
  if (!icon || typeof icon === "string" || typeof icon === "number" || typeof icon === "boolean") {
    return false;
  }
  if (isValidElement(icon) || Array.isArray(icon)) {
    return false;
  }
  return typeof icon === "function" || typeof icon === "object";
}

/** Render the tab icon: a component receives the tab's glyph class, a node
 *  renders untouched. */
function renderTabIcon(icon: TabIcon | undefined, className: string): ReactNode {
  if (!icon) {
    return null;
  }
  if (isTabIconComponent(icon)) {
    const Icon = icon;
    return <Icon className={className} />;
  }
  return icon;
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
  /** "underline" (default — the ZJSearch results-tab language), "pill"
   *  (the ZJStudio registry strip: rounded chips with the active one
   *  gold-filled `bg-accent-strong text-accent-contrast`), or "touch" (the
   *  segmented tab strip in the TABLIST
   *  shell: equal-width SEGMENT_TOUCH cells with the full ARIA tablist
   *  keyboard pattern — the active tab is the only tab stop, Arrow keys
   *  walk the strip, Home/End jump to the ends) */
  variant?: "underline" | "pill" | "touch";
  /** touch variant: names the tab buttons (`${idPrefix}-${id}`) so panels
   *  can wire `aria-labelledby` against them */
  idPrefix?: string;
  /** accessibility label for the row (a tablist of one) */
  ariaLabel?: string;
  className?: string;
}

/** The family tab row: "underline" (icon + label, the selected tab in
 *  accent text over the amber underline — the ZJSearch results-tab
 *  language), "pill" (rounded chips, the active one gold-filled — the
 *  ZJStudio registry strip), or "touch" (the segmented tab strip with
 *  the ARIA tablist keyboard pattern). The row itself is a shrink-0
 *  horizontal strip inside whatever scroller the host provides; the
 *  role=tablist semantics ride the pill and touch variants. */
export function Tabs<Id extends string>({
  tabs,
  selected,
  onSelect,
  variant = "underline",
  idPrefix,
  ariaLabel,
  className,
}: TabsProps<Id>) {
  // the row lives in whatever scroller the host provides — when that row
  // overflows, the selected tab can sit outside the visible strip (the
  // ZJStudio bench tabs cut their last tab mid-glyph at 375px). Reel it in
  // on selection changes only -- and scroll the HORIZONTAL scroller itself:
  // scrollIntoView also walks vertical ancestors, which yanked a drawer body
  // back to the top whenever a parent re-rendered with the strip off-screen.
  const rowRef = useRef<HTMLDivElement>(null);
  const motionAllowed = useMotionAllowed();
  const selectionKey = `${selected}:${tabs.length}`;
  const lastSelectionKey = useRef<string | null>(null);
  useEffect(() => {
    if (lastSelectionKey.current === selectionKey) {
      return;
    }
    const row = rowRef.current;
    if (!row) {
      return;
    }
    const current = row.querySelector<HTMLElement>('[aria-selected="true"], [aria-pressed="true"]');
    if (!current) {
      return;
    }
    lastSelectionKey.current = selectionKey;
    let scroller: HTMLElement | null = row;
    while (scroller) {
      const overflowX = getComputedStyle(scroller).overflowX;
      if ((overflowX === "auto" || overflowX === "scroll") && scroller.scrollWidth > scroller.clientWidth) {
        break;
      }
      scroller = scroller.parentElement;
    }
    if (!scroller) {
      return;
    }
    const tabRect = current.getBoundingClientRect();
    const boxRect = scroller.getBoundingClientRect();
    const behavior: ScrollBehavior = motionAllowed ? "smooth" : "instant";
    if (tabRect.left < boxRect.left) {
      scroller.scrollBy({ left: tabRect.left - boxRect.left, behavior });
    } else if (tabRect.right > boxRect.right) {
      scroller.scrollBy({ left: tabRect.right - boxRect.right, behavior });
    }
  }, [selectionKey, motionAllowed]);

  if (variant === "touch") {
    const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
      const count = tabs.length;
      if (count === 0) {
        return;
      }
      let next: number;
      switch (event.key) {
        case "ArrowRight":
        case "ArrowDown":
          next = (index + 1) % count;
          break;
        case "ArrowLeft":
        case "ArrowUp":
          next = (index - 1 + count) % count;
          break;
        case "Home":
          next = 0;
          break;
        case "End":
          next = count - 1;
          break;
        default:
          return;
      }
      event.preventDefault();
      const target = tabs[next];
      if (!target) {
        return;
      }
      onSelect(target.id, event as unknown as MouseEvent<HTMLButtonElement>);
      rowRef.current?.querySelector<HTMLButtonElement>(`[data-tab-index="${next}"]`)?.focus();
    };
    return (
      <div aria-label={ariaLabel} className={cn(TABLIST, className)} ref={rowRef} role="tablist">
        {tabs.map((tab, index) => {
          const selectedTab = tab.id === selected;
          return (
            <button
              aria-controls={tab.controls}
              aria-selected={selectedTab}
              className={cn(
                SEGMENT_TOUCH,
                "whitespace-nowrap",
                selectedTab ? SEGMENT_TOUCH_ACTIVE : SEGMENT_TOUCH_IDLE,
              )}
              data-tab-index={index}
              id={idPrefix ? `${idPrefix}-${tab.id}` : undefined}
              key={tab.key ?? tab.id}
              onClick={(event) => onSelect(tab.id, event)}
              onKeyDown={(event) => onKeyDown(event, index)}
              role="tab"
              tabIndex={selectedTab ? 0 : -1}
              title={tab.title}
              type="button"
            >
              {renderTabIcon(tab.icon, "size-3.5 shrink-0")}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    );
  }

  if (variant === "pill") {
    return (
      <div
        ref={rowRef}
        aria-label={ariaLabel}
        className={cn("flex shrink-0 items-center gap-2", className)}
        role="tablist"
      >
        {tabs.map((tab) => {
          const active = tab.id === selected;
          return (
            <button
              aria-selected={active}
              className={cn(
                "flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2 text-sm transition-colors",
                active
                  ? "border-accent-strong bg-accent-strong font-medium text-accent-contrast"
                  : "border-line text-ink-2 hover:border-accent hover:text-ink",
              )}
              key={tab.key ?? tab.id}
              onClick={(event) => onSelect(tab.id, event)}
              role="tab"
              title={tab.title}
              type="button"
            >
              {renderTabIcon(tab.icon, "size-4")}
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
          icon={isTabIconComponent(tab.icon) ? tab.icon : undefined}
          key={tab.key ?? tab.id}
          label={tab.label}
          onClick={(event) => onSelect(tab.id, event)}
          selected={tab.id === selected}
          title={tab.title}
        />
      ))}
    </div>
  );
}
