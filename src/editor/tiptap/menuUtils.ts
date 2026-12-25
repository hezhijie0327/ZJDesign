// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import type { EditorView } from "@tiptap/pm/view";
import type { Editor } from "@tiptap/react";

import { FLOAT_MARGIN } from "../../lib/float.ts";

export interface CaretClientRect {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

export interface FloatingMenuPosition {
  left: number;
  top: number;
  placement: "bottom" | "top";
}

/** Guarded view access: the TipTap 3 view proxy throws before mount and
 *  mid-teardown, where menu interactions must simply no-op. */
export function withView(editor: Editor, run: (view: EditorView) => void): void {
  try {
    const view = editor.view;
    if (view?.dom) run(view);
  } catch {
    // view proxy unavailable before mount / after teardown
  }
}

/** Portal host for caret-anchored editor overlays: enclosing Drawer overlay
 *  panel first, then an enclosing native `<dialog>` (top layer), else body. */
export function resolveMenuPortalTarget(editor: Editor, overlayPanel: HTMLElement | null): HTMLElement | null {
  if (overlayPanel) return overlayPanel;
  const insideDialog = withViewResult(editor, (view) => {
    const dialog = view.dom.closest("dialog");
    return dialog instanceof HTMLElement ? dialog : null;
  });
  if (insideDialog) return insideDialog;
  return typeof document !== "undefined" ? document.body : null;
}

function withViewResult<T>(editor: Editor, run: (view: EditorView) => T): T | null {
  try {
    const view = editor.view;
    return view?.dom ? run(view) : null;
  } catch {
    return null;
  }
}

/** Caret client rect in viewport coordinates (coordsAtPos), null when layout is unavailable. */
export function getCaretClientRect(view: EditorView, pos: number): CaretClientRect | null {
  try {
    const coords = view.coordsAtPos(pos);
    if (![coords.left, coords.top, coords.bottom].every(Number.isFinite)) return null;
    return { left: coords.left, right: coords.right, top: coords.top, bottom: coords.bottom };
  } catch {
    return null;
  }
}

/** Fixed viewport placement for caret-anchored listboxes (Slash / Mention):
 *  opens below the caret and flips above when the space below cannot fit the
 *  menu and the space above is larger. Clamped to viewport margins; a missing
 *  caret rect (jsdom / hidden surface) lands deterministically at the margin. */
export function computeFloatingMenuPos(
  caret: CaretClientRect | null,
  menuWidth: number,
  menuHeight: number,
  viewportW: number,
  viewportH: number,
): FloatingMenuPosition {
  const margin = FLOAT_MARGIN;
  if (!caret) {
    return { left: margin, top: margin, placement: "bottom" };
  }
  const maxLeft = Math.max(margin, viewportW - menuWidth - margin);
  const left = Math.min(Math.max(caret.left, margin), maxLeft);
  const roomBelow = viewportH - margin - caret.bottom;
  const roomAbove = caret.top - margin;
  const placement = roomBelow < menuHeight && roomAbove > roomBelow ? "top" : "bottom";
  const gap = 6;
  const top =
    placement === "bottom"
      ? Math.max(margin, Math.min(caret.bottom + gap, Math.max(margin, viewportH - menuHeight - margin)))
      : Math.max(margin, caret.top - menuHeight - gap);
  return { left: Math.round(left), top: Math.round(top), placement };
}
