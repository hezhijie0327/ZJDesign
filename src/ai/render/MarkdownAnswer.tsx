// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

// The packaged family renderer (@hezhijie0327/zjdesign/markdown): the
// SHARED_REMARK chain, the lazy KaTeX pipeline (singleDollarTextMath OFF —
// unaudited model output, `$$..$$` only) and the CJK emphasis normalization
// all live there; this file carries only the answer's business mapping
// (citation chips, mermaid, galleries) via the components override.
//
// The body renders through the STREAMDOWN doctrine (src/markdown): the text
// is split into top-level remark blocks, every block mounts under its stable
// startOffset key inside an `animate-fade-up` wrapper — a new block fades in
// once, frozen blocks never re-animate — and, while the stream is open, the
// tail block holds its trailing open syntax back (holdBackTail: a half
// fence/math/link must not paint). The caller passes the RAW stream text:
// the hold-back lives HERE, one place, not at every call site.
import { memo, type ReactNode, useCallback, useMemo, useRef } from "react";
import { splitBlocks } from "../../markdown/blockSplit.ts";
import { Markdown as FamilyMarkdown } from "../../markdown/index.ts";
import { holdBackTail } from "../../markdown/plugins.ts";
import { type SmoothPreset, useSmoothText } from "../../markdown/smoothText.ts";
import { LightboxRoot } from "../../media/index.ts";
import { AnswerGallery, renderWithGalleries } from "./AnswerGallery.tsx";
import type { AiSearchGallery, AiSourceMeta } from "./aiOverview.ts";
import { markdownComponents } from "./markdownComponents.tsx";

/** One rendered markdown block; memoized on its own text so a growing tail
    never re-renders the finished blocks above it. */
const AnswerBlock = memo(function AnswerBlock({
  text,
  components,
  streamChars = false,
}: {
  text: string;
  components: Record<string, (props: Record<string, unknown>) => ReactNode>;
  streamChars?: boolean;
}) {
  return (
    <FamilyMarkdown components={components} normalize streamChars={streamChars}>
      {text}
    </FamilyMarkdown>
  );
});

/** One markdown segment of the answer, split into top-level blocks: each
    mounts under its stable startOffset key (the fade runs exactly once per
    block — replays and measurement churn never re-animate frozen blocks),
    and the open tail holds its unpaired syntax back until settle.  While
    the stream is open the tail block also gets the per-character fade
    (streamChars) — newly revealed characters fade in one by one. */
function StreamBlocks({
  text,
  settled,
  body,
}: {
  text: string;
  settled: boolean;
  body: (text: string, key: string, streamChars: boolean) => ReactNode;
}) {
  const blocks = useMemo(() => splitBlocks(text), [text]);
  return (
    <>
      {blocks.map((block, i) => {
        const isTail = i === blocks.length - 1 && !settled;
        const visible = isTail ? holdBackTail(block.raw, false) : block.raw;
        return (
          <div className="animate-fade-up" key={block.startOffset}>
            {body(visible, `block-${block.startOffset}`, isTail)}
          </div>
        );
      })}
    </>
  );
}

/** The answer body, memoized: the card re-renders on every clamp
    measurement (contentPx), and a fresh components object made
    react-markdown rebuild the whole tree each time -- which remounted
    MermaidBlock and reset its svg/failed state on every tick, flickering
    the answer (and any diagram) for as long as the content height kept
    changing.  Stable props (markdown text, per-result meta, settled) keep
    the subtree untouched by measurement churn. */
export const MarkdownAnswer = memo(function MarkdownAnswer({
  markdown,
  meta,
  onCite,
  settled,
  galleries,
  figureLightbox = false,
  smoothing = "balanced",
}: {
  markdown: string;
  meta: AiSourceMeta[];
  onCite?: (index: number) => void;
  settled: boolean;
  /** The streaming reveal pace: "balanced" (default) / "silky" reveal the
   *  text at a steady character pace while the stream is open;
   *  "realtime" shows the wire chunks as they arrive (the char fade only).
   *  Settled answers always render verbatim. */
  smoothing?: SmoothPreset;
  /** the run's validated inline image groups -- the answer's
      {{zjs-gallery:i}} placeholders render these in place */
  galleries?: AiSearchGallery[][];
  /** The reading pane turns ON the figure lightbox (the ZJBlog Prose
      family mechanism): body images + rendered
      mermaid cards form one document-order mixed gallery.  Self-managed
      surfaces (the deck's own paging semantics) do not pass it */
  figureLightbox?: boolean;
}) {
  // a caller-side inline onCite must not defeat the per-block memo chain:
  // the latest-ref keeps ONE identity across the answer's whole life
  const citeRef = useRef(onCite);
  citeRef.current = onCite;
  const stableOnCite = useCallback((index: number) => citeRef.current?.(index), []);
  const components = useMemo(
    () => markdownComponents(meta, stableOnCite, settled, figureLightbox),
    [meta, stableOnCite, settled, figureLightbox],
  );
  const body = useCallback(
    (text: string, key: string, streamChars: boolean) => (
      <AnswerBlock components={components} key={key} streamChars={streamChars} text={text} />
    ),
    [components],
  );
  const smooth = useSmoothText(markdown, settled, smoothing);
  const content = renderWithGalleries(
    smooth,
    galleries,
    (text, key) => <StreamBlocks body={body} key={key} settled={settled} text={text} />,
    (index, key) => <AnswerGallery gallery={galleries?.[index] ?? EMPTY_GALLERY} key={key} onCite={stableOnCite} />,
  );
  if (!figureLightbox) {
    return content;
  }
  return <LightboxRoot>{content}</LightboxRoot>;
});

const EMPTY_GALLERY: AiSearchGallery[] = [];
