import { cn } from "../styles/cn.ts";

export interface MediaEmbedProps {
  /** Embeddable player URL (YouTube embed / bilibili player / any iframe src) */
  src: string;
  /** Accessible title of the embedded content (required for iframes) */
  title: string;
  /** Native iframe lazy loading near the viewport (default on); `src` is always set */
  lazy?: boolean;
  className?: string;
  /** Optional classes on the inner iframe (e.g. rounded-none inside a tile overlay) */
  iframeClassName?: string;
}

/** The family embed frame: a 16:9 hairline rounded shell around an external
 *  player iframe (YouTube / bilibili / …), native-lazy-loaded and sandboxed.
 *  `src` is always bound and `lazy` maps to native `loading="lazy"` so no
 *  external script/IntersectionObserver is needed for the frame to load. */
export function MediaEmbed({ src, title, lazy = true, className, iframeClassName }: MediaEmbedProps) {
  return (
    <div className={cn("my-3 aspect-video w-full overflow-hidden rounded-card border border-line bg-black", className)}>
      <iframe
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        className={cn("h-full w-full rounded-[calc(var(--radius-card)-1px)]", iframeClassName)}
        loading={lazy ? "lazy" : "eager"}
        referrerPolicy="strict-origin-when-cross-origin"
        sandbox="allow-scripts allow-same-origin allow-presentation allow-popups"
        src={src}
        title={title}
      />
    </div>
  );
}
