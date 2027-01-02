import { animate, type JSAnimation } from "animejs/animation";
import { type KeyboardEvent, useEffect, useLayoutEffect, useRef, useState } from "react";

import { Button } from "../../atoms/Button/Button.tsx";
import { useMotionAllowed } from "../../hooks/motion.ts";
import { motionSpeedFactor } from "../../lib/motionGate.ts";
import { MOTION_SPRINGS } from "../../lib/motionPresets.ts";
import { createMotionSpring } from "../../lib/springEase.ts";
import { cn } from "../../styles/cn.ts";
import { SCROLLBAR_NONE } from "../../styles/fragments.ts";
import type { ListItem } from "./List.tsx";

const ROW_H = 40;
const SCROLL_END_DEBOUNCE_MS = 90;
const FADE_MASK = "linear-gradient(to bottom, transparent, #000 24%, #000 76%, transparent)";

type LoopSource = "click" | "scroll" | "keyboard";

interface LoopListProps {
  items: readonly ListItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string, detail?: { source: LoopSource }) => void;
  label?: string;
  visibleRows?: number;
  /** Internal row pitch override in px (default 40; TimePicker passes 32). */
  rowHeight?: number;
  /** Internal row font-size class override (default `text-base`). */
  rowFontClass?: string;
}

function normalizeVisibleRows(raw: number): number {
  const floored = Math.floor(raw);
  if (!Number.isFinite(floored)) return 5;
  const atLeastThree = Math.max(3, floored);
  return atLeastThree % 2 === 0 ? atLeastThree + 1 : atLeastThree;
}

function positiveModulo(value: number, mod: number): number {
  return ((value % mod) + mod) % mod;
}

function normalizeWrap(el: HTMLDivElement, count: number, rowH: number): void {
  if (count <= 0) return;
  const row = Math.round(el.scrollTop / rowH);
  if (row < count) el.scrollTop += count * rowH;
  else if (row >= 2 * count) el.scrollTop -= count * rowH;
}

function normalizeRowHeight(raw?: number): number {
  if (raw === undefined || !Number.isFinite(raw) || raw < 16) return ROW_H;
  return Math.round(raw);
}

function nearestSlotForIndex(
  el: HTMLDivElement,
  itemIndex: number,
  count: number,
  padRows: number,
  rowH: number,
): number {
  const currentCenterSlot = Math.round(el.scrollTop / rowH) + padRows;
  let best = count + itemIndex;
  let bestDist = Math.abs(best - currentCenterSlot);
  for (const candidate of [itemIndex, count + itemIndex, 2 * count + itemIndex]) {
    const dist = Math.abs(candidate - currentCenterSlot);
    if (dist < bestDist) {
      best = candidate;
      bestDist = dist;
    }
  }
  return best;
}

/** Internal infinite wheel core behind `<List loop>` (never barrel-exported).
 *  Three DOM copies (`3N` rows at 40px pitch) around one shared center band; native
 *  `scrollTop` input, silent modulo-wrap jumps by one copy, a 90ms scroll-end debounce
 *  timer, and anime.js spring flights (`MOTION_SPRINGS.settle`) that land on exact
 *  row multiples. No hand-rolled rAF loop and no `scrollIntoView`. */
