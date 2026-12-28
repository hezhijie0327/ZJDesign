import { ArrowBigUp, ChevronUp, Command, CornerDownLeft, Delete, type LucideIcon, Option } from "lucide-react";
import {
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type Ref,
  useRef,
} from "react";

import { cn } from "../styles/cn.ts";
import { isModifier } from "./keymap.ts";
import type { VKey } from "./layouts.ts";
import { MAC_LABELS_COMPACT, MODIFIER_LEGENDS, macModifierOrder } from "./layouts.ts";

/** The keyboard state + handlers every keycap shares (owned by
 *  VirtualKeyboard, passed down unchanged). */
export interface KeycapBoard {
  isMac: boolean;
  isMobile: boolean;
  pressed: Set<string>;
  capsOn: boolean;
  /** Shift latched or caps on — flips the printed case. */
  upperActive: boolean;
  onPress: (key: VKey) => void;
  onRelease: (key: VKey) => void;
}

export interface KeycapProps {
  k: VKey;
  board: KeycapBoard;
  extraClass?: string;
  fullHeight?: boolean;
  skipWidth?: boolean;
  grow?: boolean;
  /** Roving tabIndex supplied by VirtualKeyboard (default native tab stop when omitted). */
  tabIndex?: number;
  onFocus?: () => void;
  ref?: Ref<HTMLButtonElement>;
}

/** Physical sculpted PBT keycap shell: 40px cap height, crisp 6.5px corner
 *  radius, top-left specular inner bevel + bottom lip (`--shadow-keycap`), and
 *  2px stem travel on `--shadow-keycap-held` while pressed. Shared by Keycap
 *  and the keyboard's layer-switch buttons so every cap has one shell. */
export const KEYCAP_SHELL =
  "relative inline-flex h-10 min-w-9 shrink-0 items-center justify-center rounded-md border border-line bg-surface px-1 text-ink leading-none whitespace-nowrap shadow-keycap transition-[background-color,border-color,color,transform,box-shadow] dur-base ease-spring select-none touch-none hover:border-accent-strong/45 hover:bg-paper data-pressed:translate-y-[2px] data-pressed:dur-press data-pressed:shadow-keycap-held";

/** Special cap surface (mobile layer switches) — compose with KEYCAP_SHELL. */
export const KEYCAP_SPECIAL = "bg-surface-2 text-ink-2 hover:bg-line/60 hover:text-ink";

/** Accent action cap (mobile return / active layer) — compose with KEYCAP_SHELL. */
export const KEYCAP_ACTION =
  "border-accent-strong/50 bg-accent-soft text-accent hover:bg-accent-soft hover:text-accent";

/** Held / latched cap skin. Must pin hover:bg/border/text back to the amber
 *  fill so KEYCAP_SHELL's hover:bg-paper cannot paint dark paper under the
 *  dark --accent-contrast text (dark theme caps-on + hover went unreadable). */
const KEYCAP_HELD =
  "border-accent-strong bg-accent-strong text-accent-contrast hover:border-accent-strong hover:bg-accent-strong hover:text-accent-contrast translate-y-[2px] dur-press shadow-keycap-held";
const KEYCAP_STACK = "flex-col gap-1";

type PairPiece = { kind: "text"; text: string } | { kind: "icon-text"; Icon: LucideIcon; text: string };

type CapFace =
  | { kind: "pair" }
  | { kind: "dual-mod"; pieces: [PairPiece, PairPiece] }
  | { kind: "word-left"; text: string }
  | { kind: "word-center"; text: string }
  | { kind: "icon"; Icon: LucideIcon }
  | { kind: "text"; text: string }
  | { kind: "mobile-label" }
  | { kind: "label" };

function pairPieceEl(piece: PairPiece, key: string) {
  if (piece.kind === "text") {
    return (
      <span key={key} className="text-micro font-normal leading-none">
        {piece.text}
      </span>
    );
  }
  return (
    <span key={key} className="flex flex-col items-center justify-center gap-0.5">
      <piece.Icon aria-hidden="true" className="size-2.5" />
      <span className="text-micro font-normal leading-none">{piece.text}</span>
    </span>
  );
}

