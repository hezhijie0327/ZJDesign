// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Tape } from "@hezhijie0327/zjdesign/paper";
import { ExternalLink, ImageOff, Search } from "lucide-react";
import { useState } from "react";
import { newTabLinkProps } from "../ai/url.ts";
import { ClampReveal } from "../components/index.ts";
import { useImgFallback } from "../hooks/index.ts";
import { useZjT } from "../i18n/index.ts";
import { type LightboxItem, LightboxViewer } from "../media/index.ts";
import { CARD_FLAT, cn, MEDIA_FAILED, PILL } from "../styles/index.ts";
import type { GlobalData, InfoboxData } from "./types.ts";

/** Collapsed infobox preview height (the old max-h-72 clamp). */
const INFOBOX_PREVIEW_PX = 288;

/** The infobox image, the result-thumbnail way: a dead source URL swaps
    to the failed glyph instead of a broken-image icon -- and clicking it
    opens the prose figure viewer (LightboxViewer, the paper-light zoom
    viewer the article images use -- NOT the results grid's dark viewer):
    a bare <img> left the zoom dead (the audit's cannot-lightbox finding). */
export function InfoboxImage({ src, title }: { src: string; title: string }) {
  const [failed, markFailed] = useImgFallback(src);
  const [preview, setPreview] = useState<{ items: LightboxItem[]; index: number } | null>(null);
  const items: LightboxItem[] = [{ alt: title, kind: "img", src }];
  return failed ? (
    <span className={cn(MEDIA_FAILED, "aspect-square w-32 shrink-0 rounded-xl border border-line sm:w-36 2xl:w-40")}>
      <ImageOff aria-hidden="true" className="size-6 text-ink-3" />
    </span>
  ) : (
    <>
      <button
        className="shrink-0 cursor-zoom-in"
        onClick={() => {
          setPreview({ index: 0, items });
        }}
        type="button"
      >
        <img
          alt={title}
          className="aspect-square w-32 shrink-0 rounded-xl border border-line bg-surface-2 object-contain p-1 transition-colors hover:border-ink-3 sm:w-36 2xl:w-40"
          decoding="async"
          loading="lazy"
          onError={markFailed}
          src={src}
        />
      </button>
      {preview ? (
        <LightboxViewer initialIndex={preview.index} items={preview.items} onClose={() => setPreview(null)} />
      ) : null}
    </>
  );
}

/** An attribute figure (a captioned image row -- e.g. the dictionary
    word-frequency chart), the InfoboxImage way: clicking opens the prose
    figure viewer -- a bare <img> left the zoom dead.  The degradation is
    the figure's own: a dead source vanishes, the caption stays. */
export function InfoboxFigure({ src, alt }: { src: string; alt: string }) {
  const [failed, markFailed] = useImgFallback(src);
  const [preview, setPreview] = useState<{ items: LightboxItem[]; index: number } | null>(null);
  const items: LightboxItem[] = [{ alt, kind: "img", src }];
  return failed ? null : (
    <>
      <button
        className="mx-auto block w-fit cursor-zoom-in"
        onClick={() => {
          setPreview({ index: 0, items });
        }}
        type="button"
      >
        <img
          alt={alt}
          className="max-h-56 max-w-full rounded-xl border border-line bg-surface-2 object-contain transition-colors hover:border-ink-3"
          decoding="async"
          loading="lazy"
          onError={markFailed}
          src={src}
        />
      </button>
      {preview ? (
        <LightboxViewer initialIndex={preview.index} items={preview.items} onClose={() => setPreview(null)} />
      ) : null}
    </>
  );
}

