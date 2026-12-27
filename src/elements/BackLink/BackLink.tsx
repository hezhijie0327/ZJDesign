import { ArrowLeft } from "lucide-react";
import type { LinkComponent } from "../../atoms/BareLink/BareLink.tsx";
import { BareLink } from "../../atoms/BareLink/BareLink.tsx";
import { cn } from "../../styles/cn.ts";
import { META } from "../../styles/fragments.ts";

export interface BackLinkProps {
  href: string;
  label: string;
  /** The host's SPA link (the family LinkComponent contract) */
  linkComponent?: LinkComponent;
  className?: string;
}

/** Back link on detail pages: mono label + leading arrow, hidden on print. */
export function BackLink({ href, label, linkComponent, className }: BackLinkProps) {
  const Link = linkComponent ?? BareLink;
  return (
    <Link
      className={cn(
        cn(META, "print-hide inline-flex items-center gap-1.5 transition-colors hover:text-ink"),
        className,
      )}
      href={href}
    >
      <ArrowLeft aria-hidden="true" className="size-3.5" />
      {label}
    </Link>
  );
}
