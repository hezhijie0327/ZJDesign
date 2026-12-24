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

export interface KeycapProps {
  k: VKey;
  board: KeycapBoard;
  extraClass?: string;
  fullHeight?: boolean;
  skipWidth?: boolean;
  grow?: boolean;
}

/** Physical lip keycap: `--shadow-keycap` lip at rest, `--shadow-keycap-held`
 *  + 2px stem travel while `data-pressed` (also driven by the `data-pressed:`
 *  variant so the attribute alone holds the state). Presses down on `dur-press`
 *  and releases on the gentle `dur-base` `ease-spring`. */
const KEYCAP =
  "relative inline-flex h-9 min-w-8 items-center justify-center rounded-lg border border-line bg-surface px-1.5 text-ink leading-none whitespace-nowrap shadow-keycap transition-[background-color,color,transform,box-shadow] dur-base ease-spring select-none touch-none data-pressed:translate-y-[2px] data-pressed:dur-press data-pressed:shadow-keycap-held";
const KEYCAP_HELD =
  "border-accent-strong bg-accent-strong text-accent-contrast translate-y-[2px] dur-press shadow-keycap-held";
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
  // Legend floor is text-base on both desktop mono and mobile sans; the
  // secondary flavor rides the text-micro sublabel tier.
  const typography = isMobile ? "font-sans text-base" : "font-mono text-base";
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
        // MX dual legend: primary flavor on top, hairline, sublabel flavor.
        <>
          <span className="leading-none">{primary}</span>
          <span aria-hidden="true" className="my-0.5 h-px w-2/3 bg-line" />
          <span className={cn("text-micro leading-none", held ? "text-accent-contrast" : "text-ink-3")}>
            {secondary}
          </span>
        </>
      ) : !isMobile && key.shift ? (
        // MX stacked shift pair: a latched Shift swaps which glyph reads
        // bright — dim ink moves, never semi-transparent text.
        <>
          <span className={cn("text-base leading-none", !upperActive && !held && "text-ink-3")}>{key.shift}</span>
          <span className={cn("text-micro leading-none", upperActive && !held && "text-ink-3")}>{primary}</span>
        </>
      ) : key.icon ? (
        <key.icon aria-hidden="true" className="size-4" />
      ) : (
        <span>{upperActive && /^[a-z]$/.test(primary) ? primary.toUpperCase() : primary}</span>
      )}
      {secondary && isMobile && (
        <span
          aria-hidden="true"
          className={cn("text-micro leading-none", held ? "text-accent-contrast" : "text-ink-3")}
        >
          {secondary}
        </span>
      )}
    </button>
  );
}
