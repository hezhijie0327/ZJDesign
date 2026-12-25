import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { WireEventLike } from "../src/hooks/index.ts";
import { openWireStream, useWireStream, WireStreamError } from "../src/hooks/index.ts";

/** Build a fetch mock serving an NDJSON body (one object per line). */
function ndjsonResponse(lines: unknown[], headers: Record<string, string> = {}): Response {
  const body = `${lines.map((line) => JSON.stringify(line)).join("\n")}\n`;
  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(new TextEncoder().encode(body));
      controller.close();
    },
  });
  return new Response(stream, { status: 200, headers });
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("openWireStream", () => {
  it("parses NDJSON line by line, emits the trailing partial line, skips bad lines", async () => {
    // the trailing settle line carries no newline; two garbage lines are skipped
    const body = '{"e":"open"}\nnot-json\n{broken\n{"e":"say","seq":1}\n{"e":"think","seq":2}\n{"e":"settle","seq":3}';
    const stream = new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(new TextEncoder().encode(body));
        controller.close();
      },
    });
    const fetchMock = vi.fn(() => Promise.resolve(new Response(stream, { status: 200 })));
    vi.stubGlobal("fetch", fetchMock);

    const events: WireEventLike[] = [];
    await openWireStream("/api/runs", { onEvent: (ev) => events.push(ev) });
    expect(events.map((ev) => ev.e)).toEqual(["open", "say", "think", "settle"]);
    expect(events[1]?.seq).toBe(1);
  });

  it("fires onResponse as soon as the headers land and POSTs JSON", async () => {
    const fetchMock = vi.fn((_url: string, _init?: RequestInit) =>
      Promise.resolve(ndjsonResponse([{ e: "close" }], { "x-run-id": "r-1" })),
    );
    vi.stubGlobal("fetch", fetchMock);

    let runId: string | null = null;
    await openWireStream("/api/runs", {
      body: { type: "workshop" },
      onResponse: (res) => {
        runId = res.headers.get("x-run-id");
      },
      onEvent: () => {},
    });
    expect(runId).toBe("r-1");
    expect(fetchMock.mock.calls[0]![1]!.method).toBe("POST");
    expect((fetchMock.mock.calls[0]![1]!.headers as Record<string, string>)["content-type"]).toBe("application/json");
  });

  it("throws WireStreamError on a non-2xx response", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() => Promise.resolve(new Response("boom detail", { status: 502 }))),
    );
    await expect(openWireStream("/api/runs", { onEvent: () => {} })).rejects.toBeInstanceOf(WireStreamError);
  });
});

