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

/** MX Keys for Mac main-block slot widths (in 1u slot units, measured from the
 *  physical keyboard): esc 1.75u, tab 1.5u, caps lock 1.75u, left shift 2.25u;
 *  backspace 1.6u, \\ 1.1u, enter 1.85u, right shift 2.35u and bottom right
 *  opt|ctrl 1.3u all land on one shared main-block right edge at 14.6u. Bottom
 *  row carries MX Keys' asymmetric modifier widths plus the fn key before it. */
export const ROWS: VKey[][] = [
  [
    K("Escape", "Esc", 1.75),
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
    K("Backspace", "⌫", 1.6),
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
    K("Backslash", "\\", 1.1, "|"),
  ],
  [
    K("CapsLock", "Caps", 1.75),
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
    K("Enter", "⏎", 1.85),
  ],
  [
    K("ShiftLeft", "Shift", 2.25),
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
    K("ShiftRight", "Shift", 2.35),
  ],
  [
    // Left of Space physical positions are Ctrl / Win / Alt (MX Keys `ctrl`,
    // `opt | start`, `cmd | alt` on Mac via macModifierOrder). Right of Space is
    // MX Keys' three-key group: alt/cmd (AltRight), fn, opt/ctrl (ControlRight).
    // `fn` anchors the MX Keys bottom-row geometry; boot-protocol HID reports
    // have no fn usage so KeyboardReport emits no keycode byte for it.
    K("ControlLeft", "Ctrl", 1.5),
    K("MetaLeft", "Win", 1.35),
    K("AltLeft", "Alt", 1.45),
    K("Space", "", 6.2),
    K("AltRight", "Alt", 1.4),
    K("Fn", "fn", 1.4),
    K("ControlRight", "Ctrl", 1.3),
  ],
];

/** Desktop control legends use lowercase words to match esc/tab/caps lock/fn. */
export const CONTROL_KEYS: VKey[] = [
  K("PrintScreen", "prtsc"),
  K("ScrollLock", "scrlk"),
  K("Pause", "pause"),
  K("Insert", "ins"),
  K("Home", "home"),
  K("PageUp", "pgup"),
  K("Delete", "del"),
  K("End", "end"),
  K("PageDown", "pgdn"),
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
  [K("NumLock", "num"), K("NumpadDivide", "/"), K("NumpadMultiply", "*"), K("NumpadSubtract", "-")],
  [K("Numpad7", "7"), K("Numpad8", "8"), K("Numpad9", "9"), K("NumpadAdd", "+")],
  [K("Numpad4", "4"), K("Numpad5", "5"), K("Numpad6", "6")],
  [K("Numpad1", "1"), K("Numpad2", "2"), K("Numpad3", "3")],
  [K("Numpad0", "0", 1.94), K("NumpadDecimal", ".")],
];

/* ── Unified desktop key field (internal to VirtualKeyboard, not in the public
 *  ./keyboard barrel). Every keycap sits on ONE shared square-pitch grid instead
 *  of independent flex rows / grids, so cross-cluster columns (backspace vs
 *  numpad, arrows vs nav, space vs letter stagger) line up like MX Keys. */

/** Horizontal and vertical slot pitch in px: 40px cap + 6px gap → 40×40px 1u caps. */
export const DESKTOP_U_PITCH = 46;
export const DESKTOP_ROW_PITCH = 46;
export const DESKTOP_KEY_GAP = 6;
export const DESKTOP_KEY_HEIGHT = 40;

export interface DesktopPlacement {
  k: VKey;
  /** Slot start in main-block 1u units from main-block left. */
  u: number;
  /** Slot width in units (rendered cap width = w * U_PITCH - KEY_GAP). */
  w: number;
  /** Grid row index 0..5 (0 = function row, 1 = number row, …, 5 = bottom row). */
  row: number;
  rowSpan?: number;
  tallTop?: boolean;
  cluster: "main" | "nav" | "numpad";
}

/** Nav / arrow 3-column slot starts and column slot width (measured from MX Keys). */
export const DESKTOP_NAV_COL_U: readonly number[] = [14.85, 15.82, 16.79];
export const DESKTOP_NAV_COL_W = 0.97;
/** Numpad 4-column slot starts and column slot width. */
export const DESKTOP_NP_COL_U: readonly number[] = [17.9, 18.87, 19.84, 20.81];
export const DESKTOP_NP_COL_W = 0.97;

