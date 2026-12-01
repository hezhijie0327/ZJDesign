import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { useExitPresence } from "../src/hooks/useExitPresence.ts";

afterEach(() => {
  vi.useRealTimers();
});

describe("useExitPresence", () => {
  it("keeps the surface mounted for the exit window, then unmounts", () => {
    vi.useFakeTimers();
    const { result, rerender } = renderHook(({ open }) => useExitPresence(open, 160), {
      initialProps: { open: true },
    });
    expect(result.current.render).toBe(true);
    expect(result.current.closing).toBe(false);

    rerender({ open: false });
    expect(result.current.render).toBe(true); // still mounted for the exit animation
    expect(result.current.closing).toBe(true);

    act(() => {
      vi.advanceTimersByTime(170);
    });
    expect(result.current.render).toBe(false);
    expect(result.current.closing).toBe(false);
  });

  it("reopening during the exit window cancels the unmount", () => {
    vi.useFakeTimers();
    const { result, rerender } = renderHook(({ open }) => useExitPresence(open, 160), {
      initialProps: { open: true },
    });
    rerender({ open: false });
    rerender({ open: true });
    act(() => {
      vi.advanceTimersByTime(300);
    });
    expect(result.current.render).toBe(true);
    expect(result.current.closing).toBe(false);
  });
});
