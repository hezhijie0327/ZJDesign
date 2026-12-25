import type { ReactNode } from "react";
import { Fragment } from "react";
import { Kbd } from "../../atoms/Kbd/Kbd.tsx";
import { cn } from "../../styles/cn.ts";

/** The dashboard/console furniture family (lobe's dashboard tier, paper
 *  redrawn): the page-shell pieces an admin surface composes from. */

export interface LabelWithKeyProps {
  label: ReactNode;
  keys: readonly string[];
  className?: string;
}

/** LabelWithKey: a form label whose shortcut hint rides the right as real
 *  `<Kbd>` keycaps separated by muted `+` separators. */
export function LabelWithKey({ label, keys, className }: LabelWithKeyProps) {
  const counts = new Map<string, number>();
  const keyed = keys.map((key, idx) => {
    const n = (counts.get(key) ?? 0) + 1;
    counts.set(key, n);
    return { key, n, pos: idx };
  });
  return (
    <span className={cn("flex items-center justify-between gap-3", className)}>
      <span className="text-sm font-medium text-ink">{label}</span>
      <span className="inline-flex items-center gap-1">
        {keyed.map(({ key, n, pos }) => (
          <Fragment key={`${key}-${n}`}>
            {pos > 0 ? (
              <span aria-hidden="true" className="text-xs text-ink-3">
                +
              </span>
            ) : null}
            <Kbd>{key}</Kbd>
          </Fragment>
        ))}
      </span>
    </span>
  );
}
