import { cleanup, render, renderHook, waitFor } from "@testing-library/react";
import { createElement, type ReactNode } from "react";
import remarkParse from "remark-parse";
import { type PluggableList, unified } from "unified";
import { afterEach, describe, expect, it } from "vitest";

import { createStreamBlockCache } from "../src/markdown/blockCache.ts";
import type { MarkdownProps } from "../src/markdown/Markdown.tsx";
import { Markdown, useMathPlugins } from "../src/markdown/Markdown.tsx";
import { scanDoubleDollarMath } from "../src/markdown/mathScan.ts";
import { openTailView } from "../src/markdown/openTail.ts";
import {
  normalizeEmphasisOutsideCode,
  remarkBrSafe,
  remarkCjkAutolinkSafe,
  remarkGfm,
  SHARED_REMARK,
  sharedRemarkWithMath,
} from "../src/markdown/plugins.ts";

afterEach(() => {
  cleanup();
});

function renderMd(md: string, props: Partial<MarkdownProps> = {}) {
  const fullProps: MarkdownProps = { ...props, children: md };
  return render(createElement(Markdown, fullProps));
}

const forwardingA = (props: Record<string, unknown>) =>
  createElement("a", { href: typeof props.href === "string" ? props.href : undefined }, props.children as ReactNode);

interface TreeNode {
  type: string;
  value?: string;
  url?: string;
  position?: unknown;
  children?: TreeNode[];
}

function collect(root: TreeNode, type: string): TreeNode[] {
  const out: TreeNode[] = [];
  const walk = (node: TreeNode) => {
    if (node.type === type) out.push(node);
    if (Array.isArray(node.children)) {
      for (const child of node.children) walk(child);
    }
  };
  walk(root);
  return out;
}

async function runRemark(markdown: string, plugins: PluggableList): Promise<TreeNode> {
  const p = unified().use(remarkParse).use(plugins);
  const tree = await p.run(p.parse(markdown));
  return tree as unknown as TreeNode;
}

describe("scanDoubleDollarMath", () => {
  it("only toggles on unescaped double dollars, never single $", () => {
    expect(scanDoubleDollarMath("price $5 and $x$").inMath).toBe(false);
    const closed = scanDoubleDollarMath("before $$x$$ after");
    expect(closed.inMath).toBe(false);
    expect(closed.lastOpenIndex).toBe(-1);

    const raw = "lead text and then $$\nE = mc";
    const open = scanDoubleDollarMath(raw);
    expect(open.inMath).toBe(true);
    expect(open.lastOpenIndex).toBe(raw.indexOf("$$"));
    expect(raw.slice(open.lastOpenIndex)).toBe("$$\nE = mc");
  });

  it("ignores escaped \\$$ and \\$ tokens", () => {
    expect(scanDoubleDollarMath("\\$$ escaped").inMath).toBe(false);
    expect(scanDoubleDollarMath("$$a \\$$ b$$").inMath).toBe(false);
    const raw = "\\$$ not opener, real $$here";
    const res = scanDoubleDollarMath(raw);
    expect(res.inMath).toBe(true);
    expect(res.lastOpenIndex).toBe(raw.lastIndexOf("$$"));
  });

  it("skips inline code spans including multi-backtick runs", () => {
    const raw1 = "use `$$` literally, math at $$x";
    const r1 = scanDoubleDollarMath(raw1);
    expect(r1.inMath).toBe(true);
    expect(r1.lastOpenIndex).toBe(raw1.lastIndexOf("$$"));

    const raw2 = "span `` `$$` `` more $$y";
    const r2 = scanDoubleDollarMath(raw2);
    expect(r2.inMath).toBe(true);
    expect(r2.lastOpenIndex).toBe(raw2.lastIndexOf("$$"));

    expect(scanDoubleDollarMath("`$$`").inMath).toBe(false);
    expect(scanDoubleDollarMath("``$$``").inMath).toBe(false);
  });

  it("bounds an unclosed inline backtick run to the current line", () => {
    const raw = "`unclosed $$ inside code\nreal $$math";
    const r = scanDoubleDollarMath(raw);
    expect(r.inMath).toBe(true);
    expect(r.lastOpenIndex).toBe(raw.lastIndexOf("$$"));
  });

  it("skips fenced code blocks outside math and respects initialInMath", () => {
    const raw = "```js\nconst s = '$$';\n```\n\n$$open";
    const r = scanDoubleDollarMath(raw);
    expect(r.inMath).toBe(true);
    expect(r.lastOpenIndex).toBe(raw.lastIndexOf("$$"));

    expect(scanDoubleDollarMath("```\n$$\n```").inMath).toBe(false);
    expect(scanDoubleDollarMath("~~~\n$$\n~~~").inMath).toBe(false);
    expect(scanDoubleDollarMath("```\n$$\nunclosed fence").inMath).toBe(false);

    expect(scanDoubleDollarMath("E = mc", true).inMath).toBe(true);
    expect(scanDoubleDollarMath("E = mc $$", true).inMath).toBe(false);
    const two = scanDoubleDollarMath("$$a$$", true);
    expect(two.inMath).toBe(true);
    expect(two.lastOpenIndex).toBe(3);
  });
});

