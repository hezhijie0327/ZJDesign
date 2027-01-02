import { useEffect, useState } from "react";

import { useMotionAllowed } from "../../hooks/motion.ts";
import { useStreamCaretRef } from "../../hooks/useStreamEffects.ts";
import { createEngineTicker } from "../../lib/motionEngine.ts";
import { cn } from "../../styles/cn.ts";

export interface TypewriterProps {
  /** The line being typed out (pre-localized by the caller) */
  text: string;
  /** Per-character delay in ms (default 60) */
  interval?: number;
  /** Typography is the caller's — the component only owns the typing */
  className?: string;
}

/** Types the line out character by character on an anime.js engine ticker (no
 *  `setInterval`, respects `MotionProvider` speed and `enabled` gating). The gold
 *  caret breathes on the shared liquid meniscus curve via anime.js CSS-variable
 *  animation. When motion is disallowed the whole line renders at once with no
 *  caret. Every character mounts in the DOM from the first frame and typing only
 *  flips visibility, so `text-wrap: balance` line breaks never jump. */
export function Typewriter({ text, interval = 60, className }: TypewriterProps) {
  const motionAllowed = useMotionAllowed();
  const [shown, setShown] = useState(0);
  const total = Array.from(text).length;
  const typingActive = motionAllowed && shown < total;
  const caretRef = useStreamCaretRef(typingActive, "vars");

  useEffect(() => {
    if (!motionAllowed) {
      setShown(text.length);
      return;
    }
    const chars = Array.from(text);
    setShown(0);
    if (chars.length === 0) return;
    const stepMs = Math.max(8, interval);
    let progress = 0;
    const ticker = createEngineTicker((dtMs) => {
      progress = Math.min(chars.length, progress + dtMs / stepMs);
      const next = Math.floor(progress);
      setShown((prev) => (prev === next ? prev : next));
      if (next >= chars.length) ticker.stop();
    });
    ticker.start();
    return () => ticker.dispose();
  }, [text, interval, motionAllowed]);

  const visible = motionAllowed ? shown : total;
  return (
    <p className={cn("zj-typewriter", className)} ref={caretRef}>
      {Array.from(text).map((char, index) => (
        <span
          className="zj-typewriter-char"
          data-next={motionAllowed && index === visible ? "" : undefined}
          key={`${char}-${index}`}
        >
          <span className={index < visible ? undefined : "invisible"}>{char}</span>
        </span>
      ))}
    </p>
  );
}
