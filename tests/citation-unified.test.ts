import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { citeToLinks as legacyCiteToLinks, renumberCitations as legacyRenumberCitations } from "../src/ai/citations.ts";
import { linkifyCitations as legacyChatLinkify } from "../src/chat/linkifyCitations.ts";
import {
  buildCitationMap,
  CITATION_RE,
  citedNumbers,
  citedOrder,
  citedSourceNumbers,
  citedSourceRows,
  citeToLinks,
  extractCitedNumbers,
  linkifyCitations,
  mapCitationTokens,
  RULE_ID_RE,
  renumberCitations,
  sourceByAnchor,
  sourceByNumber,
} from "../src/lib/citations.ts";

const CHAT_SOURCES = [
  { n: 1, title: "Source one" },
  { n: 2, title: "Source two" },
  { n: 3, title: "Source three" },
];

function anchorsFromHrefs(markdown: string, prefix = "#ref-"): number[] {
  const out: number[] = [];
  const re = /\]\(([^)]+)\)/g;
  for (const match of markdown.matchAll(re)) {
    const href = match[1] ?? "";
    if (href.startsWith(prefix)) {
      out.push(Number.parseInt(href.slice(prefix.length), 10));
    }
  }
  return out;
}

describe("unified citations: chat linkify parity", () => {
  it("matches legacy chat linkifyCitations 1:1 on all chat-supported cases", () => {
    const battery = [
      "Single [1] here",
      "Multiple [1, 2] and [1,2] and [3, 1, 3]",
      "Duplicates [2, 2, 1] and zero [0] and padded [01]",
      "```ts\nconst arr = [1, 2];\n```\nOutside [1]",
      "```\n~~~\n[1]\n~~~\n```\n[2]",
      "~~~~\n```\n[1]\n```\n[1]\n~~~~\n[2]",
      "````\n```\n[1]\n```\n[2]\n````\n[3]",
      "~~~\n```\n[1]\n```\n~~~\n[2]",
      "~~~python\nx = [1]\n~~~\n[3]",
      "````\n~~~\n```` still open [1]\n~~~~\n~~~\n````\n[2]",
      "Run `code [1]` now [2]",
      "Run `` `code` [1] `` now [2]",
      "Run ``[1]`` and ` [2] ` and ```[3]``` end [1]",
      "Unclosed `code [1]",
      "Escaped \\[1] and \\[1, 2] and \\[1]x [2]",
      "Double backslash \\\\[1] here",
      "![alt](img) and [1]",
      "![1](x.png) and [2]",
      "![alt](img.png) ![1](y.png) [3]",
      "[1](https://x) and [2]",
      '[1](https://x "title (x)") after [3]',
      "Link [label](https://example.com) with [1]",
      "[1]: https://x.com",
      '  [2]: https://example.com "Title"',
      "Ref def [1]: https://x/[9] tail",
      "Rules [META-04] and [RULE-CCM-02] and [ABC] with [1]",
      "CRLF [1]\r\nnext [2]",
      "Unclosed fence\n```\n[1]\n~~~\n[2]",
      "```info`tick\n[1]\n```\n[2]",
      "[[1]] and plain [1]",
    ];

    for (const input of battery) {
      const expected = legacyChatLinkify(input, CHAT_SOURCES);
      expect(linkifyCitations(input), `input: ${JSON.stringify(input)}`).toBe(expected);
      expect(linkifyCitations(input, CHAT_SOURCES), `array arg input: ${JSON.stringify(input)}`).toBe(expected);
    }
  });

  it("pins explicit chat outputs for representative cases", () => {
    expect(linkifyCitations("见 [1, 2]。")).toBe("见 [1](#cite-1)[2](#cite-2)。");
    expect(linkifyCitations("[3, 1, 3]")).toBe("[3](#cite-3)[1](#cite-1)");
    expect(linkifyCitations("Run `` `code` [1] `` now [2]")).toBe("Run `` `code` [1] `` now [2](#cite-2)");
    expect(linkifyCitations("![1](a.png) [2]")).toBe("![1](a.png) [2](#cite-2)");
    expect(linkifyCitations("```\n~~~\n[1]\n```\n[2]")).toBe("```\n~~~\n[1]\n```\n[2](#cite-2)");
  });

  it("gates on non-empty citations array like chat when passed as 2nd arg", () => {
    expect(linkifyCitations("Keep [1] untouched", [])).toBe("Keep [1] untouched");
    expect(linkifyCitations("Link [1] here", CHAT_SOURCES)).toBe("Link [1](#cite-1) here");
    expect(linkifyCitations("[1]")).toBe("[1](#cite-1)");
    expect(linkifyCitations("")).toBe("");
  });

  it("defaults to chat grammar (no stars, no fullwidth comma) with opt-in overrides", () => {
    expect(linkifyCitations("[*] [1, *] [1\uFF0C2] [1, 2]")).toBe("[*] [1, *] [1\uFF0C2] [1](#cite-1)[2](#cite-2)");
    expect(linkifyCitations("[1\uFF0C2]", { includeFullwidthComma: true })).toBe("[1](#cite-1)[2](#cite-2)");
    expect(linkifyCitations("[1, *]", { includeStars: true })).toBe("[1](#cite-1)[*]");
  });

  it("also skips reference links, link labels and image alt text (stricter link protection)", () => {
    expect(linkifyCitations("[1][ref] and [2]")).toBe("[1][ref] and [2](#cite-2)");
    expect(linkifyCitations("Non-numeric label [foo][2] and [3]")).toBe("Non-numeric label [foo][2] and [3](#cite-3)");
    expect(linkifyCitations("[1][] and [2]")).toBe("[1][] and [2](#cite-2)");
    expect(linkifyCitations("[see [1]](https://x) and [2]")).toBe("[see [1]](https://x) and [2](#cite-2)");
    expect(linkifyCitations("![see [1]](x.png) and [2]")).toBe("![see [1]](x.png) and [2](#cite-2)");
    expect(linkifyCitations("Escaped \\![1] stays")).toBe("Escaped \\![1] stays");
  });

  it("closes fences properly on CRLF documents (CommonMark line endings)", () => {
    const crlfFence = "CRLF [1]\r\n```ts\r\n[3]\r\n```\r\nafter [1]";
    expect(linkifyCitations(crlfFence)).toBe("CRLF [1](#cite-1)\r\n```ts\r\n[3]\r\n```\r\nafter [1](#cite-1)");
    expect(citeToLinks(crlfFence)).toBe("CRLF [1](#ref-1)\r\n```ts\r\n[3]\r\n```\r\nafter [1](#ref-1)");
  });
});

