import { BareLink, Button, IconButton, Input, Kbd } from "@hezhijie0327/zjdesign";
import { cn, EYEBROW, META } from "@hezhijie0327/zjdesign/styles";
import { ChevronRight, ChevronsDownUp, ChevronsUpDown, Home, type LucideIcon, RotateCcw, Search } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { type DemoEntry, FLAT_DEMOS } from "./lib/demos.ts";
import { CATEGORY_ICONS, ROLE_ICONS } from "./lib/groupIcons.ts";
import type { StringKey } from "./lib/i18n/en.ts";
import { EN } from "./lib/i18n/en.ts";
import { ZH } from "./lib/i18n/zh.ts";
import { useT } from "./lib/i18n.tsx";
import {
  CATEGORY_ORDER,
  compareRouteOrder,
  getCategoryLabelKey,
  getRouteCategory,
  getRouteNavRole,
  getRouteTags,
  getRouteTier,
  type PhysicalTier,
  type TaskCategoryId,
  TIER_LABEL_KEYS,
} from "./lib/taxonomy.ts";

export interface SidebarNavProps {
  currentRoute: string | null;
  variant: "rail" | "sheet";
  /** Called when a route link is activated (closes mobile sheet/drawer even on same-route clicks). */
  onNavigate?: () => void;
}

interface SidebarRouteItem {
  routeId: string;
  entry: DemoEntry;
  tags: readonly string[];
  tier: PhysicalTier | undefined;
  category: TaskCategoryId;
}

interface SidebarSection {
  key: string;
  icon: LucideIcon;
  labelKey: StringKey;
  items: SidebarRouteItem[];
}

const FLAT_SIDEBAR_ITEMS: readonly SidebarRouteItem[] = FLAT_DEMOS.map(({ entry, route }) => ({
  routeId: route,
  entry,
  tags: getRouteTags(route),
  tier: getRouteTier(route, entry.components),
  category: getRouteCategory(route) ?? "general",
}));

// 10 category accordions (navRole=component) + Design Token section + Skills section:
// every one of the 266 routes lives in exactly ONE section.
const SIDEBAR_SECTIONS: readonly SidebarSection[] = [
  ...CATEGORY_ORDER.map(
    (cat): SidebarSection => ({
      key: `cat:${cat}`,
      icon: CATEGORY_ICONS[cat],
      labelKey: getCategoryLabelKey(cat),
      items: FLAT_SIDEBAR_ITEMS.filter((i) => i.category === cat && getRouteNavRole(i.routeId) === "component").sort(
        (a, b) => compareRouteOrder(a.routeId, b.routeId),
      ),
    }),
  ),
  {
    key: "role:design-token",
    icon: ROLE_ICONS["design-token"],
    labelKey: "navRole.designToken",
    items: FLAT_SIDEBAR_ITEMS.filter((i) => getRouteNavRole(i.routeId) === "design-token").sort((a, b) =>
      compareRouteOrder(a.routeId, b.routeId),
    ),
  },
  {
    key: "role:skill",
    icon: ROLE_ICONS.skill,
    labelKey: "navRole.skill",
    items: FLAT_SIDEBAR_ITEMS.filter((i) => getRouteNavRole(i.routeId) === "skill").sort((a, b) =>
      compareRouteOrder(a.routeId, b.routeId),
    ),
  },
];

function activeSectionKeyForRoute(currentRoute: string | null): string | null {
  if (!currentRoute) return null;
  const role = getRouteNavRole(currentRoute);
  if (role !== "component") return `role:${role}`;
  const cat = getRouteCategory(currentRoute);
  return cat ? `cat:${cat}` : null;
}

