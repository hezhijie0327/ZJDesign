import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import type { LinkComponent } from "../../atoms/BareLink/BareLink.tsx";
import { BareLink } from "../../atoms/BareLink/BareLink.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { META } from "../../styles/fragments.ts";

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
  const t = useZjT();
  const Link = linkComponent ?? BareLink;
  return (
    <nav
      aria-label={label ?? t("breadcrumb.label")}
      className={cn(META, "flex flex-wrap items-center gap-1", className)}
    >
      {items.map((item, i) => {
        const last = i === items.length - 1;
        return (
          <span className="flex items-center gap-1" key={`${i}`}>
            {i > 0 ? <ChevronRight aria-hidden="true" className="size-3 text-ink-3 rtl:-scale-x-100" /> : null}
            {last || !item.href ? (
              <span aria-current={last ? "page" : undefined} className={last ? "text-ink" : undefined}>
                {item.label}
              </span>
            ) : (
              <Link className="transition-colors dur-fast ease-standard hover:text-accent" href={item.href}>
                {item.label}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
