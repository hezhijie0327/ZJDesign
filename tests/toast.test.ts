import { describe, expect, it, vi } from "vitest";

import { getToasts, subscribeToasts, toast } from "../src/components/Toast/toast.ts";

describe("toast bus", () => {
  it("pushes a toast and auto-dismisses (ok 3s, danger 6s)", () => {
    vi.useFakeTimers();
    const seen: number[] = [];
    const unsubscribe = subscribeToasts((list) => seen.push(list.length));
    toast("Saved");
    expect(getToasts()).toHaveLength(1);
    expect(getToasts()[0]?.text).toBe("Saved");
    expect(getToasts()[0]?.tone).toBe("ok");

    vi.advanceTimersByTime(3100);
    expect(getToasts()).toHaveLength(1); // the exit fade keeps it mounted
    expect(getToasts()[0]?.leaving).toBe(true);
    vi.advanceTimersByTime(200);
    expect(getToasts()).toHaveLength(0);

    toast("Failed", "danger");
    vi.advanceTimersByTime(3100);
    expect(getToasts()).toHaveLength(1); // danger lingers past 3s
    vi.advanceTimersByTime(3000);
    expect(getToasts()[0]?.leaving).toBe(true);
    vi.advanceTimersByTime(200);
    expect(getToasts()).toHaveLength(0);
    unsubscribe();
  });

  it("caps the queue at the last 4 items", () => {
    vi.useFakeTimers();
    toast("one", "ok");
    toast("two", "danger");
    toast("three", "ok");
    toast("four", "ok");
    toast("five", "ok");
    const list = getToasts();
    expect(list).toHaveLength(4);
    expect(list[0]?.text).toBe("two");
    expect(list[1]?.tone).toBe("ok");
  });

  it("unsubscribe stops notifications", () => {
    let calls = 0;
    const unsubscribe = subscribeToasts(() => calls++);
    unsubscribe();
    toast("silent");
    expect(calls).toBe(0);
  });
});
