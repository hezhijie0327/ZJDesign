// Markdown pipeline structural test: the shared remark chain compiles the
// family fixture (tests/fixtures/markdown-demo.md — migrated from ZJBlog
// content/demos) into the expected hast shapes. Visual correctness is the
// playground + Lighthouse gate's job; this proves the chain itself parses
// the taught grammar into the right nodes.

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import remarkParse from "remark-parse";
import { unified } from "unified";
import { describe, expect, it } from "vitest";

import { holdBackTail, normalizeEmphasis, SHARED_REMARK } from "../src/markdown/plugins.ts";

const HERE = dirname(fileURLToPath(import.meta.url));
const FIXTURE = readFileSync(join(HERE, "fixtures/markdown-demo.md"), "utf8");

const processor = unified().use(remarkParse).use(SHARED_REMARK);

async function compile(markdown: string) {
  return processor.run(processor.parse(markdown));
}

describe("family markdown pipeline (markdown-demo fixture)", () => {
  it("compiles the full fixture without errors", async () => {
    const tree = await compile(FIXTURE);
    expect(tree.type).toBe("root");
  });

  it("produces mark nodes from ==highlight==", async () => {
    const tree = await compile("==高亮== 一段");
    const text = JSON.stringify(tree);
    expect(text).toContain('"mark"');
  });

  it("produces callout divs from [!tip] blockquotes", async () => {
    const tree = await compile("> [!tip] 提示标题\n> 内容行");
    const text = JSON.stringify(tree);
    expect(text).toContain("callout-tip");
  });

  it("turns raw html blocks into code blocks (never executed)", async () => {
    const tree = await compile('<div onclick="evil()">raw</div>');
    const text = JSON.stringify(tree);
    expect(text).toContain('"code"');
    expect(text).not.toContain('onclick="evil()"');
  });

  it("holds back an unclosed fence mid-stream", () => {
    const held = holdBackTail("段落\n```js\nconsole.log(", false);
    expect(held).toBe("段落\n");
    const settled = holdBackTail("段落\n```js\nok\n```\n完", true);
    expect(settled).toContain("ok"); // settled flushes everything, fences included
  });

  it("normalizeEmphasis trims CJK spacing inside bold spans", () => {
    expect(normalizeEmphasis("**加粗 **尾随**")).toBe("**加粗**尾随**");
  });
});
