// Shared section block + hash-safe scroll helper for non-component reference
// pages (Design Tokens and Skills & Guides). All TOC rendering delegates to the
// canonical family TableOfContents from @hezhijie0327/zjdesign/layout.

import { TableOfContents, type TocItem, usePageNav } from "@hezhijie0327/zjdesign/layout";
import { cn } from "@hezhijie0327/zjdesign/styles";
import { type ReactNode, useCallback, useEffect, useMemo, useState } from "react";
import { sectionHashHref } from "./docsSections.ts";
import type { StringKey } from "./i18n/en.ts";
import { useT } from "./i18n.tsx";

function allAnchorsInDom(items: readonly TocItem[]): boolean {
  return items.length > 0 && items.every((item) => document.getElementById(item.id) !== null);
}

/** Mounts canonical TableOfContents only once every target section exists in the
 *  DOM (lazy demo chunks resolve after App's header/TOC shell — mounting earlier
 *  would make useScrollSpy's one-shot observer query miss all sections). */
export function LazySectionToc({
  items,
  label,
  routeId,
  className,
}: {
  items: readonly TocItem[];
  label: string;
  routeId: string;
  className?: string;
}) {
  const [ready, setReady] = useState(() => typeof document !== "undefined" && allAnchorsInDom(items));

  useEffect(() => {
    if (allAnchorsInDom(items)) {
      setReady(true);
      return;
    }
    setReady(false);
    if (typeof MutationObserver === "undefined") return;
    const observer = new MutationObserver(() => {
      if (allAnchorsInDom(items)) {
        setReady(true);
        observer.disconnect();
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [items]);

  const nav = usePageNav();
  const registerRail = nav?.registerRail;
  const setTocItems = nav?.setTocItems;
  const setTocOnSelect = nav?.setTocOnSelect;
  const railOpen = nav?.railOpen ?? true;
  const itemList = useMemo(() => [...items], [items]);
  const handleSelect = useCallback(
    (id: string) => {
      if (document.getElementById(id)) {
        scrollToDocsSection(id, routeId);
      } else {
        window.history.replaceState(null, "", sectionHashHref(routeId, id));
        window.setTimeout(() => scrollToDocsSection(id, routeId), 150);
      }
    },
    [routeId],
  );

  useEffect(() => {
    if (!ready || itemList.length === 0 || !registerRail) return;
    return registerRail();
  }, [ready, itemList.length, registerRail]);

  useEffect(() => {
    if (itemList.length === 0 || !setTocItems || !setTocOnSelect) return;
    setTocItems(itemList);
    setTocOnSelect(handleSelect);
    return () => {
      setTocItems(null);
      setTocOnSelect(undefined);
    };
  }, [itemList, handleSelect, setTocItems, setTocOnSelect]);

  // Rail visibility and dock TOC share `PageNavContext` and the exact `lg` breakpoint:
  // < lg renders ONLY the shell's one PageNavDock capsule (never an inline mobile TOC).
  if (!ready || !railOpen) return null;
  return (
    <TableOfContents
      className={cn("hidden min-w-0 lg:col-start-2 lg:row-start-1 lg:sticky lg:top-28 lg:block", className)}
      items={itemList}
      label={label}
      onSelect={handleSelect}
    />
  );
}

/** Smooth/instant scroll + focus to a section element, updating ?section= via replaceState
 *  (never fires hashchange, so App's route-change scroll reset never fights in-page jumps). */
export function scrollToDocsSection(sectionId: string, routeId?: string): void {
  const el = document.getElementById(sectionId);
  const reduced =
    (typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches) ||
    document.documentElement.dataset.motion === "off";
  if (el) {
    el.scrollIntoView({ behavior: reduced ? "instant" : "smooth", block: "start" });
    if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
  }
  if (routeId) {
    window.history.replaceState(null, "", sectionHashHref(routeId, sectionId));
  }
}

/** Open documentation section (h2 + lead + content) aligned with TableOfContents anchors.
 *  Never renders a nested <header> so App's page <header> stays the last header. */
export function RefSection({
  id,
  labelKey,
  leadKey,
  first,
  children,
  className,
}: {
  id: string;
  labelKey: StringKey;
  leadKey?: StringKey;
  first?: boolean;
  children: ReactNode;
  className?: string;
}) {
  const { t } = useT();
  return (
    <section
      className={cn(
        "scroll-mt-40 outline-none",
        first ? "mt-6 border-t border-line/70 pt-8" : "mt-10 border-t border-line/70 pt-8",
        className,
      )}
      data-ref-section={id}
      id={id}
      tabIndex={-1}
    >
      <h2 className="font-serif text-xl font-semibold tracking-tight text-ink sm:text-2xl">{t(labelKey)}</h2>
      {leadKey ? <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-2">{t(leadKey)}</p> : null}
      <div className="mt-5 space-y-4">{children}</div>
    </section>
  );
}
