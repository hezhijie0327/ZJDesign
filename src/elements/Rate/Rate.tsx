import { Star } from "lucide-react";
import { useState } from "react";

import { cn } from "../../styles/index.ts";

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

/** Paper rate: the star row with the highlighter gold — filled stars are the
 *  marker sweep, the hover preview fills right up to the pointer, and the
 *  active star sits a hair larger (the pressed-feel). Read-only renders the
 *  plain gold row. */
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
  const [inner, setInner] = useState(defaultValue);
  const [hover, setHover] = useState<number | null>(null);
  const current = value ?? inner;
  const shown = hover ?? current;
  const commit = (next: number) => {
    if (value === undefined) setInner(next);
    onChange?.(next);
  };
  return (
    <div
      aria-label={label}
      className={cn("inline-flex items-center gap-0.5", className)}
      onPointerLeave={() => setHover(null)}
      role={readOnly ? "img" : "slider"}
      {...(readOnly ? {} : { "aria-valuemax": count, "aria-valuemin": 0, "aria-valuenow": current })}
    >
      {Array.from({ length: count }, (_, i) => i + 1).map((n) => (
        <button
          aria-hidden={readOnly || undefined}
          className={cn(
            "transition-transform dur-base ease-spring",
            readOnly ? "pointer-events-none" : "hover:scale-110",
            n <= shown ? "text-accent-strong" : "text-line",
          )}
          key={n}
          onClick={() => {
            if (readOnly) return;
            const next = allowClear && n === current ? 0 : n;
            commit(next);
          }}
          onPointerEnter={() => {
            if (!readOnly) setHover(n);
          }}
          tabIndex={readOnly ? -1 : 0}
          type="button"
        >
          <Star className={cn("size-4", n <= shown ? "fill-accent-strong" : "fill-transparent")} />
        </button>
      ))}
    </div>
  );
}
