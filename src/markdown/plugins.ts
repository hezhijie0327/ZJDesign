// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

// The AI-markdown remark vocabulary, ONE source for every answer surface
// (DESIGN.md §5.1 family contract -- shared with ZJBlog's tools/content.ts
// + tools/callouts.ts; same categories, same semantics).  The prompts
// teach exactly what this chain renders and nothing else: a grammar the
// model emits but the renderer lacks falls back to raw text, and a
// renderer path the prompts never teach is a route for untrusted output
// nobody asked for.  Adding a grammar = update DESIGN.md §5.1, then this
// chain, then the prompt surface (spine.markdown_surface) -- in that
// order.

import type { Blockquote, Paragraph } from "mdast";
import { pandocMarkFromMarkdown } from "mdast-util-mark";
import { pandocMark } from "micromark-extension-mark";
import remarkCjkFriendly from "remark-cjk-friendly";
import remarkCjkFriendlyGfmStrikethrough from "remark-cjk-friendly-gfm-strikethrough";
import remarkDeflist from "remark-deflist";
import remarkEmoji from "remark-emoji";
import remarkGfm from "remark-gfm";
import type { PluggableList, Processor } from "unified";
import type { Node } from "unist";
import { visit } from "unist-util-visit";

// ==highlight== (Pandoc/Typora style): the micromark micro-extension joins
// the parser at the standard injection points (data lists are REPLACED by
// assignment -- read-then-push or the gfm/math extensions die with it);
// mark mdast nodes carry no official hast handler, so the tree walk stamps
// data.hName="mark" (the same mechanism as gfm delete) and the
// unknown-node fallback emits <mark>.
export const remarkMark = function remarkMark(this: Processor) {
  const data = this.data() as { micromarkExtensions?: unknown[]; fromMarkdownExtensions?: unknown[] };
  data.micromarkExtensions ??= [];
  data.micromarkExtensions.push(pandocMark());
  data.fromMarkdownExtensions ??= [];
  data.fromMarkdownExtensions.push(pandocMarkFromMarkdown);
  return (tree: Node) => {
    visit(tree, (node) => {
      if (node.type !== "mark") {
        return;
      }
      const mark = node as Node & { data?: { hName?: string } };
      mark.data ??= {};
      mark.data.hName = "mark";
    });
  };
};

/** Obsidian-style callouts (the GitHub-alerts superset): the first
    paragraph's `[!type] optional title` header turns the blockquote into a
    `div.callout.callout-<category>` (fold marker `-`/`+` -> a
    `details/summary` with the default open state); unknown `[!x]` types
    stay ordinary blockquotes.  The alias table is the family canon
    (ZJBlog tools/callouts.ts). */
const CALLOUT_CATEGORY: Record<string, string> = {
  note: "note",
  info: "info",
  todo: "todo",
  abstract: "success",
  summary: "success",
  tldr: "success",
  tip: "tip",
  hint: "tip",
  important: "tip",
  success: "success",
  check: "success",
  done: "success",
  question: "question",
  help: "question",
  faq: "question",
  warning: "warning",
  caution: "warning",
  attention: "warning",
  failure: "danger",
  fail: "danger",
  missing: "danger",
  danger: "danger",
  error: "danger",
  bug: "danger",
  example: "example",
  quote: "quote",
  cite: "quote",
};

/** Split a paragraph's inline children at the first soft newline (`\n` inside
 *  a text node) or hard `break` node so a callout's first line (title line)
 *  never carries body lines and body lines never vanish. */
function splitCalloutFirstLine(children: Paragraph["children"]): [Paragraph["children"], Paragraph["children"]] {
  const line1: Paragraph["children"] = [];
  const rest: Paragraph["children"] = [];
  let broke = false;
  for (const child of children) {
    if (broke) {
      rest.push(child);
      continue;
    }
    if (child.type === "break") {
      broke = true;
      continue;
    }
    if (child.type === "text" && child.value.includes("\n")) {
      const nl = child.value.indexOf("\n");
      const before = child.value.slice(0, nl);
      const after = child.value.slice(nl + 1);
      if (before) line1.push({ ...child, value: before });
      if (after) rest.push({ ...child, value: after });
      broke = true;
      continue;
    }
    line1.push(child);
  }
  return [line1, rest];
}

