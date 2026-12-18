// The smooth streaming contract: the reveal pacing holds a bursty append
// behind a steady character pace while the stream is open and flushes on
// settle; the char-split bound never leaves a cut inside an inline
// construct when the text already closes it; the streamChars rehype pass
// wraps prose characters in fade spans but leaves code/math whole.

import { act, cleanup, render, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Markdown } from "../src/markdown/Markdown.tsx";
import { settleRevealBound, useSmoothText } from "../src/markdown/smoothText.ts";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("settleRevealBound (the inline-construct cut guard)", () => {
  it("leaves a plain prose cut untouched", () => {
    expect(settleRevealBound("hello world", 4)).toBe(4);
  });

  it("extends a cut inside a citation link to the closing paren", () => {
    const text = "SearXNG is free.[1](#ref-1) Next.";
    const cut = text.indexOf("#ref") + 2;
    const out = settleRevealBound(text, cut);
    expect(out).toBe(text.indexOf(")") + 1);
  });

  it("extends a cut inside a bold span to the closing **", () => {
    const text = "hello **bold** world";
    const out = settleRevealBound(text, 9);
    expect(out).toBe(14);
    expect(text.slice(0, out).endsWith("**")).toBe(true);
  });

  it("extends a cut inside inline code to the closing backtick", () => {
    const text = "run `npm test` now";
    const out = settleRevealBound(text, 8);
    expect(out).toBe(text.indexOf("`", 8) + 1);
  });

  it("does not move past an unmatched opener", () => {
    expect(settleRevealBound("hello **unclosed", 9)).toBe(9);
    expect(settleRevealBound("a [link](open", 12)).toBe(12);
  });
});

describe("useSmoothText (the reveal pacing)", () => {
  it("returns the text verbatim when settled", () => {
    const { result } = renderHook(() => useSmoothText("hello world", true));
    expect(result.current).toBe("hello world");
  });

  it("realtime passes the wire chunks straight through", () => {
    const { result, rerender } = renderHook(({ text }) => useSmoothText(text, false, "realtime"), {
      initialProps: { text: "a" },
    });
    rerender({ text: "ab" });
    expect(result.current).toBe("ab");
  });

  it("paces an appended stream and flushes the rest on settle", () => {
    vi.useFakeTimers();
    const answer = "hello world, this is a streamed answer.";
    const { result, rerender } = renderHook(({ text, settled }) => useSmoothText(text, settled), {
      initialProps: { text: "", settled: false },
    });
    rerender({ text: answer, settled: false });
    // the append is held behind the pace — not the whole backlog at once
    expect(result.current.length).toBeLessThan(answer.length);
    act(() => {
      vi.advanceTimersByTime(48 * 6);
    });
    expect(result.current.length).toBeGreaterThan(0);
    rerender({ text: `${answer} done`, settled: true });
    expect(result.current).toBe(`${answer} done`);
  });

  it("snaps a wholesale replacement (a new answer) to the full text", () => {
    const { result, rerender } = renderHook(({ text, settled }) => useSmoothText(text, settled), {
      initialProps: { text: "first answer body", settled: false },
    });
    rerender({ text: "second answer body", settled: false });
    expect(result.current).toBe("second answer body");
  });
});

describe("rehypeStreamChars (the per-character fade)", () => {
  it("wraps streaming prose characters in zjs-stream-char spans", () => {
    const { container } = render(<Markdown streamChars>{"hi **bold**"}</Markdown>);
    const spans = [...container.querySelectorAll(".zjs-stream-char")];
    expect(spans.map((s) => s.textContent).join("")).toBe("hi bold");
    expect(container.querySelector("strong .zjs-stream-char")).toBeTruthy();
  });

  it("leaves code whole (no char spans inside it)", () => {
    const { container } = render(<Markdown streamChars>{"run `npm test` now"}</Markdown>);
    expect(container.querySelector("code .zjs-stream-char")).toBeNull();
    expect(container.querySelector("code")?.textContent).toBe("npm test");
  });

  it("settled blocks without streamChars have no char spans", () => {
    const { container } = render(<Markdown>{"plain paragraph"}</Markdown>);
    expect(container.querySelector(".zjs-stream-char")).toBeNull();
  });
});
