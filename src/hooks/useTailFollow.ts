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
  // The follow pass's own scrollTop assignment fires a scroll event — and
  // scroll events dispatch ASYNC: on a busy main thread (a live run's
  // renders, store flushes) the event can land after the next content
  // growth, when scrollHeight has outgrown the assigned position. Reading
  // that event at face value misjudged our own follow as "the reader
  // scrolled away" and un-pinned the pane FOREVER (the mid-stream freeze:
  // it followed, then stopped, never resumed). Each pass therefore stamps
  // the caret position it set; a scroll event that still finds the caret
  // EXACTLY there is the pass's own late event and is ignored — any real
  // scroll (user wheel, momentum, clamp) moves the caret off the stamp and
  // is judged normally.
  const programmaticTopRef = useRef<number | null>(null);
  const [pinned, setPinned] = useState(true);
  const onScroll = (event: UIEvent<T>) => {
    const el = event.currentTarget;
    const withinBand = el.scrollHeight - el.scrollTop - el.clientHeight < PIN_BAND;
    if (!withinBand && programmaticTopRef.current !== null && el.scrollTop === programmaticTopRef.current) {
      return;
    }
    programmaticTopRef.current = null;
    pinnedRef.current = withinBand;
    setPinned((prev) => (prev === withinBand ? prev : withinBand));
  };
  /** Re-pin: jump to the tail (the back-to-bottom affordance) */
  const scrollToBottom = () => {
    const el = ref.current;
    if (el) {
      const target = el.scrollHeight - el.clientHeight;
      if (el.scrollTop !== target) {
        programmaticTopRef.current = target;
        el.scrollTop = target;
      }
      pinnedRef.current = true;
      setPinned(true);
    }
  };
  useEffect(() => {
    const el = ref.current;
    if (active && el && pinnedRef.current) {
      const target = el.scrollHeight - el.clientHeight;
      if (el.scrollTop !== target) {
        programmaticTopRef.current = target;
        el.scrollTop = target;
      }
    }
  });
  return { onScroll, ref, pinned, scrollToBottom };
}
