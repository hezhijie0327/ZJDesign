// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/**
 * The React binding over openWireStream: a run-lifecycle handle with the
 * family follow semantics — start once, re-attach across stream drops
 * (sleep / network blip / proxy timeout) from the last seen seq, beat a
 * keepalive from a Blob Worker (worker timers are not throttled for
 * background tabs; every beat is a new connection, so a silent stream with
 * a successful beat = half-open socket, caught by onBeat).
 *
 * The hook never assumes a protocol: the reconnect builds its own attach
 * request (url + body) from the handle's { runId, lastSeq } bookkeeping,
 * and the settle predicate (`until`) is the caller's event alphabet.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { openWireStream, type WireEventLike, WireStreamError } from "./wireStream.ts";

export type WireStreamStatus = "idle" | "connecting" | "live" | "reconnecting" | "closed";

export interface WireStreamReconnect<E extends WireEventLike> {
  /** Delay between re-attach attempts (default 3000 ms) */
  intervalMs?: number;
  /** Silent re-attaches before giving up (default 20) */
  maxAttempts?: number;
  /** Build the re-attach request from the handle's bookkeeping */
  resume: (state: { runId: string; lastSeq: number }) => { url: string; body?: unknown };
  /** Track the run id from the response (default: the x-run-id header) */
  runIdFrom?: (response: Response) => string | null;
  /** Settle predicate: the first true ends the follow loop. Without one the
   *  loop ends after maxAttempts silent re-attaches. */
  until?: (event: E) => boolean;
}

export interface WireStreamHeartbeat {
  /** Beat interval (default 45000 ms) */
  intervalMs?: number;
  /** Build the beat request — runs inside the Blob Worker; return null to
   *  skip a beat (e.g. before the run id lands) */
  request: (state: { runId: string | null }) => { url: string; body?: unknown } | null;
  /** Beat result (false = the beat failed — feed your watchdog) */
  onBeat?: (ok: boolean) => void;
}

export interface WireStreamHandle {
  start(init: { url: string; body?: unknown }): void;
  stop(): void;
  /** Adopt a run id learned out-of-band (e.g. an `open` event payload) */
  adoptRunId(id: string): void;
  readonly status: WireStreamStatus;
  /** Reactive — rerenders on change */
  readonly runId: string | null;
  /** Non-reactive (ref-backed): the highest seq seen this run */
  readonly lastSeq: number;
  /** Non-reactive: true once `until` fired */
  readonly settled: boolean;
}

const RECONNECT_INTERVAL_MS = 3000;
const RECONNECT_MAX_ATTEMPTS = 20;
const HEARTBEAT_INTERVAL_MS = 45_000;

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

interface HeartbeatRuntime {
  post(body: { url: string | null; body?: unknown; intervalMs: number }): void;
  stop(): void;
}

/** Blob-Worker beat runner; degrades to a noop when Worker /
 *  createObjectURL is unavailable (test DOMs, locked-down embeds). */
