// The family streaming markdown renderer (the ZJSearch MarkdownAnswer
// architecture, package-shaped): content grows while an AI run streams, so
// the renderer
//   1. splits the stream into top-level blocks (remark tokenizer — cheap)
//      and MEMOIZES every settled block: finished paragraphs/tables/fences
//      stop re-rendering while the tail keeps growing (the lobehub
//      streamdown block-freeze doctrine),
//   2. holds back the trailing open fragment whose structure is still open
//      (holdBackTail — a half link/fence/math block must not paint),
//   3. normalizes CJK emphasis spacing (normalizeEmphasis),
//   4. lazy-loads math only when the stream has actually emitted `$$..$$`.
// New blocks fade up on first mount; memoized blocks never replay the
// animation. The component is memo-friendly: pass stable `components`.

import type { ReactNode } from "react";
import { memo, useMemo } from "react";

import { splitBlocks } from "./blockSplit.ts";
import { Markdown } from "./Markdown.tsx";
import { holdBackTail, normalizeEmphasis } from "./plugins.ts";

export interface StreamdownProps {
  /** The partial markdown emitted so far */
  content: string;
  /** True when the run has settled (wire settle, local fallback, stop, replay) —
   *  always flushes the held tail */
  settled?: boolean;
  className?: string;
  /** Extra/override component mapping (citations, galleries — app-side hooks) */
  components?: Record<string, (props: Record<string, unknown>) => ReactNode>;
}

const MemoBlock = memo(function MemoBlock({
  raw,
  className,
  components,
}: {
  raw: string;
  className?: string;
  components?: StreamdownProps["components"];
}) {
  return (
    <Markdown className={className} components={components}>
      {raw}
    </Markdown>
  );
});

/** The family streaming markdown renderer (ZJ streamdown). */
export function Streamdown({ content, settled = false, className, components }: StreamdownProps) {
  const blocks = useMemo(() => splitBlocks(content), [content]);
  return (
    <div className={className}>
      {blocks.map((block, i) => {
        const isTail = i === blocks.length - 1 && !settled;
        const visible = isTail ? normalizeEmphasis(holdBackTail(block.raw, false)) : block.raw;
        return (
          <div className="animate-fade-up" key={block.startOffset}>
            <MemoBlock components={components} raw={visible} />
          </div>
        );
      })}
    </div>
  );
}
