import type { PointerEvent as ReactPointerEvent } from "react";

import { cn } from "../styles/index.ts";
import { isModifier } from "./keymap.ts";
import { MAC_LABELS_COMPACT, MODIFIER_LEGENDS, macModifierOrder, type VKey } from "./layouts.ts";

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

interface KeycapProps {
  k: VKey;
  board: KeycapBoard;
  extraClass?: string;
  fullHeight?: boolean;
  skipWidth?: boolean;
  grow?: boolean;
}

/** The keycap skin as utilities (data-pressed drives the held state — the
 *  attribute selector tier is what utilities cannot spell inline). Mobile
 *  caps drop the mono micro-type for the large centered glyphs of the iOS
 *  keyboard. */
const KEYCAP =
  "inline-flex items-center justify-center relative min-w-8 h-9 px-1.5 rounded-lg border border-line bg-surface text-ink leading-none whitespace-nowrap shadow-[0_1px_0_var(--line)] transition-[background-color,color,transform,box-shadow] duration-100 select-none touch-none";
const KEYCAP_HELD = "bg-accent-strong text-accent-contrast border-accent-strong translate-y-px shadow-none";
const KEYCAP_STACK = "flex-col gap-0.5";
/** iOS-style special cap (mobile layer switches) and accent action cap
 *  (the mobile ⏎) — applied by VirtualKeyboard's own buttons / extraClass. */
export const KEYCAP_SPECIAL = "bg-surface-2 hover:bg-line";
export const KEYCAP_ACTION = "bg-accent-soft border-transparent text-accent";

/** One keycap. Four visual variants: MX dual-OS modifier legend, stacked
 *  shift pair, icon, plain (with the shifted glyph at the top-left corner). */
export function Keycap({ k: rawKey, board, extraClass, fullHeight, skipWidth, grow }: KeycapProps) {
  const { isMac, isMobile, pressed, capsOn, upperActive, onPress, onRelease } = board;
  const key = macModifierOrder(rawKey, isMac);
  // Legends key off the pre-swap code (the physical position) so each
  // keycap prints the MX Keys pair; the effective code drives the press.
  const legend = MODIFIER_LEGENDS[rawKey.code];
  let primary = key.label || key.code;
  let secondary: string | undefined;
  if (legend && !isMobile) {
    // Both flavors printed; the local machine's gets the bright legend.
    primary = isMac ? legend.mac : legend.win;
    secondary = isMac ? legend.win : legend.mac;
  } else if (legend && isMobile) {
    // Same dual-OS idea, mobile-stacked: the local flavor's glyph on top,
    // the other OS's short name dimmed under it.
    primary = isMac ? MAC_LABELS_COMPACT[rawKey.code]! : legend.win;
    secondary = isMac ? legend.win.split(" ")[0]! : legend.mac.split(" ")[0]!;
  }
  const held = pressed.has(key.code) || (key.code === "CapsLock" && capsOn);
  // Desktop caps print the mono micro-type (MX keycaps); mobile caps go
  // large sans like the iOS keyboard.
  const typography = isMobile ? "text-[15px] font-sans" : "font-mono text-[11px]";
  return (
    <button
      key={key.code}
      type="button"
      aria-label={secondary ? `${primary} (${secondary})` : primary}
      data-pressed={held || undefined}
      className={cn(
        KEYCAP,
        typography,
        held && KEYCAP_HELD,
        (secondary || (!isMobile && key.shift)) && KEYCAP_STACK,
        extraClass,
      )}
      style={{
        // inline (not a utility) on purpose: the unlayered min-width floor
        // would beat min-w-0 and force narrow mobile rows to overflow
        ...(skipWidth ? { minWidth: 0 } : key.width ? { minWidth: `${key.width * 2}rem` } : undefined),
        // grow rows: keys share a fixed-width row proportionally to their
        // width units, so every row's edges land flush regardless of how
        // many keys/gaps it has (rows differ by up to 3 gaps otherwise)
        ...(grow ? { flex: `${key.width ?? 1} 1 0%`, minWidth: 0 } : undefined),
        // spanning keys must fill their grid area
        ...(fullHeight ? { height: "auto", minHeight: "100%" } : undefined),
      }}
      onPointerDown={(event: ReactPointerEvent<HTMLButtonElement>) => {
        event.preventDefault();
        onPress(key);
      }}
      onPointerUp={() => onRelease(key)}
      onPointerLeave={() => {
        if (pressed.has(key.code) && !isModifier(key.code)) onRelease(key);
      }}
      onContextMenu={(event) => event.preventDefault()}
    >
      {!isMobile && legend ? (
        // MX dual legend: equal-sized flavors with a hairline between —
        // the local machine's flavor sits on top.
        <>
          <span>{primary}</span>
          <span aria-hidden="true" className="h-px w-2/3 bg-line" />
          <span className="text-ink-3">{secondary}</span>
        </>
      ) : !isMobile && key.shift ? (
        // MX stacked shift pair: both glyphs, equal size; a latched Shift
        // swaps which one reads bright — dim gray moves, no color change.
        <>
          <span className={cn(!upperActive && "text-ink-3")}>{key.shift}</span>
          <span className={cn(upperActive && "text-ink-3")}>{primary}</span>
        </>
      ) : key.icon ? (
        <key.icon aria-hidden="true" className="size-4" />
      ) : (
        <span>{upperActive && /^[a-z]$/.test(primary) ? primary.toUpperCase() : primary}</span>
      )}
      {secondary && isMobile && (
        <span aria-hidden="true" className="text-[9px] leading-none text-ink-3">
          {secondary}
        </span>
      )}
    </button>
  );
}