export function Infobox({
  infobox,
  globals,
  onSearch,
  sourceKey,
}: {
  infobox: InfoboxData;
  globals: GlobalData;
  onSearch: (q: string) => void;
  /** the AI Overview's locate key (`infobox:<slot>`) — the citation
      jump's data-ai-source target; absent on plain knowledge panels */
  sourceKey?: string;
}) {
  const t = useZjT();
  return (
    // the family pinned-card language (DESIGN.md §7): the knowledge card
    // pins with one tape corner; the tape is a SIBLING of the card (§7
    // physics) and print-hidden — the printed paper keeps its box.  The
    // card itself sits STRAIGHT: content cards leave the micro-tilt to
    // the notice papers (the owner's call 2026-12).  The locate key rides
    // the CARD, not the wrapper: the citation frame is an outline, and
    // only the rounded card makes it follow the paper's own edge (the
    // wrapper is a plain box for the tape's positioning).
    <div className="relative">
      <Tape className="zjs-print-hide w-24 bg-accent-soft/80" seed={infobox.title} />
      <div className={cn(CARD_FLAT, "p-3")} data-ai-source={sourceKey}>
        <div className={infobox.img_src ? "flex items-start gap-4" : ""}>
          {infobox.img_src ? <InfoboxImage src={infobox.img_src} title={infobox.title} /> : null}
          <h2 className="min-w-0 font-serif text-xl font-semibold leading-tight tracking-tight text-ink" dir="auto">
            {infobox.title}
          </h2>
        </div>

        <ClampReveal
          buttonClassName="mt-2 flex w-full items-center justify-center gap-1 border-t border-line pt-2.5 text-control text-ink-3 transition-colors hover:text-ink"
          className="mt-3"
          labels={{ collapse: t("collapse"), expand: t("expand") }}
          previewPx={INFOBOX_PREVIEW_PX}
        >
          {infobox.attributes && infobox.attributes.length > 0 ? (
            <dl className="space-y-2.5 text-xs">
              {infobox.attributes.map((attribute, index) =>
                attribute.image_src ? (
                  // image attributes read as captioned figures - a table row
                  // with an inline image squeezes charts and misaligns labels
                  <div key={index}>
                    <dt className="text-ink-3">{attribute.label}</dt>
                    <dd className="mt-1.5">
                      <InfoboxFigure alt={attribute.image_alt || attribute.label} src={attribute.image_src} />
                      {attribute.value ? (
                        <span className="mt-1 block leading-relaxed text-ink-2" dir="auto">
                          {attribute.value}
                        </span>
                      ) : null}
                    </dd>
                  </div>
                ) : (
                  <div className="flex gap-2" key={index}>
                    {/* dt capped: a long label must not squeeze the value out */}
                    <dt className="max-w-[40%] shrink-0 truncate text-ink-3" title={attribute.label}>
                      {attribute.label}:
                    </dt>
                    <dd className="min-w-0 text-ink-2">
                      <span dir="auto">{attribute.value}</span>
                    </dd>
                  </div>
                ),
              )}
            </dl>
          ) : null}

          {infobox.content_html ? (
            <div
              className="mt-3 text-sm leading-relaxed text-ink-2 [&_a]:text-accent [&_a]:underline [&_a]:decoration-accent/40 [&_a]:underline-offset-2"
              dangerouslySetInnerHTML={{ __html: infobox.content_html }}
              dir="auto"
            />
          ) : null}

          {infobox.urls && infobox.urls.length > 0 ? (
            <ul className="mt-3 space-y-1 text-xs">
              {infobox.urls.map((url) => (
                <li className="min-w-0" key={url.url}>
                  <a
                    className="flex min-h-6 min-w-0 max-w-full items-center gap-1 text-accent underline decoration-accent/40 underline-offset-2 hover:decoration-accent"
                    {...newTabLinkProps(globals.results_on_new_tab)}
                    href={url.url}
                  >
                    <span className="min-w-0 truncate">{url.title}</span>
                    <ExternalLink className="size-3 shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          ) : null}

          {infobox.related_topics && infobox.related_topics.length > 0 ? (
            <div className="mt-4 space-y-2">
              {infobox.related_topics.map((topic) => (
                <div key={topic.name}>
                  <h4 className="text-xs font-semibold text-ink" dir="auto">
                    {topic.name}
                  </h4>
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    {topic.suggestions.map((suggestion) => (
                      <button
                        className={`${PILL} hover:bg-accent-soft hover:text-accent`}
                        key={suggestion}
                        onClick={() => {
                          onSearch(suggestion);
                        }}
                        type="button"
                      >
                        <Search className="size-3.5 shrink-0 text-ink-3" />
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : null}
        </ClampReveal>
      </div>
    </div>
  );
}
