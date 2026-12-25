import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";

export interface HtmlPreviewProps {
  /** The HTML document / fragment to render (sandboxed, no scripts) */
  html: string;
  height?: number;
  className?: string;
  title?: string;
}

/** HtmlPreview: untrusted HTML rendered in a fully sandboxed iframe
 *  (`sandbox=""` — scripts AND same-origin both blocked, matching the
 *  documented isolation contract; never `allow-same-origin` on `srcDoc`
 *  which would let the document reach into the parent origin). */
export function HtmlPreview({ html, height = 240, className, title }: HtmlPreviewProps) {
  const t = useZjT();
  return (
    <iframe
      className={cn("w-full rounded-card border border-line bg-surface", className)}
      sandbox=""
      srcDoc={html}
      style={{ height }}
      title={title ?? t("htmlPreview.title")}
    />
  );
}
