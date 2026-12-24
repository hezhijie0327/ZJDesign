import { useEffect, useRef, useState } from "react";

import { useMotionAllowed } from "../../hooks/motion.ts";
import { cn } from "../../styles/index.ts";

export interface AnimatedNumberProps {
  /** The target number */
  value: number;
  /** Tween duration ms (default 600) */
  duration?: number;
  /** Fraction digits (default 0) */
  decimals?: number;
  /** Suffix rendered after the number (%, units) */
  suffix?: string;
  prefix?: string;
  className?: string;
}

/** AnimatedNumber: the counting tween — value changes roll from the shown
 *  value to the target over an ease-out (rAF). When motion is disallowed
 *  (`MotionProvider enabled={false}` or reduced motion) the target renders
 *  immediately and no rAF loop runs. Text sits on tabular numerals so wide
 *  digits never shift the row. */
export function AnimatedNumber({
  value,
  duration = 600,
  decimals = 0,
  suffix,
  prefix,
  className,
}: AnimatedNumberProps) {
  const motionAllowed = useMotionAllowed();
  const [shown, setShown] = useState(value);
  const fromRef = useRef(value);
  useEffect(() => {
    if (!motionAllowed) {
      fromRef.current = value;
      setShown(value);
      return;
    }
    const from = fromRef.current;
    const delta = value - from;
    if (delta === 0) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - t) ** 3;
      const next = from + delta * eased;
      fromRef.current = next;
      setShown(next);
      if (t < 1) raf = requestAnimationFrame(tick);
      else {
        fromRef.current = value;
        setShown(value);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, duration, motionAllowed]);
  const display = motionAllowed ? shown : value;
  return (
    <span className={cn("tabular-nums", className)}>
      {prefix}
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
}
