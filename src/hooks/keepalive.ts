// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/**
 * The background-tab keepalive worker: a run's event stream dies when the
 * browser freezes the page or the OS drops the socket, but a DEDICATED
 * WORKER's timers are not throttled by tab visibility (the window's
 * setInterval clamps to ~1/min under Chrome's intensive throttling; the
 * worker keeps its own schedule). While a run streams, a tiny inline Blob
 * worker POSTs a heartbeat every interval — the beats double as the stream
 * watchdog's network verdict (a succeeded beat over a fresh connection
 * proves a silent stream is half-dead, not merely quiet).
 *
 * The worker is inline on purpose: no static-root publishing contract, no
 * extra request, nothing to cache. `post` swaps the beat target (run id
 * late-bound, or null to idle); `stop` terminates it.
 */

export const KEEPALIVE_INTERVAL_MS = 45_000;

const WORKER_SOURCE = `
let timer = null;
self.onmessage = (e) => {
  const { url, body, intervalMs } = e.data;
  if (timer) clearInterval(timer);
  if (!url) return;
  const beat = async () => {
    let ok = false;
    try {
      const res = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body ?? {}), keepalive: true });
      ok = res.ok;
    } catch { ok = false; }
    self.postMessage({ type: "beat", ok });
  };
  beat();
  timer = setInterval(beat, intervalMs);
};
`;

export interface KeepaliveWorker {
  /** Set the beat target (null idles the timer); the body is serialized
   *  by the worker. */
  post(beat: { url: string | null; body?: unknown; intervalMs: number }): void;
  /** Terminate the worker and revoke its blob URL. */
  stop(): void;
}

/** Blob-Worker beat runner; degrades to a noop when Worker /
 *  createObjectURL is unavailable (test DOMs, locked-down embeds). */
export function startKeepaliveWorker(onBeat?: (ok: boolean) => void): KeepaliveWorker {
  try {
    const blobUrl = URL.createObjectURL(new Blob([WORKER_SOURCE], { type: "text/javascript" }));
    const worker = new Worker(blobUrl);
    worker.onmessage = (e: MessageEvent) => {
      if (e.data?.type === "beat") onBeat?.(Boolean(e.data.ok));
    };
    return {
      post(next) {
        worker.postMessage(next);
      },
      stop() {
        worker.terminate();
        URL.revokeObjectURL(blobUrl);
      },
    };
  } catch {
    return { post() {}, stop() {} };
  }
}
