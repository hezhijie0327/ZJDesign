// Markdown vocabulary smoke test against the family demo fixture
// (tests/fixtures/markdown-demo.md — migrated from ZJBlog content/demos:
// the full grammar live-sample every renderer must survive).

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

import { holdBackTail, normalizeEmphasis, SHARED_REMARK } from "../src/markdown/plugins.ts";

const HERE = dirname(fileURLToPath(import.meta.url));
const FIXTURE = readFileSync(join(HERE, "fixtures/markdown-demo.md"), "utf8");

describe("family markdown vocabulary (markdown-demo fixture)", () => {
  it("fixture covers the taught grammar", () => {
    expect(FIXTURE).toContain("## ");
    expect(FIXTURE).toContain("**");
    expect(FIXTURE).toContain("==");
    expect(FIXTURE).toContain("```");
    expect(FIXTURE).toContain("| --- |");
    expect(FIXTURE).toContain("$$");
  });

  it("SHARED_REMARK chain is registered (plugins resolve)", () => {
    expect(SHARED_REMARK.length).toBeGreaterThanOrEqual(7);
  });

  it("holdBackTail always returns a string on the fixture prefix stream", () => {
    // simulate the stream: every prefix must parse-safely hold its tail
    for (let i = 1; i <= FIXTURE.length; i += 97) {
      const partial = holdBackTail(FIXTURE.slice(0, i), false);
      expect(typeof partial).toBe("string");
      expect(partial.length).toBeLessThanOrEqual(i);
    }
    // settled: full text flushes
    expect(holdBackTail(FIXTURE, true)).toBe(FIXTURE);
  });

  it("normalizeEmphasis trims CJK spacing inside bold spans", () => {
    expect(normalizeEmphasis("**加粗 **尾随**")).toBe("**加粗**尾随**");
  });
});
