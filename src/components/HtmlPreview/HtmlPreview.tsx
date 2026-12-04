import { cn } from "../../styles/index.ts";

export interface HtmlPreviewProps {
  /** The HTML document / fragment to render (sandboxed, no scripts) */
  html: string;
  height?: number;
  className?: string;
  title?: string;
}

/** HtmlPreview: untrusted HTML rendered in a sandboxed iframe (no scripts,
 *  no same-origin) — the pasted-snippet / email-HTML face. */
export function HtmlPreview({ html, height = 240, className, title }: HtmlPreviewProps) {
  return (
    <iframe
      className={cn("w-full rounded-xl border border-line bg-surface", className)}
      sandbox="allow-same-origin"
      srcDoc={html}
      style={{ height }}
      title={title ?? "HTML preview"}
    />
  );
}
