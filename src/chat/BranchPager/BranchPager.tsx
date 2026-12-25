import { ChevronLeft, ChevronRight } from "lucide-react";

import { IconButton } from "../../atoms/IconButton/IconButton.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";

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
  /** sm = 28px control row (default), md = 36px control row */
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
  const iconSize = size === "md" ? "size-4" : "size-3.5";

  return (
    <div
      dir="ltr"
      role="group"
      aria-label={labels?.label ?? t("chat.branchGroup")}
      className={cn("inline-flex items-center gap-0.5", className)}
    >
      <IconButton
        disabled={disabled || safeIndex <= 0}
        label={previousLabel}
        onClick={() => onChange(safeIndex - 1)}
        size={size}
      >
        <ChevronLeft aria-hidden="true" className={iconSize} />
      </IconButton>
      <span className="min-w-8 text-center font-mono text-xs tabular-nums text-ink-3">
        {safeIndex + 1}/{count}
      </span>
      <IconButton
        disabled={disabled || safeIndex >= count - 1}
        label={nextLabel}
        onClick={() => onChange(safeIndex + 1)}
        size={size}
      >
        <ChevronRight aria-hidden="true" className={iconSize} />
      </IconButton>
    </div>
  );
}