describe("unified citations: AI citeToLinks grammar and options", () => {
  it("splits multi-number citations into adjacent #ref-n links (pinned labels and hrefs)", () => {
    expect(citeToLinks("claim [1,3] and [3, 1]")).toBe("claim [1](#ref-1)[3](#ref-3) and [3](#ref-3)[1](#ref-1)");
    expect(citeToLinks("claim [10,20]", new Map([[10, 2]]))).toBe("claim [10](#ref-2)[20](#ref-20)");
    expect(citeToLinks("claim [10,20]", { 10: 2 })).toBe("claim [10](#ref-2)[20](#ref-20)");
  });

  it("handles stars, mixed star groups and fullwidth commas per AI semantics", () => {
    expect(citeToLinks("claim [123,*] and [361,366,*] and [*]")).toBe(
      "claim [123](#ref-123)[*] and [361](#ref-361)[366](#ref-366)[*] and [*]",
    );
    expect(citeToLinks("mixed [*, 2] and [1, *, *]")).toBe("mixed [2](#ref-2)[*] and [1](#ref-1)[*][*]");
    expect(citeToLinks("fullwidth [1\uFF0C2] and [3\uFF0C *]")).toBe(
      "fullwidth [1](#ref-1)[2](#ref-2) and [3](#ref-3)[*]",
    );
    expect(citeToLinks("[1, *]", { 1: 4 })).toBe("[1](#ref-4)[*]");
  });

  it("matches legacy AI citeToLinks on all uncorrupted grammar cases", () => {
    const map = new Map([
      [10, 1],
      [3, 2],
      [123, 3],
    ]);
    const cases = [
      "plain text without cites",
      "claim [1] and [2, 3] and [3,2]",
      "claim [123,*] and [361,366,*] and [*] and [*, 5]",
      "fullwidth [1\uFF0C2\uFF0C *] and spaces [ 1 , 2 ]",
      "numbers [0] and [01] and unmapped [999]",
      "code `var a = [1];` outside [2] and `x [3]`",
      "```\n[10]\n```\nafter [3]",
      "Rule [META-04] and [RULE-CCM-02] and [ABC] and [meta-04] and [1-2]",
    ];
    for (const input of cases) {
      expect(citeToLinks(input, map)).toBe(legacyCiteToLinks(input, map));
    }
  });

  it("supports custom anchorPrefix and grammar toggles", () => {
    expect(citeToLinks("[1] [2\uFF0C3]", undefined, { anchorPrefix: "#cite-" })).toBe(
      "[1](#cite-1) [2](#cite-2)[3](#cite-3)",
    );
    expect(citeToLinks("[10]", new Map([[10, 2]]), { anchorPrefix: "#src-" })).toBe("[10](#src-2)");
    expect(citeToLinks("[1\uFF0C2] [1, *]", undefined, { includeFullwidthComma: false, includeStars: false })).toBe(
      "[1\uFF0C2] [1, *]",
    );
  });

  it("turns bare rule IDs into inline-code badges without touching code, escapes or links", () => {
    expect(citeToLinks("See [META-04] and [RULE-CCM-02] with [1].")).toBe(
      "See `[META-04]` and `[RULE-CCM-02]` with [1](#ref-1).",
    );
    expect(citeToLinks("[ABC] [meta-04] [1-2] [A-]")).toBe("[ABC] [meta-04] [1-2] [A-]");
    expect(citeToLinks("`[META-04]` and `` `[RULE-01]` [1] `` and [2]")).toBe(
      "`[META-04]` and `` `[RULE-01]` [1] `` and [2](#ref-2)",
    );
    expect(citeToLinks("[META-04](https://example.com/rule) and [1]")).toBe(
      "[META-04](https://example.com/rule) and [1](#ref-1)",
    );
    expect(citeToLinks("![META-04](badge.svg) \\[META-04] [META-04]")).toBe(
      "![META-04](badge.svg) \\[META-04] `[META-04]`",
    );
    expect(citeToLinks("```\n[META-04]\n```\n[META-04]")).toBe("```\n[META-04]\n```\n`[META-04]`");
    expect(citeToLinks("[META-04]", undefined, { ruleIdBadges: false })).toBe("[META-04]");
    expect(linkifyCitations("[META-04] and [1]")).toBe("[META-04] and [1](#cite-1)");
    expect(renumberCitations("[META-04] and [1]", new Map([[1, 2]]))).toBe("[META-04] and [2]");
  });
});

