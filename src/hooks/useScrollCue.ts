import { type RefObject, useEffect, useState } from "react";

/** True while `ref`'s scroll container hides content below the fold — the
 *  cue for the float panels' bottom fade (a menu that clips its last row
 *  mid-glyph with a hidden scrollbar reads as broken). Flips false once the
 *  reader reaches the end. `active` gates the measurement (a closed panel
 *  measures as nothing-to-scroll). */
export function useScrollCue(ref: RefObject<HTMLElement | null>, active: boolean): boolean {
  const [cue, setCue] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!active || !el) {
      setCue(false);
      return;
    }
    const update = () => {
      setCue(el.scrollHeight > el.clientHeight + 4 && el.scrollHeight - el.scrollTop - el.clientHeight > 4);
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    return () => {
      el.removeEventListener("scroll", update);
    };
  }, [active, ref]);
  return cue;
}
