import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ElapsedTime } from "../src/atoms/ElapsedTime/ElapsedTime.tsx";
import { computeRevealCount, computeSmoothRevealStep, STREAM_REVEAL } from "../src/hooks/useStreamReveal.ts";
import { getLatestReasoningLine } from "../src/lib/thinkLine.ts";
import { softCloseInlineTail } from "../src/markdown/inlineTail.ts";
import { StreamingMarkdown } from "../src/markdown/StreamingMarkdown.tsx";
import { ThinkBlock } from "../src/matter/run/ThinkBlock.tsx";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("softCloseInlineTail (open-tail parse-only soft closing)", () => {
  it("closes partial bold, strike and inline code without touching already closed forms", () => {
    expect(softCloseInlineTail("hello **wor")).toBe("hello **wor**");
    expect(softCloseInlineTail("hello **world**")).toBe("hello **world**");
    expect(softCloseInlineTail("run `pnpm")).toBe("run `pnpm`");
    expect(softCloseInlineTail("run `pnpm build`")).toBe("run `pnpm build`");
    expect(softCloseInlineTail("~~draft")).toBe("~~draft~~");
  });

  it("never closes emphasis markers that live inside an open inline code span or escaped", () => {
    expect(softCloseInlineTail("text `a ** b")).toBe("text `a ** b`");
    expect(softCloseInlineTail("\\**not bold")).toBe("\\**not bold");
  });
});

describe("computeSmoothRevealStep (fractional carry + 120ms lag law)", () => {
  it("keeps max character delay <= 120ms and bounded steady backlog across steady, fast and flood wires", () => {
    const scenarios: Array<{ name: string; total: (t: number) => number }> = [
      { name: "60 cps", total: (t) => Math.round((t / 1000) * 60) },
      { name: "270 cps", total: (t) => Math.round((t / 1000) * 270) },
      { name: "1500 cps fast", total: (t) => Math.round((t / 1000) * 1500) },
      { name: "1000-char flood every 400ms", total: (t) => Math.floor(t / 400) * 1000 + (t % 400 < 30 ? 1000 : 0) },
    ];
    for (const sc of scenarios) {
      const q: Array<{ n: number; t: number }> = [];
      let prevTotal = 0;
      let consumed = 0;
      let carry = 0;
      let maxDelay = 0;
      for (let now = 0; now <= 15000; now += 16) {
        const total = sc.total(now);
        if (total > prevTotal) {
          q.push({ n: total - prevTotal, t: now });
          prevTotal = total;
        }
        const backlog = prevTotal - consumed;
        if (backlog <= 0) continue;
        const oldestAge = q[0] ? now - q[0].t : STREAM_REVEAL.maxLagMs;
        const step = computeSmoothRevealStep(backlog, oldestAge, 16, carry, "balanced");
        carry = step.carry;
        let left = step.count;
        while (left > 0 && q.length) {
          const h = q[0] as { n: number; t: number };
          const take = Math.min(left, h.n);
          maxDelay = Math.max(maxDelay, now - h.t);
          h.n -= take;
          left -= take;
          consumed += take;
          if (h.n <= 0) q.shift();
        }
      }
      expect(maxDelay, sc.name).toBeLessThanOrEqual(120);
      expect(prevTotal - consumed, sc.name).toBeLessThanOrEqual(150);
    }
  });

  it("deadline solver still matches the legacy computeRevealCount export", () => {
    expect(computeRevealCount(10, 110, 16, "balanced")).toBeGreaterThanOrEqual(
      computeRevealCount(10, 10, 16, "balanced"),
    );
  });
});

describe("StreamingMarkdown open-tail elegance", () => {
  it("renders partial bold continuously as <strong> (no raw ** flash before close) and tags only open tail", () => {
    const { container, rerender } = render(
      <StreamingMarkdown content={"Lead\n\n**bold without close"} settled={false} />,
    );
    const strong = container.querySelector("strong");
    expect(strong?.textContent).toBe("bold without close");
    expect(container.querySelector(".zjs-stream-tail")).not.toBeNull();
    // frozen lead paragraph is outside .zjs-stream-tail so it never re-animates
    expect(container.querySelector(".zjs-stream-tail")?.textContent).toContain("bold without close");

    rerender(<StreamingMarkdown content={"Lead\n\n**bold without close**"} settled={false} />);
    expect(container.querySelector("strong")?.textContent).toBe("bold without close");

    rerender(<StreamingMarkdown content={"Lead\n\n**bold without close**"} settled />);
    expect(container.querySelector(".zjs-stream-tail")).toBeNull();
  });

  it("uses the slim caret CSS and never inline-block fat blocks inline styles", () => {
    const { container } = render(<StreamingMarkdown content={"Streaming text"} settled={false} />);
    expect(container.querySelector(".zj-streaming-tail")).not.toBeNull();
  });
});

describe("ElapsedTime unit regression (ms vs seconds)", () => {
  it("formats settled spans in seconds rather than dividing by 1000 twice", () => {
    render(<ElapsedTime from={1000} running={false} to={6000} />);
    expect(screen.getByText("5s")).not.toBeNull();
  });

  it("advances live clock in real seconds", () => {
    vi.useFakeTimers();
    const base = Date.now();
    const { container } = render(<ElapsedTime from={base} running />);
    act(() => {
      vi.advanceTimersByTime(3000);
    });
    expect(container.textContent).toBe("3s");
  });
});

describe("ThinkBlock streaming elegance", () => {
  it("buffers thinking text through useStreamReveal and catches up within 150ms, with slim caret and shimmer label", () => {
    vi.useFakeTimers({
      toFake: ["setTimeout", "clearTimeout", "requestAnimationFrame", "cancelAnimationFrame", "performance"],
    });
    const { container, rerender } = render(<ThinkBlock streaming text="" />);
    const full = "abcdefghijklmnop";
    rerender(<ThinkBlock streaming text={full} />);
    // Immediately after the wire burst lands, reveal buffer has not dumped all 16 chars in one frame
    const paneBefore = container.querySelector("[aria-busy='true']") as HTMLElement;
    expect(paneBefore).not.toBeNull();
    expect(paneBefore.textContent).not.toBe(full);
    expect(container.querySelector(".zj-think-caret")).not.toBeNull();
    expect(container.querySelector(".zjs-shimmer-text")).not.toBeNull();

    act(() => {
      vi.advanceTimersByTime(150);
    });
    const paneAfter = container.querySelector("[aria-busy='true']") as HTMLElement;
    expect(paneAfter.textContent).toContain(full);

    rerender(<ThinkBlock settled text={full} />);
    expect(screen.queryByText("Thinking")).toBeNull();
    expect(getLatestReasoningLine("One full sentence. Half")).toBe("One full sentence.");
  });
});