describe("openTailView with mathScan", () => {
  it("detects open math despite `$$` inside inline code or closed fences before it", () => {
    const v1 = openTailView("Cost `$$` token\n\n$$\n\\frac{a}", false);
    expect(v1.kind).toBe("math");
    if (v1.kind === "math") {
      expect(v1.source).toBe("$$\n\\frac{a}");
      expect(v1.beforeMarkdown).toContain("`$$`");
    }

    const fenceDoc = "```js\nconst x = '$$';\n```\n\n$$\nE=mc";
    const v2 = openTailView(fenceDoc, false);
    expect(v2.kind).toBe("math");
    if (v2.kind === "math") {
      expect(v2.source).toBe("$$\nE=mc");
      expect(v2.beforeMarkdown).toContain("const x = '$$';");
    }
  });

  it("does not mistake code-only or escaped `$$` for an open math tail", () => {
    expect(openTailView("only `$$` and \\$$ here", false).kind).toBe("markdown");
    expect(openTailView("$$x$$", false).kind).toBe("markdown");
  });
});

describe("createStreamBlockCache with mathScan", () => {
  it("does not trap following paragraphs in math after `$$` inside inline code or \\$$", () => {
    const cache = createStreamBlockCache();
    const doc = "Inline `$$` code\n\nSecond paragraph\n\nEscaped \\$$ line\n\nFourth paragraph\n";
    const blocks = cache.update(doc, false);
    expect(blocks.length).toBe(4);
    expect(blocks[0]?.raw).toBe("Inline `$$` code");
    expect(blocks[1]?.raw).toBe("Second paragraph");
    expect(blocks[2]?.raw).toBe("Escaped \\$$ line");
    expect(blocks[3]?.raw).toBe("Fourth paragraph\n");
  });

  it("keeps blank lines inside a multi-line $$ block in one block and reconciles on settle", () => {
    const cache = createStreamBlockCache();
    const doc = "Before.\n\n$$\n\nE = mc^2\n$$\n\nAfter.\n";
    const streaming = cache.update(doc, false);
    const mathBlock = streaming.find((b) => b.raw.startsWith("$$"));
    expect(mathBlock).toBeDefined();
    expect(mathBlock?.raw).toContain("E = mc^2");
    expect(mathBlock?.raw).not.toContain("After.");
    expect(streaming.map((b) => b.raw)).toEqual(["Before.", "$$\n\nE = mc^2\n$$", "After.\n"]);

    const settled = cache.update(doc, true);
    expect(settled.length).toBe(streaming.length);
    expect(settled.map((b) => b.raw.trim())).toEqual(["Before.", "$$\n\nE = mc^2\n$$", "After."]);
    cache.reset();
    expect(cache.update("Fresh.\n\nNext.", false).map((b) => b.raw)).toEqual(["Fresh.", "Next."]);
  });
});

