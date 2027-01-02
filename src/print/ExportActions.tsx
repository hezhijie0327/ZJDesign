import { CopyButton } from "../elements/CopyButton/CopyButton.tsx";
import type { CopyValue } from "../hooks/useCopy.ts";
import { useZjT } from "../i18n/context.tsx";
import { cn } from "../styles/cn.ts";
import { TOOLBAR, TOOLBAR_DIVIDER } from "../styles/fragments.ts";
import { PrintButton } from "./PrintButton.tsx";

export interface ExportActionsProps {
  /** Markdown source fetched on copy (the `<slug>/index.md` sibling contract) */
  markdownUrl?: string;
  /** Markdown copied straight from session memory (the unlocked-envelope
   *  contract — locked posts write no index.md to disk); when set it takes
   *  precedence over markdownUrl. One of the two is required. */
  markdown?: CopyValue;
  /** Printed heading / PDF filename base */
  title: string;
  /** Brand wordmark text & filename prefix */
  brand?: string;
  /** Paper preset for flowing content: "a4" (default — adapts to dialog paper via container queries), fixed "a3"/"a5", or "deck" for 16:9 slide sheets */
  paper?: "a3" | "a4" | "a5" | "deck";
  /** Brand wordmark line above the printed content (default true) */
  wordmark?: boolean;
  /** Copy button accessibility label; defaults to the package catalog */
  copyLabel?: string;
  /** Print button accessible label override forwarded to `PrintButton` */
  printLabel?: string;
  /** Print preview close button label forwarded to `PrintButton` */
  printCloseLabel?: string;
  /** Print preview hint line forwarded to `PrintButton` */
  printHint?: string;
  className?: string;
}

/** Detail-page export group (copy-markdown + print) in ONE shared floating
 *  glass `TOOLBAR` capsule with `TOOLBAR_DIVIDER` (the exact recipe SealedDossier
 *  uses — never bare icon buttons on paper): the copy fetches the page's
 *  markdown sibling and fails loudly on a non-2xx response; print honours the
 *  deck paper switch. Unlocked locked pages pass `markdown` (read from session
 *  memory) instead of the URL — no index.md exists for them on disk. */
export function ExportActions({
  markdownUrl,
  markdown,
  title,
  brand,
  paper = "a4",
  wordmark = true,
  copyLabel,
  printLabel,
  printCloseLabel,
  printHint,
  className,
}: ExportActionsProps) {
  const t = useZjT();

  return (
    <div className={cn(TOOLBAR, "shrink-0 gap-1 px-1.5 py-1 print-hide", className)}>
      <CopyButton
        className="print-hide"
        label={copyLabel ?? t("post.copyMarkdown")}
        value={
          markdown ??
          (() =>
            fetch(markdownUrl ?? "").then((resp) => {
              if (!resp.ok) {
                throw new Error(`${resp.status}`);
              }
              return resp.text();
            }))
        }
      />
      <span aria-hidden="true" className={TOOLBAR_DIVIDER} />
      <PrintButton
        brand={brand}
        closeLabel={printCloseLabel}
        hint={printHint}
        label={printLabel}
        paper={paper}
        title={title}
        wordmark={wordmark}
      />
    </div>
  );
}
