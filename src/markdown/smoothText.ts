// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/** The smooth streaming reveal (the @lobehub/streamdown "smoothing"
    doctrine): the wire delivers an answer in irregular chunks, so the tail
    text would pop in bursts.  This hook holds the backlog behind a steady
    character pace while the stream is open — `balanced` (default) or the
    softer `silky` — and returns the text verbatim once it has settled (a
    finished answer never keeps typing), or immediately under `realtime`.
    Timer-driven on purpose: rAF is suspended in occluded tabs and never
    fires in the in-app webview, so a rAF-only tween would strand the
    reveal mid-way there. */

import { useEffect, useRef, useState } from "react";

import { useMotionAllowed } from "../hooks/motion.ts";

export type SmoothPreset = "realtime" | "balanced" | "silky";

interface Pace {
  /** steady characters-per-second while the stream is live */
  base: number;
  /** the ceiling backlog pressure may push the pace to */
  max: number;
}

const PACES: Record<Exclude<SmoothPreset, "realtime">, Pace> = {
  balanced: { base: 36, max: 220 },
  silky: { base: 24, max: 150 },
};

const TICK_MS = 48;
/** A jump larger than this is not a stream delta (an initial payload, a
    replay, a regenerate): snap to the whole text instead of typing it. */
const LARGE_APPEND = 160;

function baselineOfPreset(preset: SmoothPreset): Pace {
  return preset === "silky" ? PACES.silky : PACES.balanced;
}

/** Pull a cut that landed INSIDE an inline markdown construct forward to the
    construct's closing mark when the visible text already carries it (a
    half `[1](#ref-1` link or an unpaired `**` renders as literal
    punctuation for a tick).  Only ever moves forward — an unclosed
    construct on the wire itself keeps the old behaviour (the tail
    hold-back owns it). */
export function settleRevealBound(text: string, n: number): number {
  let out = Math.max(0, Math.min(n, text.length));
  for (let pass = 0; pass < 3 && out > 0 && out < text.length; pass += 1) {
    const before = text.slice(0, out);
    const start = before.lastIndexOf("\n") + 1;
    const line = before.slice(start);
    let next = out;

    const link = /\[[^\]]*\]\([^)\s]*$/.exec(line);
    if (link) {
      const open = start + link.index;
      const close = text.indexOf(")", open);
      if (close !== -1 && close - open <= 600) {
        next = Math.max(next, close + 1);
      }
    }

    const tail = text.slice(start, next);
    if ((tail.match(/\*\*/g) ?? []).length % 2 === 1) {
      const close = text.indexOf("**", next);
      if (close !== -1 && close - start <= 600) {
        next = Math.max(next, close + 2);
      }
    }

    // inline code (a fenced block's triple backtick is left to holdBackTail)
    const tail2 = text.slice(start, next);
    if (!tail2.includes("```") && (tail2.match(/`/g) ?? []).length % 2 === 1) {
      const close = text.indexOf("`", next);
      if (close !== -1 && close - start <= 600) {
        next = Math.max(next, close + 1);
      }
    }

    if (next === out) {
      break;
    }
    out = Math.min(next, text.length);
  }
  return out;
}

/** The smooth streaming reveal.  Returns the visible prefix of `text`. */
export function useSmoothText(text: string, settled: boolean, preset: SmoothPreset = "balanced"): string {
  const motionAllowed = useMotionAllowed();
  const enabled = !settled && preset !== "realtime" && motionAllowed;
  const [shown, setShown] = useState(text.length);
  const shownRef = useRef(shown);
  const targetRef = useRef(text);
  const prevRef = useRef(text);
  const lastTsRef = useRef(0);

  shownRef.current = shown;
  targetRef.current = text;

  // a changed text: a stream delta keeps the reveal going; a replaced /
  // shrunk / oversized text snaps straight to the whole thing
  useEffect(() => {
    const prev = prevRef.current;
    prevRef.current = text;
    if (!enabled) {
      shownRef.current = text.length;
      setShown(text.length);
      return;
    }
    if (!text.startsWith(prev) || text.length < shownRef.current || text.length - shownRef.current > LARGE_APPEND) {
      shownRef.current = text.length;
      setShown(text.length);
    }
  }, [text, enabled]);

  // the paced reveal tick (armed only while the stream is open)
  useEffect(() => {
    if (!enabled) {
      return;
    }
    lastTsRef.current = performance.now();
    const timer = window.setInterval(() => {
      const target = targetRef.current;
      const cur = shownRef.current;
      if (cur >= target.length) {
        return;
      }
      const now = performance.now();
      const dt = Math.min(200, Math.max(16, now - lastTsRef.current));
      lastTsRef.current = now;
      const pace = baselineOfPreset(preset);
      const backlog = target.length - cur;
      const cps = Math.min(pace.max, pace.base + backlog * 2.4);
      let next = Math.min(target.length, cur + Math.max(1, Math.round((cps * dt) / 1000)));
      next = settleRevealBound(target, next);
      // never split a surrogate pair (a cut emoji renders U+FFFD)
      if (next < target.length) {
        const code = target.charCodeAt(next - 1);
        if (code >= 0xd800 && code <= 0xdbff) {
          next += 1;
        }
      }
      if (next <= cur) {
        return;
      }
      shownRef.current = next;
      setShown(next);
    }, TICK_MS);
    return () => {
      window.clearInterval(timer);
    };
  }, [enabled, preset]);

  if (!enabled) {
    return text;
  }
  return shown >= text.length ? text : text.slice(0, shown);
}