export function SidebarNav({ currentRoute, variant, onNavigate }: SidebarNavProps) {
  const { t } = useT();
  const [query, setQuery] = useState("");
  const activeKey = activeSectionKeyForRoute(currentRoute);

  const [openIds, setOpenIds] = useState<ReadonlySet<string>>(() => new Set(activeKey ? [activeKey] : []));
  const activeLinkRef = useRef<HTMLLIElement>(null);

  // Open the active section without wiping manually expanded/collapsed sections.
  useEffect(() => {
    if (!activeKey) return;
    setOpenIds((prev) => {
      if (prev.has(activeKey)) return prev;
      const next = new Set(prev);
      next.add(activeKey);
      return next;
    });
  }, [activeKey]);

  useEffect(() => {
    activeLinkRef.current?.scrollIntoView({ block: "nearest" });
  }, []);

  const groupsWithMatches = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SIDEBAR_SECTIONS.map((section) => {
      const items = section.items.filter((item) => {
        if (!q) return true;
        const hay = [
          item.entry.title,
          t(item.entry.titleKey),
          EN[item.entry.titleKey as StringKey] ?? "",
          ZH[item.entry.titleKey as StringKey] ?? "",
          t(item.entry.descKey),
          ...(item.entry.components ?? []),
          ...item.tags,
          item.tier ? t(TIER_LABEL_KEYS[item.tier]) : "",
          t(section.labelKey),
        ].join(" ");
        return hay.toLowerCase().includes(q);
      });
      return { section, items };
    }).filter((g) => g.items.length > 0);
  }, [query, t]);

  const matchCount = groupsWithMatches.reduce((sum, g) => sum + g.items.length, 0);
  const allOpen = groupsWithMatches.length > 0 && groupsWithMatches.every((g) => openIds.has(g.section.key));
  const toggleAll = () => {
    setOpenIds(allOpen ? new Set() : new Set(groupsWithMatches.map((g) => g.section.key)));
  };
  const toggleSection = (key: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  return (
    <div className={cn("space-y-4", variant === "rail" && "pr-1")}>
      <div className="space-y-2">
        <Input
          aria-label={t("ui.sidebarFilterPh")}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("ui.sidebarFilterPh")}
          prefix={<Search aria-hidden="true" className="size-4" />}
          suffix={
            query ? (
              <IconButton className="size-6" label={t("search.clear")} onClick={() => setQuery("")}>
                <RotateCcw aria-hidden="true" className="size-3" />
              </IconButton>
            ) : undefined
          }
          value={query}
        />
        <div className="flex items-center justify-between gap-2 px-1">
          <p className={META}>
            {query.trim()
              ? t("ui.matchCount", { n: matchCount })
              : t("ui.routeCount", { n: FLAT_SIDEBAR_ITEMS.length })}
          </p>
          <Button onClick={toggleAll} size="sm" variant="ghost">
            {allOpen ? (
              <ChevronsDownUp aria-hidden="true" className="size-3.5" />
            ) : (
              <ChevronsUpDown aria-hidden="true" className="size-3.5" />
            )}
            {allOpen ? t("ui.collapseAll") : t("ui.expandAll")}
          </Button>
        </div>
      </div>

      <nav aria-label={t("nav.components")}>
        <ul className="mb-3">
          <li>
            <BareLink
              ariaCurrent={currentRoute === null ? "page" : undefined}
              className={cn(
                "flex items-center gap-2 rounded-field px-2.5 py-2 text-control font-medium transition-colors dur-fast",
                currentRoute === null ? "bg-accent-soft text-accent" : "text-ink-2 hover:bg-surface-2 hover:text-ink",
              )}
              href="#/"
              onClick={() => onNavigate?.()}
            >
              <Home aria-hidden="true" className="size-4" />
              {t("nav.home")}
            </BareLink>
          </li>
        </ul>

        {groupsWithMatches.length === 0 ? (
          <p className="rounded-field bg-surface-2/50 px-3 py-4 text-center text-xs text-ink-3">
            {t("search.noResults")}
          </p>
        ) : null}

        {groupsWithMatches.map(({ section, items }) => {
          const Icon = section.icon;
          const open = query.trim() !== "" || openIds.has(section.key);
          return (
            <div className="mb-1.5" key={section.key}>
              <Button
                aria-expanded={open}
                className={cn(
                  "w-full justify-start rounded-field px-2.5 font-medium",
                  section.key === activeKey && "text-accent",
                )}
                onClick={() => toggleSection(section.key)}
                size="sm"
                variant="ghost"
              >
                <ChevronRight
                  aria-hidden="true"
                  className={cn("size-3.5 shrink-0 text-ink-3 transition-transform dur-fast", open && "rotate-90")}
                />
                <Icon aria-hidden="true" className="size-4 shrink-0 text-ink-3" />
                <span className="min-w-0 flex-1 truncate text-left">{t(section.labelKey)}</span>
                <span className="ml-auto font-mono text-xs font-normal text-ink-3">{items.length}</span>
              </Button>

              {open ? (
                <ul className="ml-3.5 mt-0.5 space-y-0.5 border-l border-line/80 pl-3">
                  {items.map((item) => {
                    const active = currentRoute === item.routeId;
                    return (
                      <li key={item.routeId} ref={active ? activeLinkRef : undefined}>
                        <BareLink
                          ariaCurrent={active ? "page" : undefined}
                          className={cn(
                            "block truncate rounded-field px-2.5 py-1.5 text-control transition-colors dur-fast",
                            active
                              ? "bg-accent-soft font-medium text-accent"
                              : "text-ink-2 hover:bg-surface-2 hover:text-ink",
                          )}
                          href={`#/${item.routeId}`}
                          onClick={() => onNavigate?.()}
                          title={
                            item.entry.title === t(item.entry.titleKey)
                              ? item.entry.title
                              : `${t(item.entry.titleKey)} · ${item.entry.title}`
                          }
                        >
                          {t(item.entry.titleKey)}
                        </BareLink>
                      </li>
                    );
                  })}
                </ul>
              ) : null}
            </div>
          );
        })}
      </nav>

      <div
        className={cn(
          "hidden rounded-card border border-line bg-surface p-3 pointer-fine:block",
          variant === "sheet" && "mb-4",
        )}
        data-shortcut-hints=""
      >
        <p className={cn(EYEBROW, "mb-2")}>{t("ui.shortcutsTitle")}</p>
        <ul className="space-y-1.5 font-mono text-xs text-ink-3">
          <li className="flex items-center justify-between">
            <span>{t("shortcuts.search")}</span>
            <Kbd>Ctrl K</Kbd>
          </li>
          <li className="flex items-center justify-between">
            <span>{t("shortcuts.theme")}</span>
            <Kbd>T</Kbd>
          </li>
          <li className="flex items-center justify-between">
            <span>{t("shortcuts.lang")}</span>
            <Kbd>L</Kbd>
          </li>
          <li className="flex items-center justify-between">
            <span>{t("ui.allShortcuts")}</span>
            <Kbd>?</Kbd>
          </li>
        </ul>
      </div>
    </div>
  );
}
