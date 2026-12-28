import { useMotionAllowed } from "@hezhijie0327/zjdesign/hooks";
import { TableOfContents } from "@hezhijie0327/zjdesign/layout";
import { useMemo } from "react";
import { animatedScrollToSection } from "./demoDocSection.ts";

export interface DemoDocTocItem {
  /** Target section DOM id (e.g. "api") — also the ?section= value. */
  id: string;
  label: string;
  /** Full hash-safe href ("#/controls/icon-button?section=api"). */
  href: string;
}

export interface DemoDocTocProps {
  items: readonly DemoDocTocItem[];
  label: string;
  activeId?: string | null;
  motionAllowed?: boolean;
  className?: string;
  onNavigate?: (id: string) => void;
}

/** Canonical family TableOfContents with hash-router deep links and non-remount
 *  replaceState selection — no custom TOC DOM or link styling fork. */
export function DemoDocToc({ items, label, activeId, motionAllowed, className, onNavigate }: DemoDocTocProps) {
  const hookMotionAllowed = useMotionAllowed();
  const canAnimate = motionAllowed ?? hookMotionAllowed;
  const tocItems = useMemo(
    () => items.map((item) => ({ id: item.id, text: item.label, depth: 2 as const, href: item.href })),
    [items],
  );

  return (
    <TableOfContents
      activeId={activeId ?? undefined}
      className={className}
      items={tocItems}
      label={label}
      onSelect={(id) => {
        const item = items.find((i) => i.id === id);
        if (!item) return;
        animatedScrollToSection(item.id, canAnimate);
        const target = document.getElementById(item.id);
        if (target) {
          if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
          target.focus({ preventScroll: true });
        }
        window.history.replaceState(null, "", item.href);
        onNavigate?.(item.id);
      }}
    />
  );
}
