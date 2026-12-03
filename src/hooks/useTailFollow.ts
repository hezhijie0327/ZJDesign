// Tail-follow for live streaming panes (the think stream / answer stream
// pattern): while `active`, the pane keeps its newest line in view — like
// a classic live log, scrolling back unpins and scrolling to the bottom
// re-pins, so tail-follow never fights the reader. The follow pass runs
// after every render on purpose (no dependency array): the pane is
// controlled and its content grows on every streamed delta.

import { type UIEvent, useEffect, useRef, useState } from "react";

/** The px band above the bottom that still counts as "reading the tail". */
const PIN_BAND = 24;

export function useTailFollow<T extends HTMLElement = HTMLDivElement>(active: boolean) {
  const ref = useRef<T | null>(null);
  const pinnedRef = useRef(true);
  const [pinned, setPinned] = useState(true);
  const onScroll = (event: UIEvent<T>) => {
    const el = event.currentTarget;
    const withinBand = el.scrollHeight - el.scrollTop - el.clientHeight < PIN_BAND;
    pinnedRef.current = withinBand;
    setPinned((prev) => (prev === withinBand ? prev : withinBand));
  };
  /** Re-pin: jump to the tail (the back-to-bottom affordance) */
  const scrollToBottom = () => {
    const el = ref.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
      pinnedRef.current = true;
      setPinned(true);
    }
  };
  useEffect(() => {
    const el = ref.current;
    if (active && el && pinnedRef.current) {
      el.scrollTop = el.scrollHeight;
    }
  });
  return { onScroll, ref, pinned, scrollToBottom };
}
