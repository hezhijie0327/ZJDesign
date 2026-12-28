/** The heading anchor rule (github-slugger semantics — the same ids
 *  rehype-slug generates at build time, so the React-rendered headings and
 *  a build-pipeline TOC agree): lowercase, trimmed, spaces → hyphens,
 *  punctuation stripped, CJK and word characters kept. */

import remarkParse from "remark-parse";
import { unified } from "unified";
import type { Node as UnistNode } from "unist";
import { visit } from "unist-util-visit";
import { SHARED_REMARK } from "./plugins.ts";

export function slugifyHeading(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\p{M}\s-]/gu, "")
    .replace(/\s+/g, "-");
}

interface NodeLike {
  type?: unknown;
  tagName?: unknown;
  value?: unknown;
  alt?: unknown;
  properties?: { className?: unknown } | Record<string, unknown>;
  props?: { className?: unknown; children?: unknown } | Record<string, unknown>;
  children?: unknown[];
}

function childListOf(obj: NodeLike): unknown {
  if (obj.props && "children" in obj.props) return (obj.props as { children?: unknown }).children;
  return obj.children;
}

function classesOf(obj: NodeLike): string[] {
  const raw =
    obj.properties && "className" in obj.properties
      ? (obj.properties as { className?: unknown }).className
      : obj.props && "className" in obj.props
        ? (obj.props as { className?: unknown }).className
        : undefined;
  if (Array.isArray(raw)) return raw.filter((c): c is string => typeof c === "string");
  if (typeof raw === "string") return raw.split(/\s+/);
  return [];
}

function tagOf(obj: NodeLike): string {
  if (typeof obj.tagName === "string") return obj.tagName.toLowerCase();
  if (typeof obj.type === "string" && obj.type !== "text" && obj.type !== "element") return obj.type.toLowerCase();
  return "";
}

/** Raw text concatenation without any math-skip filtering (for <annotation>). */
function rawTextOf(node: unknown): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(rawTextOf).join("");
  if (node !== null && typeof node === "object") {
    const obj = node as NodeLike;
    if (obj.type === "text" && typeof obj.value === "string") return obj.value;
    return rawTextOf(childListOf(obj));
  }
  return "";
}

function findAnnotationTex(node: unknown): string | undefined {
  if (!node || typeof node !== "object") return undefined;
  if (Array.isArray(node)) {
    for (const child of node) {
      const found = findAnnotationTex(child);
      if (found !== undefined) return found;
    }
    return undefined;
  }
  const obj = node as NodeLike;
  if (tagOf(obj) === "annotation") {
    return rawTextOf(obj);
  }
  const kids = childListOf(obj);
  if (Array.isArray(kids)) {
    for (const child of kids) {
      const found = findAnnotationTex(child);
      if (found !== undefined) return found;
    }
  } else if (kids !== undefined && kids !== null) {
    return findAnnotationTex(kids);
  }
  return undefined;
}

/** Plain visible text of React children or a HAST node (shared by heading
 *  slugs and heading renderers so both read the exact same label).
 *  KaTeX renders BOTH MathML (with <annotation> TeX) and aria-hidden HTML spans;
 *  naively concatenating text triples the formula. A `.katex` subtree reads its
 *  single `<annotation>` TeX source (which is also the exact string present in
 *  raw markdown before lazy math loads), and stray `.katex-mathml` / `<math>`
 *  subtrees outside a `.katex` wrapper are skipped. */
export function textOfNode(node: unknown): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOfNode).join("");
  if (node !== null && typeof node === "object") {
    const obj = node as NodeLike;
    if (obj.type === "text" && typeof obj.value === "string") return obj.value;
    const classes = classesOf(obj);
    if (classes.includes("katex")) {
      const tex = findAnnotationTex(node);
      if (tex !== undefined) return tex;
    }
    if (classes.includes("katex-mathml") || tagOf(obj) === "math") return "";
    return textOfNode(childListOf(obj));
  }
  return "";
}

/** Per-document slugger with github-slugger collision semantics: repeated
 *  headings get `id`, `id-1`, `id-2` (and never collide with a literal `id-1`
 *  heading already seen). One instance per document parse. */
export function createHeadingSlugger(): (text: string) => string {
  const used = new Set<string>();
  return (text: string): string => {
    const base = slugifyHeading(text) || "section";
    if (!used.has(base)) {
      used.add(base);
      return base;
    }
    let n = 1;
    while (used.has(`${base}-${n}`)) {
      n += 1;
    }
    const id = `${base}-${n}`;
    used.add(id);
    return id;
  };
}

