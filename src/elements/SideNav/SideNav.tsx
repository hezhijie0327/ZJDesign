import type { ReactNode } from "react";
import type { LinkComponent } from "../../atoms/BareLink/BareLink.tsx";
import { BareLink } from "../../atoms/BareLink/BareLink.tsx";
import { Button } from "../../atoms/Button/Button.tsx";
import { cn } from "../../styles/cn.ts";
import { META } from "../../styles/fragments.ts";

export interface SideNavItem {
  id: string;
  label: ReactNode;
  icon?: ReactNode;
  /** Inline-end slot on the row (counts, meta readouts) */
  trailing?: ReactNode;
  /** Rendered as external when given */
  href?: string;
  disabled?: boolean;
  /** Click callback (runs alongside navigation on `href` rows, or selects on button rows) */
  onClick?: () => void;
}

export interface SideNavProps {
  items: readonly SideNavItem[];
  activeId?: string;
  className?: string;
  /** Accessible nav label */
  label: string;
  /** The host's SPA link (the family LinkComponent contract) */
  linkComponent?: LinkComponent;
}

/** SideNav: the vertical section rail (the playground/panel sidebar
 *  language) — rows of icon + label, the active row on the warm ground
 *  with the gold text. */
export function SideNav({ items, activeId, className, label, linkComponent }: SideNavProps) {
  const Link = linkComponent ?? BareLink;
  return (
    <nav aria-label={label} className={cn("flex flex-col gap-0.5", className)}>
      {items.map((item) => {
        const on = item.id === activeId;
        const row = (
          <>
            {item.icon}
            <span className="min-w-0 flex-1 truncate">{item.label}</span>
            {item.trailing !== undefined && item.trailing !== null ? (
              <span className={cn(META, "shrink-0 tabular-nums")}>{item.trailing}</span>
            ) : null}
          </>
        );
        if (item.href) {
          return (
            <Link
              ariaCurrent={on ? "page" : undefined}
              className={cn(
                "flex min-h-9 items-center gap-2.5 rounded-lg px-3 text-control transition-colors dur-fast ease-standard",
                on ? "bg-surface-2 font-medium text-accent" : "text-ink-2 hover:bg-surface-2 hover:text-ink",
                item.disabled && "pointer-events-none opacity-40",
              )}
              href={item.href}
              key={item.id}
              onClick={item.disabled ? undefined : item.onClick}
            >
              {row}
            </Link>
          );
        }
        return (
          <Button
            variant="bare"
            aria-current={on ? "true" : undefined}
            className={cn(
              "flex min-h-9 items-center gap-2.5 rounded-lg px-3 text-left text-control transition-colors dur-fast ease-standard",
              on ? "bg-surface-2 font-medium text-accent" : "text-ink-2 hover:bg-surface-2 hover:text-ink",
              item.disabled && "pointer-events-none opacity-40",
            )}
            disabled={item.disabled}
            key={item.id}
            onClick={() => item.onClick?.()}
            type="button"
          >
            {row}
          </Button>
        );
      })}
    </nav>
  );
}
