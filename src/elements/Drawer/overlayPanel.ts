// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { createContext, useContext } from "react";

/** The overlay drawer's panel element (the `data-zjs-overlay-panel` div).
 *  Dialogs opened inside the Drawer's React tree portal into this panel so
 *  their scrim covers and centers on the drawer — the drawer IS the active
 *  page, not a floating overlay over the page behind it. */
export const OverlayPanelContext = createContext<HTMLElement | null>(null);

export function useOverlayPanel(): HTMLElement | null {
  return useContext(OverlayPanelContext);
}

/** Internal portal host inside an open Modal's paper dialog panel (`overflow-visible`,
 *  inside the dialog's own stacking context) for anchored menus (Dropdown / Popover)
 *  rendered in its React tree. Not exported from package barrels. */
export const OverlayMenuHostContext = createContext<HTMLElement | null>(null);

export function useOverlayMenuHost(): HTMLElement | null {
  return useContext(OverlayMenuHostContext);
}
