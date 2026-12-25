import { ImageOff } from "lucide-react";
import { type ComponentPropsWithRef, type ReactNode, type SyntheticEvent, useCallback } from "react";
import { useImgFallback } from "../../hooks/useImgFallback.ts";
import { cn } from "../../styles/cn.ts";
import { MEDIA_FAILED } from "../../styles/fragments.ts";

export interface ImageProps extends Omit<ComponentPropsWithRef<"img">, "src" | "onLoad" | "onError"> {
  src?: string;
  /** Classes on the live <img> */
  className?: string;
  /** Slot classes on the failed tile (keep layout geometry unchanged) */
  fallbackClassName?: string;
  /** Custom failure glyph/node inside the failed tile (defaults to ImageOff) */
  fallback?: ReactNode;
  /** Named object-fit shape */
  fit?: "cover" | "contain";
  /** Show alt caption under the failure glyph */
  caption?: boolean;
  /** Render nothing on failure (explicit opt-out policy — keep slot via caller) */
  hideOnError?: boolean;
  /** Hung-request grace window in ms (armed once fetch starts) */
  graceMs?: number;
  /** eager = loading="eager" (LCP images); default loading="lazy" */
  eager?: boolean;
  loading?: "eager" | "lazy";
  /** Opacity fade-in once loaded (default true) */
  fade?: boolean;
  onLoad?: (event: SyntheticEvent<HTMLImageElement>) => void;
  onError?: (event: SyntheticEvent<HTMLImageElement>) => void;
}

/** The ONE load-aware image atom (replaces parallel loaders): rides
 *  `useImgFallback` (src-change reset, pre-hydration dead-image rearm, ref-wired
 *  grace clock so loaded images never expire into fallback), renders a bare
 *  `<img>` while loading/loaded (all native <img> props — data-*, srcSet, sizes,
 *  width/height strings, style, handlers — pass straight through) so parent
 *  layout slots and inline contexts never break, and swaps to the
 *  `data-media-failed` slot tile on failure. */
export function Image({
  src,
  alt = "",
  className,
  fallbackClassName,
  fallback,
  fit = "cover",
  caption = false,
  hideOnError = false,
  graceMs,
  eager = false,
  loading,
  decoding = "async",
  fetchPriority,
  fade = true,
  onLoad,
  onError,
  ref: callerRef,
  ...rest
}: ImageProps) {
  const [failed, markFailed, ref, loaded, markLoaded] = useImgFallback(src, { graceMs });

  const mergedRef = useCallback(
    (node: HTMLImageElement | null) => {
      const cleanupFallback = ref(node);
      if (typeof callerRef === "function") callerRef(node);
      else if (callerRef) (callerRef as { current: HTMLImageElement | null }).current = node;
      return () => {
        cleanupFallback?.();
        if (typeof callerRef === "function") callerRef(null);
        else if (callerRef) (callerRef as { current: HTMLImageElement | null }).current = null;
      };
    },
    [ref, callerRef],
  );

  if (failed) {
    if (hideOnError) return null;
    return (
      <span
        {...(alt ? { "aria-label": alt, role: "img" } : { "aria-hidden": true })}
        className={cn(MEDIA_FAILED, fallbackClassName)}
        data-media-failed=""
      >
        {fallback ?? <ImageOff aria-hidden="true" className="size-4" />}
        {caption && alt ? <span className="px-4 text-center text-xs">{alt}</span> : null}
      </span>
    );
  }
  return (
    <img
      {...rest}
      alt={alt}
      className={cn(
        "transition-opacity dur-base",
        fit === "cover" ? "object-cover" : "object-contain",
        fade && (loaded ? "opacity-100" : "opacity-0"),
        className,
      )}
      decoding={decoding}
      fetchPriority={fetchPriority}
      loading={loading ?? (eager ? "eager" : "lazy")}
      onError={(event) => {
        markFailed();
        onError?.(event);
      }}
      onLoad={(event) => {
        markLoaded(true);
        onLoad?.(event);
      }}
      ref={mergedRef}
      src={src}
    />
  );
}
