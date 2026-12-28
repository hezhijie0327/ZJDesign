import { X } from "lucide-react";
import { type KeyboardEvent as ReactKeyboardEvent, useRef, useState, useSyncExternalStore } from "react";

import { Button } from "../atoms/Button/Button.tsx";
import { GripDots } from "../atoms/GripDots/GripDots.tsx";
import { IconButton } from "../atoms/IconButton/IconButton.tsx";
import type { DragPos } from "../hooks/useDragPosition.ts";
import { useFloatingWindow } from "../hooks/useFloatingWindow.ts";
import { useIsMobile } from "../hooks/useIsMobile.ts";
import { useZjT } from "../i18n/context.tsx";
import { cn } from "../styles/cn.ts";
import { EYEBROW, GLASS_STRONG, SHEET } from "../styles/fragments.ts";
import type { KeycapBoard } from "./Keycap.tsx";
import { KEYCAP_ACTION, KEYCAP_SHELL, KEYCAP_SPECIAL, Keycap } from "./Keycap.tsx";
import type { MobileLayer, VKey } from "./layouts.ts";
import {
  ARROWS,
  CONTROL_KEYS,
  K,
  MOBILE_BASE,
  MOBILE_FN,
  MOBILE_NUM,
  MOBILE_PAD,
  MOBILE_SYM,
  NUMPAD,
  ROWS,
} from "./layouts.ts";
import { useModifierLatch } from "./useModifierLatch.ts";

const NARROW_QUERY = "(max-width: 767px)";

