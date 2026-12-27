import type { ReactNode } from "react";
import { BareLink } from "../../atoms/BareLink/BareLink.tsx";
import { Button } from "../../atoms/Button/Button.tsx";
import { usePointerSheen } from "../../hooks/usePointerSheen.ts";
import { cn } from "../../styles/cn.ts";
import { CARD, CARD_SHEEN } from "../../styles/fragments.ts";

export interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  /** Interactive click handler — turns the card into a sheen Button */
  onClick?: () => void;
  /** Interactive destination — turns the card into a sheen BareLink */
  href?: string;
}

/** SpotlightCard: optical pointer sheen belongs ONLY to interactive cards
 *  (DESIGN §10 — passive cards never wear sheen). With `href` or `onClick`
 *  renders a sheen link/button; passive default is an opaque `CARD` div. */
export function SpotlightCard({ children, className, onClick, href }: SpotlightCardProps) {
  const sheen = usePointerSheen<HTMLElement>();
  if (href) {
    return (
      <BareLink
        className={cn(CARD_SHEEN, "relative block overflow-hidden", className)}
        href={href}
        onPointerLeave={sheen.onPointerLeave}
        onPointerMove={sheen.onPointerMove}
      >
        {children}
      </BareLink>
    );
  }
  if (onClick) {
    return (
      <Button
        className={cn(CARD_SHEEN, "relative block w-full overflow-hidden text-start", className)}
        onClick={onClick}
        onPointerLeave={sheen.onPointerLeave}
        onPointerMove={sheen.onPointerMove}
        variant="bare"
      >
        {children}
      </Button>
    );
  }
  return <div className={cn(CARD, "relative overflow-hidden", className)}>{children}</div>;
}
