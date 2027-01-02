import { ChevronDown } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

import { Button } from "../../atoms/Button/Button.tsx";
import { useMotionAllowed } from "../../hooks/motion.ts";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { CHIP_META_OUTLINE, META_TOGGLE } from "../../styles/fragments.ts";
import { scheduleClampFrame } from "../ClampReveal/clampEase.ts";

/** Collapsed snippet preview: 2 lines of text-sm/leading-relaxed (22.75px
 *  each) — 46px is the exact rendered height, so the ease lands without a
 *  final snap when the clamp takes over. */
const SNIPPET_PREVIEW_PX = 46;

const CLAMP_CLASS: Record<number, string> = {
  1: "line-clamp-1",
  2: "line-clamp-2",
  3: "line-clamp-3",
  4: "line-clamp-4",
};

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
  /** Reserve the toggle row even when nothing overflows (default true —
   *  the source-card list's uniform anatomy). Lists of short single-line
   *  rows (the plan card) pass false: the reserved 24px under every row
   *  reads as unexplained spacing. */
  reserveSpace?: boolean;
  /** Collapsed pixel target for the height ease — pass the rendered height
   *  of `clampLines` lines of `textClass` (default 46px = 2 lines of text-sm
   *  leading-relaxed; pass 40 with `text-xs leading-5`). */
  previewPx?: number;
  /** Collapsed line count (default 2) — taller cards raise it so short
   *  snippets fill the increased height before exposing the show-more toggle. */
  clampLines?: number;
  /** Card contexts use the compact outline meta-chip toggle (the same
   *  show-more control as ClampReveal / FoldedChips), not the bare text one. */
  chipToggle?: boolean;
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
  reserveSpace = true,
  previewPx = SNIPPET_PREVIEW_PX,
  clampLines = 2,
  chipToggle = false,
}: SnippetProps) {
  const t = useZjT();
  const motionAllowed = useMotionAllowed();
  const cancelFrameRef = useRef<(() => void) | null>(null);
  useEffect(() => () => cancelFrameRef.current?.(), []);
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
  }, [contentHtml, previewPx, clampLines]);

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
    if (!motionAllowed) {
      apply();
      return;
    }
    cancelFrameRef.current = scheduleClampFrame(apply, true);
  };

  const toggle = () => {
    const el = ref.current;
    if (!el) {
      return;
    }
    cancelFrameRef.current?.();
    cancelFrameRef.current = null;
    const nextExpanded = !expanded;
    if (!motionAllowed) {
      setClamped(!nextExpanded);
      setAnimPx(null);
      setExpanded(nextExpanded);
      return;
    }
    if (expanded) {
      // collapse: pin the full height, ease down to the preview, re-clamp at
      // the end (the label flips immediately)
      setAnimPx(el.scrollHeight);
      easeFrames(() => {
        setAnimPx(previewPx);
      });
    } else {
      // expand: pin the preview height, lift the clamp, ease up, drop the cap
      setAnimPx(el.clientHeight);
      easeFrames(() => {
        setClamped(false);
        setAnimPx(el.scrollHeight);
      });
    }
    setExpanded(nextExpanded);
  };

  return (
    <div className={className}>
      <p
        className={cn(
          textClass,
          animPx !== null && "overflow-hidden",
          motionAllowed && "transition-[max-height] dur-base",
          clamped &&
            animPx === null &&
            (clampLines === 2 ? "line-clamp-2 min-h-[3.25em]" : (CLAMP_CLASS[clampLines] ?? "line-clamp-2")),
        )}
        // biome-ignore lint/security/noDangerouslySetInnerHtml: the content pipeline's escaped inline html (build-time product, same channel as the Prose body)
        dangerouslySetInnerHTML={{ __html: contentHtml }}
        dir="auto"
        onTransitionEnd={(event) => {
          if (event.target !== event.currentTarget || event.propertyName !== "max-height") {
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
        style={{
          maxHeight: animPx ?? undefined,
          minHeight: clamped && animPx === null && clampLines !== 2 ? previewPx : undefined,
        }}
      />
      {/* the toggle row is a FIXED slot by default (the owner's call,
          2026-12): a card grows NO row whether or not its snippet
          overflows, so every card in one list stands the same height.
          reserveSpace={false} drops the slot (the plan card's one-line
          rows: a reserved 24px under each read as unexplained spacing).
          ONE in-flow row below the preview, expand and collapse on the
          SAME left-aligned seat (ClampReveal's language). */}
      {reserveSpace || overflow ? (
        <div className={cn("mt-0.5", reserveSpace && "min-h-6")}>
          {overflow ? (
            <Button
              variant="bare"
              aria-expanded={expanded}
              className={chipToggle ? CHIP_META_OUTLINE : cn(META_TOGGLE, "text-control")}
              onClick={toggle}
              type="button"
            >
              {expanded ? collapseLabel : expandLabel}
              <ChevronDown
                aria-hidden="true"
                className={cn("size-3 shrink-0 transition-transform dur-base ease-standard", expanded && "rotate-180")}
              />
            </Button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