describe("typography-safe remark plugins", () => {
  it("disables single-tilde strikethrough while keeping ~~del~~ and CJK strikethrough", async () => {
    const { container } = renderMd("Range 1~5 and ~约~ stay plain; ~~gone~~ and ~~注意：~~后删除");
    expect(container.querySelectorAll("del").length).toBe(2);
    const dels = [...container.querySelectorAll("del")].map((d) => d.textContent);
    expect(dels).toEqual(["gone", "注意："]);
    expect(container.textContent).toContain("1~5");
    expect(container.textContent).toContain("~约~");

    const withMathChain = await runRemark("1~5 and ~~gone~~", sharedRemarkWithMath([]));
    expect(collect(withMathChain, "delete").length).toBe(1);
  });

  it("remarkBrSafe turns <br> into line breaks in escape and allow modes but never inside code", () => {
    const { container: c1 } = renderMd("one<br>two<br/>three<br />four\n\n`<br>` `a<br>b`\n\n```html\n<br>\n```");
    expect(c1.querySelectorAll("br").length).toBe(3);
    expect(c1.querySelector("p")?.textContent).not.toContain("<br>");
    expect(c1.querySelectorAll("code br, pre br").length).toBe(0);
    const inlineCodes = [...c1.querySelectorAll("code")].map((c) => c.textContent);
    expect(inlineCodes).toContain("<br>");
    expect(inlineCodes).toContain("a<br>b");
    expect(c1.querySelector("pre")?.textContent).toContain("<br>");

    const { container: c2 } = renderMd("a<br>b", { htmlMode: "allow" });
    expect(c2.querySelectorAll("br").length).toBe(1);

    // non-whitelisted raw html still follows escape doctrine in default mode
    const { container: c3 } = renderMd("x <span>hi</span> y");
    expect(c3.querySelector("span")).toBeNull();
    expect(c3.textContent).toContain("<span>hi</span>");
  });

  it("remarkBrSafe splits synthetic text nodes without emitting empty strings", () => {
    const synthetic: TreeNode = {
      type: "root",
      children: [
        {
          type: "paragraph",
          children: [
            { type: "text", value: "<br>head<br><br>tail" },
            { type: "inlineCode", value: "<br>" },
          ],
        },
      ],
    };
    const transformer = remarkBrSafe() as (t: unknown) => void;
    transformer(synthetic);
    const para = synthetic.children?.[0];
    expect(para?.children?.map((n) => (n.type === "break" ? "break" : `${n.type}:${n.value}`))).toEqual([
      "break",
      "text:head",
      "break",
      "break",
      "text:tail",
      "inlineCode:<br>",
    ]);
  });

  it("normalizeEmphasisOutsideCode normalizes pre-parse outside code and renders real <strong>", async () => {
    const raw = "a **foo ** b\n\n`**c **` \n\n```\n**d **\n```";
    const normalized = normalizeEmphasisOutsideCode(raw);
    expect(normalized).toContain("a **foo** b");
    expect(normalized).toContain("`**c **`");
    expect(normalized).toContain("**d **");

    const codeMd = "```\nconst s = '**a **';\n```\n\nInline `**b **` code.";
    const { container: codeContainer } = renderMd(codeMd);
    expect(codeContainer.querySelector("pre")?.textContent).toContain("'**a **'");
    const inlineTexts = [...codeContainer.querySelectorAll("code")].map((c) => c.textContent);
    expect(inlineTexts).toContain("**b **");

    const { container: on } = renderMd("x **a ** y");
    expect(on.querySelector("strong")?.textContent).toBe("a");
    const { container: off } = renderMd("x **a ** y", { normalize: false });
    expect(off.querySelector("strong")).toBeNull();
  });

  it("remarkCjkAutolinkSafe trims CJK punctuation off bare URLs, keeps CJK slugs, splits chained URLs", async () => {
    const md =
      "维基 https://zh.wikipedia.org/wiki/中文标题 完。见 https://a.com。尾注 https://a.com。https://b.com 或 https://example.com/x？为何";
    const tree = await runRemark(md, SHARED_REMARK);
    const links = collect(tree, "link");
    expect(links.map((l) => l.url)).toEqual([
      "https://zh.wikipedia.org/wiki/中文标题",
      "https://a.com",
      "https://a.com",
      "https://b.com",
      "https://example.com/x",
    ]);
    // split bare links drop their stale position
    for (const l of links.slice(1)) expect(l.position).toBeUndefined();

    const { container } = renderMd(md, { components: { a: forwardingA } });
    const anchors = [...container.querySelectorAll("a")];
    expect(decodeURIComponent(anchors[0]?.getAttribute("href") ?? "")).toBe("https://zh.wikipedia.org/wiki/中文标题");
    expect(anchors[0]?.textContent).toBe("https://zh.wikipedia.org/wiki/中文标题");
    expect(anchors[1]?.getAttribute("href")).toBe("https://a.com");
    expect(anchors[1]?.textContent).toBe("https://a.com");
    expect(container.textContent).toContain("https://a.com。尾注");
    expect(container.textContent).toContain("https://a.com。https://b.com");

    const { container: parens } = renderMd("（https://a.com）与 [https://a.com/不同](https://a.com/real)", {
      components: { a: forwardingA },
    });
    const pa = parens.querySelectorAll("a");
    expect(pa.length).toBe(2);
    expect(pa[0]?.getAttribute("href")).toBe("https://a.com");
    expect(parens.querySelector("p")?.textContent).toContain("（https://a.com）与");
    expect(pa[1]?.getAttribute("href")).toBe("https://a.com/real");

    const { container: www } = renderMd("www.example.com。见", { components: { a: forwardingA } });
    expect(www.querySelector("a")?.getAttribute("href")).toBe("http://www.example.com");
    expect(www.querySelector("p")?.textContent).toBe("www.example.com。见");
  });

  it("remarkCjkAutolinkSafe emits exact link/text sibling sequence with deleted positions", async () => {
    const tree = await runRemark("https://a.com。https://b.com", [remarkGfm, remarkCjkAutolinkSafe]);
    const para = tree.children?.[0];
    expect(para?.children?.map((n) => (n.type === "link" ? `link:${n.url}` : `text:${n.value}`))).toEqual([
      "link:https://a.com",
      "text:。",
      "link:https://b.com",
    ]);
    for (const child of para?.children ?? []) expect(child.position).toBeUndefined();
  });
});

describe("math preloading with unclosed $$", () => {
  it("loads KaTeX for an unclosed $$ token so math renders without needing two $$ first", async () => {
    const { result } = renderHook(() => useMathPlugins(true));
    await waitFor(() => expect(result.current).not.toBeNull());
    expect(result.current?.[0].length).toBeGreaterThan(0);

    // Single unclosed $$ opener (no closing $$ anywhere in the source)
    const { container } = renderMd("$$\nE = mc^2");
    await waitFor(() => expect(container.querySelector(".katex")).not.toBeNull(), { timeout: 4000 });

    const currency = renderMd("Prices $5 and $10");
    expect(currency.container.querySelector(".katex")).toBeNull();
  });
});