describe("useWireStream", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  it("streams events and closes after the settle predicate fires (no reconnect)", async () => {
    const fetchMock = vi.fn(() =>
      Promise.resolve(
        ndjsonResponse(
          [
            { e: "open", seq: 1 },
            { e: "say", seq: 2 },
            { e: "settle", seq: 3 },
          ],
          { "x-run-id": "r-1" },
        ),
      ),
    );
    vi.stubGlobal("fetch", fetchMock);

    const events: string[] = [];
    const { result } = renderHook(() =>
      useWireStream({
        onEvent: (ev: WireEventLike) => events.push(ev.e),
        reconnect: {
          resume: () => ({ url: "/attach" }),
          until: (ev: WireEventLike) => ev.e === "settle",
        },
      }),
    );
    expect(result.current.status).toBe("idle");

    act(() => result.current.start({ url: "/api/runs", body: { type: "workshop" } }));
    expect(result.current.status).toBe("connecting");

    await vi.waitFor(() => expect(result.current.status).toBe("closed"));
    expect(events).toEqual(["open", "say", "settle"]);
    expect(result.current.runId).toBe("r-1");
    expect(result.current.lastSeq).toBe(3);
    expect(result.current.settled).toBe(true);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("re-attaches from the last seen seq after a mid-stream drop", async () => {
    let call = 0;
    const fetchMock = vi.fn((_url: string, _init?: RequestInit) => {
      call += 1;
      if (call === 1) {
        // first leg dies mid-stream: two events land (one per read), then the
        // stream errors on the next pull
        let step = 0;
        const enc = new TextEncoder();
        const stream = new ReadableStream<Uint8Array>({
          pull(controller) {
            step += 1;
            if (step === 1) controller.enqueue(enc.encode('{"e":"open","seq":1}\n'));
            else if (step === 2) controller.enqueue(enc.encode('{"e":"say","seq":2}\n'));
            else controller.error(new Error("proxy cut"));
          },
        });
        return Promise.resolve(new Response(stream, { status: 200, headers: { "x-run-id": "r-9" } }));
      }
      // re-attach leg delivers the settle
      return Promise.resolve(ndjsonResponse([{ e: "settle", seq: 3 }], { "x-run-id": "r-9" }));
    });
    vi.stubGlobal("fetch", fetchMock);

    const events: string[] = [];
    const { result } = renderHook(() =>
      useWireStream({
        onEvent: (ev: WireEventLike) => events.push(ev.e),
        reconnect: {
          intervalMs: 1000,
          resume: (state) => ({ url: `/attach/${state.runId}`, body: { after_seq: state.lastSeq } }),
          until: (ev: WireEventLike) => ev.e === "settle",
        },
      }),
    );

    act(() => result.current.start({ url: "/api/runs" }));
    // first leg lands (live), then the cut is noticed
    await vi.waitFor(() => expect(result.current.status).toBe("reconnecting"));
    expect(result.current.lastSeq).toBe(2);

    await vi.advanceTimersByTimeAsync(1000);
    await vi.waitFor(() => expect(result.current.status).toBe("closed"));
    expect(events).toEqual(["open", "say", "settle"]);
    // the resume call re-attaches with the bookkeeping
    expect(fetchMock.mock.calls[1]![0]).toBe("/attach/r-9");
    expect((fetchMock.mock.calls[1]![1] as RequestInit).body).toBe(JSON.stringify({ after_seq: 2 }));
  });

  it("gives up after maxAttempts silent re-attaches", async () => {
    let call = 0;
    const fetchMock = vi.fn(() => {
      call += 1;
      if (call === 1) {
        // the first leg closes without a settle (silent stream)
        const stream = new ReadableStream<Uint8Array>({
          start(controller) {
            controller.enqueue(new TextEncoder().encode('{"e":"open","seq":1}\n'));
            controller.close();
          },
        });
        return Promise.resolve(new Response(stream, { status: 200, headers: { "x-run-id": "r-1" } }));
      }
      return Promise.reject(new Error("down"));
    });
    vi.stubGlobal("fetch", fetchMock);

    const { result } = renderHook(() =>
      useWireStream({
        onEvent: () => {},
        reconnect: {
          intervalMs: 100,
          maxAttempts: 2,
          resume: () => ({ url: "/attach" }),
        },
      }),
    );
    act(() => result.current.start({ url: "/api/runs" }));
    await vi.advanceTimersByTimeAsync(1000);
    await vi.waitFor(() => expect(result.current.status).toBe("closed"));
    // start + 2 silent re-attach attempts
    expect(fetchMock).toHaveBeenCalledTimes(3);
  });

  it("adoptRunId learns the run id out-of-band", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() => Promise.resolve(ndjsonResponse([{ e: "close" }]))),
    );
    const { result } = renderHook(() => useWireStream({ onEvent: () => {} }));
    act(() => result.current.adoptRunId("r-adopt"));
    expect(result.current.runId).toBe("r-adopt");
  });

  it("stop() aborts the stream", async () => {
    // a stream that never closes
    vi.stubGlobal(
      "fetch",
      vi.fn(() => {
        const stream = new ReadableStream<Uint8Array>({ start() {} });
        return Promise.resolve(new Response(stream, { status: 200, headers: { "x-run-id": "r-1" } }));
      }),
    );
    const { result } = renderHook(() => useWireStream({ onEvent: () => {} }));
    act(() => result.current.start({ url: "/api/runs" }));
    await vi.waitFor(() => expect(result.current.status).toBe("live"));
    act(() => result.current.stop());
    await vi.waitFor(() => expect(result.current.status).toBe("closed"));
  });
});