describe("unified citations: corruption regressions", () => {
  it("treats adjacent numeric citation brackets [13][32] as citations, not reference links", () => {
    expect(citeToLinks("see [13][32] and [1, 2]")).toBe("see [13](#ref-13)[32](#ref-32) and [1](#ref-1)[2](#ref-2)");
    expect(citeToLinks("see [13][32][7] tail")).toBe("see [13](#ref-13)[32](#ref-32)[7](#ref-7) tail");
    expect(citeToLinks("full [13\uFF0C14][7]")).toBe("full [13](#ref-13)[14](#ref-14)[7](#ref-7)");
    expect(linkifyCitations("see [13][32]")).toBe("see [13](#cite-13)[32](#cite-32)");
    // non-numeric reference links, collapsed links and code spans stay verbatim
    expect(citeToLinks("[1][ref] [foo][32] [1][] `[1][2]`")).toBe("[1][ref] [foo][32] [1][] `[1][2]`");
    // map & tail builders see every number in the run (nothing dropped from tail rows)
    expect(extractCitedNumbers("a [13][32] b")).toEqual([13, 32]);
    expect([...buildCitationMap(["x [13][32] y"]).entries()]).toEqual([
      [13, 1],
      [32, 2],
    ]);
  });

  it("never mangles markdown links, images or reference syntax into nested brackets", () => {
    expect(citeToLinks("[1](https://example.com)")).toBe("[1](https://example.com)");
    expect(citeToLinks("![1](a.png)")).toBe("![1](a.png)");
    expect(citeToLinks("[1][ref] and [1][]")).toBe("[1][ref] and [1][]");
    expect(citeToLinks("[label with [1]](https://x) and tail [2]")).toBe(
      "[label with [1]](https://x) and tail [2](#ref-2)",
    );
    expect(citeToLinks("[1]: https://example.com")).toBe("[1]: https://example.com");
    expect(
      renumberCitations(
        "[1](https://example.com) and [2]",
        new Map([
          [1, 5],
          [2, 6],
        ]),
      ),
    ).toBe("[1](https://example.com) and [6]");
    expect(extractCitedNumbers("[1](https://example.com) ![2](a.png) [3][r] [4]: https://x")).toEqual([]);
    expect(buildCitationMap(["[1](https://example.com)", "![2](a.png)", "[3][r]"]).size).toBe(0);
  });

  it("keeps double-backtick and triple-backtick spans with inner backticks and [n] verbatim", () => {
    const text = "A `` `code` [1] `` B ``code [2]`` C ```[3]``` D [4]";
    expect(citeToLinks(text)).toBe("A `` `code` [1] `` B ``code [2]`` C ```[3]``` D [4](#ref-4)");
    expect(extractCitedNumbers(text)).toEqual([4]);
    expect(buildCitationMap([text])).toEqual(new Map([[4, 1]]));
  });

  it("tracks fences by character and run length so mixed fences never leak into each other", () => {
    const backtickWithTilde = ["```md", "~~~", "[1]", "~~~", "```", "[2]"].join("\n");
    expect(citeToLinks(backtickWithTilde)).toBe(["```md", "~~~", "[1]", "~~~", "```", "[2](#ref-2)"].join("\n"));
    expect(extractCitedNumbers(backtickWithTilde)).toEqual([2]);

    const tildeWithBacktick = ["~~~md", "```ts", "[1]", "```", "~~~", "[2]"].join("\n");
    expect(citeToLinks(tildeWithBacktick)).toBe(["~~~md", "```ts", "[1]", "```", "~~~", "[2](#ref-2)"].join("\n"));

    const mixed = [
      "~~~md",
      "```",
      "[10]",
      "```",
      "~~~",
      "[11]",
      "````",
      "~~~",
      "[12]",
      "~~~",
      "```",
      "[13]",
      "````js still open [14]",
      "```",
      "````",
      "[1]",
    ].join("\n");
    expect(extractCitedNumbers(mixed)).toEqual([1, 11]);
    expect(citeToLinks(mixed)).toBe(mixed.replace("[11]", "[11](#ref-11)").replace("[1]", "[1](#ref-1)"));
  });

  it("respects backslash escapes and only treats unescaped brackets as citations", () => {
    expect(extractCitedNumbers("\\[1] \\[2, 3] \\[4\uFF0C5] \\\\[6]")).toEqual([6]);
    expect(citeToLinks("\\[1] \\\\[2]")).toBe("\\[1] \\\\[2](#ref-2)");
    expect(linkifyCitations("\\[1] \\\\[2]")).toBe("\\[1] \\\\[2](#cite-2)");
  });
});

