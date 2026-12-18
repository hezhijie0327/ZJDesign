// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/** The streaming tail's per-character fade (the streamdown reveal doctrine):
    while an answer is still arriving, the OPEN tail block's text is wrapped
    in one span per character.  React keeps the already-mounted spans by
    position, so a growing block only mounts the newly revealed characters —
    their CSS fade plays exactly once, and frozen characters never replay
    it.  Settled blocks never run this plugin; code and math keep their
    whole nodes (a char-split inside them would break shiki / KaTeX). */

type HastNode = HastElement | HastText | HastParent;

interface HastText {
  type: "text";
  value: string;
}

interface HastElement {
  type: "element";
  tagName: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
}

interface HastParent {
  type: string;
  children?: HastNode[];
}

/** Block-level prose containers whose text gets the char spans. */
const BLOCK_TAGS = new Set(["p", "h1", "h2", "h3", "h4", "h5", "h6", "li", "td", "th"]);
/** Subtrees whose text must stay whole. */
const SKIP_TAGS = new Set(["pre", "code", "svg"]);

function hasClass(node: HastElement, needle: string): boolean {
  const className = node.properties?.className;
  if (Array.isArray(className)) {
    return className.some((name) => String(name).includes(needle));
  }
  return typeof className === "string" && className.includes(needle);
}

function skipNode(node: HastElement): boolean {
  return SKIP_TAGS.has(node.tagName) || hasClass(node, "katex");
}

function charSpan(ch: string): HastElement {
  return {
    type: "element",
    tagName: "span",
    properties: { className: ["zjs-stream-char"] },
    children: [{ type: "text", value: ch }],
  };
}

function wrapText(node: HastParent): void {
  const children = node.children ?? [];
  const out: HastNode[] = [];
  for (const child of children) {
    if (child.type === "text" && typeof (child as HastText).value === "string") {
      for (const ch of (child as HastText).value) {
        out.push(charSpan(ch));
      }
    } else if (child.type === "element") {
      const el = child as HastElement;
      if (!skipNode(el)) {
        wrapText(el);
      }
      out.push(el);
    } else {
      out.push(child);
    }
  }
  node.children = out;
}

/** Rehype plugin: wrap every character of the streaming block's prose text in
    a `zjs-stream-char` span (code blocks and math are left whole). */
export function rehypeStreamChars() {
  return (tree: HastParent): void => {
    const walk = (node: HastParent): void => {
      if (node.type === "element") {
        const el = node as HastElement;
        if (skipNode(el)) {
          return;
        }
        if (BLOCK_TAGS.has(el.tagName)) {
          wrapText(el);
          return;
        }
      }
      for (const child of node.children ?? []) {
        if (child.type === "element") {
          walk(child as HastElement);
        }
      }
    };
    for (const child of tree.children ?? []) {
      if (child.type === "element") {
        walk(child as HastElement);
      }
    }
  };
}
