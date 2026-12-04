import { useEffect, useRef, useState } from "react";

import { reducedMotion } from "../../hooks/index.ts";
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
 *  value to the target over an ease-out (rAF; reduced motion snaps). Text
 *  sits on tabular numerals so wide digits never shift the row. */
export function AnimatedNumber({
  value,
  duration = 600,
  decimals = 0,
  suffix,
  prefix,
  className,
}: AnimatedNumberProps) {
  const [shown, setShown] = useState(value);
  const fromRef = useRef(value);
  useEffect(() => {
    if (reducedMotion()) {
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
  }, [value, duration]);
  return (
    <span className={cn("tabular-nums", className)}>
      {prefix}
      {shown.toFixed(decimals)}
      {suffix}
    </span>
  );
}
