import { X } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

import { GripDots } from "../atoms/GripDots/GripDots.tsx";
import { clampToViewport, type DragPos, useDragPosition, useIsMobile } from "../hooks/index.ts";
import { useZjT } from "../i18n/index.ts";
import { cn, EYEBROW, GLASS_STRONG, ICON_BTN, SHEET } from "../styles/index.ts";
import { KEYCAP_ACTION, KEYCAP_SHELL, KEYCAP_SPECIAL, Keycap, type KeycapBoard } from "./Keycap.tsx";
import {
  ARROWS,
  CONTROL_KEYS,
  K,
  MOBILE_BASE,
  MOBILE_FN,
  MOBILE_NUM,
  MOBILE_PAD,
  type MobileLayer,
  NUMPAD,
  ROWS,
  type VKey,
} from "./layouts.ts";
import { useModifierLatch } from "./useModifierLatch.ts";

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

interface Pos {
  x: number;
  y: number;
}

const clampPos = clampToViewport;

/** The family virtual keyboard: optical glass floating chrome (desktop) or
 *  a bottom glass sheet (mobile) of physical lip keycaps — chrome, never
 *  paper or tape. The modifier latch semantics live in useModifierLatch,
 *  the keycap rendering in Keycap; the host decides where each report goes. */
export function VirtualKeyboard({
  onReport,
  variant = "full",
  position,
  onPositionChange,
  labels,
  topClearance = 64,
  isMac: isMacProp,
  onClose,
  closing = false,
}: VirtualKeyboardProps) {
  const t = useZjT();
  const isMobile = useIsMobile();
  const isMac = isMacProp ?? /Mac|iPhone|iPad/i.test(navigator.userAgent);
  const panelRef = useRef<HTMLDivElement>(null);

  const title = labels?.title ?? t("keyboard.title");
  const close = labels?.close ?? t("keyboard.close");

  /* Floating window position (desktop). Controlled when `position` is
     passed; uncontrolled otherwise. null = not measured yet — the layout
     effect places a fresh window bottom-center and clamps saved ones. */
  const [innerPos, setInnerPos] = useState<DragPos | null>(null);
  const pos = position !== undefined ? position : innerPos;
  const posRef = useRef<Pos | null>(pos);
  posRef.current = pos;
  /* The host callbacks ride refs: inline arrows change identity every
     render, and a placement/clamp effect depending on them would emit a new
     position object per run — an infinite controlled-update loop. */
  const onPositionChangeRef = useRef(onPositionChange);
  onPositionChangeRef.current = onPositionChange;
  const topClearanceRef = useRef(topClearance);
  topClearanceRef.current = topClearance;
  const [layer, setLayer] = useState<MobileLayer>("base");

  /* Commit a tentative position to the host (controlled) or locally
     (uncontrolled). Skips no-op corrections. */
  const commitPos = (next: DragPos) => {
    const cur = posRef.current;
    if (cur && cur.x === next.x && cur.y === next.y) return;
    if (position !== undefined) onPositionChangeRef.current?.(next);
    else setInnerPos(next);
  };

  const send = async (report: number[]) => {
    await onReport(report);
  };

  const { pressed, latched, capsOn, keyPress, keyRelease } = useModifierLatch(send, {
    isMobile,
    layer,
    toBase: () => setLayer("base"),
  });

  // biome-ignore lint/correctness/useExhaustiveDependencies: mount-scoped placement — commitPos rides refs
  useLayoutEffect(() => {
    if (isMobile || !panelRef.current) return;
    const el = panelRef.current;
    const saved = posRef.current;
    const fresh = {
      x: Math.round((window.innerWidth - el.offsetWidth) / 2),
      y: Math.max(8, window.innerHeight - el.offsetHeight - 48),
    };
    commitPos(clampPos(saved ?? fresh, el.offsetWidth, el.offsetHeight, topClearanceRef.current));
  }, [isMobile]);

  /* Desktop: keep the floating window inside a reshaped viewport (rotate,
     snapped tiling, devtools) so the drag handle never strands off-screen. */
  // biome-ignore lint/correctness/useExhaustiveDependencies: mount-scoped — the resize listener rides refs
  useEffect(() => {
    if (isMobile) return;
    const onResize = () => {
      const el = panelRef.current;
      if (!el || !posRef.current) return;
      commitPos(clampPos(posRef.current, el.offsetWidth, el.offsetHeight, topClearanceRef.current));
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [isMobile]);

  const onHeaderPointerDown = useDragPosition({
    getPos: () => pos ?? { x: 0, y: 0 },
    getSize: () => {
      const el = panelRef.current;
      return { width: el?.offsetWidth ?? 0, height: el?.offsetHeight ?? 0 };
    },
    shouldIgnore: (event) =>
      isMobile ||
      !posRef.current ||
      event.button !== 0 ||
      (event.target instanceof HTMLElement && event.target.closest("button") !== null),
    onMove: (next, { width, height }) => {
      commitPos(clampPos(next, width, height, topClearanceRef.current));
    },
    onEnd: () => {
      if (posRef.current) onPositionChange?.(posRef.current);
    },
  });

  /* Esc closes the floating window. The key event still travels on to the
     physical-forward path, so Esc reaches the target machine too — KVM
     semantics, not a swallowed key. */
  useEffect(() => {
    if (!onClose || closing) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose, closing]);

  /* Shift latch flips the keycaps (visual only — the report already carries
     the modifier, the target machine applies the case). Caps lock flips the
     same way and stays flipped until Caps is tapped again. */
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
  const renderKey = (rawKey: VKey, extraClass?: string, fullHeight?: boolean, skipWidth?: boolean, grow?: boolean) => (
    <Keycap
      key={rawKey.code}
      k={rawKey}
      board={board}
      extraClass={extraClass}
      fullHeight={fullHeight}
      skipWidth={skipWidth}
      grow={grow}
    />
  );

  return (
    <div
      ref={panelRef}
      className={cn(
        // floating keyboard tier on the z-ladder (z-90): above app bars
        // and stage furniture, below modals and toasts
        "z-90 select-none",
        isMobile ? SHEET : cn(GLASS_STRONG, "fixed flex max-w-[calc(100vw-1rem)] flex-col rounded-panel"),
        closing ? "pointer-events-none animate-glass-out" : "animate-glass-in",
      )}
      inert={closing}
      style={isMobile ? undefined : { left: pos?.x ?? -9999, top: pos?.y ?? -9999, opacity: pos ? 1 : 0 }}
      role="group"
      aria-label={title}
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
          <button type="button" aria-label={close} title={close} onClick={onClose} className={cn(ICON_BTN, "size-8")}>
            <X aria-hidden="true" className="size-4" />
          </button>
        )}
      </div>

      {/* Mobile: iOS-style layers that always fit the screen — no horizontal
          scrolling. Letters stagger like the iOS keyboard (shift/backspace
          ride row 3), the 123 layer carries digits + the punctuation run,
          Fn carries F-keys/modifiers/arrows for BIOS chords, and the bottom
          row is 123 / Fn / space / ⏎. Alt layers fall back to letters after
          a tap. The numpad variant is the iOS dial-pad grid. */}
      {isMobile ? (
        <div className="px-2 pt-1.5 pb-2">
          <div className="rounded-card border border-line/80 bg-surface-2/55 p-1.5 shadow-pressed">
            {variant === "numpad" ? (
              <>
                <div className="grid grid-cols-3 gap-1.5">
                  {MOBILE_PAD.flat().map((k) => renderKey(k, "min-w-0 h-11"))}
                </div>
                {onClose && (
                  <button
                    type="button"
                    onClick={onClose}
                    className={cn(KEYCAP_SHELL, KEYCAP_ACTION, "mt-2 h-11 w-full text-base font-medium")}
                  >
                    {close}
                  </button>
                )}
              </>
            ) : (
              <>
                <div className="flex flex-col gap-2">
                  {(layer === "base" ? MOBILE_BASE : layer === "fn" ? MOBILE_FN : MOBILE_NUM).map((row, i) => (
                    <div
                      key={row[0]?.code ?? row.length}
                      className={cn("flex gap-1", layer === "base" && i === 1 && "px-3")}
                    >
                      {row.map((k) => renderKey(k, "min-w-0 flex-1 h-11", false, true))}
                    </div>
                  ))}
                </div>
                <div className="mt-2 flex gap-1.5">
                  <button
                    type="button"
                    aria-pressed={layer === "fn"}
                    className={cn(
                      KEYCAP_SHELL,
                      KEYCAP_SPECIAL,
                      "min-w-0 flex-[1.2] h-11 font-sans text-base font-medium",
                      layer === "fn" && KEYCAP_ACTION,
                    )}
                    onClick={() => setLayer(layer === "fn" ? "base" : "fn")}
                  >
                    Fn
                  </button>
                  <button
                    type="button"
                    aria-pressed={layer !== "base" && layer !== "fn"}
                    className={cn(
                      KEYCAP_SHELL,
                      KEYCAP_SPECIAL,
                      "min-w-0 flex-[1.2] h-11 font-sans text-base font-medium",
                      layer !== "base" && layer !== "fn" && KEYCAP_ACTION,
                    )}
                    onClick={() => setLayer(layer === "num" ? "base" : "num")}
                  >
                    {layer === "base" || layer === "fn" ? "123" : "ABC"}
                  </button>
                  {renderKey(K("Space", ""), "min-w-0 flex-[3.5] h-11", false, true)}
                  {renderKey(K("Enter", "⏎"), cn("min-w-0 flex-[1.6] h-11", KEYCAP_ACTION), false, true)}
                </div>
              </>
            )}
          </div>
        </div>
      ) : (
        /* Desktop: recessed matte tray inside the glass chassis gives the
           outermost keycaps a real bezel margin. Main rows flex proportionally
           to 15u-equivalent width units; control grid and numpad share the
           exact 2.5rem (h-10) row track + 0.375rem gap so arrows and numpad
           seams land flush on the main block rows. */
        <div className="min-h-0 px-3 pt-1.5 pb-3">
          <div className="overflow-x-auto rounded-card border border-line/80 bg-surface-2/55 p-2.5 shadow-pressed">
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
