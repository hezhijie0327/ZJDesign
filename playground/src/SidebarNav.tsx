import { BareLink, Button, IconButton, Input, Kbd } from "@hezhijie0327/zjdesign";
import { useIsMac } from "@hezhijie0327/zjdesign/hooks";
import { cn, EYEBROW, META } from "@hezhijie0327/zjdesign/styles";
import { ChevronRight, ChevronsDownUp, ChevronsUpDown, Home, type LucideIcon, RotateCcw, Search } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { type DemoEntry, FLAT_DEMOS } from "./lib/demos.ts";
import { CATEGORY_ICONS } from "./lib/groupIcons.ts";
import { BASE_EN } from "./lib/i18n/baseEn.ts";
import { BASE_ZH } from "./lib/i18n/baseZh.ts";
import type { StringKey } from "./lib/i18n/en.ts";
import { useT } from "./lib/i18n.tsx";
import {
  CATEGORY_ORDER,
  compareRouteOrder,
  getCategoryLabelKey,
  getRouteCategory,
  getRouteNavRole,
  getRouteTags,
  getRouteTier,
  type NavRole,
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

interface DomainSection {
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

// Strictly domain-scoped trees: 260 component / 6 design-token / 1 skill routes.
// A domain tree never renders routes belonging to another navRole.
const DOMAIN_SECTIONS: Record<NavRole, readonly DomainSection[]> = {
  component: buildDomainSections("component"),
  "design-token": buildDomainSections("design-token"),
  skill: buildDomainSections("skill"),
};

const DOMAIN_TITLE_KEY: Record<NavRole, StringKey> = {
  component: "navRole.component",
  "design-token": "navRole.designToken",
  skill: "navRole.skill",
};

const DOMAIN_COUNT_KEY: Record<NavRole, StringKey> = {
  component: "ui.componentPageCount",
  "design-token": "ui.tokenPageCount",
  skill: "ui.skillPageCount",
};

const DOMAIN_FILTER_PH_KEY: Record<NavRole, StringKey> = {
  component: "ui.sidebarFilterPh",
  "design-token": "ui.filterTokensPh",
  skill: "ui.filterSkillsPh",
};

function buildDomainSections(role: NavRole): readonly DomainSection[] {
  const roleItems = FLAT_SIDEBAR_ITEMS.filter((item) => getRouteNavRole(item.routeId) === role);
  return CATEGORY_ORDER.map((cat) => ({
    key: `${role}:${cat}`,
    icon: CATEGORY_ICONS[cat],
    labelKey: getCategoryLabelKey(cat),
    items: roleItems.filter((item) => item.category === cat).sort((a, b) => compareRouteOrder(a.routeId, b.routeId)),
  })).filter((s) => s.items.length > 0);
}

function activeCategoryKey(role: NavRole, currentRoute: string | null): string | null {
  if (!currentRoute) return null;
  const cat = getRouteCategory(currentRoute);
  return cat ? `${role}:${cat}` : null;
}

export function SidebarNav({ currentRoute, variant, onNavigate }: SidebarNavProps) {
  const { t } = useT();
  const isMac = useIsMac();
  const [query, setQuery] = useState("");
  const role: NavRole = currentRoute ? getRouteNavRole(currentRoute) : "component";
  const sections = DOMAIN_SECTIONS[role];
  const domainTotal = sections.reduce((sum, s) => sum + s.items.length, 0);
  const activeKey = activeCategoryKey(role, currentRoute);

  const [openIds, setOpenIds] = useState<ReadonlySet<string>>(() => new Set(activeKey ? [activeKey] : []));
  const activeLinkRef = useRef<HTMLLIElement>(null);

  // Open the active category without wiping manually expanded/collapsed sections.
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

  const matchesQuery = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (item: SidebarRouteItem) => {
      if (!q) return true;
      const hay = [
        item.entry.title,
        t(item.entry.titleKey),
        BASE_EN[item.entry.titleKey] ?? "",
        BASE_ZH[item.entry.titleKey] ?? "",
        t(item.entry.descKey),
        ...(item.entry.components ?? []),
        ...item.tags,
        item.tier ? t(TIER_LABEL_KEYS[item.tier]) : "",
        t(getCategoryLabelKey(item.category)),
      ].join(" ");
      return hay.toLowerCase().includes(q);
    };
  }, [query, t]);

  const groupsWithMatches = useMemo(
    () =>
      sections
        .map((section) => ({ section, items: section.items.filter(matchesQuery) }))
        .filter((g) => g.items.length > 0),
    [sections, matchesQuery],
  );

  // Small non-component domains (6 token topics, 1 skill guide) render a flat
  // always-open list — never a 1-group accordion or Expand-all chrome.
  const flatFiltered = useMemo(() => {
    if (role === "component") return [];
    return sections
      .flatMap((s) => s.items)
      .sort((a, b) => compareRouteOrder(a.routeId, b.routeId))
      .filter(matchesQuery);
  }, [role, sections, matchesQuery]);

  const matchCount =
    role === "component" ? groupsWithMatches.reduce((sum, g) => sum + g.items.length, 0) : flatFiltered.length;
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

  const domainTitle = t(DOMAIN_TITLE_KEY[role]);

  return (
    <div className={cn("space-y-4", variant === "rail" && "pr-1")} data-sidebar-domain={role}>
      <div className="space-y-2">
        <Input
          aria-label={t(DOMAIN_FILTER_PH_KEY[role])}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t(DOMAIN_FILTER_PH_KEY[role])}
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
            {query.trim() ? t("ui.matchCount", { n: matchCount }) : t(DOMAIN_COUNT_KEY[role], { n: domainTotal })}
          </p>
          {role === "component" ? (
            <Button onClick={toggleAll} size="sm" variant="ghost">
              {allOpen ? (
                <ChevronsDownUp aria-hidden="true" className="size-3.5" />
              ) : (
                <ChevronsUpDown aria-hidden="true" className="size-3.5" />
              )}
              {allOpen ? t("ui.collapseAll") : t("ui.expandAll")}
            </Button>
          ) : null}
        </div>
      </div>

      <nav aria-label={domainTitle}>
        {role === "component" ? (
          <div className="mb-2 flex items-center justify-between gap-2 rounded-field bg-surface-2/50 px-2.5 py-1.5">
            <span className="truncate text-xs font-semibold text-ink-2">{domainTitle}</span>
            <span className="font-mono text-xs text-ink-3">{domainTotal}</span>
          </div>
        ) : null}
        <ul className={cn("space-y-0.5", role === "component" ? "mb-3" : "mb-2 border-b border-line/60 pb-3")}>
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

        {role !== "component" ? (
          flatFiltered.length === 0 ? (
            <p className="rounded-field bg-surface-2/50 px-3 py-4 text-center text-xs text-ink-3">
              {t("search.noResults")}
            </p>
          ) : (
            <ul className="space-y-0.5">
              {flatFiltered.map((item) => {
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
          )
        ) : null}

        {role === "component" && groupsWithMatches.length === 0 ? (
          <p className="rounded-field bg-surface-2/50 px-3 py-4 text-center text-xs text-ink-3">
            {t("search.noResults")}
          </p>
        ) : null}

        {role === "component" &&
          groupsWithMatches.map(({ section, items }) => {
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
            <span className="flex items-center gap-1">
              <Kbd>{isMac ? "⌘" : "Ctrl"}</Kbd>
              <Kbd>K</Kbd>
            </span>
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
