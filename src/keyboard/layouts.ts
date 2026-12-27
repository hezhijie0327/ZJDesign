/** Keycap layout data for the family virtual keyboard: desktop 104-key clusters and
 *  the mobile layers, plus the MX Keys modifier legend/remap tables. Pure
 *  data — no React, no reports. */

import type { LucideIcon } from "lucide-react";
import { ArrowBigUp } from "lucide-react";

export interface VKey {
  code: string;
  label: string;
  width?: number; // in key units
  /** Shifted glyph printed at the keycap's top-left corner (MX Keys style) */
  shift?: string;
  /** Mobile symbol key whose glyph is its US-layout shifted character —
   *  tapping sends Shift + code as one press (no Shift latch needed). */
  shifted?: boolean;
  /** Mobile layer-switch key: renders as a layer button, never sends HID. */
  layer?: MobileLayer;
  icon?: LucideIcon;
}

export const K = (code: string, label?: string, width?: number, shift?: string): VKey => ({
  code,
  label: label ?? code,
  width,
  shift,
});

export const ROWS: VKey[][] = [
  [
    K("Escape", "Esc"),
    K("F1"),
    K("F2"),
    K("F3"),
    K("F4"),
    K("F5"),
    K("F6"),
    K("F7"),
    K("F8"),
    K("F9"),
    K("F10"),
    K("F11"),
    K("F12"),
  ],
  [
    K("Backquote", "`", undefined, "~"),
    K("Digit1", "1", undefined, "!"),
    K("Digit2", "2", undefined, "@"),
    K("Digit3", "3", undefined, "#"),
    K("Digit4", "4", undefined, "$"),
    K("Digit5", "5", undefined, "%"),
    K("Digit6", "6", undefined, "^"),
    K("Digit7", "7", undefined, "&"),
    K("Digit8", "8", undefined, "*"),
    K("Digit9", "9", undefined, "("),
    K("Digit0", "0", undefined, ")"),
    K("Minus", "-", undefined, "_"),
    K("Equal", "=", undefined, "+"),
    K("Backspace", "⌫", 2),
  ],
  [
    K("Tab", "Tab", 1.5),
    K("KeyQ", "q"),
    K("KeyW", "w"),
    K("KeyE", "e"),
    K("KeyR", "r"),
    K("KeyT", "t"),
    K("KeyY", "y"),
    K("KeyU", "u"),
    K("KeyI", "i"),
    K("KeyO", "o"),
    K("KeyP", "p"),
    K("BracketLeft", "[", undefined, "{"),
    K("BracketRight", "]", undefined, "}"),
    K("Backslash", "\\", 1.5, "|"),
  ],
  [
    K("CapsLock", "Caps", 1.8),
    K("KeyA", "a"),
    K("KeyS", "s"),
    K("KeyD", "d"),
    K("KeyF", "f"),
    K("KeyG", "g"),
    K("KeyH", "h"),
    K("KeyJ", "j"),
    K("KeyK", "k"),
    K("KeyL", "l"),
    K("Semicolon", ";", undefined, ":"),
    K("Quote", "'", undefined, '"'),
    K("Enter", "⏎", 2.2),
  ],
  [
    K("ShiftLeft", "Shift", 2.3),
    K("KeyZ", "z"),
    K("KeyX", "x"),
    K("KeyC", "c"),
    K("KeyV", "v"),
    K("KeyB", "b"),
    K("KeyN", "n"),
    K("KeyM", "m"),
    K("Comma", ",", undefined, "<"),
    K("Period", ".", undefined, ">"),
    K("Slash", "/", undefined, "?"),
    K("ShiftRight", "Shift", 2.3),
  ],
  [
    // Left of Space is PC 104-key order (Ctrl Win Alt); on a macOS target the
    // inner pair swaps (macModifierOrder) and it reads Ctrl ⌥ ⌘. Right of
    // Space copies the MX Keys asymmetry minus its fn key (HID cannot inject
    // fn and a dead keycap teaches nothing): alt/cmd, ctrl/opt, no Win on the
    // right — Space absorbs the spare width.
    K("ControlLeft", "Ctrl", 1.5),
    K("MetaLeft", "Win", 1.5),
    K("AltLeft", "Alt", 1.2),
    K("Space", "", 8.1),
    K("AltRight", "Alt", 1.2),
    K("ControlRight", "Ctrl", 1.5),
  ],
];

export const CONTROL_KEYS: VKey[] = [
  K("PrintScreen", "PrtSc"),
  K("ScrollLock", "ScrLk"),
  K("Pause", "Pause"),
  K("Insert", "Ins"),
  K("Home", "Home"),
  K("PageUp", "PgUp"),
  K("Delete", "Del"),
  K("End", "End"),
  K("PageDown", "PgDn"),
];

