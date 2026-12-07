import { ChevronDown } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";

import { useZjT } from "../../i18n/index.ts";
import { cn, META_TOGGLE } from "../../styles/index.ts";

/** Collapsed snippet preview: 2 lines of text-sm/leading-relaxed (22.75px
 *  each) — 46px is the exact rendered height, so the ease lands without a
 *  final snap when the clamp takes over. */
const SNIPPET_PREVIEW_PX = 46;

export interface SnippetProps {
  /** Sanitized inline HTML (the build pipeline's product — callers own the
   *  sanitization) */
  contentHtml: string;
  className?: string;
  /** the paragraph's own type classes — compact cards drop to the 13px
   *  tier while result cards keep the 14px body default */
  textClass?: string;
  /** Accessible labels (defaults from the built-in misc.* catalog) */
  labels?: { expand?: string; collapse?: string };
}

/** The snippet clamp: a text paragraph that collapses to a two-line
 *  line-clamped preview and eases to the full text through a pixel-maxheight
 *  animation (double-rAF, the family fold's ease). The expand control only
 *  exists when the text actually overflows — re-measured whenever the
 *  collapsed box re-flows (a rail appearing, container queries changing the
 *  column width). New content resets to the collapsed preview. */
export function Snippet({
  contentHtml,
  className = "",
  textClass = "text-sm leading-relaxed text-ink-2",
  labels,
}: SnippetProps) {
  const t = useZjT();
  const expandLabel = labels?.expand ?? t("misc.expand");
  const collapseLabel = labels?.collapse ?? t("misc.collapse");
  const ref = useRef<HTMLParagraphElement | null>(null);
  const [overflow, setOverflow] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [clamped, setClamped] = useState(true);
  /** pixel cap while the expand/collapse ease plays (null = unbounded) */
  const [animPx, setAnimPx] = useState<number | null>(null);

  // new content resets to the collapsed preview
  // biome-ignore lint/correctness/useExhaustiveDependencies: contentHtml keys the reset — re-run only when the snippet text changes
  useLayoutEffect(() => {
    setExpanded(false);
    setClamped(true);
    setAnimPx(null);
    setOverflow(false);
  }, [contentHtml]);

  // overflow = the text needs more than the 2-line preview; re-checked
  // whenever the collapsed box re-flows (rail appearing, container queries
  // change the column width).  Only the collapsed idle state measures —
  // touching the states mid-ease would kill the animation, and an expanded
  // snippet simply keeps its toggle.
  // biome-ignore lint/correctness/useExhaustiveDependencies: contentHtml is the commit key — the fresh text must be re-measured
  useLayoutEffect(() => {
    if (expanded || animPx !== null || !clamped) {
      return;
    }
    const el = ref.current;
    if (!el) {
      return;
    }
    setOverflow(el.scrollHeight > el.clientHeight + 1);
    const ro = new ResizeObserver(() => {
      setOverflow(el.scrollHeight > el.clientHeight + 1);
    });
    ro.observe(el);
    return () => {
      ro.disconnect();
    };
  }, [contentHtml, expanded, animPx, clamped]);

  const easeFrames = (apply: () => void) => {
    requestAnimationFrame(() => {
      requestAnimationFrame(apply);
    });
  };

  const toggle = () => {
    const el = ref.current;
    if (!el) {
      return;
    }
    if (expanded) {
      // collapse: pin the full height, ease down to the preview, re-clamp at
      // the end (the label flips immediately)
      setAnimPx(el.scrollHeight);
      easeFrames(() => {
        setAnimPx(SNIPPET_PREVIEW_PX);
      });
    } else {
      // expand: pin the preview height, lift the clamp, ease up, drop the cap
      setAnimPx(el.clientHeight);
      easeFrames(() => {
        setClamped(false);
        setAnimPx(el.scrollHeight);
      });
    }
    setExpanded(!expanded);
  };

  return (
    <div className={cn("relative", className)}>
      <p
        className={`${textClass} transition-[max-height] duration-300 ease-out ${
          clamped && animPx === null ? "line-clamp-2 min-h-[3.25em]" : ""
        }`}
        // biome-ignore lint/security/noDangerouslySetInnerHtml: the content pipeline's escaped inline html (build-time product, same channel as the Prose body)
        dangerouslySetInnerHTML={{ __html: contentHtml }}
        dir="auto"
        onTransitionEnd={(event) => {
          if (event.propertyName !== "max-height") {
            return;
          }
          if (expanded) {
            setAnimPx(null); // fully revealed: late growth must not sit under a stale cap
          } else {
            setClamped(true);
            setAnimPx(null);
          }
        }}
        ref={ref}
        style={{ maxHeight: animPx ?? undefined }}
      />
      {overflow && !expanded ? (
        // the collapsed toggle FLOATS over the second line's tail: a fixed
        // 2-line slot (min-h above) keeps every collapsed card the same
        // height, and a short one holds its slot instead of shrinking.  The
        // gradient seat fades the text under the toggle; the hover card
        // color swaps the gradient's base through the group.
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 end-0 h-6 w-24 bg-gradient-to-t from-bg via-bg/90 to-transparent group-hover:from-surface group-hover:via-surface/90"
          />
          <button
            aria-expanded={false}
            className="absolute bottom-0 end-0 flex min-h-6 items-center gap-1 text-xs text-ink-3 transition-colors hover:text-ink"
            onClick={toggle}
            type="button"
          >
            {expandLabel}
            <ChevronDown className="size-3 shrink-0" />
          </button>
        </>
      ) : null}
      {expanded ? (
        <button aria-expanded={expanded} className={cn(META_TOGGLE, "mt-0.5 text-xs")} onClick={toggle} type="button">
          {collapseLabel}
          <ChevronDown className="size-3 shrink-0 rotate-180" />
        </button>
      ) : null}
    </div>
  );
}