/** Desktop word-label keys that center a single text-xs word (control keys,
 *  NumLock, Fn and numpad enter) so all word legends share one size. */
const WORD_CENTER_CODES = new Set([
  "Fn",
  "NumLock",
  "PrintScreen",
  "ScrollLock",
  "Pause",
  "Insert",
  "Home",
  "PageUp",
  "Delete",
  "End",
  "PageDown",
]);

/** Desktop font scale by key role (never by string length): letters, F-keys
 *  and numpad labels ride text-sm; every word legend (esc/tab/backspace/enter/
 *  caps lock/shift/ctrl/control words/fn/numpad enter) rides text-chip (11px),
 *  one size that fits backspace's 1.6u cap and 1u numpad enter alike. */

const START_PIECE: PairPiece = { kind: "text", text: "start" };
const OPT_PIECE: PairPiece = { kind: "icon-text", Icon: Option, text: "opt" };
const CMD_PIECE: PairPiece = { kind: "icon-text", Icon: Command, text: "cmd" };
const ALT_PIECE: PairPiece = { kind: "text", text: "alt" };
const CTRL_PIECE: PairPiece = { kind: "text", text: "ctrl" };

/** Pure legend plan — full MX Keys desktop keycap style:
 *  - Letters: lowercase by default on desktop, uppercase only when Shift is
 *    latched or CapsLock is on (`upperActive`); shifted pairs: two centered rows.
 *  - Action words (esc/tab/caps lock/shift/backspace/enter): lowercase, left-center
 *    on one shared start line (horizontal start, vertical middle).
 *  - Dual-zone modifier caps on the MX Keys `opt | start` pattern: two zones
 *    split by a tall vertical hairline, ACTIVE platform zone first; Mac zone is
 *    a small symbol stacked above `opt`/`cmd`, Win zone is `start`/`alt`/`ctrl`.
 *    ControlLeft is plain `ctrl`. `aria-label` stays a single-platform text label.
 *  - Mobile narrow touch caps keep compact centered icons and case-flipping letters. */
