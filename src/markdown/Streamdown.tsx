// The family streaming markdown renderer (Streamdown): delegates to the
// shared anti-stutter StreamingMarkdown engine (jitter-buffer reveal +
// incremental block freeze + visible open code + zero per-char spans).
// Kept in its own file so `./markdown` callers and lazy ChatBot Kit imports
// keep the established `Streamdown` name and props.

import type { ReactNode } from "react";
import { StreamingMarkdown } from "./StreamingMarkdown.tsx";
import type { SmoothPreset } from "./streamReveal.ts";

export interface StreamdownProps {
  /** The partial markdown emitted so far */
  content: string;
  /** True when the run has settled — always flushes the full verbatim text */
  settled?: boolean;
  className?: string;
  /** Extra/override component mapping (citations, galleries — app-side hooks).
   *  Pass a memoized object for maximum frozen-block reuse. */
  components?: Record<string, (props: Record<string, unknown>) => ReactNode>;
  /** Reveal preset: "balanced" (default) / "silky" / "realtime" */
  smoothing?: SmoothPreset;
}

/** The family streaming markdown renderer (ZJ streamdown). */
export function Streamdown({
  content,
  settled = false,
  className,
  components,
  smoothing = "balanced",
}: StreamdownProps) {
  return (
    <StreamingMarkdown
      className={className}
      components={components}
      content={content}
      normalize
      settled={settled}
      smoothing={smoothing}
    />
  );
}
