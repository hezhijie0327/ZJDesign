// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/** The AI container's HOST SEAM: the knowledge-base persistence and the
 *  SPA navigation live app-side (the kb modules and the router are the
 *  host's), so the overview container takes them through this configure
 *  seam — the same pattern the wire input uses.  An unconfigured host
 *  means the app runs without the knowledge store: the run still works,
 *  the archive step silently skips. */
import { aiRoutes } from "./routes.ts";

export interface AiHost {
  startRun(threadId: string, run: { runNo: number; q: string; mode?: string; startedAt?: number }): void;
  appendRunEvents(runId: string, events: unknown[]): void;
  settleRun(threadId: string, run: Record<string, unknown>): void;
  navigate(url: string): void;
  search(params: { q: string; ai?: boolean; mode?: string }): void;
}

/** The persistence half — the part an app configures once at boot. */
export interface AiPersistenceHost {
  startRun(threadId: string, run: { runNo: number; q: string; mode?: string; startedAt?: number }): void;
  appendRunEvents(runId: string, events: unknown[]): void;
  settleRun(threadId: string, run: Record<string, unknown>): void;
}

let current: AiPersistenceHost | null = null;

export function configureAiHost(host: AiPersistenceHost): void {
  current = host;
}

export function aiHost(): AiPersistenceHost | null {
  return current;
}

/** The thread's shareable address (browser-local: another device gets
 *  the empty state, never someone else's conversation) -- the shape is
 *  the host app's route (see ./routes.ts). */
export function threadUrl(id: string): string {
  return aiRoutes().thread(id);
}

/** A fresh conversation identity (the thread url's uuid). */
export function newThreadId(): string {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now().toString(16)}-${Math.random().toString(16).slice(2, 10)}-4${Math.random().toString(16).slice(2, 11)}`;
}

// ---- favicon token seam ----

let faviconToken: (() => string | null) | null = null;

export function configureFaviconToken(get: () => string | null): void {
  faviconToken = get;
}

export function faviconTokenValue(): string | null {
  return faviconToken?.() ?? null;
}
