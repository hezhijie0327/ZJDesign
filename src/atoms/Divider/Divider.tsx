import { cn } from "../../styles/cn.ts";
import { META } from "../../styles/fragments.ts";

export interface DividerProps {
  /** Centered label between the two hairlines (chat day separators,
   *  section splits) — horizontal only */
  label?: string;
  orientation?: "horizontal" | "vertical";
  className?: string;
}

/** The hairline separator. Vertical = the toolbar gap line (the
 *  TOOLBAR_DIVIDER tier; the caller sizes it via className). Horizontal =
 *  the full-bleed hairline, or the centered-label split on the META type. */
export function Divider({ label, orientation = "horizontal", className }: DividerProps) {
  if (orientation === "vertical") {
    return <span aria-orientation="vertical" className={cn("w-px self-stretch bg-line", className)} role="separator" />;
  }
  if (label !== undefined) {
    return (
      <div className={cn("flex items-center gap-3", className)} role="separator">
        <span className="h-px min-w-4 flex-1 bg-line" />
        <span className={cn(META, "whitespace-nowrap")}>{label}</span>
        <span className="h-px min-w-4 flex-1 bg-line" />
      </div>
    );
  }
  return <div className={cn("h-px w-full bg-line", className)} role="separator" />;
}
