// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { ChevronDown } from "lucide-react";
import { type ReactNode, useEffect, useId, useRef, useState } from "react";

import { Button } from "../../atoms/Button/Button.tsx";
import { useMotionAllowed } from "../../hooks/motion.ts";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { scheduleClampFrame } from "./clampEase.ts";

const DEFAULT_CLAMP_BUTTON_CLASS =
  "mt-2 inline-flex h-8 items-center justify-center gap-1 rounded-full border border-line bg-surface px-3 text-control text-ink-2 transition-colors hover:border-accent hover:text-accent";

export interface ClampRevealProps {
  /** false while the content is still growing (streaming): never clamp */
  active?: boolean;
  /** Extra classes on the expand/collapse pill (defaults to the outlined control pill) */
  buttonClassName?: string;
  /** extra classes on the capped wrapper (spacing) */
  className?: string;
  children: ReactNode;
  /** collapsed preview height in px */
  previewPx: number;
  /** the gradient's `from-*` color class — must match the ground BEHIND the
      capped content (surface cards keep the default; page-ground content
      passes `from-bg`) */
  scrimClassName?: string;
  /** Accessible labels for the toggle (defaults from the misc.* catalog) */
  labels?: { expand?: string; collapse?: string };
}

/**
 * Clamp-and-reveal disclosure for long content (infobox abstract, AI
 * overview): the content shows a fixed-height preview with a gradient scrim
 * and one full-width expand pill.
 *
 * Expanding animates max-height to the measured content height and lifts the
 * cap entirely once the ease has played (late growth -- a diagram that renders
 * after the measurement, fonts, view switches -- must never sit under a stale
 * cap); collapsing re-applies the cap at the fresh content height first, so
 * the ease down to the preview interpolates instead of snapping.
 *
 * max-height cannot transition to `none`, which is why the expanded state
 * pins a real pixel value kept current by a ResizeObserver (+1 guards against
 * sub-pixel rounding clipping the last text line).  Content that fits the
 * preview renders without clamp, scrim or toggle.  While `active` is false
 * (a stream still growing) the height simply follows the content.
 * Motion disallowed (`useMotionAllowed` false) settles immediately without
 * frame choreography or height transitions.
 */
export function ClampReveal({
  active = true,
  buttonClassName,
  className = "",
  children,
  previewPx,
  scrimClassName = "from-surface",
  labels,
}: ClampRevealProps) {
  const t = useZjT();
  const motionAllowed = useMotionAllowed();
  const expandLabel = labels?.expand ?? t("misc.expand");
  const collapseLabel = labels?.collapse ?? t("misc.collapse");
  const [expanded, setExpanded] = useState(false);
  const [capless, setCapless] = useState(false);
  const contentId = useId();
  const contentRef = useRef<HTMLDivElement>(null);
  const cancelFrameRef = useRef<(() => void) | null>(null);
  const [contentPx, setContentPx] = useState<number | null>(null);

  // the measured node is mounted by the time this component renders (callers
  // render it with the content), so a mount-only observer is enough
  useEffect(() => {
    const el = contentRef.current;
    if (!el || typeof ResizeObserver === "undefined") {
      return;
    }
    const ro = new ResizeObserver(() => {
      setContentPx(Math.ceil(el.getBoundingClientRect().height) + 1);
    });
    ro.observe(el);
    return () => {
      ro.disconnect();
    };
  }, []);

  useEffect(() => () => cancelFrameRef.current?.(), []);

  // unmeasured content is assumed tall: the toggle exists from the first
  // frame instead of popping in after the observer's first tick
  const needsClamp = active && (contentPx === null || contentPx > previewPx + 24);

  const toggle = () => {
    cancelFrameRef.current?.();
    cancelFrameRef.current = null;
    if (!motionAllowed) {
      setCapless(!expanded);
      setExpanded(!expanded);
      return;
    }
    setCapless(false);
    if (expanded) {
      // let the wrapper re-apply the pixel cap at the current height before
      // the collapsed state eases down to the preview
      cancelFrameRef.current = scheduleClampFrame(() => {
        setExpanded(false);
        cancelFrameRef.current = null;
      }, true);
    } else {
      setExpanded(true);
    }
  };

  return (
    <>
      {/* overflow-hidden stays on in both states (without it inner margins
          collapse through the wrapper when expanded); flow-root keeps the
          inner's first-child margin inside the measured box */}
      <div
        className={cn(
          "relative overflow-hidden",
          needsClamp && motionAllowed && "transition-[max-height] dur-base ease-standard",
          className,
        )}
        id={contentId}
        onTransitionEnd={(event) => {
          if (event.target === event.currentTarget && event.propertyName === "max-height" && expanded) {
            setCapless(true);
          }
        }}
        style={{
          maxHeight: needsClamp ? (expanded ? (capless ? undefined : (contentPx ?? previewPx)) : previewPx) : undefined,
        }}
      >
        <div className="relative flow-root" ref={contentRef}>
          {children}
        </div>
        {needsClamp ? (
          <div
            className={cn(
              "pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t to-transparent transition-opacity dur-base",
              scrimClassName,
              expanded ? "opacity-0" : "opacity-100",
            )}
            data-zjs-clamp-scrim=""
          />
        ) : null}
      </div>
      {needsClamp ? (
        <Button
          variant="bare"
          aria-controls={contentId}
          aria-expanded={expanded}
          className={buttonClassName ?? DEFAULT_CLAMP_BUTTON_CLASS}
          onClick={toggle}
          type="button"
        >
          {expanded ? collapseLabel : expandLabel}
          <ChevronDown
            aria-hidden="true"
            className={cn("size-3.5 transition-transform dur-base ease-standard", expanded && "rotate-180")}
          />
        </Button>
      ) : null}
    </>
  );
}
