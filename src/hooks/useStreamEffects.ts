import { type RefObject, useCallback, useEffect, useRef } from "react";

import { playStreamFloat, startStreamCaretLoop, startTextSheenLoop } from "../lib/streamMotion.ts";
import { useMotionAllowed } from "./motion.ts";

/** Internal non-barrel ref hook driving the anime.js active-label sheen loop. */
export function useShimmerRef(active: boolean): (node: HTMLSpanElement | null) => undefined | (() => void) {
  const motionAllowed = useMotionAllowed();
  return useCallback(
    (node: HTMLSpanElement | null) => {
      if (!node || !active || !motionAllowed) return undefined;
      return startTextSheenLoop(node);
    },
    [active, motionAllowed],
  );
}

/** Internal non-barrel ref hook driving the anime.js liquid meniscus caret loop. */
export function useStreamCaretRef(
  active: boolean,
  mode: "self" | "vars" = "self",
): (node: HTMLElement | null) => undefined | (() => void) {
  const motionAllowed = useMotionAllowed();
  return useCallback(
    (node: HTMLElement | null) => {
      if (!node || !active || !motionAllowed) return undefined;
      return startStreamCaretLoop(node, mode);
    },
    [active, mode, motionAllowed],
  );
}

/** Internal non-barrel ref hook playing one anime.js liquid float per newly mounted keyed element. */
export function useStreamRollRef(active: boolean): (node: HTMLSpanElement | null) => undefined | (() => void) {
  const motionAllowed = useMotionAllowed();
  return useCallback(
    (node: HTMLSpanElement | null) => {
      if (!node || !active || !motionAllowed) return undefined;
      return playStreamFloat(node);
    },
    [active, motionAllowed],
  );
}

/** StreamingBlocks tail motion: plays anime.js liquid float once per newly mounted
 *  open-tail block (frozen blocks are never touched) and drives block-tail `::after`
 *  caret breathing CSS variables via anime.js on the stable outer container. */
export function useStreamingTailMotion(
  rootRef: RefObject<HTMLDivElement | null>,
  lastBlockKey: number | string | null,
  floatActive: boolean,
  caretVarsActive: boolean,
): void {
  const motionAllowed = useMotionAllowed();
  const lastFloatKeyRef = useRef<number | string | null>(null);

  useEffect(() => {
    if (!floatActive || !motionAllowed || lastBlockKey === null) {
      lastFloatKeyRef.current = null;
      return;
    }
    if (lastFloatKeyRef.current === lastBlockKey) return;
    lastFloatKeyRef.current = lastBlockKey;
    return playStreamFloat(rootRef.current?.lastElementChild ?? null);
  }, [floatActive, lastBlockKey, motionAllowed, rootRef]);

  useEffect(() => {
    if (!caretVarsActive || !motionAllowed || !rootRef.current) return;
    return startStreamCaretLoop(rootRef.current, "vars");
  }, [caretVarsActive, motionAllowed, rootRef]);
}