describe("unified citations: mapCitationTokens core scanner", () => {
  it("passes exact token metadata and absolute offsets into the original text", () => {
    const text = "lead [1, 2] mid\r\n[10, *] tail [*]";
    const seen: Array<{ raw: string; nums: number[]; slice: string; stars: number; star: boolean; tokens: string[] }> =
      [];
    const out = mapCitationTokens(text, (token) => {
      seen.push({
        raw: token.raw,
        nums: token.nums,
        slice: text.slice(token.start, token.end),
        stars: token.stars,
        star: token.star,
        tokens: token.tokens,
      });
      return `<${token.nums.join("+")}>`;
    });
    expect(out).toBe("lead <1+2> mid\r\n<10> tail <>");
    expect(seen).toEqual([
      { raw: "[1, 2]", nums: [1, 2], slice: "[1, 2]", stars: 0, star: false, tokens: ["1", "2"] },
      { raw: "[10, *]", nums: [10], slice: "[10, *]", stars: 1, star: true, tokens: ["10", "*"] },
      { raw: "[*]", nums: [], slice: "[*]", stars: 1, star: true, tokens: ["*"] },
    ]);
  });

  it("is identity when transform returns token.raw and honors scan options", () => {
    const text = "A [1] B [2\uFF0C3] C [4, *] D [*]";
    expect(mapCitationTokens(text, (token) => token.raw)).toBe(text);
    expect(mapCitationTokens(text, (token) => `<${token.nums.length}>`, { includeStars: false }).trim()).toBe(
      "A <1> B <2> C [4, *] D [*]",
    );
    expect(
      mapCitationTokens(text, (token) => `<${token.nums.length}>`, {
        includeFullwidthComma: false,
        includeStars: false,
      }),
    ).toBe("A <1> B [2\uFF0C3] C [4, *] D [*]");
  });
});

