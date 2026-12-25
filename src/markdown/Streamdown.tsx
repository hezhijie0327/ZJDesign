// The family streaming markdown renderer (Streamdown): delegates to the
// shared anti-stutter StreamingMarkdown engine (jitter-buffer reveal +
// incremental block freeze + visible open code + zero per-char spans).
// Kept in its own file so `./markdown` callers and lazy ChatBot Kit imports
// keep the established `Streamdown` name and props.

import type { StreamingMarkdownProps } from "./StreamingMarkdown.tsx";
import { StreamingMarkdown } from "./StreamingMarkdown.tsx";

export type StreamdownProps = Omit<StreamingMarkdownProps, "normalize">;

/** The family streaming markdown renderer (ZJ streamdown) — a documented
 *  preset over `StreamingMarkdown` with emphasis normalization always on. */
export function Streamdown(props: StreamdownProps) {
  return <StreamingMarkdown {...props} normalize />;
}