function capFace(
  rawKey: VKey,
  key: VKey,
  isMobile: boolean,
  isMac: boolean,
  upperActive: boolean,
): { face: CapFace; ariaLabel: string; primary: string } {
  const legend = MODIFIER_LEGENDS[rawKey.code];
  const primary = legend
    ? isMac
      ? isMobile
        ? MAC_LABELS_COMPACT[rawKey.code]!
        : legend.mac
      : legend.win
    : key.label || key.code;
  const baseAria =
    rawKey.code === "Backspace"
      ? "Backspace"
      : rawKey.code === "Enter" || rawKey.code === "NumpadEnter"
        ? "Enter"
        : primary;

  if (!isMobile && key.shift) return { face: { kind: "pair" }, ariaLabel: baseAria, primary };

  if (isMobile) {
    if (isMac && rawKey.code === "ControlLeft") {
      return { face: { kind: "icon", Icon: ChevronUp }, ariaLabel: baseAria, primary };
    }
    if (legend && isMac) {
      return {
        face: { kind: "icon", Icon: primary.startsWith("⌥") ? Option : Command },
        ariaLabel: baseAria,
        primary,
      };
    }
    if (rawKey.code === "ShiftLeft" || rawKey.code === "ShiftRight") {
      return { face: { kind: "icon", Icon: ArrowBigUp }, ariaLabel: baseAria, primary };
    }
    if (rawKey.code === "Backspace") {
      return { face: { kind: "icon", Icon: Delete }, ariaLabel: baseAria, primary };
    }
    if (rawKey.code === "Enter" || rawKey.code === "NumpadEnter") {
      return { face: { kind: "icon", Icon: CornerDownLeft }, ariaLabel: baseAria, primary };
    }
    if (key.icon) return { face: { kind: "icon", Icon: key.icon }, ariaLabel: baseAria, primary };
    return { face: { kind: "mobile-label" }, ariaLabel: baseAria, primary };
  }

  // Desktop action words: lowercase, left-center on one shared start line.
  if (rawKey.code === "Escape") {
    return { face: { kind: "word-left", text: "esc" }, ariaLabel: baseAria, primary };
  }
  if (rawKey.code === "Tab") {
    return { face: { kind: "word-left", text: "tab" }, ariaLabel: baseAria, primary };
  }
  if (rawKey.code === "CapsLock") {
    return { face: { kind: "word-left", text: "caps lock" }, ariaLabel: baseAria, primary };
  }
  if (rawKey.code === "ShiftLeft" || rawKey.code === "ShiftRight") {
    return { face: { kind: "word-left", text: "shift" }, ariaLabel: "Shift", primary };
  }
  if (rawKey.code === "Backspace") {
    // MX Keys centers `backspace` on its cap; left-aligning the wide word leaves
    // a wide left gap and crowds the right lip.
    return { face: { kind: "word-center", text: "backspace" }, ariaLabel: "Backspace", primary };
  }
  if (rawKey.code === "NumpadEnter") {
    return { face: { kind: "word-center", text: "enter" }, ariaLabel: "Enter", primary };
  }
  if (rawKey.code === "Enter") {
    return { face: { kind: "word-left", text: "enter" }, ariaLabel: "Enter", primary };
  }
  if (/^Key[A-Z]$/.test(rawKey.code)) {
    // Desktop letters print lowercase by default and flip to uppercase only
    // while Shift is latched or CapsLock is on (board.upperActive); font size
    // stays text-sm in both cases so legends never resize on Shift taps.
    return {
      face: { kind: "text", text: upperActive ? key.label.toUpperCase() : key.label.toLowerCase() },
      ariaLabel: baseAria,
      primary,
    };
  }
  if (/^F(?:[1-9]|1[0-2])$/.test(rawKey.code)) {
    // F1–F12 share the exact text-sm legend face of A–Z (F10–F12 never shrink).
    return { face: { kind: "text", text: primary }, ariaLabel: baseAria, primary };
  }

  // Dual-zone MX Keys modifier caps — active OS zone first.
  if (rawKey.code === "MetaLeft") {
    return {
      face: { kind: "dual-mod", pieces: isMac ? [OPT_PIECE, START_PIECE] : [START_PIECE, OPT_PIECE] },
      ariaLabel: primary,
      primary,
    };
  }
  if (rawKey.code === "AltLeft" || rawKey.code === "AltRight") {
    return {
      face: { kind: "dual-mod", pieces: isMac ? [CMD_PIECE, ALT_PIECE] : [ALT_PIECE, CMD_PIECE] },
      ariaLabel: primary,
      primary,
    };
  }
  if (rawKey.code === "ControlRight") {
    return {
      face: { kind: "dual-mod", pieces: isMac ? [OPT_PIECE, CTRL_PIECE] : [CTRL_PIECE, OPT_PIECE] },
      ariaLabel: primary,
      primary,
    };
  }
  if (rawKey.code === "ControlLeft") {
    return { face: { kind: "word-left", text: "ctrl" }, ariaLabel: "Ctrl", primary };
  }
  if (WORD_CENTER_CODES.has(rawKey.code)) {
    return { face: { kind: "word-center", text: key.label }, ariaLabel: baseAria, primary };
  }

  if (key.icon) return { face: { kind: "icon", Icon: key.icon }, ariaLabel: baseAria, primary };
  return { face: { kind: "label" }, ariaLabel: baseAria, primary };
}

/** One keycap on the sculpted PBT shell (`KEYCAP_SHELL`) — MX Keys desktop
 *  legends and compact icon legends on mobile. */
