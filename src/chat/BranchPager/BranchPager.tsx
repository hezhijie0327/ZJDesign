import { ChevronLeft, ChevronRight } from "lucide-react";

import { IconButton } from "../../atoms/IconButton/index.ts";
import { useZjT } from "../../i18n/index.ts";
import { cn } from "../../styles/index.ts";

export interface BranchPagerLabels {
  previous?: string;
  next?: string;
  label?: string;
}

export interface BranchPagerProps {
  /** 0-based active index in [0, count) */
  index: number;
  count: number;
  onChange: (nextIndex: number) => void;
  disabled?: boolean;
  /** sm = compact 20px row (default), md = 28px control row */
  size?: "sm" | "md";
  className?: string;
  labels?: BranchPagerLabels;
}

export function BranchPager({
  index,
  count,
  onChange,
  disabled = false,
  size = "sm",
  className,
  labels,
}: BranchPagerProps) {
  const t = useZjT();
  if (count <= 1) return null;

  const safeIndex = Number.isFinite(index) ? Math.min(Math.max(index, 0), count - 1) : 0;
  const previousLabel = labels?.previous ?? t("chat.branchPrev");
  const nextLabel = labels?.next ?? t("chat.branchNext");
  const buttonClass = cn(size === "md" ? "size-7" : "size-5");

  return (
    <div
      dir="ltr"
      role="group"
      aria-label={labels?.label ?? t("chat.branchGroup")}
      className={cn("inline-flex items-center gap-0.5", className)}
    >
      <IconButton
        className={buttonClass}
        disabled={disabled || index <= 0}
        label={previousLabel}
        size="sm"
        onClick={() => onChange(safeIndex - 1)}
      >
        <ChevronLeft aria-hidden="true" className="size-3.5" />
      </IconButton>
      <span className="min-w-8 text-center font-mono text-xs tabular-nums text-ink-3">
        {safeIndex + 1}/{count}
      </span>
      <IconButton
        className={buttonClass}
        disabled={disabled || index >= count - 1}
        label={nextLabel}
        size="sm"
        onClick={() => onChange(safeIndex + 1)}
      >
        <ChevronRight aria-hidden="true" className="size-3.5" />
      </IconButton>
    </div>
  );
}
