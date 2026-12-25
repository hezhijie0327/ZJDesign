import { Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "../../styles/cn.ts";
import { CARD, ICON_TILE_SOFT } from "../../styles/fragments.ts";

export interface InstallBannerProps {
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  /** Custom leading glyph inside the accent-soft icon tile (defaults to Sparkles) */
  icon?: ReactNode;
  className?: string;
}

/** InstallBanner: the PWA install strip — icon tile, one line, the action
 *  right; a straight `CARD` row carrying ink controls. */
export function InstallBanner({ title, description, action, icon, className }: InstallBannerProps) {
  return (
    <div className={cn(CARD, "flex flex-wrap items-center gap-3 p-4", className)}>
      <span aria-hidden="true" className={cn(ICON_TILE_SOFT, "size-9")}>
        {icon ?? <Sparkles className="size-4" />}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-ink">{title}</p>
        {description ? <p className="mt-0.5 text-xs text-ink-2">{description}</p> : null}
      </div>
      {action}
    </div>
  );
}