export const ARROWS: VKey[] = [K("ArrowUp", "↑"), K("ArrowLeft", "←"), K("ArrowDown", "↓"), K("ArrowRight", "→")];

/** Modifier dual legends, MX Keys keycap pairing: keyed by the pre-swap code
 *  (the physical position) and naming what that position does per target
 *  flavor — win position = Win/⌥ Opt, alt positions = Alt/⌘ Cmd, and the
 *  outer right ctrl = Ctrl/⌥ Opt (MX prints ctrl/opt⌥ there). The local
 *  machine's flavor gets the bright legend, the other is dimmed. */
export const MODIFIER_LEGENDS: Record<string, { win: string; mac: string }> = {
  MetaLeft: { win: "Win", mac: "⌥ Opt" },
  AltLeft: { win: "Alt", mac: "⌘ Cmd" },
  AltRight: { win: "Alt", mac: "⌘ Cmd" },
  ControlRight: { win: "Ctrl", mac: "⌥ Opt" },
};

/** Structured modifier legends for the two-line MX keycap face: on macOS the
 *  symbol prints on line 1 and the short name on line 2; on Windows the word
 *  prints on line 1 and the secondary symbol on line 2. Never concatenated
 *  into a wide `"⌥ Opt"` run that would touch the cap walls. */
export const MODIFIER_LEGEND_PARTS: Record<
  string,
  { readonly win: string; readonly macSymbol: string; readonly macName: string }
> = {
  MetaLeft: { win: "Win", macSymbol: "⌥", macName: "opt" },
  AltLeft: { win: "Alt", macSymbol: "⌘", macName: "cmd" },
  AltRight: { win: "Alt", macSymbol: "⌘", macName: "cmd" },
  ControlRight: { win: "Ctrl", macSymbol: "⌥", macName: "opt" },
};

/** Compact macOS forms for the tight mobile rows (single legend there),
 *  keyed by position like MODIFIER_LEGENDS. */
export const MAC_LABELS_COMPACT: Record<string, string> = {
  MetaLeft: "⌥",
  AltLeft: "⌘",
  AltRight: "⌘",
  ControlRight: "⌥",
};

/** MX Keys parity on a macOS target: Logitech's Mac layout remaps the inner
 *  pairs — the Win-position key sends ⌥ (Alt) and the Alt-position keys send
 *  ⌘ (Meta) — so ⌘ sits next to Space like on an Apple keyboard; the outer
 *  right Ctrl becomes ⌥ too (there is no Win key on MX's right side). Codes
 *  and legends move together; Windows targets keep the standard 104-key
 *  order. */
export function macModifierOrder(key: VKey, mac: boolean): VKey {
  if (!mac) return key;
  switch (key.code) {
    case "MetaLeft":
      return { ...key, code: "AltLeft" };
    case "AltLeft":
      return { ...key, code: "MetaLeft" };
    case "AltRight":
      return { ...key, code: "MetaRight" };
    case "ControlRight":
      return { ...key, code: "AltRight" };
    default:
      return key;
  }
}

/** Full numpad cluster: 4-column grid, + and ⏎ span two rows, 0 spans two columns. */
export const NUMPAD: VKey[][] = [
  [K("NumLock", "Num"), K("NumpadDivide", "/"), K("NumpadMultiply", "*"), K("NumpadSubtract", "-")],
  [K("Numpad7", "7"), K("Numpad8", "8"), K("Numpad9", "9"), K("NumpadAdd", "+")],
  [K("Numpad4", "4"), K("Numpad5", "5"), K("Numpad6", "6")],
  [K("Numpad1", "1"), K("Numpad2", "2"), K("Numpad3", "3")],
  [K("Numpad0", "0", 2.1), K("NumpadDecimal", ".")],
];

/* ── Mobile layers (iOS idiom): staggered letter rows, a numbers layer with
   the common punctuation, and a KVM control layer. Every row fits a 390 px
   screen without scrolling. */

/** Letter layer: qwerty / a–l indented / shift + z–m + backspace. */
export const MOBILE_BASE: VKey[][] = [
  [
    K("KeyQ", "q"),
    K("KeyW", "w"),
    K("KeyE", "e"),
    K("KeyR", "r"),
    K("KeyT", "t"),
    K("KeyY", "y"),
    K("KeyU", "u"),
    K("KeyI", "i"),
    K("KeyO", "o"),
    K("KeyP", "p"),
  ],
  [
    K("KeyA", "a"),
    K("KeyS", "s"),
    K("KeyD", "d"),
    K("KeyF", "f"),
    K("KeyG", "g"),
    K("KeyH", "h"),
    K("KeyJ", "j"),
    K("KeyK", "k"),
    K("KeyL", "l"),
  ],
  [
    { code: "ShiftLeft", label: "Shift", icon: ArrowBigUp },
    K("KeyZ", "z"),
    K("KeyX", "x"),
    K("KeyC", "c"),
    K("KeyV", "v"),
    K("KeyB", "b"),
    K("KeyN", "n"),
    K("KeyM", "m"),
    K("Backspace", "⌫"),
  ],
];

