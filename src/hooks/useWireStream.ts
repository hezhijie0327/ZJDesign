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
 * and the settle predicate (`until`) is the caller's event alphabet. The
 * silence watchdog (abort a half-open stream so the ladder re-attaches
 * it), the exponential backoff cap, the break-on-status exit (404 = the
 * run handle is gone) and the background kick are all options — the
 * transport-recovery machinery lives HERE so every family run rides it.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { openWireStream, type WireEventLike, WireStreamError } from "./wireStream.ts";

export type WireStreamStatus = "idle" | "connecting" | "live" | "reconnecting" | "closed";

export interface WireStreamReconnect<E extends WireEventLike> {
  /** Delay between re-attach attempts (default 3000 ms) */
  intervalMs?: number;
  /** Cap for the exponential backoff (attempt n waits
   *  `min(maxIntervalMs, intervalMs * 2^(n-1))`; without it the interval
   *  stays flat) */
  maxIntervalMs?: number;
  /** Silent re-attaches before giving up (default 20) */
  maxAttempts?: number;
  /** Stop the ladder when an attach fails with one of these statuses
   *  (404 = the run handle is gone — no backoff revives it) */
  breakOnStatus?: number[];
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
  /** Hold the watchdog down for `ms` (an interactive window whose frames
   *  ARE the heartbeats — a protocol-level stand-down with a ceiling:
   *  past `ms` the watchdog resumes judging). */
  hold(ms: number): void;
}

const RECONNECT_INTERVAL_MS = 3000;
const RECONNECT_MAX_ATTEMPTS = 20;
const HEARTBEAT_INTERVAL_MS = 45_000;
const WATCHDOG_TICK_MS = 15_000;
const WATCHDOG_BEAT_FRESH_MS = 100_000;
const KICK_DELAY_MS = 1_500;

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

export interface WireStreamWatchdog {
  /** Silence ceiling when a fresh beat proves the network up (ms) */
  idleMs: number;
  /** Silence ceiling without a beat verdict (ms; default = idleMs) */
  fallbackMs?: number;
  /** Check interval (default 15000 ms) */
  tickMs?: number;
  /** How long a successful beat stays "fresh" (default 100000 ms) */
  beatFreshMs?: number;
}

export interface WireStreamKick {
  /** Debounce before the untracked re-attach (default 1500 ms) */
  delayMs?: number;
  /** Build the kick's request from the handle's bookkeeping */
  resume: (state: { runId: string; lastSeq: number }) => { url: string; body?: unknown };
}

