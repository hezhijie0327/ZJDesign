import { act, cleanup, renderHook, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { useWireStream } from "../src/hooks/useWireStream.ts";
import type { WireEventLike } from "../src/hooks/wireStream.ts";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

type ReadAction = string | "hang" | "close";

/** A fetch stub returning a controllable NDJSON stream. `plans` is one
 *  read-action list PER CALL (a queue, not a loop): a string emits those
 *  lines, "hang" never resolves (until the signal aborts), "close" ends
 *  the stream cleanly. */
function stubFetch(plans: Array<Array<ReadAction>>, calls: Array<{ url: string; body: unknown }> = []) {
  const fetchMock = vi.fn(async (url: string | URL | RequestInfo, init?: RequestInit) => {
    calls.push({ url: String(url), body: JSON.parse(String(init?.body ?? "{}")) });
    const signal = init?.signal;
    const plan = plans[Math.min(calls.length - 1, plans.length - 1)] ?? [];
    let step = 0;
    const reader = {
      read: () => {
        const action = plan[Math.min(step, plan.length - 1)];
        step += 1;
        if (action === "hang") {
          return new Promise<ReadableStreamReadResult<Uint8Array>>((_, reject) => {
            signal?.addEventListener("abort", () => reject(new DOMException("Aborted", "AbortError")));
          });
        }
        if (action === "close") {
          return Promise.resolve({ done: true, value: undefined } as ReadableStreamReadResult<Uint8Array>);
        }
        const chunk = new TextEncoder().encode(action);
        return Promise.resolve({ done: false, value: chunk } as ReadableStreamReadResult<Uint8Array>);
      },
    };
    return {
      ok: true,
      status: 200,
      headers: { get: (name: string) => (name === "x-run-id" ? "run-1" : null) },
      body: { getReader: () => reader },
    };
  });
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

const ndjson = (events: Array<Record<string, unknown>>): string =>
  `${events.map((event) => JSON.stringify(event)).join("\n")}\n`;

describe("useWireStream transport recovery", () => {
  it("the watchdog aborts a silent stream and the ladder re-attaches with after_seq", async () => {
    vi.useFakeTimers();
    const calls: Array<{ url: string; body: unknown }> = [];
    stubFetch(
      [
        [ndjson([{ e: "open", seq: 1 }]), "hang"], // the primary: one event, then silence
        [ndjson([{ e: "tick", seq: 2 }]), "hang"], // the re-attach: the missed tail
      ],
      calls,
    );
    const events: WireEventLike[] = [];
    const { result } = renderHook(() =>
      useWireStream<WireEventLike>({
        onEvent: (event) => events.push(event),
        reconnect: {
          intervalMs: 100,
          resume: ({ runId, lastSeq }) => ({ url: "/attach", body: { runId, after_seq: lastSeq } }),
        },
        watchdog: { idleMs: 500, tickMs: 100, beatFreshMs: 1 },
      }),
    );
    act(() => {
      result.current.start({ url: "/run", body: { q: 1 } });
    });
    // the first lane delivers seq 1 then hangs; the watchdog trips at ~600ms
    await act(() => vi.advanceTimersByTimeAsync(1_200));
    expect(result.current.lastSeq).toBe(2); // the re-attach's event landed
    const attach = calls.find((call) => call.url === "/attach");
    expect(attach?.body).toMatchObject({ runId: "run-1", after_seq: 1 });
    result.current.stop();
  });

  it("breakOnStatus ends the follow when the run handle is gone", async () => {
    vi.useFakeTimers();
    const calls: Array<{ url: string; body: unknown }> = [];
    // ONE mock: the primary delivers headers then closes; every attach 404s
    // (the handle is gone — no backoff revives it)
    vi.stubGlobal(
      "fetch",
      vi.fn(async (url: string | URL | RequestInfo, init?: RequestInit) => {
        calls.push({ url: String(url), body: JSON.parse(String(init?.body ?? "{}")) });
        if (calls.length > 1) {
          return { ok: false, status: 404, headers: { get: () => null }, body: null, text: async () => "gone" };
        }
        return {
          ok: true,
          status: 200,
          headers: { get: (name: string) => (name === "x-run-id" ? "run-1" : null) },
          body: { getReader: () => ({ read: async () => ({ done: true, value: undefined }) }) },
        };
      }),
    );
    const { result } = renderHook(() =>
      useWireStream<WireEventLike>({
        onEvent: () => {},
        reconnect: {
          intervalMs: 100,
          breakOnStatus: [404],
          resume: ({ runId }) => ({ url: "/attach", body: { runId } }),
        },
      }),
    );
    act(() => {
      result.current.start({ url: "/run", body: {} });
    });
    await act(() => vi.advanceTimersByTimeAsync(500));
    expect(result.current.status).toBe("closed");
    expect(calls.filter((call) => call.url === "/attach")).toHaveLength(1); // no ladder hammering
    result.current.stop();
  });

  it("hold() stands the watchdog down past the idle ceiling", async () => {
    vi.useFakeTimers();
    stubFetch([["hang"], ["hang"]]);
    const { result } = renderHook(() =>
      useWireStream<WireEventLike>({
        onEvent: () => {},
        reconnect: { intervalMs: 100, resume: () => ({ url: "/attach" }) },
        watchdog: { idleMs: 500, tickMs: 100 },
      }),
    );
    act(() => {
      result.current.start({ url: "/run", body: {} });
      result.current.hold(60_000);
    });
    await act(() => vi.advanceTimersByTimeAsync(2_000));
    expect(result.current.status).toBe("live"); // held: no reconnect
    result.current.stop();
  });

  it("the kick fires an untracked re-attach on visibility regain", async () => {
    const calls: Array<{ url: string; body: unknown }> = [];
    stubFetch([[ndjson([{ e: "open", seq: 1 }]), "hang"], ["hang"], ["hang"]], calls);
    const events: WireEventLike[] = [];
    const { result } = renderHook(() =>
      useWireStream<WireEventLike>({
        onEvent: (event) => events.push(event),
        reconnect: { intervalMs: 60_000, resume: () => ({ url: "/attach" }) },
        kick: { delayMs: 50, resume: ({ runId, lastSeq }) => ({ url: "/kick", body: { runId, after_seq: lastSeq } }) },
      }),
    );
    act(() => {
      result.current.start({ url: "/run", body: {} });
    });
    await waitFor(() => expect(events.length).toBe(1));
    Object.defineProperty(document, "visibilityState", { value: "visible", configurable: true });
    await act(async () => {
      document.dispatchEvent(new Event("visibilitychange"));
      await new Promise((resolve) => setTimeout(resolve, 120));
    });
    expect(calls.some((call) => call.url === "/kick")).toBe(true);
    result.current.stop();
  });
});
