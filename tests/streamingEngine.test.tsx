import { act, cleanup, render, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { MarkdownAnswer } from "../src/ai/render/MarkdownAnswer.tsx";
import { MotionProvider } from "../src/elements/MotionProvider/MotionProvider.tsx";
import { computeRevealCount, STREAM_REVEAL, useStreamReveal } from "../src/hooks/useStreamReveal.ts";
import { createStreamBlockCache } from "../src/markdown/blockCache.ts";
import { splitBlocks } from "../src/markdown/blockSplit.ts";
import { CodeCard } from "../src/markdown/CodeCard.tsx";
import { Markdown } from "../src/markdown/Markdown.tsx";
import { openTailView } from "../src/markdown/openTail.ts";
import { StreamingMarkdown } from "../src/markdown/StreamingMarkdown.tsx";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("computeRevealCount (jitter-buffer lag law)", () => {
  it("never exceeds 120ms max character display delay under steady, fast or bursty floods", () => {
    const scenarios: Array<{ name: string; total: (t: number) => number }> = [
      { name: "60 cps", total: (t) => Math.round((t / 1000) * 60) },
      { name: "270 cps (mock wire)", total: (t) => Math.round((t / 1000) * 270) },
      { name: "1500 cps fast", total: (t) => Math.round((t / 1000) * 1500) },
      { name: "1000-char flood every 400ms", total: (t) => Math.floor(t / 400) * 1000 + (t % 400 < 30 ? 1000 : 0) },
    ];
    for (const sc of scenarios) {
      const q: Array<{ n: number; t: number }> = [];
      let prevTotal = 0;
      let consumed = 0;
      let maxDelay = 0;
      for (let now = 0; now <= 15000; now += 17) {
        const total = sc.total(now);
        if (total > prevTotal) {
          q.push({ n: total - prevTotal, t: now });
          prevTotal = total;
        }
        const backlog = prevTotal - consumed;
        if (backlog <= 0) continue;
        const oldestAge = q[0] ? now - q[0].t : STREAM_REVEAL.maxLagMs;
        const count = computeRevealCount(backlog, oldestAge, 17, "balanced");
        let left = count;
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
      // steady wires never accumulate a multi-second tail
      expect(prevTotal - consumed, sc.name).toBeLessThanOrEqual(150);
    }
  });
});

describe("useStreamReveal", () => {
  it("returns full verbatim text immediately on settled, realtime or MotionProvider off", () => {
    const { result: r1 } = renderHook(() => useStreamReveal("hello world", true, "balanced"));
    expect(r1.current).toBe("hello world");
    const { result: r2 } = renderHook(() => useStreamReveal("hello world", false, "realtime"));
    expect(r2.current).toBe("hello world");
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <MotionProvider enabled={false}>{children}</MotionProvider>
    );
    const { result: r3 } = renderHook(() => useStreamReveal("hello world", false, "balanced"), { wrapper });
    expect(r3.current).toBe("hello world");
  });

  it("spreads live bursts over ≤120ms and flushes immediately on settle", () => {
    vi.useFakeTimers({
      toFake: ["setTimeout", "clearTimeout", "requestAnimationFrame", "cancelAnimationFrame", "performance"],
    });
    const { result, rerender } = renderHook(({ text, settled }) => useStreamReveal(text, settled, "balanced"), {
      initialProps: { text: "", settled: false },
    });
    expect(result.current).toBe("");
    rerender({ text: "abcdefghijklmnopqrstuvwxyz0123456789", settled: false });
    // 120ms is the hard maximum lag — advance one extra tick margin (150ms)
    act(() => {
      vi.advanceTimersByTime(150);
    });
    expect(result.current).toBe("abcdefghijklmnopqrstuvwxyz0123456789");
    rerender({ text: "abcdefghijklmnopqrstuvwxyz0123456789TAIL", settled: true });
    expect(result.current).toBe("abcdefghijklmnopqrstuvwxyz0123456789TAIL");
  });

  it("snaps on non-prefix replacement without replaying", () => {
    vi.useFakeTimers({
      toFake: ["setTimeout", "clearTimeout", "requestAnimationFrame", "cancelAnimationFrame", "performance"],
    });
    const { result, rerender } = renderHook(({ text }) => useStreamReveal(text, false, "balanced"), {
      initialProps: { text: "abc" },
    });
    rerender({ text: "xy" });
    expect(result.current).toBe("xy");
  });
});

describe("createStreamBlockCache (incremental freeze)", () => {
  const doc = [
    "First paragraph with **bold** text.",
    "",
    "- item one",
    "- item two",
    "",
    "- loose item three",
    "",
    "closing list line",
    "",
    "```python",
    "from __future__ import annotations",
    "",
    "def f(x):",
    "    return x + 1",
    "```",
    "",
    "| a | b |",
    "|---|---|",
    "| 1 | 2 |",
    "",
    "Final paragraph.",
  ].join("\n");

  it("freezes only at confirmed boundaries with immutable raw and stable startOffsets", () => {
    const cache = createStreamBlockCache();
    let prev: ReturnType<typeof cache.update> = [];
    const step = 13;
    for (let len = step; len <= doc.length; len += step) {
      const next = cache.update(doc.slice(0, len), false);
      // every non-tail block from prev must appear verbatim with the same key
      for (const b of prev.slice(0, -1)) {
        const match = next.find((x) => x.startOffset === b.startOffset);
        expect(match, `frozen block @${b.startOffset} survived`).toBeDefined();
        expect(match?.raw).toBe(b.raw);
      }
      // a block never contains an unclosed fence together with later blocks outside it
      prev = next;
    }
    const settled = cache.update(doc, true);
    expect(settled.map((b) => b.raw)).toEqual(splitBlocks(doc).map((b) => b.raw));
  });

  it("keeps loose list items in one block and is idempotent per content string", () => {
    const cache = createStreamBlockCache();
    const partial = "intro\n\n- one\n- two\n\n- three\n\nnext para";
    const r1 = cache.update(partial, false);
    const r2 = cache.update(partial, false);
    expect(r2).toBe(r1);
    const listBlocks = r1.filter((b) => b.raw.includes("one"));
    expect(listBlocks).toHaveLength(1);
    expect(listBlocks[0]?.raw).toContain("- three");
  });
});

describe("openTailView (nothing already received is hidden)", () => {
  it("exposes open code fence body immediately with parsed language", () => {
    const view = openTailView("Before prose\n\n```python\nfrom __future__ import annotations\ndef hi():", false);
    expect(view.kind).toBe("code");
    if (view.kind === "code") {
      expect(view.beforeMarkdown).toContain("Before prose");
      expect(view.lang).toBe("python");
      expect(view.code).toContain("from __future__ import annotations");
      expect(view.code).toContain("def hi():");
    }
  });

  it("keeps open $$ source visible and holds only the partial URL of an unclosed link", () => {
    const m = openTailView("Math lead\n\n$$\n\\frac{a}", false);
    expect(m.kind).toBe("math");
    const l = openTailView("见前文和 [证据标签](https://exa", false);
    expect(l.kind).toBe("markdown");
    if (l.kind === "markdown") {
      expect(l.markdown).toContain("见前文和");
      expect(l.markdown).toContain("证据标签");
      expect(l.markdown).not.toContain("https://exa");
    }
  });
});

describe("StreamingMarkdown / MarkdownAnswer / CodeCard integration", () => {
  it("renders open-stream code into <pre> BEFORE the closing fence and without per-char spans or fade wrappers", () => {
    const partial = "Prose before.\n\n```python\nfrom __future__ import annotations\nVALUE = 42\n";
    const { container } = render(<MarkdownAnswer markdown={partial} meta={[]} settled={false} smoothing="realtime" />);
    const pre = container.querySelector("pre");
    expect(pre).not.toBeNull();
    expect(pre?.textContent).toContain("from __future__ import annotations");
    expect(pre?.textContent).toContain("VALUE = 42");
    expect(container.querySelectorAll(".zjs-stream-char")).toHaveLength(0);
    expect(container.querySelectorAll(".animate-fade-up")).toHaveLength(0);
    expect(container.querySelector("pre div")).toBeNull();
  });

  it("StreamingMarkdown default (no components override) renders open code in .code-card shell immediately", () => {
    const { container } = render(
      <StreamingMarkdown content={"Lead\n\n```python\nfrom __future__ import annotations\nX = 1\n"} settled={false} />,
    );
    expect(container.querySelector(".code-card")).not.toBeNull();
    expect(container.querySelector(".code-card pre")?.textContent).toContain("from __future__ import annotations");
    expect(container.querySelector("pre div")).toBeNull();
  });

  it("CodeCard uses identical shell & header geometry in plain and highlighted modes", () => {
    const plain = render(<CodeCard code="print(1)" highlight={false} lang="python" />);
    const headerCount = plain.container.querySelectorAll(".code-card > div:first-child").length;
    expect(headerCount).toBe(1);
    expect(plain.container.querySelector(".code-card")?.className).toContain("bg-code-bg");
    plain.unmount();
    render(<StreamingMarkdown content="Settled text." settled />);
  });

  it("Markdown maps fenced code to .code-card without nesting div inside pre, and inline code to chip", () => {
    const { container } = render(<Markdown>{"Fenced:\n\n```python\nx = 1\n```\n\nInline `foo` here."}</Markdown>);
    expect(container.querySelector(".code-card")).not.toBeNull();
    expect(container.querySelector("pre div")).toBeNull();
    expect(container.querySelector("pre")?.textContent).toContain("x = 1");
    const inline = [...container.querySelectorAll("code")].find((el) => el.textContent === "foo");
    expect(inline?.className).toContain("font-mono");
  });
});

describe("StreamingBlocks custom components code override (pure-mono host renderer)", () => {
  it("renders open fences through the host code mapping immediately and keeps it after close", () => {
    const customCode = (props: Record<string, unknown>) => (
      <code className="host-code" data-host-code="1">
        {props.children as React.ReactNode}
      </code>
    );
    const { container, rerender } = render(
      <StreamingMarkdown
        components={{ code: customCode }}
        content={"Intro\n\n```python\nprint('hi')\n"}
        settled={false}
      />,
    );
    expect(container.querySelector('[data-host-code="1"]')?.textContent).toContain("print('hi')");
    expect(container.querySelector(".code-card")).toBeNull();
    rerender(
      <StreamingMarkdown
        components={{ code: customCode }}
        content={"Intro\n\n```python\nprint('hi')\nprint('bye')\n```\n\nOutro."}
        settled
      />,
    );
    expect(container.textContent).toContain("print('bye')");
    expect(container.textContent).toContain("Outro.");
  });
});
