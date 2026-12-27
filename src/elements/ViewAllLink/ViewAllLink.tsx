import { ArrowRight } from "lucide-react";
import type { LinkComponent } from "../../atoms/BareLink/BareLink.tsx";
import { BareLink } from "../../atoms/BareLink/BareLink.tsx";
import { cn } from "../../styles/cn.ts";

export interface ViewAllLinkProps {
  href: string;
  label: string;
  /** The host's SPA link (the family LinkComponent contract) */
  linkComponent?: LinkComponent;
  className?: string;
}

/** Right-aligned "view all" section entry link in accent tone. */
export function ViewAllLink({ href, label, linkComponent, className }: ViewAllLinkProps) {
  const Link = linkComponent ?? BareLink;
  return (
    <div className={cn("mt-8 text-right", className)}>
      <Link
        className="inline-flex items-center gap-1.5 text-sm text-accent transition-colors hover:underline"
        href={href}
      >
        {label}
        <ArrowRight aria-hidden="true" className="size-3.5" />
      </Link>
    </div>
  );
}
