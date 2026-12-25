import { Info } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "../../atoms/Button/Button.tsx";
import { Tooltip } from "../../elements/Tooltip/Tooltip.tsx";
import { cn } from "../../styles/cn.ts";

export interface TitleWithTipsProps {
  title: ReactNode;
  tips?: ReactNode;
  className?: string;
}

/** TitleWithTips: a heading with a glass `<Tooltip>` info pairing. Works
 *  for any `ReactNode` `tips` (not just strings) and focuses by keyboard
 *  (native `<Button variant="bare">` focusable trigger, keyboard tabIndex 0). */
export function TitleWithTips({ title, tips, className }: TitleWithTipsProps) {
  if (tips) {
    return (
      <Tooltip content={tips}>
        <Button className={cn("inline-flex items-center gap-1.5 text-left", className)} variant="bare">
          <span className="text-sm font-medium text-ink">{title}</span>
          <Info aria-hidden="true" className="size-3.5 text-ink-3" />
        </Button>
      </Tooltip>
    );
  }
  return (
    <span className={cn("inline-flex items-center gap-1.5", className)}>
      <span className="text-sm font-medium text-ink">{title}</span>
      <Info aria-hidden="true" className="size-3.5 text-ink-3" />
    </span>
  );
}
