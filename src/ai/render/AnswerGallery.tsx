// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { type ReactNode, useState } from "react";
import { Button } from "../../atoms/Button/Button.tsx";
import { Image } from "../../atoms/Image/Image.tsx";
import { Citation } from "../../elements/Citation/Citation.tsx";
import { asAiTranslate, useZjT } from "../../i18n/context.tsx";
import type { LightboxItem } from "../../media/LightboxViewer.tsx";
import { LightboxViewer } from "../../media/LightboxViewer.tsx";
import type { AiSearchGallery } from "./aiOverview.ts";
import { splitGallerySegments } from "./aiOverview.ts";

/** One inline image group of the AI answer (the server-validated `zjs-images`
 *  fence): modest fixed-height thumbs in a wrapping row. Corner `Citation`
 *  chip keeps the source jump (passive when `onCite` absent); the image
 *  trigger opens the lightbox only when a live `<img>` is mounted. */
function GalleryTile({
  item,
  label,
  onCite,
  onOpen,
}: {
  item: AiSearchGallery;
  label: string;
  onCite?: (index: number) => void;
  onOpen: () => void;
}) {
  return (
    <div className="zjs-gallery-tile group relative h-24 w-40 shrink-0 overflow-hidden rounded-lg border border-line bg-surface-2">
      <Button
        aria-label={label}
        className="block size-full cursor-zoom-in p-0"
        onClick={(event) => {
          if (event.currentTarget.querySelector("img")) {
            onOpen();
          }
        }}
        title={item.title || undefined}
        variant="bare"
      >
        <span className="block size-full transition-transform dur-slow ease-enter group-hover:scale-[1.04]">
          <Image
            alt={item.title || label}
            className="size-full"
            fallbackClassName="size-full bg-surface-2"
            referrerPolicy="no-referrer"
            src={item.url}
          />
        </span>
      </Button>
      <Citation
        className="absolute bottom-1.5 end-1.5"
        n={item.n}
        onClick={onCite ? () => onCite(item.n) : undefined}
      />
    </div>
  );
}

export function AnswerGallery({ gallery, onCite }: { gallery: AiSearchGallery[]; onCite?: (index: number) => void }) {
  const t = asAiTranslate(useZjT());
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
      {/* Native <dialog> top layer — inline render needs no body portal. */}
      {preview ? (
        <LightboxViewer initialIndex={preview.index} items={preview.items} onClose={() => setPreview(null)} />
      ) : null}
    </>
  );
}

/** Render an answer that may carry gallery placeholders: markdown segments
 *  and gallery groups interleaved, in the placeholder order. */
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
