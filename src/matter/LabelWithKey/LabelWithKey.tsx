import type { ReactNode } from "react";

import { Hotkey } from "../../elements/Hotkey/Hotkey.tsx";
import { cn } from "../../styles/cn.ts";

/** The dashboard/console furniture family (lobe's dashboard tier, paper
 *  redrawn): the page-shell pieces an admin surface composes from. */

export interface LabelWithKeyProps {
  label: ReactNode;
  keys: readonly string[];
  className?: string;
}

/** LabelWithKey: a form label whose shortcut hint rides the right as a
 *  `Hotkey` row of adjacent `<Kbd>` keycaps (no "+" separator). */
export function LabelWithKey({ label, keys, className }: LabelWithKeyProps) {
  return (
    <span className={cn("flex items-center justify-between gap-3", className)}>
      <span className="text-sm font-medium text-ink">{label}</span>
      <Hotkey keys={keys} />
    </span>
  );
}
