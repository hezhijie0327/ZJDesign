import { ArrowBigUp, ChevronUp, Command, CornerDownLeft, Delete, Grid2x2, type LucideIcon, Option } from "lucide-react";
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

const KEYCAP_HELD =
  "border-accent-strong bg-accent-strong text-accent-contrast translate-y-[2px] dur-press shadow-keycap-held";
const KEYCAP_STACK = "flex-col gap-1";

type PairPiece =
  | { kind: "text"; text: string }
  | { kind: "icon"; Icon: LucideIcon }
  | { kind: "icon-text"; Icon: LucideIcon; text: string };

type CapFace =
  | { kind: "pair" }
  | { kind: "dual-mod"; pieces: [PairPiece, PairPiece] }
  | { kind: "word-left"; text: string }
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
  if (piece.kind === "icon") {
    return <piece.Icon key={key} aria-hidden="true" className="size-3" />;
  }
  return (
    <span key={key} className="flex items-center gap-1">
      <piece.Icon aria-hidden="true" className="size-2.5" />
      <span className="text-micro font-normal leading-none">{piece.text}</span>
    </span>
  );
}

/** Single desktop keycap text scale (uniform sans family, regular weight):
 *  1–2 glyphs at text-sm, 3–7 char words at text-xs, 8+ char words at
 *  text-micro tracking-tight. */
function capTextClass(text: string): string {
  if (text.length <= 2) return "text-sm font-normal leading-none";
  if (text.length >= 8) return "text-micro font-normal tracking-tight leading-none";
  return "text-xs font-normal leading-none";
}

const WIN_ICON_PIECE: PairPiece = { kind: "icon", Icon: Grid2x2 };
const OPT_PIECE: PairPiece = { kind: "icon-text", Icon: Option, text: "opt" };
const CMD_PIECE: PairPiece = { kind: "icon-text", Icon: Command, text: "cmd" };
const ALT_PIECE: PairPiece = { kind: "text", text: "alt" };
const CTRL_PIECE: PairPiece = { kind: "text", text: "ctrl" };

/** Pure legend plan — full MX Keys sync:
 *  - Desktop letters are uppercase and centered; shifted symbol pairs stay two-row.
 *  - Desktop action words (esc/tab/caps lock/shift/backspace/enter) are lowercase
 *    and LEFT-CENTERED (horizontal start, vertical middle).
 *  - Dual-legend modifier caps (MX Keys `opt | start` idiom) carry both OS marks
 *    split by a hairline `|`: the ACTIVE platform's mark sits FIRST (Mac:
 *    `opt | Win`, Win: `Win | opt`; Mac: `cmd | alt`, Win: `alt | cmd`; Mac:
 *    `opt | ctrl`, Win: `ctrl | opt`). `ctrl` on ControlLeft stays plain text.
 *  - Mobile narrow touch caps keep compact centered icons and case-flipping letters.
 *  `aria-label` is always a plain single-platform text label. */
function capFace(
  rawKey: VKey,
  key: VKey,
  isMobile: boolean,
  isMac: boolean,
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
    return { face: { kind: "word-left", text: "backspace" }, ariaLabel: "Backspace", primary };
  }
  if (rawKey.code === "Enter" || rawKey.code === "NumpadEnter") {
    return { face: { kind: "word-left", text: "enter" }, ariaLabel: "Enter", primary };
  }
  if (/^Key[A-Z]$/.test(rawKey.code)) {
    return { face: { kind: "text", text: key.label.toUpperCase() }, ariaLabel: baseAria, primary };
  }

  // Dual-legend MX Keys modifier caps — active OS piece first.
  if (rawKey.code === "MetaLeft") {
    return {
      face: { kind: "dual-mod", pieces: isMac ? [OPT_PIECE, WIN_ICON_PIECE] : [WIN_ICON_PIECE, OPT_PIECE] },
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

  if (key.icon) return { face: { kind: "icon", Icon: key.icon }, ariaLabel: baseAria, primary };
  return { face: { kind: "label" }, ariaLabel: baseAria, primary };
}

/** One keycap on the sculpted PBT shell (`KEYCAP_SHELL`) — full MX Keys
 *  desktop legend sync (lowercase left-center words, dual-legend modifier
 *  caps with active OS first) and compact icon legends on mobile. */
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
  const { face, ariaLabel, primary } = capFace(rawKey, key, isMobile, isMac);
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
          <span aria-hidden="true" className="h-3.5 w-px bg-current/30" />
          {pairPieceEl(face.pieces[1], "b")}
        </span>
      ) : face.kind === "word-left" || face.kind === "text" ? (
        <span className={capTextClass(face.text)}>{face.text}</span>
      ) : face.kind === "icon" ? (
        <face.Icon aria-hidden="true" className={isMobile ? "size-4.5" : "size-4"} />
      ) : face.kind === "mobile-label" ? (
        <span className={legend ? "text-sm leading-none" : "text-base leading-none"}>
          {legend ? primary : upperActive && /^[a-z]$/.test(key.label) ? key.label.toUpperCase() : key.label}
        </span>
      ) : key.label === "" ? null : (
        <span className={capTextClass(primary)}>{primary}</span>
      )}
    </button>
  );
}
