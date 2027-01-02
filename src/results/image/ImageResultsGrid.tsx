// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { ImageOff } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { Button } from "../../atoms/Button/Button.tsx";
import { Image } from "../../atoms/Image/Image.tsx";
import { useExitPresence } from "../../hooks/useExitPresence.ts";
import { useZjT } from "../../i18n/context.tsx";
import { imageAlt } from "../../lib/format.ts";
import { cn } from "../../styles/cn.ts";
import { STRIP_SCROLLER, STRIP_TRACK } from "../stripLayout.ts";
import type { ResultItem } from "../types.ts";
import { ImageLightbox } from "./ImageLightbox.tsx";

/** Caption + scrim reveal: hover on fine pointers, focus-within for keyboard
 *  users, and always visible on coarse (touch) pointers where hover does not
 *  exist before opening the viewer. */
const CAPTION_REVEAL =
  "opacity-0 transition-opacity dur-fast ease-standard group-hover:opacity-100 group-focus-within:opacity-100 [@media(pointer:coarse)]:opacity-100";

function ImageTile({
  result,
  index,
  thumbSrc,
  onOpen,
  onFailed,
}: {
  result: ResultItem;
  index: number;
  thumbSrc: string;
  onOpen: (index: number) => void;
  onFailed?: (key: string) => void;
}) {
  const reportedSrcRef = useRef<string | null>(null);
  const alt = imageAlt(result);

  return (
    <Button
      aria-label={alt}
      className="group relative block aspect-[7/5] w-full overflow-hidden rounded-xl bg-surface-2"
      data-ai-url={result.url}
      onClick={() => {
        onOpen(index);
      }}
      onErrorCapture={(event) => {
        if (!(event.target instanceof HTMLImageElement)) return;
        if (reportedSrcRef.current === thumbSrc) return;
        reportedSrcRef.current = thumbSrc;
        onFailed?.(`${result.url}-${index}`);
      }}
      variant="bare"
    >
      <span className="block size-full transition-transform dur-slow ease-enter group-hover:scale-[1.03]">
        <Image
          alt={alt}
          className="size-full object-cover"
          fallback={<ImageOff aria-hidden="true" className="size-8" />}
          fallbackClassName="size-full rounded-xl"
          fetchPriority={index < 4 ? "high" : undefined}
          graceMs={12000}
          loading={index < 4 ? "eager" : "lazy"}
          src={thumbSrc || undefined}
        />
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 bg-gradient-to-t from-scrim via-scrim via-25% to-transparent",
          CAPTION_REVEAL,
        )}
      />
      <span
        className={cn(
          "pointer-events-none absolute inset-x-2 bottom-2 line-clamp-2 text-xs font-medium leading-4 text-white",
          CAPTION_REVEAL,
        )}
      >
        {result.title_text}
      </span>
    </Button>
  );
}

/** Borderless uniform grid: pure images, info on hover / focus / touch. */
export interface ImageResultsGridProps {
  results: ResultItem[];
  layout?: "grid" | "strip";
}

export function ImageResultsGrid({ results: rawResults, layout = "grid" }: ImageResultsGridProps) {
  // stray non-image entries (engine hiccups returning bare dicts) are
  // dropped here -- the detection is tolerant, so the grid is the filter
  const results = rawResults.filter((result) => result.template === "images" || result.thumbnail_src || result.img_src);
  const t = useZjT();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  // the viewer keeps fading after the index clears; the last index feeds the
  // exit render so the image does not vanish mid-fade
  const { render: renderViewer, closing: viewerClosing } = useExitPresence(openIndex !== null);
  const lastIndex = useRef(0);
  if (openIndex !== null) {
    lastIndex.current = openIndex;
  }
  const viewIndex = openIndex ?? lastIndex.current;
  // THE FAILED-THUMB AGGREGATE: source hotlink blocks and dead CDNs take a
  // whole grid of quiet placeholder tiles — past a handful, one muted
  // line above the grid names the cause instead of leaving a field of
  // broken tiles unexplained
  const failedKeys = useRef(new Set<string>());
  const [failedCount, setFailedCount] = useState(0);
  const reportFailed = useCallback((key: string) => {
    const seen = failedKeys.current;
    if (seen.has(key)) {
      return;
    }
    seen.add(key);
    setFailedCount(seen.size);
  }, []);

  return (
    <>
      {failedCount >= 3 ? (
        <p className="mb-2 text-xs text-ink-3">{t("images_thumbs_failed", { n: failedCount })}</p>
      ) : null}
      <div className={layout === "strip" ? STRIP_SCROLLER : "@container"}>
        <div
          className={
            layout === "strip"
              ? STRIP_TRACK
              : "grid grid-cols-2 gap-2 @[27rem]:grid-cols-3 @[40rem]:grid-cols-4 @[48rem]:grid-cols-5 @5xl:grid-cols-6"
          }
        >
          {results.map((result, index) => {
            const thumbSrc = result.thumbnail_src || result.img_src || "";
            if (layout === "strip") {
              return (
                <div className="w-44 shrink-0" key={`${result.url}-${index}`}>
                  <ImageTile
                    index={index}
                    onFailed={reportFailed}
                    onOpen={setOpenIndex}
                    result={result}
                    thumbSrc={thumbSrc}
                  />
                </div>
              );
            }
            return (
              <ImageTile
                index={index}
                key={`${result.url}-${index}`}
                onFailed={reportFailed}
                onOpen={setOpenIndex}
                result={result}
                thumbSrc={thumbSrc}
              />
            );
          })}
        </div>
      </div>
      {renderViewer
        ? createPortal(
            <ImageLightbox
              closing={viewerClosing}
              index={viewIndex}
              onClose={() => {
                setOpenIndex(null);
              }}
              onNavigate={(index) => {
                setOpenIndex(index);
              }}
              results={results}
            />,
            document.body,
          )
        : null}
    </>
  );
}
