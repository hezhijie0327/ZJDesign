import { act, cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Typewriter } from "../src/components/Typewriter/Typewriter.tsx";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("Typewriter", () => {
  it("mounts every character immediately (invisible) and reveals by visibility flips", () => {
    vi.useFakeTimers();
    const { container } = render(<Typewriter text="纸墨" />);
    const chars = container.querySelectorAll(".zj-typewriter-char");
    expect(chars).toHaveLength(2);
    // all in the DOM from the first frame
    expect(chars[0]?.textContent).toBe("纸");
    expect(chars[1]?.textContent).toBe("墨");
    // not yet revealed
    expect(container.querySelector(".invisible")).toBeTruthy();
  });

  it("reveals one character per interval and retires the caret at the end", () => {
    vi.useFakeTimers();
    const { container } = render(<Typewriter interval={50} text="abc" />);
    act(() => {
      vi.advanceTimersByTime(50);
    });
    expect(container.querySelectorAll(".zj-typewriter-char[data-next]")).toHaveLength(1); // the caret
    act(() => {
      vi.advanceTimersByTime(200);
    });
    const invisible = container.querySelectorAll(".invisible");
    expect(invisible).toHaveLength(0);
    // typing finished: no character carries the caret attribute anymore
    expect(container.querySelectorAll(".zj-typewriter-char[data-next]")).toHaveLength(0);
  });
});