export interface UseWireStreamOptions<E extends WireEventLike> {
  onEvent: (event: E) => void;
  onResponse?: (response: Response) => void;
  reconnect?: WireStreamReconnect<E>;
  heartbeat?: WireStreamHeartbeat;
  /** The silence watchdog: aborts a stream that outlives the ceiling so
   *  the reconnect ladder re-attaches it — the half-open-socket rescue.
   *  A fresh successful heartbeat beat shortens the ceiling to `idleMs`
   *  (the network is proven up, so silence means the stream is dead);
   *  without a beat verdict only `fallbackMs` applies. */
  watchdog?: WireStreamWatchdog;
  /** The background-tab self-heal: an UNTRACKED re-attach (the seq guard
   *  dedups against a live stream) fired on visibilitychange / online /
   *  resume, debounced by `delayMs`. */
  kick?: WireStreamKick;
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
  const streamAbortRef = useRef<AbortController | null>(null);
  const runIdRef = useRef<string | null>(null);
  const heartbeatRef = useRef<HeartbeatRuntime | null>(null);
  const mountedRef = useRef(true);
  // the watchdog's bookkeeping: the last stream activity (event or
  // headers), the last successful beat, the hold deadline and the timer
  const lastEventAtRef = useRef(0);
  const beatOkAtRef = useRef(0);
  const holdUntilRef = useRef(0);
  const headersSeenRef = useRef(false);
  const watchdogTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const kickTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      abortRef.current?.abort();
      heartbeatRef.current?.stop();
      if (watchdogTimerRef.current) clearInterval(watchdogTimerRef.current);
      if (kickTimerRef.current) clearTimeout(kickTimerRef.current);
    };
  }, []);

  const stop = useCallback(() => {
    abortRef.current?.abort();
    streamAbortRef.current?.abort();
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

  // the caller's onBeat feeds the watchdog's freshness verdict too
  const onBeat = useCallback((ok: boolean) => {
    if (ok) beatOkAtRef.current = Date.now();
    optionsRef.current.heartbeat?.onBeat?.(ok);
  }, []);

  const start = useCallback(
    (init: { url: string; body?: unknown }) => {
      abortRef.current?.abort();
      heartbeatRef.current?.stop();

      const controller = new AbortController();
      abortRef.current = controller;
      // user abort kills the CURRENT lane (a fresh one opens per ladder
      // attempt below); a watchdog trip is a reconnect trigger, never a
      // user stop — the two share nothing but the current lane's signal
      const onUserAbort = () => streamAbortRef.current?.abort();
      controller.signal.addEventListener("abort", onUserAbort);
      lastSeqRef.current = 0;
      settledRef.current = false;
      runIdRef.current = null;
      setRunId(null);
      setStatus("connecting");
      lastEventAtRef.current = Date.now();
      beatOkAtRef.current = 0;
      holdUntilRef.current = 0;
      headersSeenRef.current = false;

      const follow = async () => {
        const opts = optionsRef.current;
        const intervalMs = opts.reconnect?.intervalMs ?? RECONNECT_INTERVAL_MS;
        const maxAttempts = opts.reconnect?.maxAttempts ?? RECONNECT_MAX_ATTEMPTS;
        const runIdFrom = opts.reconnect?.runIdFrom ?? ((res: Response) => res.headers.get("x-run-id"));

        if (opts.heartbeat) {
          const runtime = startHeartbeatWorker(onBeat);
          heartbeatRef.current = runtime;
          runtime.post({ url: null, intervalMs: opts.heartbeat.intervalMs ?? HEARTBEAT_INTERVAL_MS });
        }

        let current: { url: string; body?: unknown } = init;
        let attempts = 0;

        // the watchdog: every tick, a stream that has delivered headers and
        // gone silent past the ceiling is aborted — the reconnect ladder
        // below then re-attaches it (the half-open-socket rescue). The
        // hold() window stands the checks down (frames ARE the heartbeats
        // there) with its own deadline.
        let myWatchdog: ReturnType<typeof setInterval> | null = null;
        if (opts.watchdog) {
          const tickMs = opts.watchdog.tickMs ?? WATCHDOG_TICK_MS;
          const beatFreshMs = opts.watchdog.beatFreshMs ?? WATCHDOG_BEAT_FRESH_MS;
          myWatchdog = setInterval(() => {
            if (settledRef.current || controller.signal.aborted) return;
            if (!headersSeenRef.current) return; // the gate phase is not a dead stream
            if (Date.now() < holdUntilRef.current) return;
            const idle = Date.now() - lastEventAtRef.current;
            const beatsFresh = beatOkAtRef.current > 0 && Date.now() - beatOkAtRef.current < beatFreshMs;
            const threshold = beatsFresh
              ? (opts.watchdog?.idleMs ?? WATCHDOG_TICK_MS)
              : (opts.watchdog?.fallbackMs ?? opts.watchdog?.idleMs ?? WATCHDOG_TICK_MS);
            if (idle > threshold) {
              streamAbortRef.current?.abort();
            }
          }, tickMs);
          watchdogTimerRef.current = myWatchdog;
        }

        // the background self-heal: on return to the foreground / network
        // recovery, an UNTRACKED re-attach streams the missed tail (the seq
        // guard dedups against a live stream)
        const kickOpts = opts.kick;
        let kick = () => {};
        if (kickOpts) {
          kick = () => {
            if (
              settledRef.current ||
              controller.signal.aborted ||
              (streamAbortRef.current?.signal.aborted ?? false) ||
              !runIdRef.current ||
              document.visibilityState !== "visible"
            ) {
              return;
            }
            if (kickTimerRef.current) clearTimeout(kickTimerRef.current);
            kickTimerRef.current = setTimeout(() => {
              kickTimerRef.current = null;
              if (settledRef.current || controller.signal.aborted || !runIdRef.current) return;
              const target = kickOpts.resume({ runId: runIdRef.current, lastSeq: lastSeqRef.current });
              if (!target) return;
              void openWireStream(target.url, {
                body: target.body,
                signal: controller.signal,
                onEvent: (event) => {
                  const seq = event.seq;
                  if (typeof seq === "number" && seq > lastSeqRef.current) lastSeqRef.current = seq;
                  opts.onEvent(event as E);
                },
              }).catch(() => {});
            }, kickOpts.delayMs ?? KICK_DELAY_MS);
          };
          document.addEventListener("visibilitychange", kick);
          window.addEventListener("online", kick);
          document.addEventListener("resume", kick);
        }

        try {
          for (;;) {
            // a FRESH lane per attempt: the watchdog's abort must never
            // poison the next attach's signal; the idle clock re-arms at
            // open time (the gate phase is not a dead stream)
            const lane = new AbortController();
            streamAbortRef.current = lane;
            lastEventAtRef.current = Date.now();
            const handle = (event: WireEventLike) => {
              const seq = event.seq;
              if (typeof seq === "number" && seq > lastSeqRef.current) lastSeqRef.current = seq;
              lastEventAtRef.current = Date.now();
              if (opts.reconnect?.until?.(event as E)) settledRef.current = true;
              opts.onEvent(event as E);
            };
            try {
              await openWireStream(current.url, {
                body: current.body,
                signal: lane.signal,
                onResponse: (res) => {
                  if (controller.signal.aborted) return;
                  headersSeenRef.current = true;
                  lastEventAtRef.current = Date.now();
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
              if (error instanceof WireStreamError && opts.reconnect?.breakOnStatus?.includes(error.status)) {
                // the handle is GONE (server restart, swept TTL): no amount
                // of backoff revives it — end the follow now
                break;
              }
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
            const delay = opts.reconnect.maxIntervalMs
              ? Math.min(opts.reconnect.maxIntervalMs, intervalMs * 2 ** (attempts - 1))
              : intervalMs;
            await new Promise((resolve) => setTimeout(resolve, delay));
            if (controller.signal.aborted) break;
            current = opts.reconnect.resume({ runId: runIdRef.current, lastSeq: lastSeqRef.current });
          }
        } finally {
          controller.signal.removeEventListener("abort", onUserAbort);
          // only clear OUR timers — a newer start() may already own the refs
          if (watchdogTimerRef.current && watchdogTimerRef.current === myWatchdog) {
            clearInterval(watchdogTimerRef.current);
            watchdogTimerRef.current = null;
          }
          if (kickTimerRef.current) {
            clearTimeout(kickTimerRef.current);
            kickTimerRef.current = null;
          }
          document.removeEventListener("visibilitychange", kick);
          window.removeEventListener("online", kick);
          document.removeEventListener("resume", kick);
          if (kickTimerRef.current) clearTimeout(kickTimerRef.current);
          kickTimerRef.current = null;
        }
        heartbeatRef.current?.stop();
        heartbeatRef.current = null;
        if (mountedRef.current && !controller.signal.aborted) setStatus("closed");
      };

      void follow();
    },
    [onBeat, postHeartbeat],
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

  const hold = useCallback((ms: number) => {
    holdUntilRef.current = Date.now() + ms;
  }, []);

  return useMemo(
    () => ({
      start,
      stop,
      adoptRunId,
      hold,
      status,
      runId,
      get lastSeq() {
        return lastSeqRef.current;
      },
      get settled() {
        return settledRef.current;
      },
    }),
    [adoptRunId, hold, runId, start, status, stop],
  );
}