describe("unified citations: renumberCitations", () => {
  it("matches legacy AI renumberCitations on uncorrupted inputs (plain, string linkAnchor, option)", () => {
    const map = new Map([
      [10, 1],
      [3, 2],
    ]);
    const cases = ["x [123,*]", "claim [10, 3] and [10] and [999]", "[*, 3] and [*]", "a [3\uFF0C10] b [10,3]"];
    for (const input of cases) {
      expect(renumberCitations(input, map)).toBe(legacyRenumberCitations(input, map));
      expect(renumberCitations(input, map, "sources")).toBe(legacyRenumberCitations(input, map, "sources"));
      expect(renumberCitations(input, map, { linkAnchor: "sources" })).toBe(
        legacyRenumberCitations(input, map, "sources"),
      );
    }
    expect(renumberCitations("x [123,*]", new Map([[123, 1]]))).toBe("x [1][*]");
    expect(renumberCitations("[1]", new Map([[1, 2]]), { linkAnchor: "#sources" })).toBe("[2](#sources)");
    expect(renumberCitations("x [10, 3, 10]", map, { anchorPrefix: "#ref-" })).toBe(
      "x [1](#ref-1)[2](#ref-2)[1](#ref-1)",
    );
    expect(renumberCitations("x [10, 999]", map, { anchorPrefix: "#ref-" })).toBe("x [1](#ref-1)[999]");
  });

  it("renumbers only outside code, links and fences", () => {
    const text = ["[10] `[3]`", "```", "[3]", "```", "~~~", "[10]", "~~~", "[10](u) [3]"].join("\n");
    const out = renumberCitations(
      text,
      new Map([
        [10, 1],
        [3, 2],
      ]),
    );
    expect(out).toBe(["[1] `[3]`", "```", "[3]", "```", "~~~", "[10]", "~~~", "[10](u) [2]"].join("\n"));
  });
});

describe("unified citations: extraction and map building", () => {
  it("counts only positive prose numbers, sorted and deduped", () => {
    expect(citedSourceNumbers("a [123,*] b [361,366,*] c [*]")).toEqual([123, 361, 366]);
    const text =
      "b [10, 2] a [2] code `[9]` fence\n```\n[8]\n```\nlink [7](u) img ![6](u) esc \\[5] zero [0] fw [3\uFF0C4]";
    expect(extractCitedNumbers(text)).toEqual([2, 3, 4, 10]);
    expect(citedNumbers(text)).toEqual([2, 3, 4, 10]);
    expect(citedSourceNumbers(text)).toEqual([2, 3, 4, 10]);
    expect(extractCitedNumbers("fw [3\uFF0C4]", { includeFullwidthComma: false })).toEqual([]);
  });

  it("builds first-citation order maps with phantom filtering and code safety", () => {
    const texts = ["First [30] and phantom [99] then [5].", "`[5]` [12] [30] [99]"];
    const known = new Set([5, 12, 30]);
    const map = buildCitationMap(texts, known);
    expect([...map.entries()]).toEqual([
      [30, 1],
      [5, 2],
      [12, 3],
    ]);
    expect(citedOrder(map)).toEqual([30, 5, 12]);
    expect(buildCitationMap(["```\n[30]\n~~~\n[5]\n```\n[30]"])).toEqual(new Map([[30, 1]]));
    expect(citedOrder({ 10: 2, 3: 1 })).toEqual([3, 10]);
  });
});

