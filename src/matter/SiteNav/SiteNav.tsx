import { type ReactNode, useEffect, useState } from "react";
import type { LinkComponent } from "../../atoms/BareLink/BareLink.tsx";
import { BareLink } from "../../atoms/BareLink/BareLink.tsx";
import { IconButton } from "../../atoms/IconButton/IconButton.tsx";
import { MobileMenu } from "../../elements/MobileMenu/MobileMenu.tsx";
import { MorphIcon } from "../../elements/MorphIcon/MorphIcon.tsx";
import { NavBar } from "../../elements/NavBar/NavBar.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { MORPH_GLYPHS } from "../../lib/morphGlyphs.ts";
import { cn } from "../../styles/cn.ts";

export interface SiteNavItem {
  href: string;
  label: string;
  /** Current-section marker (aria-current="page" + the active pill) */
  active?: boolean;
}

export interface SiteNavLabels {
  /** Mobile sheet aria-label */
  menu: string;
  /** Hamburger aria-label/title, open & folded states */
  open: string;
  close: string;
}

export interface SiteNavProps {
  /** Left brand zone (the host's Wordmark link) */
  brand: ReactNode;
  /** Nav items: desktop pill links + the mobile sheet entries */
  items: SiteNavItem[];
  /** Right action cluster (search / theme / install …) rendered before the hamburger */
  actions?: ReactNode;
  /** The host's SPA link (the family LinkComponent contract) */
  linkComponent?: LinkComponent;
  /** Localized labels (defaults to package i18n catalog) */
  labels?: Partial<SiteNavLabels>;
  /** Element id for the mobile sheet (matches the trigger's aria-controls) */
  menuId?: string;
  /** Collapse the sheet when this value changes (pass the SPA route/href) */
  collapseKey?: string;
  className?: string;
}

/** The family site navigation: NavBar + desktop pill links (center) + the
 *  hamburger-driven MobileMenu sheet with the same items. Owns the sheet's
 *  open state — Escape and a `collapseKey` change (SPA navigation) fold it. */
export function SiteNav({
  brand,
  items,
  actions,
  linkComponent,
  labels,
  menuId,
  collapseKey,
  className,
}: SiteNavProps) {
  const t = useZjT();
  const [open, setOpen] = useState(false);
  const L: SiteNavLabels = {
    open: labels?.open ?? t("nav.openMenu"),
    close: labels?.close ?? t("nav.closeMenu"),
    menu: labels?.menu ?? t("nav.mobileNav"),
  };

  // Fold the sheet after navigation (including back/forward) so it never
  // covers the new page.
  useEffect(() => {
    if (collapseKey !== undefined) {
      setOpen(false);
    }
  }, [collapseKey]);

  const Link = linkComponent ?? BareLink;

  return (
    <>
      <NavBar
        actions={
          <>
            {actions}
            <IconButton
              aria-controls={menuId}
              className="md:hidden"
              expanded={open}
              label={open ? L.close : L.open}
              onClick={() => {
                setOpen(!open);
              }}
            >
              <MorphIcon className="size-4" icon={open ? MORPH_GLYPHS.x : MORPH_GLYPHS.menu} />
            </IconButton>
          </>
        }
        center={
          <nav className="hidden items-center gap-1 md:flex">
            {items.map((item) => (
              <Link
                ariaCurrent={item.active ? "page" : undefined}
                className={cn(
                  "relative rounded-full px-3 py-1.5 text-sm font-medium transition-colors dur-fast ease-standard",
                  item.active ? "text-accent" : "text-ink-2 hover:text-ink",
                )}
                href={item.href}
                key={item.href}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-3 bottom-0 h-px origin-left rounded-full bg-accent transition-[opacity,scale] dur-base ease-standard rtl:origin-right",
                    item.active ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0",
                  )}
                />
              </Link>
            ))}
          </nav>
        }
        className={className}
      >
        {brand}
      </NavBar>

      {/* Mobile sheet: page links only — everything else already lives in the action row */}
      <MobileMenu id={menuId} label={L.menu} onClose={() => setOpen(false)} open={open}>
        {items.map((item) => (
          <Link
            ariaCurrent={item.active ? "page" : undefined}
            className={cn(
              "rounded-field px-3 py-2 text-sm transition-colors",
              item.active ? "bg-accent-soft font-medium text-accent" : "text-ink-2 hover:bg-surface-2 hover:text-ink",
            )}
            href={item.href}
            key={item.href}
            onClick={() => {
              setOpen(false);
            }}
          >
            {item.label}
          </Link>
        ))}
      </MobileMenu>
    </>
  );
}
