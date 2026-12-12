import { X } from "lucide-react";
import type { ReactNode } from "react";

import { CHIP, cn } from "../../styles/index.ts";

export interface TagProps {
  children: ReactNode;
  /** Leading icon */
  icon?: ReactNode;
  /** Closable tag (the X fires onClose) */
  onClose?: () => void;
  /** Soft accent face (the highlight ground) */
  accent?: boolean;
  className?: string;
}

/** Tag: the single chip — CHIP face, optional icon, optional close (the
 *  filter-token shape). TagList is the row of these minus a category. */
export function Tag({ children, icon, onClose, accent, className }: TagProps) {
  const t = useZjT();
  return (
    <span className={cn(CHIP, accent && "border-accent-strong/40 bg-accent-soft text-accent", className)}>
      {icon}
      {children}
      {onClose ? (
        <button
          aria-label={t("tag.remove")}
          className="ms-0.5 grid size-4 place-items-center rounded-full transition-colors hover:bg-surface-2 hover:text-ink"
          onClick={onClose}
          type="button"
        >
          <X className="size-3" />
        </button>
      ) : null}
    </span>
  );
}

import { useZjT } from "../../i18n/index.ts";
