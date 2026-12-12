import { afterEach, describe, expect, it, vi } from "vitest";
import { startKeepaliveWorker } from "../src/hooks/keepalive.ts";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("startKeepaliveWorker", () => {
  it("degrades to a safe noop when Worker is unavailable", () => {
    vi.stubGlobal("Worker", undefined);
    const worker = startKeepaliveWorker();
    expect(() => worker.post({ url: "/beat", intervalMs: 1000 })).not.toThrow();
    expect(() => worker.stop()).not.toThrow();
  });
});
