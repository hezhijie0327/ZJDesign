// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0
/** The Lightbox takeover's input channel: the stack's first
    client-to-server live path.  The token rides the boot capability (the
    same page-data HMAC token every AI endpoint takes); coordinates are
    viewport-space (the session's actual launch dimensions) -- the server
    clamps.  Every payload may carry the target `session` id (the lead or
    a subagent's keyed session) so the viewer can drive ANY live session
    directly, not only the lead one. */

import { aiTransport } from "./transport.ts";

export type BrowserInputAction =
  | { type: "click"; x: number; y: number }
  | { type: "drag"; x1: number; y1: number; x2: number; y2: number }
  | { type: "wheel"; deltaX: number; deltaY: number }
  | { type: "type"; text: string }
  | { type: "key"; key: string }
  | { type: "back" }
  | { type: "forward" }
  | { type: "reload" }
  | { type: "navigate"; url: string }
  | { type: "switch_tab"; index: number }
  | { type: "close_tab"; index: number }
  | { type: "done" };

export type BrowserInputPayload = BrowserInputAction & { session?: string };

/** The fresh mirror frame the input route returns after every forwarded
    action (viewport jpeg + page identity + the model pointer when one is
    tracked) -- the takeover overlays it locally until the next wire frame
    supersedes it. */
export interface BrowserInputFrame {
  img: string;
  url: string;
  title: string;
  w: number;
  h: number;
  px?: number;
  py?: number;
  pk?: string;
  box?: number[];
  x2?: number;
  y2?: number;
  name?: string;
  /** the session's in-session tab strip (the rail's tab strip renders
      it; the model's own frames carry it too) */
  tabs?: Array<{ index: number; url: string; title: string; active: boolean }>;
}

// the session viewport's LAUNCH dimensions (provided by the app's
// capability) -- the fallback for frames that carry no w/h; live
// coordinates always map through the frame's own capture dimensions.
let viewport = { w: 0, h: 0 };

/** Called at boot (and on every landing payload) with the session's
    launch viewport; the app supplies the dimensions (no package default). */
export function configureBrowserViewport(vw?: number, vh?: number): void {
  viewport = { w: vw && vw > 0 ? vw : 0, h: vh && vh > 0 ? vh : 0 };
}

/** The session viewport the takeover's coordinate math falls back to
    (frames carry their own dims -- this only serves frames without). */
export function sessionViewport(): { w: number; h: number } {
  return viewport;
}

/** Forward one user input to the interactive session.  Resolves null on
    any failure -- the caller keeps the live frame as the only truth; a
    success carries the POST-ACTION frame so the takeover sees its own
    effect immediately (the model's settlements only update the mirror on
    their own beat). */
export async function postBrowserInput(payload: BrowserInputPayload): Promise<BrowserInputFrame | null> {
  const transport = aiTransport();
  if (!transport) {
    return null;
  }
  try {
    // Wire compatibility: the public action names the drag start `x1`/`y1`
    // (`x2`/`y2` end), while the host input endpoint reads `x`/`y` as the
    // pointer-down origin (a bare x1/y1 payload starts the drag at 0,0).
    const wirePayload = payload.type === "drag" ? { ...payload, x: payload.x1, y: payload.y1 } : payload;
    return await transport.sendBrowserInput(wirePayload);
  } catch {
    return null;
  }
}
