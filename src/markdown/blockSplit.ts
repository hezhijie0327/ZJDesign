import remarkParse from "remark-parse";
import { unified } from "unified";

export interface StreamBlock {
  /** The block's raw markdown slice (verbatim source text) */
  raw: string;
  /** The character offset this block starts at (the memo key — frozen
   *  blocks keep their offset as the stream grows) */
  startOffset: number;
}

const parser = unified().use(remarkParse);

/** Split a (possibly partial) markdown document into top-level blocks via
 *  the remark parser — cheap per tick (no rendering, just tokenization),
 *  and the LAST block is the open one whose syntax can still grow. Frozen
 *  prefix blocks carry stable startOffsets so the caller's memo keys hold
 *  across ticks (the lobehub streamdown block-lexer doctrine, remark
 *  edition). */
export function splitBlocks(content: string): StreamBlock[] {
  if (!content.trim()) return [];
  const tree = parser.parse(content);
  const blocks: StreamBlock[] = [];
  for (const node of tree.children) {
    const start = node.position?.start.offset;
    const end = node.position?.end.offset;
    if (start === undefined || end === undefined) continue;
    const raw = content.slice(start, end);
    if (raw.trim()) blocks.push({ raw, startOffset: start });
  }
  return blocks;
}
