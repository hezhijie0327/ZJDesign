import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";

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

/** Full anchor props for BareLink (plus LinkProps shorthand aliases). */
export type BareLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "onClick"> &
  Omit<LinkProps, "onClick"> & {
    onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
  };

/** Plain-anchor fallback for hosts without an SPA router — forwards full
 *  native anchor attributes (target, rel, download, data attributes, style). */
export function BareLink({
  href,
  className,
  children,
  ariaCurrent,
  ariaLabel,
  title,
  onClick,
  ...rest
}: BareLinkProps) {
  return (
    <a
      {...rest}
      className={className}
      href={href}
      onClick={onClick}
      aria-current={rest["aria-current"] ?? ariaCurrent}
      aria-label={rest["aria-label"] ?? ariaLabel}
      title={title}
    >
      {children}
    </a>
  );
}
