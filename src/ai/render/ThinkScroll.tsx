// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

// KaTeX typography for the math pipeline (lazy-loaded plugins, css is small
// enough to ride the results stylesheet; the woff2 fonts load on demand)
import "katex/dist/katex.min.css";

import { Copy } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { useTailFollow } from "../../hooks/index.ts";
import { useZjT } from "../../i18n/index.ts";
import { HOVER_CHIP, READ_PANE } from "../../styles/index.ts";
import { useCopyToast } from "../copy.ts";

/** The streaming ANSWER's bounded pane: the growth lives INSIDE the
    scroll box (tail-follow like the think pane; scrolling back unpins,
    the bottom re-pins) -- an uncapped streaming card sits ABOVE the
    result list and pushed it down on every delta (the audit's CLS
    finding).  THE SETTLE EASE: when the write finishes the cap does not
    SNAP off (the full answer slamming open under the reader's eye was a
    visible jolt) -- the pane pins its streaming height, eases the
    max-height to the settled document height, and only then drops the
    cap entirely (the Snippet reveal mechanics).  The pane stays MOUNTED
    across the settle (the host renders the same answer through it) -- the
    ease lives here, so a branch swap that unmounts the pane would kill
    it. */
export function AnswerStreamPane({ active, children }: { active: boolean; children: ReactNode }) {
  const { onScroll, ref } = useTailFollow<HTMLDivElement>(active);
  const [capped, setCapped] = useState(true);
  const modeRef = useRef<"stream" | "settled">("stream");
  useEffect(() => {
    // edge-triggered: fires on flips AND on a settled first mount (a
    // cached/failed overview renders its full answer through the pane)
    const settled = !active;
    if (modeRef.current === (settled ? "settled" : "stream")) {
      return;
    }
    modeRef.current = settled ? "settled" : "stream";
    if (!settled) {
      setCapped(true); // a regenerate restarts capped
      return;
    }
    const el = ref.current;
    if (!el) {
      setCapped(false);
      return;
    }
    const pinned = el.clientHeight;
    if (el.scrollHeight <= pinned + 1) {
      setCapped(false); // the answer fit the preview: nothing to ease
      return;
    }
    // pin the streaming height, then ease to the full document height
    el.style.maxHeight = `${pinned}px`;
    el.style.overflow = "hidden";
    el.style.scrollBehavior = "auto";
    const settle = () => {
      el.style.transition = "";
      el.style.maxHeight = "";
      el.style.overflow = "";
      el.style.scrollBehavior = "";
      el.removeEventListener("transitionend", settle);
      setCapped(false);
    };
    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        el.style.transition = "max-height 300ms ease-out";
        el.style.maxHeight = `${el.scrollHeight}px`;
      });
    });
    el.addEventListener("transitionend", settle);
    const fallback = setTimeout(settle, 600); // a starved compositor must not freeze the cap
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(fallback);
      el.removeEventListener("transitionend", settle);
    };
  }, [active, ref]);
  return (
    <div className={capped ? "max-h-56 overflow-y-auto overscroll-contain" : ""} onScroll={onScroll} ref={ref}>
      {children}
    </div>
  );
}

export function ThinkScroll({ active, text }: { active: boolean; text: string }) {
  const t = useZjT();
  const copyToast = useCopyToast();
  // tail-follow must not fight the reader: while streaming the tail is
  // followed ONLY until the user scrolls away from it; scrolling back to
  // the bottom re-pins (the classic live-log pattern) — the package
  // useTailFollow owns the pin/unpin state machine
  const { onScroll, ref } = useTailFollow<HTMLDivElement>(active);
  return (
    <div className="group relative">
      <div
        // the machine-voice chrome: the reasoning stream sits on the same
        // boxed ground as the reading pane and the args debug pane -- THINK
        // (12px ink-3 on surface-2) vs CONTENT (14px ink on the plain
        // ground) distinguishes at a glance
        className={`${READ_PANE} max-h-40 overflow-y-auto overscroll-contain px-3 text-ink-3`}
        dir="auto"
        onScroll={onScroll}
        ref={ref}
      >
        {text.trim()}
      </div>
      {/* the corner copy chip (the CodeBlock pattern): the reasoning is
          feed material the user carries elsewhere */}
      <button
        aria-label={t("copy")}
        className={`absolute end-2 top-2 ${HOVER_CHIP}`}
        onClick={() => {
          copyToast(text.trim());
        }}
        title={t("copy")}
        type="button"
      >
        <Copy aria-hidden="true" className="size-3.5" />
      </button>
    </div>
  );
}
