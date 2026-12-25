// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

// The family AI answer body (./ai): shared anti-stutter StreamingBlocks
// engine (jitter-buffer ≤120ms reveal + incremental block freeze + visible
// open code + steady single caret) with the answer's business mapping —
// citation chips, mermaid, image galleries and optional figure lightbox.
// The caller passes the RAW wire stream: reveal + holdback live HERE once.

import { memo, useCallback, useMemo, useRef } from "react";
import { useStreamReveal } from "../../hooks/useStreamReveal.ts";
import { StreamingBlocks } from "../../markdown/StreamingMarkdown.tsx";
import type { SmoothPreset } from "../../markdown/smoothText.ts";
import { LightboxRoot } from "../../media/LightboxRoot.tsx";
import { AnswerGallery } from "./AnswerGallery.tsx";
import type { AiSearchGallery, AiSourceMeta } from "./aiOverview.ts";
import { splitGallerySegments } from "./aiOverview.ts";
import { markdownComponents } from "./markdownComponents.tsx";

/** The answer body, memoized: measurement churn on the host card (contentPx)
 *  never re-renders the document subtree while `markdown` / `meta` / `settled`
 *  are unchanged. */
export interface MarkdownAnswerProps {
  markdown: string;
  meta: AiSourceMeta[];
  onCite?: (index: number) => void;
  settled: boolean;
  /** The streaming reveal preset: "balanced" (default) / "silky" spread bursts
   *  over an adaptive jitter buffer (≤120ms hard max lag); "realtime" renders
   *  wire chunks directly. Settled / reduced-motion answers are verbatim. */
  smoothing?: SmoothPreset;
  /** The run's validated inline image groups — {{zjs-gallery:i}} placeholders */
  galleries?: AiSearchGallery[][];
  /** The reading pane's figure lightbox (body images + mermaid gallery) */
  figureLightbox?: boolean;
}

export const MarkdownAnswer = memo(function MarkdownAnswer({
  markdown,
  meta,
  onCite,
  settled,
  galleries,
  figureLightbox = false,
  smoothing = "balanced",
}: MarkdownAnswerProps) {
  // a caller-side inline onCite must not defeat per-block memoization
  const citeRef = useRef(onCite);
  citeRef.current = onCite;
  const stableOnCite = useCallback((index: number) => citeRef.current?.(index), []);
  const components = useMemo(
    () => markdownComponents(meta, stableOnCite, settled, figureLightbox),
    [meta, stableOnCite, settled, figureLightbox],
  );

  const smooth = useStreamReveal(markdown, settled, smoothing);
  const settledClean = settled && smooth === markdown;
  const segments = galleries?.length ? splitGallerySegments(smooth) : [{ kind: "md" as const, text: smooth }];
  let lastMdIdx = -1;
  segments.forEach((seg, i) => {
    if (seg.kind === "md") lastMdIdx = i;
  });

  const content = (
    <>
      {segments.map((seg, i) =>
        seg.kind === "md" ? (
          <StreamingBlocks
            components={components}
            content={seg.text}
            key={`md-${i}`}
            normalize
            settled={settledClean}
            showCaret={i === lastMdIdx ? !settled : false}
          />
        ) : (
          <AnswerGallery gallery={galleries?.[seg.index] ?? EMPTY_GALLERY} key={`gallery-${i}`} onCite={stableOnCite} />
        ),
      )}
    </>
  );

  if (!figureLightbox) return content;
  return <LightboxRoot>{content}</LightboxRoot>;
});

const EMPTY_GALLERY: AiSearchGallery[] = [];