export function LoopList({
  items,
  value,
  defaultValue,
  onValueChange,
  label,
  visibleRows = 5,
  rowHeight,
  rowFontClass = "text-base",
}: LoopListProps) {
  const motionAllowed = useMotionAllowed();
  const rowH = normalizeRowHeight(rowHeight);
  const rows = normalizeVisibleRows(visibleRows);
  const padRows = (rows - 1) / 2;
  const count = items.length;

  const [innerValue, setInnerValue] = useState<string | undefined>(defaultValue);
  const selectedId = value !== undefined ? value : innerValue;
  const selectedIdx = items.findIndex((item) => item.id === selectedId);

  const initialIdxRef = useRef<number | null>(null);
  if (initialIdxRef.current === null) initialIdxRef.current = Math.max(selectedIdx, 0);

  const [centerSlot, setCenterSlot] = useState<number>(() => (count > 0 ? count + (initialIdxRef.current ?? 0) : 0));
  const [cursorIdx, setCursorIdx] = useState<number>(() => initialIdxRef.current ?? 0);

  const scrollerRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<JSAnimation | null>(null);
  const animatingRef = useRef(false);
  const debounceRef = useRef<number | null>(null);
  const programmaticTopRef = useRef<number | null>(null);
  const mountedRef = useRef(true);
  const didInitRef = useRef(false);
  const cursorIdxRef = useRef(cursorIdx);
  const lastCommittedIdRef = useRef<string | null>(selectedIdx >= 0 ? (items[selectedIdx]?.id ?? null) : null);
  const lastSelfEmitRef = useRef<string | null>(null);
  const prevSelectedIdRef = useRef<string | undefined>(selectedId);

  const itemsRef = useRef(items);
  itemsRef.current = items;
  const onValueChangeRef = useRef(onValueChange);
  onValueChangeRef.current = onValueChange;
  const controlledRef = useRef(value !== undefined);
  controlledRef.current = value !== undefined;
  const motionAllowedRef = useRef(motionAllowed);
  motionAllowedRef.current = motionAllowed;

  const updateCursor = (idx: number) => {
    cursorIdxRef.current = idx;
    setCursorIdx(idx);
  };

  const clearDebounce = () => {
    if (debounceRef.current !== null) {
      window.clearTimeout(debounceRef.current);
      debounceRef.current = null;
    }
  };

  const cancelFlight = () => {
    animRef.current?.cancel();
    animRef.current = null;
    animatingRef.current = false;
    programmaticTopRef.current = null;
  };

  const writeCanonicalRest = (el: HTMLDivElement, itemIndex: number): void => {
    const n = itemsRef.current.length;
    if (n <= 0) return;
    const canonicalSlot = n + itemIndex;
    const top = Math.max(0, (canonicalSlot - padRows) * rowH);
    programmaticTopRef.current = top;
    el.scrollTop = top;
    setCenterSlot(canonicalSlot);
  };

  const emitValue = (id: string, source: LoopSource) => {
    lastCommittedIdRef.current = id;
    lastSelfEmitRef.current = id;
    if (!controlledRef.current) setInnerValue(id);
    onValueChangeRef.current?.(id, { source });
  };

  const scrollToPosition = (target: number, source: LoopSource | "external") => {
    const el = scrollerRef.current;
    if (!el) return;
    clearDebounce();
    cancelFlight();
    const targetScroll = Math.max(0, target);
    const settleAtRest = () => {
      const n = itemsRef.current.length;
      if (n <= 0) return;
      const itemIndex = positiveModulo(Math.round(targetScroll / rowH) + padRows, n);
      writeCanonicalRest(el, itemIndex);
      updateCursor(itemIndex);
      if (source === "external") return;
      const item = itemsRef.current[itemIndex];
      if (item && item.id !== lastCommittedIdRef.current) emitValue(item.id, source);
    };
    if (!motionAllowedRef.current || Math.abs(el.scrollTop - targetScroll) < 0.5) {
      settleAtRest();
      return;
    }

    const proxy = { y: el.scrollTop };
    animatingRef.current = true;
    const anim = animate(proxy, {
      y: targetScroll,
      ease: createMotionSpring(MOTION_SPRINGS.settle),
      playbackRate: motionSpeedFactor(),
      onUpdate: () => {
        el.scrollTop = proxy.y;
        setCenterSlot(Math.round(proxy.y / rowH) + padRows);
      },
      onComplete: () => {
        if (animRef.current !== anim) return;
        animRef.current = null;
        animatingRef.current = false;
        if (!mountedRef.current) return;
        settleAtRest();
      },
    });
    animRef.current = anim;
  };

  const snapToNearest = (source: LoopSource) => {
    const el = scrollerRef.current;
    if (!el || count <= 0) return;
    scrollToPosition(Math.round(el.scrollTop / rowH) * rowH, source);
  };

  const actionsRef = useRef({ scrollToPosition, snapToNearest, cancelFlight, clearDebounce });
  actionsRef.current = { scrollToPosition, snapToNearest, cancelFlight, clearDebounce };

  useLayoutEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    if (!didInitRef.current) {
      didInitRef.current = true;
      prevSelectedIdRef.current = selectedId;
      if (count > 0) {
        const slot = count + (initialIdxRef.current ?? 0);
        const top = Math.max(0, (slot - padRows) * rowH);
        programmaticTopRef.current = top;
        el.scrollTop = top;
        setCenterSlot(slot);
      }
      return;
    }
    if (prevSelectedIdRef.current === selectedId) return;
    prevSelectedIdRef.current = selectedId;
    const selfEmitId = lastSelfEmitRef.current;
    lastSelfEmitRef.current = null;
    if (selfEmitId !== null && selfEmitId === selectedId) return;
    if (count <= 0) return;
    const idx = itemsRef.current.findIndex((item) => item.id === selectedId);
    if (idx < 0) return;
    cursorIdxRef.current = idx;
    setCursorIdx(idx);
    const targetSlot = nearestSlotForIndex(el, idx, count, padRows, rowH);
    actionsRef.current.scrollToPosition((targetSlot - padRows) * rowH, "external");
  }, [selectedId, count, padRows, rowH]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      actionsRef.current.cancelFlight();
      actionsRef.current.clearDebounce();
    };
  }, []);

  useEffect(() => {
    if (motionAllowed || (!animatingRef.current && !animRef.current)) return;
    actionsRef.current.cancelFlight();
    const el = scrollerRef.current;
    if (!el || count <= 0) return;
    const itemIndex = positiveModulo(Math.round(el.scrollTop / rowH) + padRows, count);
    const top = Math.max(0, (count + itemIndex - padRows) * rowH);
    programmaticTopRef.current = top;
    el.scrollTop = top;
    setCenterSlot(count + itemIndex);
  }, [motionAllowed, count, padRows, rowH]);

  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el || count <= 0 || animatingRef.current) return;
    if (programmaticTopRef.current !== null) {
      const isProgrammaticEcho = Math.abs(el.scrollTop - programmaticTopRef.current) < 1;
      programmaticTopRef.current = null;
      if (isProgrammaticEcho) return;
    }
    normalizeWrap(el, count, rowH);
    const centeredSlot = Math.round(el.scrollTop / rowH) + padRows;
    setCenterSlot((prev) => (prev === centeredSlot ? prev : centeredSlot));
    actionsRef.current.clearDebounce();
    debounceRef.current = window.setTimeout(() => {
      debounceRef.current = null;
      if (!mountedRef.current) return;
      actionsRef.current.snapToNearest("scroll");
    }, SCROLL_END_DEBOUNCE_MS);
  };

  const handleSlotClick = (itemIndex: number) => {
    const n = itemsRef.current.length;
    const item = itemsRef.current[itemIndex];
    const el = scrollerRef.current;
    if (!item || item.disabled || n <= 0 || !el) return;
    updateCursor(itemIndex);
    emitValue(item.id, "click");
    const slot = nearestSlotForIndex(el, itemIndex, n, padRows, rowH);
    actionsRef.current.scrollToPosition((slot - padRows) * rowH, "click");
  };

  const findEnabledFrom = (startIdx: number, step: 1 | -1): number => {
    const list = itemsRef.current;
    const n = list.length;
    for (let offset = 0; offset < n; offset++) {
      const idx = positiveModulo(startIdx + offset * step, n);
      if (!list[idx]?.disabled) return idx;
    }
    return -1;
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const { key } = event;
    if (key !== "ArrowDown" && key !== "ArrowUp" && key !== "Home" && key !== "End") return;
    event.preventDefault();
    const n = itemsRef.current.length;
    const el = scrollerRef.current;
    if (n <= 0 || !el) return;
    actionsRef.current.clearDebounce();

    const target = event.target as HTMLElement | null;
    const optionAttr = target?.closest?.("[data-loop-option]")?.getAttribute("data-loop-option");
    const baseIdx =
      optionAttr !== null && optionAttr !== undefined && optionAttr !== "" ? Number(optionAttr) : cursorIdxRef.current;

    let nextIdx = -1;
    if (key === "Home") nextIdx = findEnabledFrom(0, 1);
    else if (key === "End") nextIdx = findEnabledFrom(n - 1, -1);
    else
      nextIdx = findEnabledFrom(
        positiveModulo(baseIdx + (key === "ArrowDown" ? 1 : -1), n),
        key === "ArrowDown" ? 1 : -1,
      );
    if (nextIdx < 0) return;

    const item = itemsRef.current[nextIdx];
    if (!item || item.disabled) return;
    updateCursor(nextIdx);
    const slot = nearestSlotForIndex(el, nextIdx, n, padRows, rowH);
    emitValue(item.id, "keyboard");
    actionsRef.current.scrollToPosition((slot - padRows) * rowH, "keyboard");
    const canonical = el.querySelector<HTMLElement>(`[data-loop-option="${nextIdx}"]`);
    canonical?.focus({ preventScroll: true });
  };

  const tabStopIdx = selectedIdx >= 0 ? selectedIdx : cursorIdx;

  return (
    <div className="relative w-full">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 rounded-field bg-accent-soft/80 border-y border-accent/20"
        style={{ top: "50%", height: rowH, transform: "translateY(-50%)" }}
      />
      <div
        ref={scrollerRef}
        role="listbox"
        aria-label={label}
        className={cn(
          "relative w-full select-none overflow-x-hidden overflow-y-auto overscroll-contain touch-pan-y",
          SCROLLBAR_NONE,
        )}
        style={{
          height: rows * rowH,
          overflowY: "auto",
          overflowX: "hidden",
          overscrollBehavior: "contain",
          touchAction: "pan-y",
          maskImage: FADE_MASK,
          WebkitMaskImage: FADE_MASK,
        }}
        onScroll={handleScroll}
        onKeyDown={handleKeyDown}
        onWheel={() => {
          programmaticTopRef.current = null;
          if (animatingRef.current) actionsRef.current.cancelFlight();
        }}
        onTouchStart={() => {
          programmaticTopRef.current = null;
          if (animatingRef.current) actionsRef.current.cancelFlight();
        }}
      >
        {Array.from({ length: count * 3 }, (_, slot) => {
          const item = items[slot % count]!;
          const itemIndex = slot % count;
          const isSelected = selectedIdx >= 0 && itemIndex === selectedIdx;
          const nearCenter = Math.abs(slot - centerSlot) <= 1;
          const toneClass = isSelected ? "text-accent font-semibold" : nearCenter ? "text-ink" : "text-ink-3";
          const rowClass = cn(
            "flex w-full shrink-0 items-center justify-center overflow-hidden rounded-none px-2 tabular-nums",
            rowFontClass,
            toneClass,
          );
          if (slot < count || slot >= 2 * count) {
            return (
              <div
                key={slot}
                aria-hidden="true"
                data-loop-slot={slot}
                className={cn(rowClass, item.disabled && "pointer-events-none")}
                style={{ height: rowH }}
                onClick={item.disabled ? undefined : () => handleSlotClick(itemIndex)}
              >
                {item.title}
              </div>
            );
          }
          const text = typeof item.title === "string" ? item.title : item.id;
          return (
            <Button
              key={slot}
              variant="bare"
              type="button"
              role="option"
              aria-selected={isSelected}
              aria-label={label ? `${label} ${text}` : text}
              disabled={item.disabled}
              tabIndex={itemIndex === tabStopIdx ? 0 : -1}
              data-loop-option={itemIndex}
              data-loop-slot={slot}
              className={rowClass}
              style={{ height: rowH }}
              onClick={() => handleSlotClick(itemIndex)}
            >
              {item.title}
            </Button>
          );
        })}
      </div>
    </div>
  );
}
