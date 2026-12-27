import { ListTree } from "lucide-react";
import { useMemo, useRef, useState } from "react";

import { IconButton } from "../atoms/IconButton/IconButton.tsx";
import { useOverlayPanel } from "../elements/Drawer/overlayPanel.ts";
import { Popover } from "../elements/Popover/Popover.tsx";
import { Tooltip } from "../elements/Tooltip/Tooltip.tsx";
import { jumpToSection } from "../hooks/animateScroll.ts";
import { useScrollSpy } from "../hooks/useScrollSpy.ts";
import { useZjT } from "../i18n/context.tsx";
import { FAB_STACK } from "../lib/fabStack.ts";
import { cn } from "../styles/cn.ts";
import { EYEBROW } from "../styles/fragments.ts";

export interface TocItem {
  /** The heading's anchor id (the same origin as rehype-slug anchors) */
  id: string;
  text: string;
  /** 2 = top level, 3 = one indent in */
  depth: 2 | 3;
}

export interface TableOfContentsProps {
  items: TocItem[];
  /** The nav's accessible label / eyebrow (defaults to "On this page") */
  label?: string;
  /** "rail" (default) is the wide-screen list docked by `PageFrame`'s sticky
   *  rail track (custom hosts outside PageFrame may pass `sticky top-…` via
   *  className); "collapse" is the small-screen floating trigger (docked above
   *  BackToTop via FAB_STACK) that opens the section list as an anchored panel */
  variant?: "rail" | "collapse";
  className?: string;
}

/** The reading pane's table of contents: a rail list docked by the host's
 *  sticky rail track (`PageFrame` `aside` owns stickiness and the single
 *  overflow scroll container, so this nav never nests a second sticky or
 *  scrollbar); the active section tracks the shared `useScrollSpy` hook (band
 *  + page-bottom fallback so the last short section highlights). Real
 *  `<a href="#id">` links jump via `jumpToSection`. Empty items render nothing. */
export function TableOfContents({ items, label, variant = "rail", className }: TableOfContentsProps) {
  const t = useZjT();
  const heading = label ?? t("toc.label");
  const ids = useMemo(() => items.map((item) => item.id), [items]);
  const { activeId } = useScrollSpy(ids);
  const [tocOpen, setTocOpen] = useState(false);
  const tocFabRef = useRef<HTMLButtonElement>(null);
  const overlayPanel = useOverlayPanel();

  if (items.length === 0) {
    return null;
  }

  const list = (
    <ul className="space-y-1 border-l border-line">
      {items.map((item) => {
        const active = item.id === activeId;
        return (
          <li key={item.id}>
            <a
              aria-current={active ? "location" : undefined}
              className={cn(
                "-ml-px block border-l py-1 text-sm transition-colors",
                item.depth === 3 ? "pl-7" : "pl-4",
                active
                  ? "border-accent font-medium text-accent"
                  : "border-transparent text-ink-3 hover:border-line hover:text-ink",
              )}
              href={`#${item.id}`}
              onClick={(event) => {
                jumpToSection(event, item.id);
                if (variant === "collapse") {
                  setTocOpen(false);
                }
              }}
            >
              {item.text}
            </a>
          </li>
        );
      })}
    </ul>
  );

  if (variant === "collapse") {
    return (
      <nav aria-label={heading} className={cn("print-hide", className)}>
        <div className={cn("fixed end-6 z-40 print-hide", FAB_STACK.aboveBottom)}>
          <Tooltip content={heading}>
            <IconButton
              ref={tocFabRef}
              className="size-10 rounded-full"
              expanded={tocOpen}
              label={heading}
              onClick={() => setTocOpen(!tocOpen)}
              title=""
              variant="glass"
            >
              <ListTree aria-hidden="true" className="size-4" />
            </IconButton>
          </Tooltip>
          <Popover
            align="end"
            anchorRef={tocFabRef}
            container={overlayPanel}
            onClose={() => setTocOpen(false)}
            open={tocOpen}
            role="dialog"
            side="top"
          >
            <div className="p-3 text-sm">{list}</div>
          </Popover>
        </div>
      </nav>
    );
  }

  return (
    <nav aria-label={heading} className={cn("py-2", className)}>
      <p className={cn(EYEBROW, "mb-3")}>{heading}</p>
      {list}
    </nav>
  );
}
