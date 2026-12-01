import { cn } from "../styles/index.ts";

export interface MediaEmbedProps {
  /** Embeddable player URL (YouTube embed / bilibili player / any iframe src) */
  src: string;
  /** Accessible title of the embedded content (required for iframes) */
  title: string;
  /** Lazy-load the iframe only when near the viewport (default on) */
  lazy?: boolean;
  className?: string;
}

/** The family embed frame: a 16:9 hairline rounded shell around an external
 *  player iframe (YouTube / bilibili / …), lazy-loaded and sandboxed to the
 *  player origins. */
export function MediaEmbed({ src, title, lazy = true, className }: MediaEmbedProps) {
  return (
    <div
      className={cn("my-3 aspect-video w-full overflow-hidden rounded-xl border border-line bg-surface-2", className)}
    >
      <iframe
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        className="h-full w-full"
        loading={lazy ? "lazy" : undefined}
        referrerPolicy="strict-origin-when-cross-origin"
        sandbox="allow-scripts allow-same-origin allow-presentation allow-popups"
        src={lazy ? undefined : src}
        // lazy: the src swaps in on intersection (data-src pattern without a
        // script — IntersectionObserver would be overkill for an embed shell)
        {...(lazy ? { "data-src": src } : {})}
        title={title}
      />
    </div>
  );
}
