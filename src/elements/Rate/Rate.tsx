import { Star } from "lucide-react";
import { type KeyboardEvent, useEffect, useRef, useState } from "react";
import { useMotionAllowed } from "../../hooks/motion.ts";
import { useZjT } from "../../i18n/context.tsx";
import { animateStarWave } from "../../lib/signatureMotion.ts";
import { cn } from "../../styles/cn.ts";

export interface RateProps {
  /** Controlled value (uncontrolled when omitted — defaultValue seeds it) */
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  /** Star count (default 5) */
  count?: number;
  /** Read-only display */
  readOnly?: boolean;
  /** Allow clearing back to 0 by clicking the active star */
  allowClear?: boolean;
  className?: string;
  /** Accessible label */
  label?: string;
}

/** Paper rate: ONE focusable `role="slider"` element owning `tabIndex`,
 *  Arrow/Home/End keyboard stepping and `aria-valuemin`/`max`/`now` — the
 *  stars themselves are `aria-hidden` spans (never unnamed `<button>`s
 *  trapped inside a slider role). Colors use `text-accent` (AA text accent)
 *  for filled stars and solid `text-ink-3` for unfilled stars (never the
 *  1.2:1 `text-line` or fill-token `text-accent-strong`). Read-only renders
 *  `role="img"` with no tab stop. */
export function Rate({
  value,
  defaultValue = 0,
  onChange,
  count = 5,
  readOnly,
  allowClear,
  className,
  label,
}: RateProps) {
  const t = useZjT();
  const [inner, setInner] = useState(defaultValue);
  const [hover, setHover] = useState<number | null>(null);
  const current = value ?? inner;
  const motionAllowed = useMotionAllowed();
  const starRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const prevCurrentRef = useRef(current);
  useEffect(() => {
    const prev = prevCurrentRef.current;
    prevCurrentRef.current = current;
    if (prev === current || !motionAllowed || current <= 0) return;
    const lit: HTMLElement[] = [];
    for (let i = 0; i < Math.min(count, Math.round(current)); i++) {
      const el = starRefs.current[i];
      if (el) lit.push(el);
    }
    return animateStarWave(lit);
  }, [current, count, motionAllowed]);
  const shown = hover ?? current;
  const accessibleLabel = label ?? t("score");
  const commit = (next: number) => {
    const clamped = Math.max(0, Math.min(count, next));
    if (value === undefined) setInner(clamped);
    onChange?.(clamped);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (readOnly) return;
    let next: number | null = null;
    switch (event.key) {
      case "ArrowRight":
      case "ArrowUp":
        next = Math.min(count, current + 1);
        break;
      case "ArrowLeft":
      case "ArrowDown":
        next = Math.max(0, current - 1);
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = count;
        break;
      default:
        return;
    }
    event.preventDefault();
    commit(next);
  };

  return (
    <div
      aria-label={accessibleLabel}
      aria-valuemax={readOnly ? undefined : count}
      aria-valuemin={readOnly ? undefined : 0}
      aria-valuenow={readOnly ? undefined : Math.max(0, Math.min(count, current))}
      className={cn(
        "inline-flex items-center gap-0.5 rounded-full outline-none",
        !readOnly && "focus-visible:ring-2 focus-visible:ring-accent/25",
        className,
      )}
      onKeyDown={onKeyDown}
      onPointerLeave={() => setHover(null)}
      role={readOnly ? "img" : "slider"}
      tabIndex={readOnly ? -1 : 0}
    >
      {Array.from({ length: count }, (_, i) => i + 1).map((n) => (
        <span
          ref={(node) => {
            starRefs.current[n - 1] = node;
          }}
          aria-hidden="true"
          className={cn(
            "inline-flex transition-transform dur-base ease-spring",
            !readOnly && "cursor-pointer",
            !readOnly && n === hover && "scale-110",
          )}
          key={n}
          onClick={() => {
            if (readOnly) return;
            commit(allowClear && n === current ? 0 : n);
          }}
          onPointerEnter={() => {
            if (!readOnly) setHover(n);
          }}
        >
          <Star
            className={cn(
              "size-4 transition-colors dur-base ease-standard",
              n <= shown ? "fill-current text-accent" : "fill-transparent text-ink-3",
            )}
          />
        </span>
      ))}
    </div>
  );
}