export const remarkCallouts = function remarkCallouts() {
  return (tree: Node) => {
    visit(tree, "blockquote", (node: Blockquote) => {
      const children = node.children;
      const first = children[0];
      if (first?.type !== "paragraph") {
        return;
      }
      const [line1, restLines] = splitCalloutFirstLine(first.children);
      const firstChild = line1[0];
      if (firstChild?.type !== "text") {
        return;
      }
      // `[ \t]*` (not `\s*`) after the marker: a newline after `[!type]` starts
      // the body on the next line rather than being eaten into the title.
      const match = firstChild.value.match(/^\[!([\w-]+)\]([+-])?[ \t]*([^\n]*)$/);
      if (!match) {
        return;
      }
      const alias = (match[1] ?? "").toLowerCase();
      const category = CALLOUT_CATEGORY[alias];
      if (!category) {
        return;
      }
      const fold = match[2]; // '-' collapsed by default, '+' expanded, absent = not foldable
      const rawTitle = match[3] ?? "";
      const hasCustomTitle = rawTitle.trim() !== "";
      const defaultTitle = alias.charAt(0).toUpperCase() + alias.slice(1);

      const titleChildren: Paragraph["children"] = hasCustomTitle
        ? [{ ...firstChild, value: rawTitle }, ...line1.slice(1)]
        : [{ type: "text", value: defaultTitle }];
      const lastTitleChild = titleChildren[titleChildren.length - 1];
      if (lastTitleChild?.type === "text" && hasCustomTitle) {
        const trimmed = lastTitleChild.value.replace(/\s+$/, "");
        if (trimmed) titleChildren[titleChildren.length - 1] = { ...lastTitleChild, value: trimmed };
        else titleChildren.pop();
      }

      const titleNode: Paragraph = {
        type: "paragraph",
        data: {
          hName: fold ? "summary" : "p",
          hProperties: { className: ["callout-title"] },
        },
        children: titleChildren,
      };

      const body: Blockquote["children"] = [];
      const hasRestLine = restLines.some((n) => n.type !== "text" || n.value.trim() !== "");
      if (hasRestLine) {
        body.push({ type: "paragraph", children: restLines });
      }
      body.push(...children.slice(1));

      node.data = {
        hName: fold ? "details" : "div",
        hProperties: {
          className: ["callout", `callout-${category}`],
          ...(fold ? { open: fold === "+" } : {}),
        },
      };
      node.children = [titleNode, ...body];
    });
  };
};

/** Raw HTML is FORBIDDEN grammar (DESIGN.md §5.1 -- prompt never teaches
    it), but react-markdown's remark-rehype pass silently DROPS html nodes:
    a model that drifts into emitting `<table>` blocks would have its
    content vanish without a trace.  The deck seam's doctrine (DESIGN.md
    §5.2: html:false escapes model HTML into visible text) applied to the
    answer pipeline: inline tags become literal text inside their
    paragraph, a flow-level html block becomes a code block -- visible,
    honest, never executed. */
export const remarkHtmlFallback = function remarkHtmlFallback() {
  return (tree: Node) => {
    visit(tree, "html", (node: Node, index: number | null, parent: Node | null) => {
      if (parent == null || index == null || index < 0) {
        return;
      }
      const value = String((node as { value?: string }).value ?? "");
      const holder = parent as unknown as { type: string; children: unknown[] };
      // inline tags become literal text inside their paragraph; a
      // flow-level html block becomes a code block (the raw source,
      // mono-bounded -- visible, honest, never executed)
      holder.children[index] =
        holder.type === "paragraph"
          ? ({ type: "text", value } as unknown as Node)
          : ({ type: "code", value } as unknown as Node);
    });
  };
};

interface MdastTreeNode {
  type: string;
  value?: string;
  url?: string;
  title?: string | null;
  children?: MdastTreeNode[];
  position?: unknown;
}

/** Depth-first walk over mdast `children` arrays (never touches leaf `value`
 *  holders like `code` / `inlineCode`, which carry no `children`). `visit`
 *  returns replacement nodes for `child` (or `null` to keep it and descend);
 *  the loop skips past replaced ranges so fresh nodes are never revisited. */
