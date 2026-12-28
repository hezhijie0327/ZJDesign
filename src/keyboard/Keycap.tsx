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

/** One keycap. Legends leave generous air on all four sides of a 40px cap:
 *  platform detection prints ONE modifier flavor per key (mac "⌘ Cmd" /
 *  win "Win"), shifted pairs use two 12px rows, 3-4 char words use text-xs,
 *  5+ char words use text-micro (4px+ side air on 40px caps) and letters
 *  text-sm. The spacebar stays visually blank with aria-label="Space". */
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
  // Platform detection picks ONE modifier flavor per key — no dual-OS
  // legends. The legend stays keyed by the raw position so the MX mac
  // remap (macModifierOrder) moves the code, not the printed name.
  const legend = MODIFIER_LEGENDS[rawKey.code];
  const primary = legend
    ? isMac
      ? isMobile
        ? MAC_LABELS_COMPACT[rawKey.code]!
        : legend.mac
      : legend.win
    : key.label || key.code;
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
      aria-label={primary}
      data-keycap=""
      data-pressed={held || undefined}
      className={cn(
        KEYCAP_SHELL,
        isMobile ? "font-sans" : "font-mono",
        stacked && KEYCAP_STACK,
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
      {!isMobile && key.shift ? (
        // Symmetric MX shift pair: two 12px rows, active flavor bright, other dimmed.
        <>
          <span className={cn("text-xs leading-none", !upperActive && !held ? "text-ink-3" : "font-medium")}>
            {key.shift}
          </span>
          <span className={cn("text-xs leading-none", upperActive && !held ? "text-ink-3" : "font-medium")}>
            {key.label}
          </span>
        </>
      ) : key.icon ? (
        <key.icon aria-hidden="true" className="size-4" />
      ) : isMobile ? (
        <span className={legend ? "text-sm leading-none" : "text-base leading-none"}>
          {legend ? primary : upperActive && /^[a-z]$/.test(key.label) ? key.label.toUpperCase() : key.label}
        </span>
      ) : key.label === "" ? null : (
        <span
          className={
            primary.length >= 5
              ? "text-micro font-medium leading-none"
              : primary.length >= 3
                ? "text-xs font-medium leading-none"
                : "text-sm leading-none"
          }
        >
          {primary}
        </span>
      )}
    </button>
  );
}
