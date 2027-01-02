import { X } from "lucide-react";
import type { ReactNode } from "react";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { CHIP, TAG_CLOSE } from "../../styles/fragments.ts";

export interface TagProps {
  children: ReactNode;
  /** Leading icon */
  icon?: ReactNode;
  /** Closable tag (the X fires onClose; interactive tag uses 13px control type) */
  onClose?: () => void;
  /** Soft accent face (the highlight ground) */
  accent?: boolean;
  /** sm = default CHIP; xs = compact inline tag (leading-4, tighter pad) */
  size?: "sm" | "xs";
  mono?: boolean;
  className?: string;
}

/** Tag: the single chip — CHIP face, optional icon, optional close (the
 *  filter-token shape). TagList is the editorial `#tag` text-link row. */
export function Tag({ children, icon, onClose, accent, size = "sm", mono = false, className }: TagProps) {
  const t = useZjT();
  return (
    <span
      className={cn(
        CHIP,
        "gap-1 transition-colors dur-fast ease-standard",
        size === "xs" && "min-h-5 px-2 py-0 leading-4",
        mono && "font-mono",
        accent && "border-accent-strong/40 bg-accent-soft text-accent",
        onClose && "text-control",
        className,
      )}
    >
      {icon}
      {children}
      {onClose ? (
        <button
          aria-label={t("tag.remove")}
          className={TAG_CLOSE}
          onClick={(event) => {
            // Never trigger a wrapping link/card navigation when removing a tag
            event.preventDefault();
            event.stopPropagation();
            onClose();
          }}
          type="button"
        >
          <X aria-hidden="true" className="size-3" />
        </button>
      ) : null}
    </span>
  );
}
