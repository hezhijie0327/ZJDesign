import { useEffect, useState } from "react";

import { useMotionAllowed } from "../../hooks/motion.ts";
import { cn } from "../../styles/index.ts";

export interface TypewriterProps {
  /** The line being typed out (pre-localized by the caller) */
  text: string;
  /** Per-character delay in ms (default 60) */
  interval?: number;
  /** Typography is the caller's — the component only owns the typing */
  className?: string;
}

/** Types the line out character by character (`.zj-typewriter` — the gold
 *  caret rides behaviors.css). When motion is disallowed (reduced motion or
 *  `MotionProvider enabled={false}`) the whole line renders at once with no
 *  caret and no timer. Every character mounts in the DOM from the first
 *  frame and typing only flips visibility, so `text-wrap: balance` line
 *  breaks are final — each new character would otherwise re-balance the
 *  lines and the caption would jump. */
export function Typewriter({ text, interval = 60, className }: TypewriterProps) {
  const motionAllowed = useMotionAllowed();
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (!motionAllowed) {
      setShown(text.length);
      return;
    }
    setShown(0);
    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setShown(index);
      if (index >= text.length) {
        window.clearInterval(timer);
      }
    }, interval);
    return () => window.clearInterval(timer);
  }, [text, interval, motionAllowed]);

  const visible = motionAllowed ? shown : text.length;
  return (
    <p className={cn("zj-typewriter", className)}>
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