function transformChildren(node: MdastTreeNode, visit: (child: MdastTreeNode) => MdastTreeNode[] | null): void {
  const children = node.children;
  if (!Array.isArray(children)) return;
  for (let i = 0; i < children.length; i += 1) {
    const child = children[i];
    if (!child) continue;
    const replacement = visit(child);
    if (replacement) {
      children.splice(i, 1, ...replacement);
      i += replacement.length - 1;
    } else if (Array.isArray(child.children)) {
      transformChildren(child, visit);
    }
  }
}

const BR_HTML_RE = /^<br\s*\/?>$/i;

function splitBrText(value: string): MdastTreeNode[] | null {
  const re = /<br\s*\/?>/gi;
  const out: MdastTreeNode[] = [];
  let last = 0;
  let matched = false;
  let m = re.exec(value);
  while (m !== null) {
    matched = true;
    if (m.index > last) out.push({ type: "text", value: value.slice(last, m.index) });
    out.push({ type: "break" });
    last = m.index + m[0].length;
    m = re.exec(value);
  }
  if (!matched) return null;
  if (last < value.length) out.push({ type: "text", value: value.slice(last) });
  return out;
}

/** Whitelist `<br>` / `<br/>` / `<br />` as mdast `break` nodes (real `<br>` in
 *  both escape and allow htmlMode): runs BEFORE `remarkHtmlFallback` so raw
 *  `<br>` never degrades to literal text, while other raw HTML still follows
 *  the escape doctrine. Code blocks and inline code hold `value` on leaf
 *  nodes, so `<br>` inside them stays literal. */
export const remarkBrSafe = function remarkBrSafe() {
  return (tree: Node) => {
    transformChildren(tree as MdastTreeNode, (child) => {
      if (child.type === "html" && typeof child.value === "string" && BR_HTML_RE.test(child.value.trim())) {
        return [{ type: "break" }];
      }
      if (child.type === "text" && typeof child.value === "string") {
        return splitBrText(child.value);
      }
      return null;
    });
  };
};

// CJK/fullwidth PUNCTUATION only (explicit set + U+3000-U+303F + U+FF01-U+FF0F;
// fullwidth question mark U+FF1F, colon U+FF1A, semicolon U+FF1B sit above U+FF0F so they come
// from the explicit set) — NEVER CJK ideographs, kana or Hangul, so a wiki
// URL path made of CJK characters keeps its title intact.
const CJK_PUNCT_RE = /[。，、！？；：（）【】《》〈〉「」『』“”‘’—…·\u3000-\u303F\uFF01-\uFF0F]/;
const TAIL_URL_RE = /https?:\/\/[^\s。，、！？；：（）【】《》〈〉「」『』“”‘’—…·\u3000-\u303F\uFF01-\uFF0F]+/gi;