interface HastNodeLike {
  type?: string;
  tagName?: string;
  value?: unknown;
  properties?: Record<string, unknown>;
  children?: unknown[];
}

function walkHast(node: unknown, visit: (el: HastNodeLike) => void): void {
  if (!node || typeof node !== "object") return;
  const n = node as HastNodeLike;
  if (n.type === "element") visit(n);
  if (Array.isArray(n.children)) {
    for (const child of n.children) walkHast(child, visit);
  }
}

const HEADING_TAGS = new Set(["h1", "h2", "h3", "h4", "h5", "h6"]);

/** Rehype plugin stamping deterministic, deduplicated `id` anchors onto
 *  h1-h6 elements once per HAST tree (pure per parse — StrictMode and memo
 *  renders never double-increment a shared counter). Explicit author `id`s
 *  on raw-HTML headings are respected. */
export function rehypeHeadingIds() {
  return (tree: unknown): void => {
    const slug = createHeadingSlugger();
    walkHast(tree, (el) => {
      const tag = el.tagName?.toLowerCase() ?? "";
      if (!HEADING_TAGS.has(tag)) return;
      el.properties ??= {};
      const existing = typeof el.properties.id === "string" ? el.properties.id : "";
      el.properties.id = existing || slug(textOfNode(el));
    });
  };
}

export interface TocItem {
  /** The heading's anchor id (the slugifyHeading origin) */
  id: string;
  text: string;
  /** 2 = top level, 3 = one indent in */
  depth: 2 | 3;
}

/** Plain text of an mdast phrasing subtree mirroring what Markdown renders
 *  inside a heading (bold/italic/strikethrough/mark unwrap to children, inline
 *  code uses its literal value, links keep their label without the URL, images
 *  use alt, breaks become a space). */
function mdastHeadingText(node: unknown): string {
  if (!node || typeof node !== "object") return "";
  const n = node as { type?: string; value?: unknown; alt?: unknown; children?: unknown[] };
  if (n.type === "text" || n.type === "inlineCode") return typeof n.value === "string" ? n.value : "";
  if (n.type === "break") return " ";
  if (n.type === "image") return typeof n.alt === "string" ? n.alt : "";
  if (Array.isArray(n.children)) return n.children.map(mdastHeadingText).join("");
  return "";
}

function buildTocProcessor(htmlMode: "escape" | "allow") {
  // Same remark chain Markdown.tsx runs on headings (escape mode includes
  // remarkHtmlFallback so raw HTML stays literal text in both slug and text;
  // allow mode drops it so tags unwrap to their inner text). Math stays lazy —
  // slug punctuation rules strip `$`/`\` identically from raw TeX and from
  // KaTeX <annotation> TeX, so heading ids never drift when math mounts.
  const remarkTail = htmlMode === "allow" ? SHARED_REMARK.slice(0, -1) : SHARED_REMARK;
  return unified().use(remarkParse).use(remarkTail).freeze();
}

const tocProcessors = new Map<"escape" | "allow", ReturnType<typeof buildTocProcessor>>();

function tocProcessor(htmlMode: "escape" | "allow"): ReturnType<typeof buildTocProcessor> {
  let proc = tocProcessors.get(htmlMode);
  if (!proc) {
    proc = buildTocProcessor(htmlMode);
    tocProcessors.set(htmlMode, proc);
  }
  return proc;
}

/** Extract the h2/h3 outline from raw markdown using the SAME remark parser
 *  chain and per-document slugger as `<Markdown>` headings (never a regex that
 *  leaves `**`, backticks or link URLs in labels or drifts on setext headings /
 *  `#` inside code fences). Every h1–h6 consumes a slug slot in document order
 *  so ids never drift from the rendered headings. Rich inline labels (KaTeX
 *  HTML, chips) are resolved from the rendered heading DOM by TableOfContents /
 *  AnswerToc; `text` is the clean plain-text label and title tooltip. */
export function extractToc(
  markdown: string,
  maxDepth: 2 | 3 = 3,
  options?: { htmlMode?: "escape" | "allow" },
): TocItem[] {
  const htmlMode = options?.htmlMode ?? "escape";
  const proc = tocProcessor(htmlMode);
  const tree = proc.runSync(proc.parse(markdown)) as UnistNode;
  const items: TocItem[] = [];
  const slug = createHeadingSlugger();
  visit(tree, "heading", (node: UnistNode & { depth?: number }) => {
    const level = node.depth ?? 2;
    const text = mdastHeadingText(node).replace(/\s+/g, " ").trim();
    const id = slug(text);
    if ((level === 2 || level === 3) && level <= maxDepth) {
      items.push({ depth: level, id, text });
    }
  });
  return items;
}