describe("unified citations: non-identity map round-trips and source lookup", () => {
  const sources = [
    { n: 10, title: "Source ten" },
    { n: 3, title: "Source three" },
    { n: 1, title: "Source one (decoy)" },
    { n: 2, title: "Source two (decoy)" },
  ];

  it("round-trips citeToLinks anchors through sourceByNumber on {10 -> 2, 3 -> 1} map", () => {
    const map = new Map([
      [10, 2],
      [3, 1],
    ]);
    const text = "First [10] then [3], again [10] and group [3, 10].";
    const linked = citeToLinks(text, map);
    expect(linked).toBe("First [10](#ref-2) then [3](#ref-1), again [10](#ref-2) and group [3](#ref-1)[10](#ref-2).");

    const citedRows = citedSourceRows(map, sources);
    const anchors = anchorsFromHrefs(linked);
    expect(anchors).toEqual([2, 1, 2, 1, 2]);

    const resolvedNs = anchors.map((anchor) => sourceByNumber(citedRows, anchor)?.n);
    expect(resolvedNs).toEqual([10, 3, 10, 3, 10]);
    const strictLocalNs = anchors.map((anchor) => sourceByAnchor(citedRows, anchor, { localAnchors: true })?.n);
    expect(strictLocalNs).toEqual([10, 3, 10, 3, 10]);

    // Duplicate citations dedupe consistently per local slot.
    expect(citedOrder(map)).toEqual([10, 3]);
    expect(citedRows.map((row) => [row.n, row.local])).toEqual([
      [10, 2],
      [3, 1],
    ]);

    // Renumbering is consistent with the resolved tail row's local slot.
    const renumbered = renumberCitations(text, map);
    expect(renumbered).toBe("First [2] then [1], again [2] and group [1][2].");
  });

  it("resolves by local slot first even when another row's global n collides with that anchor", () => {
    const map = new Map([
      [10, 1],
      [1, 2],
    ]);
    const rows = [
      { n: 1, tag: "global-one" },
      { n: 10, tag: "global-ten" },
    ];
    const citedRows = citedSourceRows(map, rows);
    expect(citeToLinks("[10] then [1]", map)).toBe("[10](#ref-1) then [1](#ref-2)");

    expect(sourceByNumber(citedRows, 1)?.tag).toBe("global-ten");
    expect(sourceByNumber(citedRows, 2)?.tag).toBe("global-one");
    // Explicit global mode switches back to row.n lookup on the very same rows.
    expect(sourceByNumber(citedRows, 1, { localAnchors: false })?.tag).toBe("global-one");
    expect(sourceByAnchor(citedRows, 10, { localAnchors: false })?.tag).toBe("global-ten");
    // Explicit local mode never falls back to row.n.
    expect(sourceByAnchor(citedRows, 10, { localAnchors: true })).toBeUndefined();
  });

  it("round-trips for ANY map produced by buildCitationMap (non-identity and identity) with shuffled sources", () => {
    const texts = ["Alpha [30] beta [5] code `[99]`.", "Gamma [12] and alpha [30], plus [5, 12] and unmapped [999]."];
    const knownNs = new Set([5, 12, 30]);
    const map = buildCitationMap(texts, knownNs);
    expect(map.get(30)).toBe(1);
    expect(map.get(5)).toBe(2);
    expect(map.get(12)).toBe(3);

    const shuffledSources = [
      { n: 12, title: "Twelve" },
      { n: 99, title: "Uncited ninety-nine" },
      { n: 5, title: "Five" },
      { n: 1, title: "One (uncited, collides with local 1)" },
      { n: 30, title: "Thirty" },
    ];
    const tailRows = citedSourceRows(map, shuffledSources);
    const linked = citeToLinks(texts.join("\n\n"), map);
    const anchors = anchorsFromHrefs(linked);
    // Every emitted link here belongs to a mapped citation (999 is unmapped global -> #ref-999).
    const citedAnchors = anchors.filter((anchor) => anchor !== 999);
    const resolved = citedAnchors.map((anchor) => sourceByNumber(tailRows, anchor));
    // Expected cited globals in exact document order: 30, 5, 12, 30, 5, 12.
    expect(resolved.map((row) => row?.n)).toEqual([30, 5, 12, 30, 5, 12]);
    // And every resolved row's local equals the slot encoded in the href.
    citedAnchors.forEach((anchor, index) => {
      expect(resolved[index]?.local).toBe(anchor);
    });
    // Unmapped 999 resolves to undefined (phantom), never to a wrong source.
    const phantomAnchor = anchors.find((anchor) => anchor === 999);
    expect(phantomAnchor).toBe(999);
    expect(sourceByNumber(tailRows, 999)).toBeUndefined();

    // Identity map also round-trips by default.
    const identityMap = new Map([
      [5, 5],
      [12, 12],
      [30, 30],
    ]);
    const identityRows = citedSourceRows(identityMap, shuffledSources);
    const identityLinked = citeToLinks(texts.join("\n\n"), identityMap);
    for (const anchor of anchorsFromHrefs(identityLinked)) {
      if (anchor === 999) {
        expect(sourceByNumber(identityRows, anchor)).toBeUndefined();
      } else {
        expect(sourceByNumber(identityRows, anchor)?.n).toBe(anchor);
      }
    }
  });

  it("preserves legacy sourceByNumber and citedSourceRows edge semantics", () => {
    const numbered = [
      { n: 3, t: "three" },
      { n: 19, t: "nineteen" },
    ];
    expect(sourceByNumber(numbered, 19)?.t).toBe("nineteen");
    expect(sourceByNumber(numbered, 1)).toBeUndefined();
    expect(sourceByNumber(numbered, 0)).toBeUndefined();
    expect(sourceByNumber(numbered, -3)).toBeUndefined();
    expect(sourceByNumber(numbered, 1.5)).toBeUndefined();
    expect(sourceByNumber(numbered, Number.NaN)).toBeUndefined();

    const nLess: Array<{ n?: number; id: string }> = [{ id: "a" }, { id: "b" }];
    expect(sourceByNumber(nLess, 1)?.id).toBe("a");
    expect(sourceByNumber(nLess, 2)?.id).toBe("b");
    expect(sourceByNumber(nLess, 3)).toBeUndefined();
    expect(sourceByAnchor(nLess, 2, { localAnchors: false })?.id).toBe("b");

    // Rows carrying only `local` resolve by local in auto mode; localAnchors:false never falls back positionally on them.
    const localOnly = [
      { local: 1, id: "l1" },
      { local: 2, id: "l2" },
    ];
    expect(sourceByNumber(localOnly, 2)?.id).toBe("l2");
    expect(sourceByAnchor(localOnly, 2, { localAnchors: true })?.id).toBe("l2");
    expect(sourceByAnchor(localOnly, 2, { localAnchors: false })).toBeUndefined();

    // citedSourceRows drops unmatched slots and ignores non-positive locals.
    const map = new Map([
      [3, 1],
      [77, 2],
      [19, 0],
    ]);
    expect(citedSourceRows(map, numbered)).toEqual([{ n: 3, t: "three", local: 1 }]);
    expect(citedSourceRows(new Map([[1, 1]]), nLess)).toEqual([{ id: "a", local: 1 }]);
  });
});

describe("unified citations: exports and hygiene", () => {
  it("exports legacy-compatible CITATION_RE and RULE_ID_RE patterns", () => {
    expect("a [1, 2\uFF0C*] b".match(CITATION_RE)).toEqual(["[1, 2\uFF0C*]"]);
    expect("[META-04] [RULE-CCM-02] [ABC]".match(RULE_ID_RE)).toEqual(["[META-04]", "[RULE-CCM-02]"]);
  });

  it("src/lib/citations.ts contains no Han characters or CJK punctuation", () => {
    const source = readFileSync(resolve(process.cwd(), "src/lib/citations.ts"), "utf8");
    expect(/[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/.test(source)).toBe(false);
    expect(/[\u3000-\u303f\uff01-\uff5e\uffe0-\uffef]/.test(source)).toBe(false);
  });
});
