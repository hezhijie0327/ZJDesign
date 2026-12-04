import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { BareLink, type LinkComponent } from "../../atoms/link.tsx";
import { cn } from "../../styles/index.ts";

export interface BreadcrumbItem {
  label: ReactNode;
  /** Rendered as a link when given; the last item renders plain regardless */
  href?: string;
}

export interface BreadcrumbProps {
  items: readonly BreadcrumbItem[];
  className?: string;
  /** Accessible nav label */
  label?: string;
  /** The host's SPA link (the family LinkComponent contract) */
  linkComponent?: LinkComponent;
}

/** Breadcrumb: the mono meta trail with hairline chevrons. The last crumb
 *  is the current page (plain ink, aria-current). */
export function Breadcrumb({ items, className, label, linkComponent }: BreadcrumbProps) {
  const Link = linkComponent ?? BareLink;
  return (
    <nav
      aria-label={label ?? "Breadcrumb"}
      className={cn("flex flex-wrap items-center gap-1 font-mono text-xs text-ink-3", className)}
    >
      {items.map((item, i) => {
        const last = i === items.length - 1;
        return (
          <span className="flex items-center gap-1" key={`${i}`}>
            {i > 0 ? <ChevronRight aria-hidden="true" className="size-3 text-ink-3/70" /> : null}
            {last || !item.href ? (
              <span aria-current={last ? "page" : undefined} className={last ? "text-ink" : undefined}>
                {item.label}
              </span>
            ) : (
              <Link className="transition-colors hover:text-accent" href={item.href}>
                {item.label}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
