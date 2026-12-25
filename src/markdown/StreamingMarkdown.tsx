// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/**
 * StreamingMarkdown — the ONE anti-stutter streaming markdown engine shared by
 * Streamdown, ai's MarkdownAnswer and the ChatBot Kit default renderer.
 *
 * - `useStreamReveal` jitter buffer: ≤120ms hard max lag, fractional-carry smooth
 *   release, flushes on settle / hidden tab, verbatim under reduced motion.
 * - Incremental block cache (`useIncrementalBlocks`): O(delta) line scanning,
 *   frozen blocks keep identical `raw` and `startOffset` and NEVER re-render
 *   or re-animate (`Markdown` is memoized).
 * - Open-tail inline soft closing (`softCloseInlineTail`): partial `**bold` and
 *   `` `code `` parse continuously as <strong>/<code> instead of flashing raw
 *   delimiters and flipping layout on close. Parse-only suffix — never mutates
 *   wire text and never freezes into the block cache.
 * - Open code fences render immediately via `CodeCard highlight={false}` in
 *   the exact closed `.code-card` shell; Shiki highlights once at fence close.
 * - Zero per-character span churn: newly mounted tail blocks play ONE soft
 *   fade-rise (`zjs-stream-tail` on the open tail block only); the single slim
 *   gold caret breathes softly and fades out on settle.
 */

import { memo, type ReactNode } from "react";
import { useExitPresence } from "../hooks/useExitPresence.ts";
import { useStreamReveal } from "../hooks/useStreamReveal.ts";
import { useIncrementalBlocks } from "./blockCache.ts";
import { CodeCard } from "./CodeCard.tsx";
import { softCloseInlineTail } from "./inlineTail.ts";
import { Markdown } from "./Markdown.tsx";
import { openTailView } from "./openTail.ts";
import type { SmoothPreset } from "./smoothText.ts";

export interface StreamingBlocksProps {
  /** Already-revealed markdown prefix */
  content: string;
  /** True once settled: reconciles exact remark splitBlocks and flushes tail */
  settled?: boolean;
  className?: string;
  components?: Record<string, (props: Record<string, unknown>) => ReactNode>;
  normalize?: boolean;
  /** Show the active-tail gold caret (defaults to `!settled`) */
  showCaret?: boolean;
}

const MemoMarkdownBlock = memo(function MemoMarkdownBlock({
  raw,
  className,
  components,
  normalize,
}: {
  raw: string;
  className?: string;
  components?: Record<string, (props: Record<string, unknown>) => ReactNode>;
  normalize: boolean;
}) {
  return (
    <Markdown className={className} components={components} normalize={normalize}>
      {raw}
    </Markdown>
  );
});

/** Presentational streaming block tree over an already-revealed prefix. */
export function StreamingBlocks({
  content,
  settled = false,
  className,
  components,
  normalize = true,
  showCaret,
}: StreamingBlocksProps) {
  const blocks = useIncrementalBlocks(content, settled);
  const caretOn = (showCaret ?? !settled) && !settled;
  const { render: caretRender, closing: caretClosing } = useExitPresence(caretOn, 150);
  const tailClass =
    [
      caretRender ? "zj-streaming-tail" : undefined,
      caretRender && (caretClosing || !caretOn) ? "zj-streaming-tail-idle" : undefined,
      !settled ? "zjs-stream-tail" : undefined,
    ]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <div className={className}>
      {blocks.map((block, i) => {
        const isOpenTail = i === blocks.length - 1 && !settled;
        if (!isOpenTail) {
          return (
            <MemoMarkdownBlock components={components} key={block.startOffset} normalize={normalize} raw={block.raw} />
          );
        }
        const view = openTailView(block.raw, false);
        if (view.kind === "code") {
          // Hosts supplying their own code/pre component mapping (e.g. ZJSearch's
          // pure-mono code budget renderer) must keep THAT exact renderer both
          // while streaming and after close: synthesize a closed fence through
          // MemoMarkdownBlock so it reconciles in place (same component & key,
          // zero remount, zero Shiki download, zero box swap). Default hosts get
          // CodeCard highlight={false} in the exact .code-card shell.
          const customCode = Boolean(components?.code || components?.pre);
          return (
            <div key={block.startOffset}>
              {view.beforeMarkdown.trim() ? (
                <MemoMarkdownBlock components={components} normalize={normalize} raw={view.beforeMarkdown} />
              ) : null}
              {customCode ? (
                <MemoMarkdownBlock
                  components={components}
                  normalize={normalize}
                  raw={`\`\`\`${view.info}\n${view.code}\n\`\`\``}
                />
              ) : (
                <CodeCard code={view.code} highlight={false} lang={view.lang} />
              )}
              {caretRender ? (
                <div aria-hidden="true" className="flex items-center pt-1.5">
                  <span className={caretClosing || !caretOn ? "zjs-inline-caret zjs-caret-idle" : "zjs-inline-caret"} />
                </div>
              ) : null}
            </div>
          );
        }
        if (view.kind === "math") {
          return (
            <div key={block.startOffset}>
              {view.beforeMarkdown.trim() ? (
                <MemoMarkdownBlock components={components} normalize={normalize} raw={view.beforeMarkdown} />
              ) : null}
              <div className="my-3 whitespace-pre-wrap break-words rounded-field bg-surface-2/50 px-3 py-2 font-mono text-xs leading-relaxed text-ink-2">
                {view.source}
              </div>
              {caretRender ? (
                <div aria-hidden="true" className="flex items-center pt-1.5">
                  <span className={caretClosing || !caretOn ? "zjs-inline-caret zjs-caret-idle" : "zjs-inline-caret"} />
                </div>
              ) : null}
            </div>
          );
        }
        return (
          <MemoMarkdownBlock
            className={tailClass}
            components={components}
            key={block.startOffset}
            normalize={normalize}
            raw={softCloseInlineTail(view.markdown)}
          />
        );
      })}
    </div>
  );
}

export interface StreamingMarkdownProps {
  content: string;
  settled?: boolean;
  className?: string;
  components?: Record<string, (props: Record<string, unknown>) => ReactNode>;
  /** Reveal pacing preset: "balanced" (default) / "silky" / "realtime" */
  smoothing?: SmoothPreset;
  normalize?: boolean;
}

export function StreamingMarkdown({
  content,
  settled = false,
  className,
  components,
  smoothing = "balanced",
  normalize = true,
}: StreamingMarkdownProps) {
  const smooth = useStreamReveal(content, settled, smoothing);
  const fullyCaughtUp = settled && smooth === content;
  return (
    <StreamingBlocks
      className={className}
      components={components}
      content={smooth}
      normalize={normalize}
      settled={fullyCaughtUp}
      showCaret={!settled}
    />
  );
}
