import { ListTree } from "lucide-react";
import { useMemo } from "react";

import { scrollIntoViewAnimated } from "../../../hooks/index.ts";
import { useZjT } from "../../../i18n/index.ts";
import { extractToc } from "../../../markdown/slug.ts";
import { cn, EYEBROW } from "../../../styles/index.ts";

export interface AnswerTocProps {
  /** The answer's raw markdown (citations and streaming tails stripped —
   *  anything that would leave stray `#` lines is fine to leave in) */
  markdown: string;
  label?: string;
  /** Below this many headings the card renders nothing (a short answer
   *  needs no in-page navigation) */
  minItems?: number;
  className?: string;
}

/** The AI answer's "on this page" rail card: the settled report's h2/h3
 *  outline (the same slug rule MarkdownAnswer stamps onto its headings),
 *  each row an animated jump to the heading in the answer column. It rides
 *  the run rail wherever the host puts its structure/attachments cards —
 *  the report is a long document and the rail is its furniture. */
export function AnswerToc({ markdown, label, minItems = 3, className }: AnswerTocProps) {
  const t = useZjT();
  const items = useMemo(() => extractToc(markdown), [markdown]);
  if (items.length < minItems) {
    return null;
  }
  return (
    <section aria-label={label ?? t("toc.label")} className={cn("mb-5", className)}>
      <p className={cn(EYEBROW, "mb-2 flex items-center gap-1.5")}>
        <ListTree aria-hidden="true" className="size-3.5" />
        {label ?? t("toc.label")}
      </p>
      <ul className="space-y-0.5 border-l border-line">
        {items.map((item) => (
          <li key={item.id}>
            <button
              className={cn(
                "-ml-px block w-full cursor-pointer border-l border-transparent py-1 text-start text-sm text-ink-3 transition-colors hover:border-accent hover:text-ink",
                item.depth === 3 ? "pl-7" : "pl-4",
              )}
              onClick={() => {
                const heading = document.getElementById(item.id);
                if (heading) {
                  scrollIntoViewAnimated(heading);
                }
              }}
              type="button"
            >
              {item.text}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
