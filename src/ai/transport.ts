// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/** The host transport seam: the AI surfaces render and orchestrate; the
 *  consuming app owns every endpoint, token and fetch.  The app configures
 *  one transport at boot -- the package knows no route. */

import type { BrowserInputFrame, BrowserInputPayload } from "./browserInput.ts";

export interface AiTransport {
  /** Resolve one host's favicon URL (empty string = none). */
  fetchFavicon(host: string): Promise<string>;
  /** Forward one browser mirror input; resolves the post-action frame. */
  sendBrowserInput(payload: BrowserInputPayload): Promise<BrowserInputFrame | null>;
}

let transport: AiTransport | null = null;

/** Install the app's AI transport (call once at boot, before any surface
 *  mounts).  Absent = the AI network surfaces fail open. */
export function configureAiTransport(next: AiTransport): void {
  transport = next;
}

/** The active transport (read it at call time, never capture it). */
export function aiTransport(): AiTransport | null {
  return transport;
}
