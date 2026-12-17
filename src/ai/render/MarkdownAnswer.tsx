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
import { LightboxRoot } from "../../media/index.ts";
import { AnswerGallery, renderWithGalleries } from "./AnswerGallery.tsx";
import type { AiSearchGallery, AiSourceMeta } from "./aiOverview.ts";
import { markdownComponents } from "./markdownComponents.tsx";

/** One markdown segment of the answer, split into top-level blocks: each
    mounts under its stable startOffset key (the fade runs exactly once per
    block — replays and measurement churn never re-animate frozen blocks),
    and the open tail holds its unpaired syntax back until settle. */
function StreamBlocks({
  text,
  settled,
  body,
}: {
  text: string;
  settled: boolean;
  body: (text: string, key: string) => ReactNode;
}) {
  const blocks = useMemo(() => splitBlocks(text), [text]);
  return (
    <>
      {blocks.map((block, i) => {
        const isTail = i === blocks.length - 1 && !settled;
        const visible = isTail ? holdBackTail(block.raw, false) : block.raw;
        return (
          <div className="animate-fade-up" key={block.startOffset}>
            {body(visible, `block-${block.startOffset}`)}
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
}: {
  markdown: string;
  meta: AiSourceMeta[];
  onCite?: (index: number) => void;
  settled: boolean;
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
    (text: string, key: string) => (
      <FamilyMarkdown components={components} key={key} normalize>
        {text}
      </FamilyMarkdown>
    ),
    [components],
  );
  const content = renderWithGalleries(
    markdown,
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
