import type { ReactNode } from "react";

import { CopyButton } from "../../elements/CopyButton/CopyButton.tsx";
import { useExitPresence } from "../../hooks/useExitPresence.ts";
import { useStreamCaretRef } from "../../hooks/useStreamEffects.ts";
import { useStreamReveal } from "../../hooks/useStreamReveal.ts";
import { useTailFollow } from "../../hooks/useTailFollow.ts";
import { useZjT } from "../../i18n/context.tsx";
import { StreamingBlocks } from "../../markdown/StreamingMarkdown.tsx";
import { cn } from "../../styles/cn.ts";
import { READ_PANE } from "../../styles/fragments.ts";

export interface ThinkPaneProps {
  /** true while the reasoning stream is still growing */
  active: boolean;
  text: string;
  /** max-height utility on the scroll pane (default "max-h-40", ZJSearch ThinkScroll tier) */
  maxHeightClassName?: string;
  /** tail-follow while active (default true) */
  autoScroll?: boolean;
  className?: string;
  /** Parse the reasoning text as markdown (the shared streaming markdown
   *  engine, same syntax surface as answers/read panes); default false =
   *  plain text. `renderText` wins when both are supplied. */
  markdown?: boolean;
  /** Component overrides for the markdown renderer (same mapping the answer
   *  body uses — citations, links, tables, code). */
  markdownComponents?: Record<string, (props: Record<string, unknown>) => ReactNode>;
  /** Pre-render markdown transform (e.g. citation links); the copy chip still
   *  copies the raw reasoning text. */
  transformMarkdown?: (text: string) => string;
  /** Optional rich renderer for the smooth-revealed text (defaults to plain text) */
  renderText?: (text: string) => ReactNode;
}

/** The ONE machine-voice reasoning pane shared by chat ThinkBlock and
 *  ai ThinkScroll: READ_PANE ground (12px muted ink on surface-2), jitter-buffer
 *  smooth reveal, tail-follow that yields to reader scroll, live fade mask +
 *  slim caret, and the family CopyButton corner chip on hover. */
export function ThinkPane({
  active,
  text,
  maxHeightClassName = "max-h-40",
  autoScroll = true,
  className,
  markdown = false,
  markdownComponents,
  transformMarkdown,
  renderText,
}: ThinkPaneProps) {
  const t = useZjT();
  const { onScroll, ref } = useTailFollow<HTMLDivElement>(active && autoScroll);
  const { render: caretRender, closing: caretClosing } = useExitPresence(active);
  const caretRef = useStreamCaretRef(Boolean(caretRender && !caretClosing && active), "self");
  const trimmed = text.trim();
  const smooth = useStreamReveal(trimmed, !active, "balanced");
  const settled = !active && smooth === trimmed;
  return (
    <div className={cn("group/think relative min-w-0", className)}>
      <div
        aria-busy={active || undefined}
        className={cn(
          READ_PANE,
          "overflow-y-auto overscroll-contain ps-3 text-ink-3",
          markdown && "whitespace-normal",
          maxHeightClassName,
          active && "zjs-think-live-mask",
        )}
        dir="auto"
        onScroll={onScroll}
        ref={ref}
      >
        {renderText ? (
          renderText(smooth)
        ) : markdown ? (
          <StreamingBlocks
            components={markdownComponents}
            content={transformMarkdown ? transformMarkdown(smooth) : smooth}
            normalize
            settled={settled}
            showCaret={false}
          />
        ) : (
          smooth
        )}
        {caretRender ? (
          <span
            aria-hidden="true"
            ref={caretRef}
            className={cn("zj-think-caret", (caretClosing || !active) && "zjs-caret-idle")}
          />
        ) : null}
      </div>
      {trimmed ? (
        <CopyButton
          className="pointer-events-none absolute end-2 top-2 grid size-7 place-items-center rounded-lg bg-surface/90 text-ink-3 opacity-0 transition-opacity hover:text-ink focus-visible:pointer-events-auto focus-visible:opacity-100 group-hover/think:pointer-events-auto group-hover/think:opacity-100 group-focus-within/think:pointer-events-auto group-focus-within/think:opacity-100 [&>svg]:size-3.5"
          label={t("copy")}
          shape="square"
          size="sm"
          value={trimmed}
        />
      ) : null}
    </div>
  );
}
