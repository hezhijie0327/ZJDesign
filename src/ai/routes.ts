// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/** THE ROUTE SEAM: every app-relative endpoint the AI surfaces speak.
 *
 *  The consuming app owns its HTTP surface, so the package ships the
 *  ZJSearch defaults and the app overrides them at boot when its own
 *  surface differs (an API prefix, a versioned path, a different page
 *  shape).  Nothing in the package hardcodes an app route any more: the
 *  four channels below are the ONLY places the AI surfaces touch the
 *  host's routes.
 *
 *      configureAiRoutes({ thread: (id) => `/papers/${id}` });
 */

export interface AiRoutes {
  /** POST — the research run's NDJSON stream (every tier + the overview,
   *  `mode` picks the shape). */
  ask: string;
  /** POST — a host's favicon url (the knowledge rows, citation panels). */
  favicon: string;
  /** POST — the browser takeover's input forwarding. */
  browserInput: string;
  /** The shareable thread page. */
  thread: (id: string) => string;
}

export const DEFAULT_AI_ROUTES: AiRoutes = {
  ask: "/api/v1/runs",
  favicon: "/api/v1/favicon",
  browserInput: "/api/v1/browser",
  thread: (id) => `/thread/${encodeURIComponent(id)}`,
};

let routes: AiRoutes = DEFAULT_AI_ROUTES;

/** Override the routes the package speaks (partial — unset keys keep the
 *  defaults).  Call once at boot, before any surface mounts. */
export function configureAiRoutes(next: Partial<AiRoutes>): void {
  routes = { ...routes, ...next };
}

/** The active route table (read it at call time, never capture it). */
export function aiRoutes(): AiRoutes {
  return routes;
}
