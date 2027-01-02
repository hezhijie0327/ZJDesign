import type { KeyboardEvent, MouseEvent, ReactNode } from "react";
import { useEffect, useRef } from "react";

import { useMotionAllowed } from "../../hooks/motion.ts";
import { useLiquidIndicator } from "../../hooks/useLiquidIndicator.ts";
import { useLiquidStampThumb } from "../../hooks/useLiquidStampThumb.ts";
import { animateChipStamp } from "../../lib/signatureMotion.ts";
import { cn } from "../../styles/cn.ts";
import { PRESS, SEGMENT_TOUCH, SEGMENT_TOUCH_ACTIVE, SEGMENT_TOUCH_IDLE, TABLIST } from "../../styles/fragments.ts";
import type { TabIcon } from "../TabButton/TabButton.tsx";
import { TabButton } from "../TabButton/TabButton.tsx";

export interface TabItem<Id extends string> {
  id: Id;
  label: ReactNode;
  /** Leading icon — a component receives size/class from the tab; a node
   *  renders as-is */
  icon?: TabIcon;
  title?: string;
  /** Content after the label — a count, a status dot (the ZJStudio registry
   *  strip's numbers and gap dots); rendered in ALL variants */
  badge?: ReactNode;
  /** React key when ids repeat across sections (defaults to the id) */
  key?: string;
  /** The panel this tab controls (aria-controls); optional in all variants */
  controls?: string;
}

export interface TabsProps<Id extends string> {
  tabs: readonly TabItem<Id>[];
  selected: Id;
  onSelect: (id: Id, event: MouseEvent<HTMLButtonElement> | KeyboardEvent<HTMLButtonElement>) => void;
  /** "underline" (default — the ZJSearch results-tab language: `text-accent`
   *  label on paper over ONE shared gliding liquid underline bar), "pill"
   *  (rounded chips in the family solid amber ink-stamp face `bg-accent-strong
   *  text-accent-contrast` with `PRESS` press detent and monotonic color
   *  crossfade — same amber stamp family as `touch` and `Button primary`, never
   *  re-skinned to a soft chip), or "touch" (the segmented tab strip in the
   *  TABLIST shell: content-basis growing SEGMENT_TOUCH cells). All three ride
   *  ONE APG tablist implementation — `role="tablist"`, `role="tab"`,
   *  `aria-selected`, `aria-controls`, roving tabindex, and Arrow/Home/End
   *  keyboard navigation. */
  variant?: "underline" | "pill" | "touch";
  /** Names the tab buttons (`${idPrefix}-${id}`) so panels can wire
   *  `aria-labelledby` against them */
  idPrefix?: string;
  /** accessibility label for the row (a tablist of one) */
  ariaLabel?: string;
  className?: string;
}

/** The family tab row — ONE APG tab implementation rendered through
 *  `TabButton` (`Button variant="bare"`), with three visual skins (`underline`,
 *  `pill`, `touch`). Roving Tab stop sits on the selected tab (first tab when
 *  `selected` matches nothing), Arrow keys wrap and select on focus move,
 *  Home/End jump to the ends, and selection changes reel an overflowing
 *  horizontal scroller back into view (never touching vertical ancestors).
 *  Variant DNA stays shared (`underline` glides ONE liquid bar under `text-accent`
 *  labels which never invert color; solid-amber `pill`/`touch` keep their native
 *  amber stamp face and use monotonic color crossfade + stamp press detent so
 *  dark `accent-contrast` text never crosses dark track mid-glide). */
export function Tabs<Id extends string>({
  tabs,
  selected,
  onSelect,
  variant = "underline",
  idPrefix,
  ariaLabel,
  className,
}: TabsProps<Id>) {
  const rowRef = useRef<HTMLDivElement>(null);
  const stampThumbRef = useRef<HTMLSpanElement>(null);
  const prevPillSelRef = useRef<string>(selected);
  const motionAllowed = useMotionAllowed();
  const getSelectedTab = () => rowRef.current?.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]') ?? null;
  const underlineIndicatorRef = useLiquidIndicator({
    containerRef: rowRef,
    getTarget: getSelectedTab,
    deps: [selected, tabs.length, variant],
    enabled: variant === "underline",
    insetX: 16,
    height: 2,
    offsetY: 0,
    placement: "underline",
    maxCrossAxisJump: 12,
  });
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

  useLiquidStampThumb({
    containerRef: rowRef,
    thumbRef: stampThumbRef,
    targetSelector: '[role="tab"][aria-selected="true"]',
    valueKey: selected,
    enabled: variant === "touch",
    deps: [selected, tabs.length, variant, className],
  });

  useEffect(() => {
    const changed = prevPillSelRef.current !== selected;
    prevPillSelRef.current = selected;
    if (!changed || variant !== "pill" || !motionAllowed) return;
    const btn = rowRef.current?.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]') ?? null;
    return animateChipStamp(btn);
  }, [selected, variant, motionAllowed]);

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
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
    onSelect(target.id, event);
    rowRef.current?.querySelector<HTMLButtonElement>(`[data-tab-index="${next}"]`)?.focus();
  };

  const hasSelected = tabs.some((tab) => tab.id === selected);

  const shellClass =
    variant === "touch"
      ? cn(TABLIST, "relative", className)
      : variant === "pill"
        ? cn("relative flex shrink-0 items-center gap-2", className)
        : cn("relative flex shrink-0 items-center", className);

  return (
    <div ref={rowRef} aria-label={ariaLabel} className={shellClass} role="tablist">
      {variant === "touch" ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bg-accent-strong ink-stamp shadow-card"
          data-stamp-thumb=""
          ref={stampThumbRef}
          style={{ opacity: 0, transformOrigin: "50% 50%" }}
        />
      ) : null}
      {variant === "underline" ? (
        <span
          aria-hidden="true"
          className="liquid-indicator opacity-0"
          data-tabs-indicator=""
          ref={underlineIndicatorRef}
        />
      ) : null}
      {tabs.map((tab, index) => {
        const isSelected = tab.id === selected;
        const itemClass = cn(
          "relative",
          variant === "touch"
            ? cn(SEGMENT_TOUCH, "whitespace-nowrap", isSelected ? SEGMENT_TOUCH_ACTIVE : SEGMENT_TOUCH_IDLE)
            : variant === "pill"
              ? cn(
                  "flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2 text-sm",
                  PRESS,
                  isSelected
                    ? "border-accent-strong bg-accent-strong font-medium text-accent-contrast"
                    : "border-line text-ink-2 hover:border-accent hover:text-ink",
                )
              : "leading-5 text-balance",
        );
        const iconClass = variant === "pill" ? "size-4 shrink-0" : "size-3.5 shrink-0";
        return (
          <TabButton
            key={tab.key ?? tab.id}
            aria-controls={tab.controls}
            className={itemClass}
            data-tab-index={index}
            icon={tab.icon}
            iconClassName={variant === "underline" ? undefined : iconClass}
            id={idPrefix ? `${idPrefix}-${tab.id}` : undefined}
            indicator={false}
            label={tab.label}
            onClick={(event) => onSelect(tab.id, event)}
            onKeyDown={(event) => onTabKeyDown(event, index)}
            role="tab"
            selected={isSelected}
            tabIndex={isSelected || (!hasSelected && index === 0) ? 0 : -1}
            title={tab.title}
            badge={tab.badge}
          />
        );
      })}
    </div>
  );
}

export type { TabButtonProps, TabIcon } from "../TabButton/TabButton.tsx";
export { TabButton } from "../TabButton/TabButton.tsx";
