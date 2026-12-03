import { CopyButton } from "../components/CopyButton/index.ts";
import { useZjT } from "../i18n/index.ts";
import { cn } from "../styles/index.ts";
import { PrintButton } from "./PrintButton.tsx";

export interface ExportActionsProps {
  /** Markdown source fetched on copy (the `<slug>/index.md` sibling contract) */
  markdownUrl: string;
  /** Printed heading / PDF filename base */
  title: string;
  /** Brand wordmark text & filename prefix */
  brand?: string;
  /** "a4" (default) for flowing content; "deck" for slide sheets */
  paper?: "a4" | "deck";
  /** Brand wordmark line above the printed content (default true) */
  wordmark?: boolean;
  /** Copy button accessibility label; defaults to the package catalog */
  copyLabel?: string;
  className?: string;
}

/** Detail-page export group (copy-markdown + print): the copy fetches the
 *  page's markdown sibling and fails loudly on a non-2xx response; print
 *  honours the deck paper switch. Locked pages simply omit the group. */
export function ExportActions({
  markdownUrl,
  title,
  brand,
  paper = "a4",
  wordmark = true,
  copyLabel,
  className,
}: ExportActionsProps) {
  const t = useZjT();

  return (
    <div className={cn("flex shrink-0 items-center gap-1 pt-1 print-hide", className)}>
      <CopyButton
        className="print-hide"
        label={copyLabel ?? t("post.copyMarkdown")}
        value={() =>
          fetch(markdownUrl).then((resp) => {
            if (!resp.ok) {
              throw new Error(`${resp.status}`);
            }
            return resp.text();
          })
        }
      />
      <PrintButton brand={brand} paper={paper} title={title} wordmark={wordmark} />
    </div>
  );
}
