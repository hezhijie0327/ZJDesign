// The streamdown block-split contract: the streaming renderer's block
// freeze + fade doctrine rests on splitBlocks returning STABLE startOffsets
// for the settled prefix and treating the unclosed tail as one block, and
// on holdBackTail hiding the tail's open syntax per block (the tail-only
// hold the MarkdownAnswer applies).

import { describe, expect, it } from "vitest";

import { splitBlocks } from "../src/markdown/blockSplit.ts";
import { holdBackTail } from "../src/markdown/plugins.ts";

describe("splitBlocks (the streamdown block lexer)", () => {
  it("splits a settled document into its top-level blocks with offsets", () => {
    const blocks = splitBlocks("First paragraph.\n\n## A heading\n\nBody text here.");
    expect(blocks.map((b) => b.raw)).toEqual(["First paragraph.", "## A heading", "Body text here."]);
    expect(blocks[0]?.startOffset).toBe(0);
    expect(blocks[1]?.raw.startsWith("##")).toBe(true);
  });

  it("keeps startOffsets STABLE as the stream grows (the memo/freeze key)", () => {
    const early = splitBlocks("First paragraph.\n\nSecond par");
    const grown = splitBlocks("First paragraph.\n\nSecond paragraph now complete.");
    expect(early[0]?.startOffset).toBe(grown[0]?.startOffset);
    expect(early[0]?.raw).toBe(grown[0]?.raw);
    expect(early[1]?.raw).toBe("Second par");
    expect(grown[1]?.raw).toBe("Second paragraph now complete.");
  });

  it("never splits INSIDE a fence — an unclosed fence is one tail block", () => {
    const blocks = splitBlocks("Intro line.\n\n```python\ndef f():\n    return 1");
    expect(blocks).toHaveLength(2);
    expect(blocks[1]?.raw.startsWith("```python")).toBe(true);
  });

  it("a closed fence followed by prose splits at the fence boundary", () => {
    const blocks = splitBlocks("```js\nx()\n```\n\nAfter the fence.");
    expect(blocks[0]?.raw.startsWith("```js")).toBe(true);
    expect(blocks[1]?.raw).toBe("After the fence.");
  });

  it("an unclosed math block stays one block", () => {
    const blocks = splitBlocks("Before.\n\n$$\nE = mc");
    expect(blocks).toHaveLength(2);
    expect(blocks[1]?.raw.startsWith("$$")).toBe(true);
  });

  it("returns [] for empty/whitespace content", () => {
    expect(splitBlocks("")).toEqual([]);
    expect(splitBlocks("  \n  ")).toEqual([]);
  });
});

describe("per-block tail hold (the MarkdownAnswer lane)", () => {
  const tailHold = (doc: string) => {
    const blocks = splitBlocks(doc);
    const last = blocks[blocks.length - 1];
    return last ? holdBackTail(last.raw, false) : "";
  };

  it("hides an unterminated fence inside the tail block", () => {
    expect(tailHold("Done.\n\n```js\npartial")).not.toContain("partial");
  });

  it("hides a trailing unterminated link inside the tail block", () => {
    expect(tailHold("Done.\n\nSee [the source](https://ex")).not.toContain("https://ex");
  });

  it("shows settled tail blocks verbatim", () => {
    const blocks = splitBlocks("Done.\n\n```js\npartial");
    const last = blocks[blocks.length - 1];
    expect(last && holdBackTail(last.raw, true)).toContain("partial");
  });

  it("leaves a clean tail untouched", () => {
    expect(tailHold("One.\n\nTwo.")).toBe("Two.");
  });
});
