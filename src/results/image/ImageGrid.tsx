// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { useImgFallback } from "../../hooks/index.ts";
import { imageAlt } from "../../lib/format.ts";
import { cn, MEDIA_FAILED } from "../../styles/index.ts";

/** Image results: borderless uniform grid of cropped 7:5 tiles (ONE tile
    size at every rank — the mixed strip's 10.5rem cell reads exactly like
    the full page); the lightbox opens through a portal. */

import { ImageOff } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useExitPresence } from "../../hooks/index.ts";
import { useZjT } from "../../i18n/index.ts";
import type { ResultItem } from "../types.ts";
import { Lightbox } from "./Lightbox.tsx";

function ImageTile({
  results,
  index,
  thumbSrc,
  onOpen,
  onFailed,
}: {
  results: ResultItem[];
  index: number;
  thumbSrc: string;
  onOpen: (index: number) => void;
  onFailed?: () => void;
}) {
  const result = results[index];
  // missing or unloadable thumbnails collapse to a quiet placeholder tile
  // (a hung request gets the same treatment after a grace period)
  const [failed, markFailed, , loaded, markLoaded] = useImgFallback(thumbSrc || undefined, { graceMs: 12000 });
  const reported = useRef(false);
  useEffect(() => {
    // one report per tile: the grid aggregates the count for its notice
    if (failed && !reported.current) {
      reported.current = true;
      onFailed?.();
    }
  }, [failed, onFailed]);
  if (!result) {
    return null;
  }
  if (failed) {
    return (
      <button
        aria-label={imageAlt(result)}
        className={cn(MEDIA_FAILED, "aspect-[7/5] w-full rounded-xl")}
        data-ai-url={result.url}
        onClick={() => {
          onOpen(index);
        }}
        type="button"
      >
        <ImageOff className="size-8" />
      </button>
    );
  }
  return (
    <button
      aria-label={imageAlt(result)}
      className={`group relative block aspect-[7/5] w-full overflow-hidden rounded-xl bg-surface-2 transition-opacity ${
        loaded ? "opacity-100" : "opacity-70 animate-pulse-soft"
      }`}
      data-ai-url={result.url}
      onClick={() => {
        onOpen(index);
      }}
      type="button"
    >
      <img
        alt={imageAlt(result)}
        className={`size-full object-cover transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"}`}
        decoding="async"
        fetchPriority={index < 4 ? "high" : undefined}
        loading={index < 4 ? "eager" : "lazy"}
        onError={() => {
          markFailed();
          markLoaded(true);
        }}
        onLoad={() => {
          markLoaded(true);
        }}
        src={thumbSrc}
      />
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-scrim/60 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
      <span className="pointer-events-none absolute inset-x-2 bottom-2 line-clamp-2 text-xs font-medium leading-4 text-white opacity-0 transition-opacity group-hover:opacity-100">
        {result.title_text}
      </span>
    </button>
  );
}

/** Borderless uniform grid: pure images, info only on hover. */
export function ImageGrid({ results: rawResults }: { results: ResultItem[] }) {
  // stray non-image entries (engine hiccups returning bare dicts) are
  // dropped here -- the detection is tolerant, so the grid is the filter
  const results = rawResults.filter((result) => result.template === "images" || result.thumbnail_src || result.img_src);
  const t = useZjT();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  // the viewer keeps fading after the index clears; the last index feeds the
  // exit render so the image does not vanish mid-fade
  const { render: renderViewer, closing: viewerClosing } = useExitPresence(openIndex !== null, 200);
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
      <div className="@container">
        <div className="grid grid-cols-2 gap-2 @[27rem]:grid-cols-3 @[40rem]:grid-cols-4 @[48rem]:grid-cols-5 @5xl:grid-cols-6">
          {results.map((result, index) => {
            const thumbSrc = result.thumbnail_src || result.img_src || "";
            return (
              <ImageTile
                index={index}
                key={`${result.url}-${index}`}
                onFailed={() => reportFailed(`${result.url}-${index}`)}
                onOpen={setOpenIndex}
                results={results}
                thumbSrc={thumbSrc}
              />
            );
          })}
        </div>
      </div>
      {renderViewer
        ? createPortal(
            <Lightbox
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
