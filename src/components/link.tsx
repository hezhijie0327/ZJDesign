import type { ReactNode } from "react";

/** The family link contract — every host SPA Link satisfies this shape
 *  (ZJBlog/ZJSearch `Link`): href passthrough + the aria/tooltip/click
 *  fields the family components forward. Bare hosts use the `BareLink`
 *  fallback which renders a plain anchor. */
export interface LinkProps {
  href: string;
  className?: string;
  children: ReactNode;
  /** Current-item marker (navigation active state), e.g. "page" */
  ariaCurrent?: "page" | "location" | "step" | "true";
  /** Accessible name override */
  ariaLabel?: string;
  /** Tooltip / title attribute */
  title?: string;
  /** Click callback running BEFORE the host's navigation logic */
  onClick?: () => void;
}

export type LinkComponent = (props: LinkProps) => ReactNode;

/** Plain-anchor fallback for hosts without an SPA router. */
export function BareLink({ href, className, children, ariaCurrent, ariaLabel, title, onClick }: LinkProps) {
  const handleClick = () => {
    onClick?.();
  };
  return (
    <a
      className={className}
      href={href}
      onClick={handleClick}
      {...(ariaCurrent ? { "aria-current": ariaCurrent } : {})}
      {...(ariaLabel ? { "aria-label": ariaLabel } : {})}
      {...(title ? { title } : {})}
    >
      {children}
    </a>
  );
}
