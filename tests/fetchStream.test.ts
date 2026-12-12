import { afterEach, describe, expect, it, vi } from "vitest";

import { fetchStream, HttpError } from "../src/ai/http.ts";

function streamResponse(chunks: string[], _ok = true, status = 200): Response {
  const encoder = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    start(controller) {
      for (const chunk of chunks) {
        controller.enqueue(encoder.encode(chunk));
      }
      controller.close();
    },
  });
  return new Response(body, { status });
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("fetchStream", () => {
  it("delivers chunks incrementally and preserves order", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => streamResponse(["hello ", "streamed ", "world"])),
    );
    const seen: string[] = [];
    await fetchStream("/api/x", { q: 1 }, (text) => {
      seen.push(text);
    });
    expect(seen.join("")).toBe("hello streamed world");
  });

  it("throws the HTTP <status> contract with the body excerpt", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response("upstream exploded badly", { status: 502 })),
    );
    await expect(fetchStream("/api/x", {}, () => {})).rejects.toMatchObject({
      name: "HttpError",
      status: 502,
      message: expect.stringContaining("502"),
    });
    await expect(fetchStream("/api/x", {}, () => {})).rejects.toBeInstanceOf(HttpError);
  });

  it("aborts through the caller's signal", async () => {
    const controller = new AbortController();
    controller.abort();
    vi.stubGlobal(
      "fetch",
      vi.fn(async (_url: string, init?: RequestInit) => {
        if (init?.signal?.aborted) {
          throw new DOMException("The operation was aborted.", "AbortError");
        }
        return streamResponse(["never"]);
      }),
    );
    await expect(fetchStream("/api/x", {}, () => {}, controller.signal)).rejects.toThrow();
  });
});
