import { ListTree } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Popover } from "../../../elements/Popover/Popover.tsx";
import { scrollIntoViewAnimated } from "../../../hooks/index.ts";
import { useZjT } from "../../../i18n/index.ts";
import { extractToc } from "../../../markdown/slug.ts";
import { cn, EYEBROW } from "../../../styles/index.ts";

export interface AnswerTocProps {
  /** The answer's raw markdown (citations and streaming tails stripped —
   *  anything that would leave stray `#` lines is fine to leave in) */
  markdown: string;
  label?: string;
  /** Below this many headings the toc renders nothing (a short answer
   *  needs no in-page navigation) */
  minItems?: number;
  /** "card" (default) is the rail card; "floating" is the phones' trigger —
   *  a glass FAB docked above the host's bottom furniture that opens the
   *  outline as an anchored panel (dock adjustments ride className) */
  variant?: "card" | "floating";
  className?: string;
}

/** The AI answer's "on this page": the settled report's h2/h3 outline (the
 *  same slug rule MarkdownAnswer stamps onto its headings), each row an
 *  animated jump to the heading in the answer column. "card" rides the run
 *  rail wherever the host puts its structure/attachments cards; "floating"
 *  keeps phones covered, where the rail stacks below a full screen of
 *  report and would bury the outline after the body. */
export function AnswerToc({ markdown, label, minItems = 3, variant = "card", className }: AnswerTocProps) {
  const t = useZjT();
  const items = useMemo(() => extractToc(markdown), [markdown]);
  const fabRef = useRef<HTMLButtonElement>(null);
  const [floatingOpen, setFloatingOpen] = useState(false);
  if (items.length < minItems) {
    return null;
  }

  if (variant === "floating") {
    // PORTAL to the body: hosts wrap answers in transformed ancestors
    // (stream animations, draggable docks) — a fixed FAB inside one would
    // position against that ancestor and land mid-document.
    return createPortal(
      <div className={cn("fixed end-4 z-40 bottom-[calc(10.5rem+env(safe-area-inset-bottom))] print-hide", className)}>
        <button
          ref={fabRef}
          aria-expanded={floatingOpen}
          aria-label={label ?? t("toc.label")}
          className="grid size-11 place-items-center rounded-full border border-glass-line bg-glass text-ink-2 shadow-pop backdrop-blur-md transition-transform active:scale-[0.97]"
          onClick={() => setFloatingOpen(!floatingOpen)}
          type="button"
        >
          <ListTree aria-hidden="true" className="size-5" />
        </button>
        <Popover open={floatingOpen} onClose={() => setFloatingOpen(false)} anchorRef={fabRef} side="top" align="end">
          <ul className="space-y-0.5 p-3">
            {items.map((item) => (
              <li key={item.id}>
                <button
                  className={cn(
                    "block w-full cursor-pointer py-1 text-start text-sm text-ink-3 transition-colors hover:text-ink",
                    item.depth === 3 ? "ps-7" : "ps-2",
                  )}
                  onClick={() => {
                    setFloatingOpen(false);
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
        </Popover>
      </div>,
      document.body,
    );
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