export function Keycap({
  k: rawKey,
  board,
  extraClass,
  fullHeight,
  skipWidth,
  grow,
  tabIndex,
  onFocus,
  ref,
}: KeycapProps) {
  const { isMac, isMobile, pressed, capsOn, upperActive, onPress, onRelease } = board;
  const key = macModifierOrder(rawKey, isMac);
  const legend = MODIFIER_LEGENDS[rawKey.code];
  const { face, ariaLabel, primary } = capFace(rawKey, key, isMobile, isMac, upperActive);
  const held = pressed.has(key.code) || (key.code === "CapsLock" && capsOn);
  const stacked = !isMobile && Boolean(key.shift);
  // Tracks which input channel currently holds this cap down so pointer and
  // keyboard releases never double-fire and focus loss never sticks a key.
  const heldChannelRef = useRef<"pointer" | "keyboard" | null>(null);

  const pressFrom = (channel: "pointer" | "keyboard") => {
    if (heldChannelRef.current !== null) return;
    heldChannelRef.current = channel;
    onPress(key);
  };
  const releaseFrom = (channel: "pointer" | "keyboard") => {
    if (heldChannelRef.current !== channel) return;
    heldChannelRef.current = null;
    onRelease(key);
  };

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    event.stopPropagation();
    if (event.repeat) return;
    pressFrom("keyboard");
  };
  const handleKeyUp = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    event.stopPropagation();
    releaseFrom("keyboard");
  };

  return (
    <button
      ref={ref}
      key={key.code}
      type="button"
      tabIndex={tabIndex}
      onFocus={onFocus}
      onKeyDown={handleKeyDown}
      onKeyUp={handleKeyUp}
      onBlur={() => {
        if (heldChannelRef.current !== null) {
          const channel = heldChannelRef.current;
          releaseFrom(channel);
        }
      }}
      aria-label={ariaLabel}
      data-keycap=""
      data-pressed={held || undefined}
      className={cn(
        KEYCAP_SHELL,
        "font-sans",
        stacked && KEYCAP_STACK,
        face.kind === "word-left" && "justify-start",
        held && KEYCAP_HELD,
        extraClass,
      )}
      style={{
        // inline (not a utility) on purpose: the unlayered min-width floor
        // would beat min-w-0 and force narrow mobile rows to overflow
        ...(skipWidth ? { minWidth: 0 } : key.width ? { minWidth: `${key.width * 2}rem` } : undefined),
        ...(grow ? { flex: `${key.width ?? 1} 1 0%`, minWidth: 0 } : undefined),
        // spanning keys must fill their grid area
        ...(fullHeight ? { height: "auto", minHeight: "100%" } : undefined),
        ...(face.kind === "word-left"
          ? { paddingInlineStart: "0.5rem", paddingInlineEnd: "0.25rem" }
          : face.kind === "dual-mod"
            ? { paddingInlineStart: 0, paddingInlineEnd: 0 }
            : undefined),
      }}
      onPointerDown={(event: ReactPointerEvent<HTMLButtonElement>) => {
        event.preventDefault();
        event.currentTarget.focus({ preventScroll: true });
        pressFrom("pointer");
      }}
      onPointerUp={() => releaseFrom("pointer")}
      onPointerCancel={() => releaseFrom("pointer")}
      onPointerLeave={() => {
        if (!isModifier(key.code)) releaseFrom("pointer");
      }}
      onContextMenu={(event) => event.preventDefault()}
    >
      {face.kind === "pair" ? (
        // Shifted symbol pairs: two 12px rows, active flavor bright, other dimmed.
        <>
          <span className={cn("text-xs leading-none", !upperActive && !held ? "text-ink-3" : "font-medium")}>
            {key.shift}
          </span>
          <span className={cn("text-xs leading-none", upperActive && !held ? "text-ink-3" : "font-medium")}>
            {key.label}
          </span>
        </>
      ) : face.kind === "dual-mod" ? (
        <span className="flex items-center justify-center gap-1">
          {pairPieceEl(face.pieces[0], "a")}
          <span aria-hidden="true" className="h-5 w-px bg-current/30" />
          {pairPieceEl(face.pieces[1], "b")}
        </span>
      ) : face.kind === "word-left" || face.kind === "word-center" ? (
        <span className="text-chip font-normal leading-none">{face.text}</span>
      ) : face.kind === "text" ? (
        <span className="text-sm font-normal leading-none">{face.text}</span>
      ) : face.kind === "icon" ? (
        <face.Icon aria-hidden="true" className={isMobile ? "size-4.5" : "size-4"} />
      ) : face.kind === "mobile-label" ? (
        <span className={legend ? "text-sm leading-none" : "text-base leading-none"}>
          {legend ? primary : upperActive && /^[a-z]$/.test(key.label) ? key.label.toUpperCase() : key.label}
        </span>
      ) : key.label === "" ? null : (
        <span className="text-sm font-normal leading-none">{primary}</span>
      )}
    </button>
  );
}