function subscribeNarrow(callback: () => void): () => void {
  const mq = window.matchMedia(NARROW_QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

/** Mobile keyboard layout also on narrow fine-pointer viewports (narrow
 *  desktop/editor panes): the 558px desktop key field cannot fit there. */
function useNarrowViewport(): boolean {
  return useSyncExternalStore(
    subscribeNarrow,
    () => window.matchMedia(NARROW_QUERY).matches,
    () => false,
  );
}

export type VirtualKeyboardVariant = "full" | "compact" | "numpad";

export interface VirtualKeyboardLabels {
  title?: string;
  close?: string;
}

export interface VirtualKeyboardProps {
  /** HID report sink — an 8-byte boot-protocol keyboard report per key
   *  event. The host owns the transport (serial, network, demo echo). */
  onReport: (report: number[]) => void | Promise<void>;
  /** Cluster selection: full = main + control + numpad, compact = main +
   *  control (TKL), numpad = the numeric cluster only. Default "full". */
  variant?: VirtualKeyboardVariant;
  /** Force the mobile presentation (bottom SHEET + iOS letter/123/#+=/Fn
   *  layers) regardless of viewport — for demos and embedded previews. Omit
   *  to auto-detect: coarse-pointer phone-class device or narrow (<768px)
   *  viewport. */
  mobile?: boolean;
  /** Floating window position (desktop). Controlled: pass `position` and
   *  persist it from `onPositionChange`; uncontrolled when omitted. */
  position?: DragPos | null;
  onPositionChange?: (pos: DragPos) => void;
  labels?: VirtualKeyboardLabels;
  /** Viewport-top clearance for the clamp — the sticky app bar height plus
   *  a margin. Default 64. */
  topClearance?: number;
  /** macOS target: swaps the MX modifier legends/positions. Detected from
   *  the user agent when omitted. */
  isMac?: boolean;
  onClose?: () => void;
  /** True while the host's useExitPresence window plays the exit animation */
  closing?: boolean;
}

/** Vertical neighbor lookup for roving focus: geometric row matching when
 *  layout rects exist (browser), linear row-stride fallback in jsdom. */
function verticalNeighbor(els: HTMLButtonElement[], current: number, dir: -1 | 1): number {
  const cur = els[current];
  if (!cur) return current;
  const cr = cur.getBoundingClientRect();
  if (cr.width > 0 || cr.height > 0 || cr.top !== 0 || cr.left !== 0) {
    const curMidX = cr.left + cr.width / 2;
    const curMidY = cr.top + cr.height / 2;
    let bestRowDelta = Number.POSITIVE_INFINITY;
    let bestIndex = current;
    let bestXDist = Number.POSITIVE_INFINITY;
    els.forEach((el, idx) => {
      if (idx === current) return;
      const r = el.getBoundingClientRect();
      const midY = r.top + r.height / 2;
      const dy = midY - curMidY;
      if (dir > 0 ? dy <= 4 : dy >= -4) return;
      const rowDelta = Math.abs(dy);
      const xDist = Math.abs(r.left + r.width / 2 - curMidX);
      if (rowDelta < bestRowDelta - 4 || (Math.abs(rowDelta - bestRowDelta) <= 4 && xDist < bestXDist)) {
        bestRowDelta = rowDelta;
        bestXDist = xDist;
        bestIndex = idx;
      }
    });
    return bestIndex;
  }
  // No layout (jsdom): approximate one keyboard row stride
  const stride = 4;
  return Math.max(0, Math.min(els.length - 1, current + dir * stride));
}

/** The family virtual keyboard: optical glass floating chrome (desktop) or
 *  a bottom glass sheet (mobile) of physical lip keycaps — chrome, never
 *  paper or tape. Modifier latch semantics live in `useModifierLatch`,
 *  keycap rendering in `Keycap`; roving tabindex + Arrow navigation give
 *  one Tab stop for the whole key field, and Enter/Space on a focused
 *  keycap emits clean HID down/up reports. */
export function VirtualKeyboard({
  onReport,
  variant = "full",
  mobile,
  position,
  onPositionChange,
  labels,
  topClearance = 64,
  isMac: isMacProp,
  onClose,
  closing = false,
}: VirtualKeyboardProps) {
  const t = useZjT();
  const deviceMobile = useIsMobile();
  const narrow = useNarrowViewport();
  const isMobile = mobile ?? (deviceMobile || narrow);
  const isMac = isMacProp ?? /Mac|iPhone|iPad/i.test(navigator.userAgent);
  const [layer, setLayer] = useState<MobileLayer>("base");
  const [rovingIdx, setRovingIdx] = useState(0);
  const keyElsRef = useRef<Array<HTMLButtonElement | null>>([]);

  const { panelRef, onHeaderPointerDown, windowStyle } = useFloatingWindow({
    position,
    onPositionChange,
    topClearance,
    enabled: !isMobile,
    inertia: true,
    closeOnEscape: Boolean(onClose),
    onClose,
    closing,
  });

  // Reset roving position synchronously when the rendered key set changes shape
  // (derived-state reset during render — zero stale frame).
  const shapeKey = `${String(isMobile)}-${variant}-${layer}`;
  const [prevShape, setPrevShape] = useState(shapeKey);
  if (prevShape !== shapeKey) {
    setPrevShape(shapeKey);
    setRovingIdx(0);
  }

  const title = labels?.title ?? t("keyboard.title");
  const close = labels?.close ?? t("keyboard.close");

  const send = async (report: number[]) => {
    await onReport(report);
  };

  const { pressed, latched, capsOn, keyPress, keyRelease } = useModifierLatch(send, {
    isMobile,
    layer,
    toBase: () => setLayer("base"),
  });

  const shiftActive = latched.has("ShiftLeft") || latched.has("ShiftRight");
  const upperActive = shiftActive || capsOn;

  const board: KeycapBoard = {
    isMac,
    isMobile,
    pressed,
    capsOn,
    upperActive,
    onPress: keyPress,
    onRelease: keyRelease,
  };

  let keySeq = 0;
  const renderKey = (rawKey: VKey, extraClass?: string, fullHeight?: boolean, skipWidth?: boolean, grow?: boolean) => {
    const idx = keySeq++;
    return (
      <Keycap
        key={`${rawKey.code}-${idx}`}
        k={rawKey}
        board={board}
        extraClass={extraClass}
        fullHeight={fullHeight}
        skipWidth={skipWidth}
        grow={grow}
        tabIndex={rovingIdx === idx ? 0 : -1}
        onFocus={() => {
          setRovingIdx(idx);
        }}
        ref={(el) => {
          keyElsRef.current[idx] = el;
        }}
      />
    );
  };

  const onBoardKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (!(event.target instanceof HTMLButtonElement)) return;
    const els = keyElsRef.current.filter((el): el is HTMLButtonElement => el !== null);
    const current = els.indexOf(event.target);
    if (current === -1) return;
    let next: number | null = null;
    switch (event.key) {
      case "ArrowRight":
        next = Math.min(els.length - 1, current + 1);
        break;
      case "ArrowLeft":
        next = Math.max(0, current - 1);
        break;
      case "ArrowDown":
        next = verticalNeighbor(els, current, 1);
        break;
      case "ArrowUp":
        next = verticalNeighbor(els, current, -1);
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = els.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    event.stopPropagation();
    if (next !== null) {
      setRovingIdx(next);
      els[next]?.focus();
    }
  };

  return (
    <div
      ref={panelRef}
      className={cn(
        "z-90 select-none",
        isMobile ? SHEET : cn(GLASS_STRONG, "fixed flex max-w-[calc(100vw-1rem)] flex-col rounded-panel"),
        closing ? "pointer-events-none animate-glass-out" : "animate-glass-in",
      )}
      inert={closing}
      style={isMobile ? undefined : windowStyle}
      role="group"
      aria-label={title}
      onKeyDown={onBoardKeyDown}
    >
      {/* Header doubles as the drag handle (desktop) */}
      <div
        className={cn(
          "flex shrink-0 items-center justify-between px-4 pt-2.5",
          !isMobile && "cursor-grab touch-none active:cursor-grabbing",
        )}
        onPointerDown={onHeaderPointerDown}
      >
        <p className={cn(EYEBROW, "flex items-center gap-2")}>
          {!isMobile && (
            <span aria-hidden="true" className="inline-block text-ink-3">
              <GripDots />
            </span>
          )}
          {title}
        </p>
        {onClose && (
          <IconButton className="size-8" label={close} onClick={onClose} size="sm">
            <X aria-hidden="true" className="size-4" />
          </IconButton>
        )}
      </div>

      {isMobile ? (
        <div className="px-2 pt-1.5 pb-2">
          <div className="rounded-card border border-line bg-surface-2 p-1.5 shadow-pressed">
            {variant === "numpad" ? (
              <>
                <div className="grid grid-cols-3 gap-1.5">
                  {MOBILE_PAD.flat().map((k) => renderKey(k, "min-w-0 h-11"))}
                </div>
                {onClose && (
                  <Button
                    className={cn(KEYCAP_SHELL, KEYCAP_ACTION, "mt-2 h-11 w-full font-sans text-base font-medium")}
                    onClick={onClose}
                    variant="bare"
                  >
                    {close}
                  </Button>
                )}
              </>
            ) : (
              <>
                <div className="flex flex-col gap-2">
                  {(layer === "base"
                    ? MOBILE_BASE
                    : layer === "fn"
                      ? MOBILE_FN
                      : layer === "num"
                        ? MOBILE_NUM
                        : MOBILE_SYM
                  ).map((row, i) => (
                    <div
                      key={row[0]?.code ?? row.length}
                      className={cn("flex gap-1", layer === "base" && i === 1 && "px-3")}
                    >
                      {row.map((k) =>
                        k.layer ? (
                          <Button
                            className={cn(
                              KEYCAP_SHELL,
                              KEYCAP_SPECIAL,
                              "h-11 min-w-0 flex-1 font-sans text-base font-medium",
                            )}
                            key={k.code}
                            onClick={() => {
                              if (k.layer) setLayer(k.layer);
                            }}
                            variant="bare"
                          >
                            {k.label}
                          </Button>
                        ) : (
                          renderKey(k, "min-w-0 flex-1 h-11", false, true)
                        ),
                      )}
                    </div>
                  ))}
                </div>
                <div className="mt-2 flex gap-1.5">
                  <Button
                    aria-pressed={layer === "num" || layer === "sym"}
                    className={cn(
                      KEYCAP_SHELL,
                      KEYCAP_SPECIAL,
                      "h-11 min-w-0 flex-[1.4] font-sans text-base font-medium",
                      (layer === "num" || layer === "sym") && KEYCAP_ACTION,
                    )}
                    onClick={() => setLayer(layer === "num" || layer === "sym" ? "base" : "num")}
                    variant="bare"
                  >
                    {layer === "num" || layer === "sym" ? "ABC" : "123"}
                  </Button>
                  <Button
                    aria-pressed={layer === "fn"}
                    className={cn(
                      KEYCAP_SHELL,
                      KEYCAP_SPECIAL,
                      "h-11 min-w-0 flex-[1.4] font-sans text-base font-medium",
                      layer === "fn" && KEYCAP_ACTION,
                    )}
                    onClick={() => setLayer(layer === "fn" ? "base" : "fn")}
                    variant="bare"
                  >
                    Fn
                  </Button>
                  {renderKey(K("Space", ""), "min-w-0 flex-[4.2] h-11", false, true)}
                  {renderKey(K("Enter", "⏎"), cn("min-w-0 flex-[2] h-11", KEYCAP_ACTION), false, true)}
                </div>
              </>
            )}
          </div>
        </div>
      ) : (
        /* Desktop: opaque recessed matte tray inside the glass chassis gives
           the outermost keycaps a real bezel margin. */
        <div className="min-h-0 px-3 pt-1.5 pb-3">
          <div className="overflow-x-auto rounded-card border border-line bg-surface-2 p-2.5 shadow-pressed">
            <div className="mx-auto flex w-fit items-start gap-4">
              {variant !== "numpad" ? (
                <div className="flex shrink-0 flex-col gap-1.5">
                  {ROWS.map((row) => (
                    <div key={row[0]?.code ?? row.length} className="flex w-[34.875rem] gap-1.5">
                      {row.map((k) => renderKey(k, undefined, false, false, true))}
                    </div>
                  ))}
                </div>
              ) : null}

              {variant !== "numpad" && (
                <div className="hidden shrink-0 grid-cols-3 gap-1.5 md:grid" style={{ gridAutoRows: "2.5rem" }}>
                  {CONTROL_KEYS.map((k) => renderKey(k, "h-10 w-10", false, true))}
                  {renderKey(ARROWS[0]!, "col-start-2 row-start-5 h-10 w-full", false, true)}
                  {renderKey(ARROWS[1]!, "col-start-1 row-start-6 h-10 w-full", false, true)}
                  {renderKey(ARROWS[2]!, "col-start-2 row-start-6 h-10 w-full", false, true)}
                  {renderKey(ARROWS[3]!, "col-start-3 row-start-6 h-10 w-full", false, true)}
                </div>
              )}

              {variant !== "compact" && (
                <div
                  className={cn(
                    "hidden shrink-0 grid-cols-4 gap-1.5 md:grid",
                    variant === "full" && "md:mt-[2.875rem]",
                  )}
                  style={{ gridAutoRows: "2.5rem" }}
                >
                  {renderKey(NUMPAD[0]![0]!, "h-10 w-10", false, true)}
                  {renderKey(NUMPAD[0]![1]!, "h-10 w-10", false, true)}
                  {renderKey(NUMPAD[0]![2]!, "h-10 w-10", false, true)}
                  {renderKey(NUMPAD[0]![3]!, "h-10 w-10", false, true)}
                  {renderKey(NUMPAD[1]![0]!, "h-10 w-10", false, true)}
                  {renderKey(NUMPAD[1]![1]!, "h-10 w-10", false, true)}
                  {renderKey(NUMPAD[1]![2]!, "h-10 w-10", false, true)}
                  {renderKey(NUMPAD[1]![3]!, "row-span-2 w-full", true)}
                  {renderKey(NUMPAD[2]![0]!, "h-10 w-10", false, true)}
                  {renderKey(NUMPAD[2]![1]!, "h-10 w-10", false, true)}
                  {renderKey(NUMPAD[2]![2]!, "h-10 w-10", false, true)}
                  {renderKey(NUMPAD[3]![0]!, "h-10 w-10", false, true)}
                  {renderKey(NUMPAD[3]![1]!, "h-10 w-10", false, true)}
                  {renderKey(NUMPAD[3]![2]!, "h-10 w-10", false, true)}
                  {renderKey(K("NumpadEnter", "⏎"), "row-span-2 w-full", true)}
                  {renderKey(NUMPAD[4]![0]!, "col-span-2 h-10 w-full", false, true)}
                  {renderKey(NUMPAD[4]![1]!, "h-10 w-10", false, true)}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