/** US-layout shifted symbol key for the mobile number/symbol layers. */
const MS = (code: string, label: string): VKey => ({ code, label, shifted: true });

/** Mobile layer-switch key (lives inside the key grid, never sent over HID). */
const LAYER_KEY = (layer: MobileLayer, label: string): VKey => ({ code: `__layer_${layer}`, label, layer });

/** iOS 123 layer: digits / common punctuation / `#+=` + . , ? ! ' + delete. */
export const MOBILE_NUM: VKey[][] = [
  [
    K("Digit1", "1"),
    K("Digit2", "2"),
    K("Digit3", "3"),
    K("Digit4", "4"),
    K("Digit5", "5"),
    K("Digit6", "6"),
    K("Digit7", "7"),
    K("Digit8", "8"),
    K("Digit9", "9"),
    K("Digit0", "0"),
  ],
  [
    K("Minus", "-"),
    K("Slash", "/"),
    MS("Semicolon", ":"),
    K("Semicolon", ";"),
    MS("Digit9", "("),
    MS("Digit0", ")"),
    MS("Digit4", "$"),
    MS("Digit7", "&"),
    MS("Digit2", "@"),
    MS("Quote", '"'),
  ],
  [
    LAYER_KEY("sym", "#+="),
    K("Period", "."),
    K("Comma", ","),
    MS("Slash", "?"),
    MS("Digit1", "!"),
    K("Quote", "'"),
    K("Backspace", "⌫"),
  ],
];

/** iOS `#+=` symbol layer: brackets/math glyphs / symbols / `123` + . , ? ! ' +
 *  delete. The iOS currency glyphs (€ £ ¥ •) have no US-layout HID code;
 *  those four slots carry the remaining injectable ASCII symbols instead. */
export const MOBILE_SYM: VKey[][] = [
  [
    K("BracketLeft", "["),
    K("BracketRight", "]"),
    MS("BracketLeft", "{"),
    MS("BracketRight", "}"),
    MS("Digit3", "#"),
    MS("Digit5", "%"),
    MS("Digit6", "^"),
    MS("Digit8", "*"),
    MS("Equal", "+"),
    K("Equal", "="),
  ],
  [
    MS("Minus", "_"),
    K("Backslash", "\\"),
    MS("Backslash", "|"),
    MS("Backquote", "~"),
    MS("Comma", "<"),
    MS("Period", ">"),
    K("Backquote", "`"),
    K("Semicolon", ";"),
    MS("Semicolon", ":"),
    MS("Quote", '"'),
  ],
  [
    LAYER_KEY("num", "123"),
    K("Period", "."),
    K("Comma", ","),
    MS("Slash", "?"),
    MS("Digit1", "!"),
    K("Quote", "'"),
    K("Backspace", "⌫"),
  ],
];

/** KVM control layer: F-keys, app/lock keys, the modifier strip for BIOS
 *  chords, and the arrow cluster. */
export const MOBILE_FN: VKey[][] = [
  [K("Escape", "Esc"), K("F1"), K("F2"), K("F3"), K("F4"), K("F5"), K("F6")],
  [K("F7"), K("F8"), K("F9"), K("F10"), K("F11"), K("F12"), K("Delete", "Del")],
  [
    K("ControlLeft", "Ctrl"),
    K("AltLeft", "Alt"),
    K("MetaLeft", "Win"),
    K("PrintScreen", "PrtSc"),
    K("ScrollLock", "ScrLk"),
    K("Pause", "Pause"),
  ],
  [K("Insert", "Ins"), K("Home", "Home"), K("PageUp", "PgUp"), K("PageDown", "PgDn"), K("End", "End")],
  [K("ArrowUp", "↑"), K("ArrowLeft", "←"), K("ArrowDown", "↓"), K("ArrowRight", "→")],
];

/** iOS dial-pad style numeric pad (the numpad variant on mobile): digit-row
 *  codes so entry lands as plain digits regardless of the target's NumLock. */
export const MOBILE_PAD: VKey[][] = [
  [K("Digit1", "1"), K("Digit2", "2"), K("Digit3", "3")],
  [K("Digit4", "4"), K("Digit5", "5"), K("Digit6", "6")],
  [K("Digit7", "7"), K("Digit8", "8"), K("Digit9", "9")],
  [K("Backspace", "⌫"), K("Digit0", "0"), K("Enter", "⏎")],
];

export type MobileLayer = "base" | "fn" | "num" | "sym";
