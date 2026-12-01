// The family streaming markdown renderer (the ZJSearch MarkdownAnswer
// architecture, package-shaped): content grows while an AI run streams, so
// the renderer
//   1. holds back a trailing fragment whose structure is still open
//      (holdBackTail — a half link/fence/math block must not paint),
//   2. normalizes CJK emphasis spacing (normalizeEmphasis),
//   3. lazy-loads math only when the stream has actually emitted `$$..$$`.
// The component is memo-friendly: pass stable `components` — a fresh object
// rebuilds the whole tree per tick and flickers diagrams.

import { type ReactNode, useMemo } from "react";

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

/** The family streaming markdown renderer (ZJ streamdown). */
export function Streamdown({ content, settled = false, className, components }: StreamdownProps) {
  const visible = useMemo(() => {
    const held = holdBackTail(content, settled);
    return normalizeEmphasis(held);
  }, [content, settled]);

  return (
    <Markdown className={className} components={components}>
      {visible}
    </Markdown>
  );
}
