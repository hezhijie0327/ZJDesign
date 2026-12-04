import { cn } from "../../styles/index.ts";

export interface DiffStatProps {
  /** Added line count */
  adds: number;
  /** Deleted line count */
  dels: number;
  className?: string;
}

/** DiffStat: the `+3 −1` summary chip (the review header's tally). */
export function DiffStat({ adds, dels, className }: DiffStatProps) {
  return (
    <span className={cn("inline-flex items-center gap-2 font-mono text-xs", className)}>
      <span className="text-ok">+{adds}</span>
      <span className="text-danger">−{dels}</span>
    </span>
  );
}
