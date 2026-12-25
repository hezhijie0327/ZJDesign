import { Skeleton } from "../../atoms/Skeleton/Skeleton.tsx";
import { cn } from "../../styles/cn.ts";

export interface PageSkeletonProps {
  className?: string;
}

/** PageSkeleton: the console page ghost — header bar + a stat row + a
 *  panel block composed from `<Skeleton>` atoms. */
export function PageSkeleton({ className }: PageSkeletonProps) {
  return (
    <div aria-busy="true" className={cn("space-y-6", className)}>
      <div className="space-y-2">
        <Skeleton className="h-3 w-24 rounded" />
        <Skeleton className="h-8 w-64 rounded-lg" />
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <Skeleton className="h-20 rounded-card" key={i} />
        ))}
      </div>
      <Skeleton className="h-64 rounded-card" />
    </div>
  );
}
