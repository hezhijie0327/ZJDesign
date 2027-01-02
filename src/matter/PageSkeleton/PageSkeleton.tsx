import { Skeleton } from "../../atoms/Skeleton/Skeleton.tsx";
import { cn } from "../../styles/cn.ts";
import { CARD_FLAT } from "../../styles/fragments.ts";

export interface PageSkeletonProps {
  className?: string;
}

/** PageSkeleton: the console page ghost composed from `<Skeleton>` atoms on
 *  the final dashboard tracks — eyebrow + `text-2xl` title lines, four 60px
 *  `StatTile`-shaped cells (`px-3 py-2.5` + `rounded-card`, container-query
 *  `@sm:grid-cols-4` so narrow preview panes stay 2×2 instead of 4 skinny bars) and a `CARD_FLAT`
 *  `h-64` panel with its 40px header action row and three 30px bar tracks, all
 *  spaced by `space-y-4` so loading → loaded swaps without track jumps. */
export function PageSkeleton({ className }: PageSkeletonProps) {
  return (
    <div aria-busy="true" className={cn("@container w-full min-w-0 space-y-4", className)}>
      <div className="space-y-1">
        <Skeleton className="h-4 w-24 max-w-full rounded" />
        <Skeleton className="h-9 w-64 max-w-full rounded" />
      </div>
      <div className="grid grid-cols-2 gap-4 @sm:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div className="rounded-card border border-line bg-surface px-3 py-2.5" key={i}>
            <Skeleton className="h-4 w-4/5 rounded" />
            <Skeleton className="mt-0.5 h-5 w-3/5 rounded" />
          </div>
        ))}
      </div>
      <div className={cn(CARD_FLAT, "h-64 min-w-0 overflow-hidden p-5")}>
        <div className="flex items-center justify-between gap-2">
          <Skeleton className="h-5 w-32 max-w-1/2 rounded" />
          <Skeleton className="h-10 w-20 shrink-0 rounded-full" />
        </div>
        <div className="mt-5 space-y-4">
          {[0, 1, 2].map((i) => (
            <div key={i}>
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <Skeleton className="h-4 w-24 max-w-1/2 rounded" />
                <Skeleton className="h-4 w-8 rounded" />
              </div>
              <Skeleton className="h-2 w-full rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
