// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { ImageOff } from "lucide-react";
import { type ReactNode, useState } from "react";
import { createPortal } from "react-dom";
import { useImgFallback } from "../../hooks/index.ts";
import { asAiTranslate, useZjT } from "../../i18n/index.ts";
import { type LightboxItem, LightboxViewer } from "../../media/index.ts";
import { TILE_BADGE } from "../../styles/index.ts";
import { type AiSearchGallery, splitGallerySegments } from "./aiOverview.ts";

/**
 * One inline image group of the AI answer (the server-validated
 * ``zjs-images`` fence, rendered where the answer text carries its
 * ``{{zjs-gallery:i}}`` placeholder).  A MODEST inline strip — small
 * fixed-height thumbs in a wrapping row, not a hero block: the sources
 * rail already owns the page's visual weight, and a full-measure image
 * insert in flowing prose reads oversized (Vane keeps media thumbnails
 * small for the same reason).  The corner badge carries the source's
 * [n] keeps the citation jump (scroll to the source card + tint) while
 * the IMAGE itself opens the lightbox -- the reader who wants the picture
 * zooms it, the reader who wants the evidence follows the number.
 * Images fade in on load (the house lazy-content rule).
 */

function GalleryTile({
  item,
  label,
  onCite,
  onOpen,
}: {
  item: AiSearchGallery;
  /** the image button's accessible name (the host locale) */
  label: string;
  onCite?: (index: number) => void;
  onOpen: () => void;
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, markFailed] = useImgFallback(item.url);
  return (
    <div className="zjs-gallery-tile group relative h-24 w-40 shrink-0 overflow-hidden rounded-lg border border-line bg-surface-2">
      <button
        aria-label={label}
        className="block size-full cursor-zoom-in"
        onClick={onOpen}
        title={item.title || undefined}
        type="button"
      >
        {failed ? (
          <span className="grid size-full place-items-center bg-surface-2/60">
            <ImageOff aria-hidden="true" className="size-5 text-ink-3" />
          </span>
        ) : (
          <img
            alt={item.title || ""}
            className={`size-full object-cover transition-opacity dur-base ${loaded ? "opacity-100" : "opacity-0"}`}
            decoding="async"
            loading="lazy"
            onError={markFailed}
            onLoad={() => {
              setLoaded(true);
            }}
            referrerPolicy="no-referrer"
            src={item.url}
          />
        )}
      </button>
      {/* the corner badge is the citation seat: the group's own [n] jumps
          to the source card, the image above it is the picture */}
      <button
        aria-label={`[${item.n}]`}
        className={`absolute bottom-1.5 end-1.5 inline-flex min-h-6 min-w-6 items-center justify-center rounded-full ${TILE_BADGE} px-1.5 py-0 leading-none`}
        onClick={() => {
          onCite?.(item.n);
        }}
        title={item.title || undefined}
        type="button"
      >
        [{item.n}]
      </button>
    </div>
  );
}

export function AnswerGallery({ gallery, onCite }: { gallery: AiSearchGallery[]; onCite?: (index: number) => void }) {
  const t = asAiTranslate(useZjT());
  // the group's own viewer: prev/next walks the group, the thumb itself
  // never leaves the page
  const [preview, setPreview] = useState<{ items: LightboxItem[]; index: number } | null>(null);
  if (!gallery.length) {
    return null;
  }
  const open = (index: number) => {
    setPreview({
      items: gallery.map((item) => ({ alt: item.title || `[${item.n}]`, kind: "img", src: item.url })),
      index,
    });
  };
  return (
    <>
      <div className="my-3 flex flex-wrap gap-2">
        {gallery.map((item, index) => (
          <GalleryTile
            item={item}
            key={`${item.n}-${item.url}`}
            label={item.title || t("ai_gallery_image")}
            onCite={onCite}
            onOpen={() => {
              open(index);
            }}
          />
        ))}
      </div>
      {/* portal: the answer body sits inside the run section's entrance
          animation (a residual transform would become the dialog's
          containing block) */}
      {preview
        ? createPortal(
            <LightboxViewer initialIndex={preview.index} items={preview.items} onClose={() => setPreview(null)} />,
            document.body,
          )
        : null}
    </>
  );
}

/** Render an answer that may carry gallery placeholders: markdown segments
    and gallery groups interleaved, in the placeholder order.  With no
    galleries (the AI Overview, runs whose writer skipped images) this is
    the identity -- the markdown renders in one piece. */
export function renderWithGalleries(
  markdown: string,
  galleries: AiSearchGallery[][] | undefined,
  render: (text: string, key: string) => ReactNode,
  galleryNode: (index: number, key: string) => ReactNode,
): ReactNode {
  const segments = galleries?.length ? splitGallerySegments(markdown) : [{ kind: "md" as const, text: markdown }];
  if (segments.length === 1 && segments[0]?.kind === "md") {
    return render(segments[0].text, "md");
  }
  return segments.map((segment, i) =>
    segment.kind === "md" ? render(segment.text, `md-${i}`) : galleryNode(segment.index, `gallery-${i}`),
  );
}