function stripUrlPrefix(value: string): string {
  return value.replace(/^https?:\/\//i, "").replace(/^www\./i, "");
}

function tailToLinkNodes(tail: string): MdastTreeNode[] {
  const re = new RegExp(TAIL_URL_RE.source, "gi");
  const out: MdastTreeNode[] = [];
  let last = 0;
  let m = re.exec(tail);
  while (m !== null) {
    const url = m[0];
    if (m.index > last) out.push({ type: "text", value: tail.slice(last, m.index) });
    out.push({ type: "link", url, title: null, children: [{ type: "text", value: url }] });
    last = m.index + url.length;
    m = re.exec(tail);
  }
  if (last < tail.length) out.push({ type: "text", value: tail.slice(last) });
  return out;
}

/** GFM autolink literals swallow a trailing CJK punctuation mark plus the
 *  Han characters after it into the link URL. Trim bare links at their first CJK
 *  punctuation mark and re-insert the clipped tail as plain text plus any
 *  subsequent bare `https?://` links. Explicit `[label](url)` links and links
 *  whose text is not the URL itself are left untouched. */
export const remarkCjkAutolinkSafe = function remarkCjkAutolinkSafe() {
  return (tree: Node) => {
    transformChildren(tree as MdastTreeNode, (child) => {
      if (child.type !== "link" || typeof child.url !== "string" || !/^https?:\/\//i.test(child.url)) return null;
      if (!Array.isArray(child.children) || child.children.length !== 1) return null;
      const textNode = child.children[0];
      if (textNode?.type !== "text" || typeof textNode.value !== "string") return null;
      const text = textNode.value;
      if (child.url !== text && stripUrlPrefix(child.url) !== stripUrlPrefix(text)) return null;

      const textCut = text.search(CJK_PUNCT_RE);
      if (textCut <= 0) return null;
      const urlCut = child.url.search(CJK_PUNCT_RE);
      child.url = child.url.slice(0, urlCut > 0 ? urlCut : textCut);
      textNode.value = text.slice(0, textCut);
      delete child.position;
      delete textNode.position;

      const tail = text.slice(textCut);
      return [child, ...tailToLinkNodes(tail)];
    });
  };
};

/** CJK-aware emphasis + GFM strikethrough pair (shared by full and inline pipelines).
 *  `remark-cjk-friendly-gfm-strikethrough` defaults `singleTilde` to true and
 *  registers its own micromark extension, so it must ALSO pin `singleTilde:
 *  false` or single-tilde deletion (`~x~` with Han inside, or `1~5`) would still fire. */
export const CJK_REMARK: PluggableList = [
  remarkCjkFriendly,
  [remarkCjkFriendlyGfmStrikethrough, { singleTilde: false }],
];

/** Trusted-author editorial remark tail (everything in `SHARED_TAIL` except
 *  `remarkHtmlFallback`, so author-written HTML passes through to rehype-raw). */
export const EDITORIAL_REMARK_TAIL: PluggableList = [
  ...CJK_REMARK,
  remarkMark,
  remarkEmoji,
  remarkCallouts,
  remarkDeflist,
];

export { remarkGfm };

/** The eager chain every AI-markdown surface mounts (order mirrors
    ZJBlog's content.ts); the math pipeline stays lazy beside it --
    `sharedRemarkWithMath` slots it right after remark-gfm, the blog's
    own position (one tail, two heads -- the chain cannot drift). */
const SHARED_TAIL: PluggableList = [...EDITORIAL_REMARK_TAIL, remarkBrSafe, remarkCjkAutolinkSafe, remarkHtmlFallback];

export const SHARED_REMARK: PluggableList = [[remarkGfm, { singleTilde: false }], ...SHARED_TAIL];

/** Slot the lazy math plugins right after remark-gfm (the blog's own
 *  position). `math` must be a LIST of plugins — pass [[remarkMath, options]]
 *  (wrapping the tuple) or [remarkMath]; a bare tuple would spread its
 *  options OBJECT into the chain, which unified reads as an (empty) preset
 *  and crashes. */
export const sharedRemarkWithMath = (math: PluggableList): PluggableList => [
  [remarkGfm, { singleTilde: false }],
  ...math,
  ...SHARED_TAIL,
];

/** Model artifacts: a closing `**` preceded by whitespace is NOT
    right-flanking in CommonMark (CJK answers habitually leave a space
    between a citation link and the closing marker — `… [3](#x) **`) --
    the whole span then renders literally.  Trim the INSIDE of each
    emphasis pair so bold survives the model's spacing. */
export function normalizeEmphasis(text: string): string {
  return text.replace(/\*\*([^*\n]+?)\s*\*\*/g, "**$1**");
}

/** Pre-parse emphasis normalization that skips fenced code blocks and inline
 *  code spans (runs BEFORE micromark so `**foo **` still parses as <strong>,
 *  while code bytes are never rewritten). */
export function normalizeEmphasisOutsideCode(markdown: string): string {
  if (!markdown.includes("**")) return markdown;
  const lines = markdown.split(/\r?\n/);
  const out: string[] = [];
  let fence: { char: string; len: number } | null = null;
  for (const line of lines) {
    const fenceMatch = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
    if (!fence && fenceMatch) {
      fence = { char: fenceMatch[1]?.[0] ?? "`", len: fenceMatch[1]?.length ?? 3 };
      out.push(line);
      continue;
    }
    if (fence) {
      out.push(line);
      const closeMatch = /^ {0,3}(`{3,}|~{3,})\s*$/.exec(line);
      const marker = closeMatch?.[1];
      if (marker && marker[0] === fence.char && marker.length >= fence.len) fence = null;
      continue;
    }
    // Non-fence line: normalize only outside inline backtick runs
    let result = "";
    let plainStart = 0;
    let i = 0;
    while (i < line.length) {
      if (line[i] === "\\") {
        i += 2;
        continue;
      }
      if (line[i] === "`") {
        let run = 1;
        while (i + run < line.length && line[i + run] === "`") run += 1;
        let close = -1;
        let j = i + run;
        while (j < line.length) {
          if (line[j] === "`") {
            let closeRun = 1;
            while (j + closeRun < line.length && line[j + closeRun] === "`") closeRun += 1;
            if (closeRun === run) {
              close = j;
              break;
            }
            j += closeRun;
          } else {
            j += 1;
          }
        }
        if (close === -1) break; // unclosed inline code on this line: leave remainder verbatim
        result += normalizeEmphasis(line.slice(plainStart, i)) + line.slice(i, close + run);
        i = close + run;
        plainStart = i;
      } else {
        i += 1;
      }
    }
    result += normalizeEmphasis(line.slice(plainStart));
    out.push(result);
  }
  return out.join("\n");
}

/** js-sequence-diagrams syntax → mermaid sequenceDiagram (the ZJBlog build
 *  translator, family contract).  Note/participant syntax matches mermaid
 *  exactly and passes through; Title case normalizes; `->` becomes `->>`
 *  (solid line, filled head), `-->` becomes `-->>`, `-->>` stays. */
export function translateSequenceToMermaid(code: string): string {
  const lines = code
    .split("\n")
    .map((raw) => {
      const line = raw.trim();
      if (!line) {
        return "";
      }
      if (/^title\s*:/i.test(line)) {
        return `title:${line.slice(line.indexOf(":") + 1)}`;
      }
      const dashed = line.match(/^(\S+)\s*-->>?\s*(\S+?)\s*:\s*(.+)$/);
      if (dashed) {
        return `${dashed[1]} -->> ${dashed[2]}: ${dashed[3]}`;
      }
      const solid = line.match(/^(\S+)\s*->\s*(\S+?)\s*:\s*(.+)$/);
      if (solid) {
        return `${solid[1]} ->> ${solid[2]}: ${solid[3]}`;
      }
      return line;
    })
    .filter(Boolean);
  return ["sequenceDiagram", ...lines].join("\n");
}

/** flowchart.js node types → mermaid node shape wrappers (labels uniformly
 *  quoted to guard special characters). */
const FLOW_SHAPES: Record<string, [string, string]> = {
  start: ["([", "])"],
  end: ["([", "])"],
  operation: ["[", "]"],
  subroutine: ["[[", "]]"],
  condition: ["{", "}"],
  inputoutput: ["[/", "/]"],
};

/** flowchart.js syntax → mermaid flowchart (the ZJBlog build translator).
 *  Definition lines `tag=>type: label` become quoted-label nodes one by
 *  one; connection lines `a->b->c` become mermaid chained edges, the
 *  `(yes)/(no)` hints on condition branches become edge labels, and a
 *  `(right)` hint switches the whole chart to the horizontal layout
 *  (mermaid cannot express a per-edge direction hint — intentionally
 *  dropped, as in the build translator). */
export function translateFlowToMermaid(code: string): string {
  const defs = new Map<string, { type: string; label: string }>();
  const edges: { from: string; label?: string; to: string }[] = [];
  let horizontal = false;

  for (const raw of code.split("\n")) {
    const line = raw.trim();
    if (!line) {
      continue;
    }
    if (!line.includes("->")) {
      const def = line.match(/^(\w+)=>(\w+)(?::\s*(.*))?$/);
      if (def) {
        const tag = def[1] ?? "";
        const type = (def[2] ?? "operation").toLowerCase();
        // Trailing :>url link annotations have no static equivalent; strip them
        const label = (def[3] ?? "").replace(/\s*:>\s*\S+$/, "").trim();
        defs.set(tag, { type, label });
      }
      continue;
    }
    let prev: { tag: string; hint?: string } | null = null;
    for (const part of line.split("->")) {
      const m = part.trim().match(/^(\w+)(?:\(([^)]*)\))?$/);
      if (!m) {
        continue;
      }
      const tag = m[1] ?? "";
      const hint = m[2]?.split(",")[0]?.trim();
      if (hint === "right") {
        horizontal = true;
      }
      if (prev) {
        edges.push({
          from: prev.tag,
          label: prev.hint === "yes" || prev.hint === "no" ? prev.hint : undefined,
          to: tag,
        });
      }
      prev = { tag, hint };
    }
  }

  const defLines = [...defs.entries()].map(([tag, { type, label }]) => {
    const shape = FLOW_SHAPES[type] ?? (["[", "]"] as [string, string]);
    const quoted = `"${label.replaceAll('"', "'")}"`;
    return `${tag}${shape[0]}${quoted}${shape[1]}`;
  });
  const edgeLines = edges.map(({ from, label, to }) => (label ? `${from} -- ${label} --> ${to}` : `${from} --> ${to}`));
  return [`flowchart ${horizontal ? "LR" : "TD"}`, ...defLines, ...edgeLines].join("\n");
}

/** The PlantUML public rendering service's hex URL format (`~h<hex>`): no
 *  deflate alphabet dance, a plain case-insensitive hex encoding the
 *  service accepts — the same diagrams the ZJBlog build pipeline serves. */
export function plantumlUrl(code: string, format: "svg" | "png" = "svg"): string {
  const hex = [...new TextEncoder().encode(code)].map((b) => b.toString(16).padStart(2, "0")).join("");
  return `https://www.plantuml.com/plantuml/${format}/~h${hex}`;
}

/** The family EDITORIAL recipe (DESIGN.md §5.1): every AI-content markdown
    surface (answers, report documents, the knowledge inspector) renders in
    ZJBlog's prose voice — serif body and headings, amber quote bars,
    hairline tables, accent inline code — so a copied answer reads the same
    on both sides of the family.  Class strings only; consumers spread these
    onto their react-markdown components.  Machine-voice surfaces (think
    panes, tool rows, meta) stay sans — THINK vs CONTENT still splits at a
    glance. */

/** The streaming tail-holdback (scira's markdownJoinerTransform, in the
    renderer's own terms): while a run streams, a TRAILING fragment whose
    markdown structure is still open must not reach the parser -- a half
    link `[1](https://…` flashes as literal text before the closing paren
    lands, a half table row paints as a paragraph then re-flows into the
    table, an unclosed ``` fence leaks raw markdown.  The three openers we
    hold back (fence / math block / an unterminated inline link on the
    last line) are exactly the ones whose mid-stream render is visibly
    broken; everything else recovers invisibly.  `settled` ALWAYS returns
    the full string -- the wire settle, the local settle fallback, a
    client stop and every replay flush the held tail.  Pure: apply at the
    render site (before citeToLinks), never inside the event fold -- the
    reducer must stay replay-deterministic. */
export function holdBackTail(markdown: string, settled: boolean): string {
  if (settled || !markdown) {
    return markdown;
  }
  // 1. an UNPAIRED ``` fence holds from its opener line (the info-string
  //    included -- a half ```mermaid must not paint): fences alternate
  //    open/close, so an ODD total count means the last one is still open
  const fences = markdown.match(/^```/gm) || [];
  if (fences.length % 2 === 1) {
    const fenceStart = markdown.lastIndexOf("```");
    if (fenceStart >= 0) {
      const lineBreak = markdown.lastIndexOf("\n", fenceStart);
      return lineBreak < 0 ? "" : markdown.slice(0, lineBreak + 1);
    }
  }
  // 2. the last UNPAIRED $$ math block holds from its opener
  const mathOpen = markdown.lastIndexOf("$$");
  if (mathOpen >= 0) {
    const before = markdown.slice(0, mathOpen);
    const opens = (before.match(/\$\$/g) || []).length;
    if (opens % 2 === 0) {
      return markdown.slice(0, mathOpen);
    }
  }
  // 3. the last line's unterminated inline link `[text](url` holds that
  //    line (a citation mid-rewrite is the common case -- the citation
  //    rewriter would also see a half target)
  const lastBreak = markdown.lastIndexOf("\n");
  const lastLine = markdown.slice(lastBreak + 1);
  if (/\[[^\]]*\]\([^)\s]*$/.test(lastLine) || /\]\($/.test(lastLine)) {
    return markdown.slice(0, lastBreak + 1);
  }
  return markdown;
}
