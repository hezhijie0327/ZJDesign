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
