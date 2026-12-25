/** The heading anchor rule (github-slugger semantics — the same ids
 *  rehype-slug generates at build time, so the React-rendered headings and
 *  a build-pipeline TOC agree): lowercase, trimmed, spaces → hyphens,
 *  punctuation stripped, CJK and word characters kept. */

export function slugifyHeading(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\p{M}\s-]/gu, "")
    .replace(/\s+/g, "-");
}

/** Plain text of React children or a HAST node (shared by heading slugs and
 *  heading renderers so both read the exact visible label). */
export function textOfNode(node: unknown): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOfNode).join("");
  if (node !== null && typeof node === "object") {
    const obj = node as { props?: { children?: unknown }; children?: unknown; value?: unknown; type?: unknown };
    if (obj.props && "children" in obj.props) return textOfNode(obj.props.children);
    if (obj.type === "text" && typeof obj.value === "string") return obj.value;
    if (Array.isArray(obj.children)) return obj.children.map(textOfNode).join("");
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

/** Extract the h2/h3 outline from raw markdown (the reading pane's TOC
 *  source). Fenced blocks are skipped so `#` lines inside code do not
 *  leak in; ids run through the same per-document slugger as the rendered
 *  headings (every h1-h6 consumes its slug slot so colliding ids never
 *  drift from the DOM). `maxDepth` caps the levels collected. */
export function extractToc(markdown: string, maxDepth: 2 | 3 = 3): TocItem[] {
  const items: TocItem[] = [];
  const slug = createHeadingSlugger();
  let inFence = false;
  for (const line of markdown.split("\n")) {
    if (/^(```|~~~)/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) {
      continue;
    }
    const match = /^(#{1,6})\s+(.+?)\s*#*\s*$/.exec(line);
    if (match) {
      const level = match[1]?.length ?? 2;
      const text = (match[2] ?? "").replace(/`/g, "");
      const id = slug(text);
      if ((level === 2 || level === 3) && level <= maxDepth) {
        items.push({ depth: level, id, text });
      }
    }
  }
  return items;
}