function mainRowPlacements(keys: VKey[], row: number): DesktopPlacement[] {
  let u = 0;
  return keys.map((k) => {
    const w = k.width ?? 1;
    const placement: DesktopPlacement = { k, u, w, row, cluster: "main" };
    u += w;
    return placement;
  });
}

const controlAt = (index: number): VKey => CONTROL_KEYS[index]!;
const numpadAt = (row: number, col: number): VKey => NUMPAD[row]![col]!;
const arrowAt = (index: number): VKey => ARROWS[index]!;

export const DESKTOP_LAYOUT: DesktopPlacement[] = [
  ...ROWS.flatMap((keys, row) => mainRowPlacements(keys, row)),
  // Top of nav 3-column block (above Ins / Home / PgUp).
  ...[0, 1, 2].map(
    (c): DesktopPlacement => ({
      k: controlAt(c),
      u: DESKTOP_NAV_COL_U[c]!,
      w: DESKTOP_NAV_COL_W,
      row: 0,
      cluster: "nav",
    }),
  ),
  ...[3, 4, 5].map(
    (i): DesktopPlacement => ({
      k: controlAt(i),
      u: DESKTOP_NAV_COL_U[(i - 3) % 3]!,
      w: DESKTOP_NAV_COL_W,
      row: 1,
      cluster: "nav",
    }),
  ),
  ...[6, 7, 8].map(
    (i): DesktopPlacement => ({
      k: controlAt(i),
      u: DESKTOP_NAV_COL_U[(i - 6) % 3]!,
      w: DESKTOP_NAV_COL_W,
      row: 2,
      cluster: "nav",
    }),
  ),
  // Inverted-T arrows: ↑ directly above ↓ in column 2, ← ↓ → on bottom row.
  { k: arrowAt(0), u: DESKTOP_NAV_COL_U[1]!, w: DESKTOP_NAV_COL_W, row: 4, cluster: "nav" },
  { k: arrowAt(1), u: DESKTOP_NAV_COL_U[0]!, w: DESKTOP_NAV_COL_W, row: 5, cluster: "nav" },
  { k: arrowAt(2), u: DESKTOP_NAV_COL_U[1]!, w: DESKTOP_NAV_COL_W, row: 5, cluster: "nav" },
  { k: arrowAt(3), u: DESKTOP_NAV_COL_U[2]!, w: DESKTOP_NAV_COL_W, row: 5, cluster: "nav" },
  // Numpad 4 columns on rows 1..5; + and numpad enter span two rows, 0 spans two columns.
  ...[0, 1, 2, 3].map(
    (c): DesktopPlacement => ({
      k: numpadAt(0, c),
      u: DESKTOP_NP_COL_U[c]!,
      w: DESKTOP_NP_COL_W,
      row: 1,
      cluster: "numpad",
    }),
  ),
  ...[0, 1, 2].map(
    (c): DesktopPlacement => ({
      k: numpadAt(1, c),
      u: DESKTOP_NP_COL_U[c]!,
      w: DESKTOP_NP_COL_W,
      row: 2,
      cluster: "numpad",
    }),
  ),
  {
    k: numpadAt(1, 3),
    u: DESKTOP_NP_COL_U[3]!,
    w: DESKTOP_NP_COL_W,
    row: 2,
    rowSpan: 2,
    tallTop: true,
    cluster: "numpad",
  },
  ...[0, 1, 2].map(
    (c): DesktopPlacement => ({
      k: numpadAt(2, c),
      u: DESKTOP_NP_COL_U[c]!,
      w: DESKTOP_NP_COL_W,
      row: 3,
      cluster: "numpad",
    }),
  ),
  ...[0, 1, 2].map(
    (c): DesktopPlacement => ({
      k: numpadAt(3, c),
      u: DESKTOP_NP_COL_U[c]!,
      w: DESKTOP_NP_COL_W,
      row: 4,
      cluster: "numpad",
    }),
  ),
  {
    k: K("NumpadEnter", "⏎"),
    u: DESKTOP_NP_COL_U[3]!,
    w: DESKTOP_NP_COL_W,
    row: 4,
    rowSpan: 2,
    tallTop: true,
    cluster: "numpad",
  },
  {
    k: numpadAt(4, 0),
    u: DESKTOP_NP_COL_U[0]!,
    w: DESKTOP_NP_COL_W * 2,
    row: 5,
    cluster: "numpad",
  },
  { k: numpadAt(4, 1), u: DESKTOP_NP_COL_U[2]!, w: DESKTOP_NP_COL_W, row: 5, cluster: "numpad" },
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