function startHeartbeatWorker(onBeat?: (ok: boolean) => void): HeartbeatRuntime {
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

export interface UseWireStreamOptions<E extends WireEventLike> {
  onEvent: (event: E) => void;
  onResponse?: (response: Response) => void;
  reconnect?: WireStreamReconnect<E>;
  heartbeat?: WireStreamHeartbeat;
}

export function useWireStream<E extends WireEventLike = WireEventLike>(
  options: UseWireStreamOptions<E>,
): WireStreamHandle {
  // options live in a ref: the handle stays referentially stable and the
  // stream never restarts on a re-render (streaming callbacks change identity
  // every render by nature).
  const optionsRef = useRef(options);
  optionsRef.current = options;

  const [status, setStatus] = useState<WireStreamStatus>("idle");
  const [runId, setRunId] = useState<string | null>(null);
  const lastSeqRef = useRef(0);
  const settledRef = useRef(false);
  const abortRef = useRef<AbortController | null>(null);
  const runIdRef = useRef<string | null>(null);
  const heartbeatRef = useRef<HeartbeatRuntime | null>(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      abortRef.current?.abort();
      heartbeatRef.current?.stop();
    };
  }, []);

  const stop = useCallback(() => {
    abortRef.current?.abort();
    setStatus("closed");
  }, []);

  const postHeartbeat = useCallback((id: string | null) => {
    const heartbeat = optionsRef.current.heartbeat;
    if (!heartbeat) return;
    const beat = heartbeat.request({ runId: id });
    heartbeatRef.current?.post({
      url: beat?.url ?? null,
      body: beat?.body,
      intervalMs: heartbeat.intervalMs ?? HEARTBEAT_INTERVAL_MS,
    });
  }, []);

  const start = useCallback(
    (init: { url: string; body?: unknown }) => {
      abortRef.current?.abort();
      heartbeatRef.current?.stop();

      const controller = new AbortController();
      abortRef.current = controller;
      lastSeqRef.current = 0;
      settledRef.current = false;
      runIdRef.current = null;
      setRunId(null);
      setStatus("connecting");

      const follow = async () => {
        const opts = optionsRef.current;
        const intervalMs = opts.reconnect?.intervalMs ?? RECONNECT_INTERVAL_MS;
        const maxAttempts = opts.reconnect?.maxAttempts ?? RECONNECT_MAX_ATTEMPTS;
        const runIdFrom = opts.reconnect?.runIdFrom ?? ((res: Response) => res.headers.get("x-run-id"));

        if (opts.heartbeat) {
          const runtime = startHeartbeatWorker(opts.heartbeat.onBeat);
          heartbeatRef.current = runtime;
          runtime.post({ url: null, intervalMs: opts.heartbeat.intervalMs ?? HEARTBEAT_INTERVAL_MS });
        }

        let current: { url: string; body?: unknown } = init;
        let attempts = 0;
        for (;;) {
          const handle = (event: WireEventLike) => {
            const seq = event.seq;
            if (typeof seq === "number" && seq > lastSeqRef.current) lastSeqRef.current = seq;
            if (opts.reconnect?.until?.(event as E)) settledRef.current = true;
            opts.onEvent(event as E);
          };
          try {
            await openWireStream(current.url, {
              body: current.body,
              signal: controller.signal,
              onResponse: (res) => {
                if (controller.signal.aborted) return;
                const id = runIdFrom(res);
                if (id && !runIdRef.current) {
                  runIdRef.current = id;
                  setRunId(id);
                  postHeartbeat(id);
                }
                setStatus("live");
                opts.onResponse?.(res);
              },
              onEvent: handle,
            });
          } catch (error) {
            if (controller.signal.aborted) break;
            if (!(error instanceof WireStreamError) && attempts === 0 && !runIdRef.current) {
              // never connected: a start failure is terminal (the caller owns
              // surfacing it) — the follow loop only rescues a live run
              setStatus("closed");
              break;
            }
          }
          if (controller.signal.aborted || settledRef.current || !runIdRef.current) break;
          if (!opts.reconnect || attempts >= maxAttempts) break;
          attempts += 1;
          setStatus("reconnecting");
          await new Promise((resolve) => setTimeout(resolve, intervalMs));
          if (controller.signal.aborted) break;
          current = opts.reconnect.resume({ runId: runIdRef.current, lastSeq: lastSeqRef.current });
        }
        heartbeatRef.current?.stop();
        heartbeatRef.current = null;
        if (mountedRef.current && !controller.signal.aborted) setStatus("closed");
      };

      void follow();
    },
    [postHeartbeat],
  );

  const adoptRunId = useCallback(
    (id: string) => {
      if (!runIdRef.current && id) {
        runIdRef.current = id;
        setRunId(id);
        postHeartbeat(id);
      }
    },
    [postHeartbeat],
  );

  return useMemo(
    () => ({
      start,
      stop,
      adoptRunId,
      status,
      runId,
      get lastSeq() {
        return lastSeqRef.current;
      },
      get settled() {
        return settledRef.current;
      },
    }),
    [adoptRunId, runId, start, status, stop],
  );
}
