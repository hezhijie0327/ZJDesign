import {
  Badge,
  BareLink,
  Button,
  IconButton,
  Input,
  Kbd,
  Segmented,
  Select,
  SpotlightCard,
} from "@hezhijie0327/zjdesign";
import { usePointerSheen } from "@hezhijie0327/zjdesign/hooks";
import { CARD, CARD_HOVER_LIFT, CARD_SHEEN, CHIP, cn, EYEBROW, MEASURE, META } from "@hezhijie0327/zjdesign/styles";
import { ArrowUpRight, Search, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { type DemoEntry, type DemoGroup, FLAT_DEMOS } from "./lib/demos.ts";
import { CATEGORY_ICONS } from "./lib/groupIcons.ts";
import { EN, type StringKey } from "./lib/i18n/en.ts";
import { ZH } from "./lib/i18n/zh.ts";
import { useT } from "./lib/i18n.tsx";
import {
  buildDirectoryHref,
  CATEGORY_ORDER,
  compareRouteOrder,
  getCategoryLabelKey,
  getRouteCategory,
  getRouteNavRole,
  getRouteTags,
  getRouteTier,
  type NavRole,
  PHYSICAL_TIERS,
  type PhysicalTier,
  TASK_CATEGORIES,
  type TaskCategoryId,
  TIER_LABEL_KEYS,
} from "./lib/taxonomy.ts";

const IS_MAC = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

function tokenDisplay(token: string): { name: string; sub: string | null } {
  const at = token.indexOf(":");
  if (at === -1) return { name: token, sub: null };
  return { name: token.slice(at + 1), sub: token.slice(0, at) };
}

interface ComponentIndexEntry {
  token: string;
  name: string;
  sub: string | null;
  route: string;
  titleKey: StringKey;
  groupId: string;
  categoryId: TaskCategoryId;
}

let cachedComponentIndex: ComponentIndexEntry[] | null = null;

/**
 * Unique public component tokens mapped to their canonical demo route (module-cached identity).
 * Intentionally decoupled from navRole: all 389 tokens stay indexed A–Z even when their
 * canonical host page is a design-token or skill route (LocaleProvider, LanguageToggle…).
 */
export function getComponentIndex(): ComponentIndexEntry[] {
  if (cachedComponentIndex) return cachedComponentIndex;
  const seen = new Map<string, ComponentIndexEntry>();
  for (const item of FLAT_DEMOS) {
    for (const token of item.entry.components ?? []) {
      if (seen.has(token)) continue;
      const d = tokenDisplay(token);
      const routeId = item.route;
      seen.set(token, {
        token,
        name: d.name,
        sub: d.sub,
        route: item.route,
        titleKey: item.entry.titleKey,
        groupId: item.group.id,
        categoryId: getRouteCategory(routeId) ?? "general",
      });
    }
  }
  cachedComponentIndex = [...seen.values()].sort(
    (a, b) => a.name.localeCompare(b.name, "en") || a.token.localeCompare(b.token),
  );
  return cachedComponentIndex;
}

type DirectoryView = "pages" | "components";
type RoleFilter = NavRole | "all";

interface DirectoryFilters {
  q: string;
  category: TaskCategoryId | null;
  tier: PhysicalTier | null;
  role: RoleFilter;
  view: DirectoryView;
}

const DEFAULT_FILTERS: DirectoryFilters = {
  q: "",
  category: null,
  tier: null,
  role: "component",
  view: "pages",
};

function hashPathBody(hash: string): { path: string; query: string } {
  const body = hash.replace(/^#\/?/, "");
  const qIdx = body.indexOf("?");
  const rawPath = (qIdx >= 0 ? body.slice(0, qIdx) : body).replace(/\/+$/, "");
  return { path: rawPath, query: qIdx >= 0 ? body.slice(qIdx + 1) : "" };
}

function parseFiltersFromHash(hash: string): DirectoryFilters | null {
  const { path, query } = hashPathBody(hash);
  if (path !== "components") return null;
  const params = new URLSearchParams(query);
  const catRaw = params.get("category");
  const category = catRaw && (CATEGORY_ORDER as readonly string[]).includes(catRaw) ? (catRaw as TaskCategoryId) : null;
  const tierRaw = params.get("tier");
  const tier = tierRaw && (PHYSICAL_TIERS as readonly string[]).includes(tierRaw) ? (tierRaw as PhysicalTier) : null;
  const roleRaw = params.get("role");
  const role: RoleFilter =
    roleRaw === "design-token" || roleRaw === "skill" || roleRaw === "all" || roleRaw === "component"
      ? roleRaw
      : "component";
  const view: DirectoryView = params.get("view") === "components" ? "components" : "pages";
  return { q: params.get("q") ?? "", category, tier, role, view };
}

function filtersEqual(a: DirectoryFilters, b: DirectoryFilters): boolean {
  return a.q === b.q && a.category === b.category && a.tier === b.tier && a.role === b.role && a.view === b.view;
}

function serializeFilters(f: DirectoryFilters): URLSearchParams {
  const href = buildDirectoryHref({
    q: f.q.trim() ? f.q : null,
    category: f.category,
    tier: f.tier,
    role: f.role,
    view: f.view,
  });
  const qIdx = href.indexOf("?");
  return new URLSearchParams(qIdx >= 0 ? href.slice(qIdx + 1) : "");
}

interface RouteItem {
  group: DemoGroup;
  entry: DemoEntry;
  routeId: string;
  category: TaskCategoryId;
  role: NavRole;
  tier: PhysicalTier | undefined;
  tags: readonly string[];
}

const ROUTE_ITEMS: readonly RouteItem[] = FLAT_DEMOS.map(({ group, entry, route }) => ({
  group,
  entry,
  routeId: route,
  category: getRouteCategory(route) ?? "general",
  role: getRouteNavRole(route),
  tier: getRouteTier(route, entry.components),
  tags: getRouteTags(route),
})).sort((a, b) => compareRouteOrder(a.routeId, b.routeId));

const COMPONENT_ROUTE_COUNT = ROUTE_ITEMS.filter((r) => r.role === "component").length;

function categoryNameEn(cat: TaskCategoryId): string {
  return TASK_CATEGORIES.find((c) => c.id === cat)?.name ?? cat;
}

function matchesRouteQuery(item: RouteItem, query: string, t: ReturnType<typeof useT>["t"]): boolean {
  if (!query) return true;
  const haystack = [
    item.entry.title,
    t(item.entry.titleKey),
    EN[item.entry.titleKey] ?? "",
    ZH[item.entry.titleKey] ?? "",
    t(item.entry.descKey),
    ...(item.entry.components ?? []),
    ...item.tags,
    item.tier ?? "",
    t(getCategoryLabelKey(item.category)),
    categoryNameEn(item.category),
  ]
    .join(" ")
    .toLowerCase();
  return haystack.includes(query);
}

function categoryCount(cat: TaskCategoryId, role: RoleFilter = "component"): number {
  return ROUTE_ITEMS.filter((r) => r.category === cat && (role === "all" || r.role === role)).length;
}

/** Category overview link card with its own pointer-sheen hook instance. */
function GroupSheenCard({
  icon,
  indexLabel,
  count,
  title,
  preview,
  cta,
  onSelect,
}: {
  icon?: React.ReactNode;
  indexLabel: string;
  count: number;
  title: string;
  preview: string;
  cta: string;
  onSelect: () => void;
}) {
  const sheen = usePointerSheen<HTMLAnchorElement>();
  return (
    <BareLink
      className={cn(CARD_SHEEN, "card-lift group flex h-full flex-col p-5 text-left")}
      href="#/components"
      onClick={(e) => {
        e.preventDefault();
        onSelect();
      }}
      {...sheen}
    >
      <span className="flex items-center justify-between gap-3">
        <span className="grid size-10 place-items-center rounded-field bg-accent-soft text-accent">{icon}</span>
        <span className="font-mono text-xs text-ink-3">
          {indexLabel} · {count}
        </span>
      </span>
      <span className="mt-4 font-serif text-lg font-semibold text-ink transition-colors group-hover:text-accent">
        {title}
      </span>
      <span className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-ink-3">{preview}</span>
      <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-accent">
        {cta}
        <ArrowUpRight aria-hidden="true" className="size-3.5" />
      </span>
    </BareLink>
  );
}

export function ComponentDirectory() {
  const { t } = useT();
  const [filters, setFilters] = useState<DirectoryFilters>(
    () => parseFiltersFromHash(typeof window !== "undefined" ? window.location.hash : "") ?? DEFAULT_FILTERS,
  );
  const [showAllPages, setShowAllPages] = useState(false);
  const [showAllComponents, setShowAllComponents] = useState(false);

  const patchFilters = (patch: Partial<DirectoryFilters>) => {
    setFilters((prev) => ({ ...prev, ...patch }));
    setShowAllPages(false);
    setShowAllComponents(false);
  };

  const resetFilters = () => {
    setFilters(DEFAULT_FILTERS);
    setShowAllPages(false);
    setShowAllComponents(false);
  };

  // URL -> state only on real hash/popstate navigation (Back/Forward, breadcrumb links).
  useEffect(() => {
    const onLocationChange = () => {
      const parsed = parseFiltersFromHash(window.location.hash);
      if (parsed) setFilters((prev) => (filtersEqual(prev, parsed) ? prev : parsed));
    };
    window.addEventListener("popstate", onLocationChange);
    window.addEventListener("hashchange", onLocationChange);
    return () => {
      window.removeEventListener("popstate", onLocationChange);
      window.removeEventListener("hashchange", onLocationChange);
    };
  }, []);

  // State -> URL via history.replaceState: no hashchange event, no scroll jump, no per-keystroke history entries.
  useEffect(() => {
    const { path, query } = hashPathBody(window.location.hash);
    if (path !== "components") return;
    const nextParams = serializeFilters(filters);
    const currentParams = new URLSearchParams(query);
    if (currentParams.toString() !== nextParams.toString()) {
      const qs = nextParams.toString();
      const nextHash = qs ? `#/components?${qs}` : "#/components";
      window.history.replaceState(
        window.history.state,
        "",
        `${window.location.pathname}${window.location.search}${nextHash}`,
      );
    }
  }, [filters]);

  const componentIndex = useMemo(() => getComponentIndex(), []);
  const query = filters.q.trim().toLowerCase();

  // Default browsing pool is navRole=component; non-empty search spans all roles so
  // token/style/skill pages stay reachable by search as well as role filters and links.
  const roleScopedItems = useMemo(() => {
    if (filters.role === "all") return ROUTE_ITEMS;
    if (filters.role !== "component") return ROUTE_ITEMS.filter((r) => r.role === filters.role);
    if (query) return ROUTE_ITEMS;
    return ROUTE_ITEMS.filter((r) => r.role === "component");
  }, [filters.role, query]);

  const roleQueryItems = useMemo(
    () => roleScopedItems.filter((r) => matchesRouteQuery(r, query, t)),
    [roleScopedItems, query, t],
  );

  const categoryFacets = useMemo(() => {
    const afterTier = filters.tier ? roleQueryItems.filter((r) => r.tier === filters.tier) : roleQueryItems;
    return CATEGORY_ORDER.map((cat) => ({
      cat,
      count: afterTier.filter((r) => r.category === cat).length,
    }));
  }, [roleQueryItems, filters.tier]);

  const tierFacets = useMemo(() => {
    const afterCategory = filters.category
      ? roleQueryItems.filter((r) => r.category === filters.category)
      : roleQueryItems;
    return PHYSICAL_TIERS.map((tier) => ({
      tier,
      count: afterCategory.filter((r) => r.tier === tier).length,
    }));
  }, [roleQueryItems, filters.category]);

  const filteredPages = useMemo(
    () =>
      roleQueryItems.filter(
        (r) => (!filters.category || r.category === filters.category) && (!filters.tier || r.tier === filters.tier),
      ),
    [roleQueryItems, filters.category, filters.tier],
  );

  const filteredComponents = useMemo(() => {
    return componentIndex.filter((c) => {
      if (filters.category && c.categoryId !== filters.category) return false;
      if (!query) return true;
      return (
        c.token.toLowerCase().includes(query) ||
        c.name.toLowerCase().includes(query) ||
        c.route.toLowerCase().includes(query) ||
        t(c.titleKey).toLowerCase().includes(query) ||
        (EN[c.titleKey] ?? "").toLowerCase().includes(query) ||
        (ZH[c.titleKey] ?? "").toLowerCase().includes(query)
      );
    });
  }, [query, filters.category, componentIndex, t]);

  const categoryOptions = [
    {
      value: "",
      label:
        filters.view === "pages"
          ? `${t("ui.allCategories")} (${categoryFacets.reduce((sum, f) => sum + f.count, 0)})`
          : t("ui.allCategories"),
    },
    ...categoryFacets.map(({ cat, count }) => ({
      value: cat,
      label: filters.view === "pages" ? `${t(getCategoryLabelKey(cat))} (${count})` : t(getCategoryLabelKey(cat)),
    })),
  ];

  const tierOptions = [
    { value: "", label: `${t("ui.allTiers")} (${tierFacets.reduce((sum, f) => sum + f.count, 0)})` },
    ...tierFacets.map(({ tier, count }) => ({ value: tier, label: `${t(TIER_LABEL_KEYS[tier])} (${count})` })),
  ];

  const roleCountOf = (role: RoleFilter) =>
    role === "all" ? ROUTE_ITEMS.length : ROUTE_ITEMS.filter((r) => r.role === role).length;
  const roleFilterText = (role: RoleFilter) =>
    role === "component"
      ? t("navRole.component")
      : role === "design-token"
        ? t("navRole.designToken")
        : role === "skill"
          ? t("navRole.skill")
          : t("navRole.all");
  const roleSelectOptions = (["component", "design-token", "skill", "all"] as const).map((role) => ({
    value: role,
    label: `${roleFilterText(role)} (${roleCountOf(role)})`,
  }));

  const isOverview =
    filters.view === "pages" &&
    filters.category === null &&
    filters.tier === null &&
    filters.role === "component" &&
    query === "";

  return (
    <div className="space-y-6">
      <div className="space-y-4 rounded-card border border-line bg-surface p-4 shadow-card sm:p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="min-w-0 flex-1 md:max-w-xl">
            <Input
              aria-label={t("search.title")}
              onChange={(e) => patchFilters({ q: e.target.value })}
              placeholder={t("landing.directorySearchPh")}
              prefix={<Search aria-hidden="true" className="size-4" />}
              suffix={
                filters.q ? (
                  <IconButton label={t("search.clear")} onClick={() => patchFilters({ q: "" })} size="sm">
                    <X aria-hidden="true" className="size-3.5" />
                  </IconButton>
                ) : undefined
              }
              value={filters.q}
            />
          </div>
          <Segmented
            label={t("landing.viewModeLabel")}
            onChange={(v) => patchFilters({ view: v as DirectoryView })}
            options={[
              { value: "pages", label: t("landing.viewPages", { n: filteredPages.length }) },
              { value: "components", label: t("ui.viewTokensIndex", { n: filteredComponents.length }) },
            ]}
            value={filters.view}
          />
        </div>

        <div className={cn("grid grid-cols-1 gap-3", filters.view === "pages" ? "sm:grid-cols-3" : "sm:grid-cols-1")}>
          <Select
            className="w-full min-w-0"
            label={t("ui.categoryFilterLabel")}
            onValueChange={(v) => patchFilters({ category: v ? (v as TaskCategoryId) : null })}
            options={categoryOptions}
            value={filters.category ?? ""}
          />
          {filters.view === "pages" ? (
            <>
              <Select
                className="w-full min-w-0"
                label={t("ui.tierFilterLabel")}
                onValueChange={(v) => patchFilters({ tier: v ? (v as PhysicalTier) : null })}
                options={tierOptions}
                value={filters.tier ?? ""}
              />
              <Select
                className="w-full min-w-0"
                label={t("ui.roleFilterLabel")}
                onValueChange={(v) => patchFilters({ role: v as RoleFilter })}
                options={roleSelectOptions}
                value={filters.role}
              />
            </>
          ) : null}
        </div>
      </div>

      {filters.view === "components" ? (
        <div className="space-y-4">
          <p className={cn(META, "leading-relaxed")}>{t("ui.tokenIndexHint")}</p>
          <div className="flex items-center justify-between gap-3">
            <p className={META}>{t("landing.viewComponents", { n: filteredComponents.length })}</p>
            {filters.category || query ? (
              <Button
                className="h-8 px-3 text-xs"
                onClick={() => patchFilters({ category: null, q: "" })}
                variant="ghost"
              >
                {t("landing.resetFilters")}
              </Button>
            ) : null}
          </div>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {(showAllComponents ? filteredComponents : filteredComponents.slice(0, 60)).map((c) => (
              <a
                className={cn(
                  CARD,
                  "group flex items-center justify-between gap-2 px-3.5 py-2.5 transition-colors dur-fast hover:border-accent",
                )}
                href={`#/${c.route}`}
                key={c.token}
                title={t(c.titleKey)}
              >
                <span className="min-w-0">
                  <span className="block truncate font-mono text-xs font-medium text-ink group-hover:text-accent">
                    {c.name}
                  </span>
                  <span className="block truncate font-mono text-xs text-ink-3">
                    {c.sub ? `./${c.sub}` : t(c.titleKey)}
                  </span>
                </span>
                <ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0 text-ink-3 group-hover:text-accent" />
              </a>
            ))}
          </div>
          {filteredComponents.length > 60 ? (
            <div className="flex justify-center pt-2">
              <Button onClick={() => setShowAllComponents((v) => !v)} variant="outline">
                {showAllComponents
                  ? t("landing.showLess")
                  : t("landing.showAllComponents", { n: filteredComponents.length })}
              </Button>
            </div>
          ) : null}
          {filteredComponents.length === 0 ? (
            <p className={cn(CARD_HOVER_LIFT, "p-8 text-center text-sm text-ink-3")}>{t("search.noResults")}</p>
          ) : null}
        </div>
      ) : isOverview ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className={META}>
              {t("ui.categoryOverviewCount", { groups: CATEGORY_ORDER.length, n: COMPONENT_ROUTE_COUNT })}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <Button
                className="h-8 px-3 text-xs"
                onClick={() => patchFilters({ role: "design-token" })}
                size="sm"
                variant="ghost"
              >
                {t("ui.browseTokensRole", { n: roleCountOf("design-token") })}
              </Button>
              <Button
                className="h-8 px-3 text-xs"
                onClick={() => patchFilters({ role: "skill" })}
                size="sm"
                variant="ghost"
              >
                {t("ui.browseSkillRole", { n: roleCountOf("skill") })}
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORY_ORDER.map((cat, index) => {
              const Icon = CATEGORY_ICONS[cat];
              const catItems = ROUTE_ITEMS.filter((r) => r.category === cat && r.role === "component");
              const count = categoryCount(cat);
              const preview = catItems
                .slice(0, 4)
                .map((r) => t(r.entry.titleKey))
                .join(" · ");
              return (
                <GroupSheenCard
                  count={count}
                  cta={t("landing.browseGroup", { n: count })}
                  icon={<Icon aria-hidden="true" className="size-5" />}
                  indexLabel={String(index + 1).padStart(2, "0")}
                  key={cat}
                  onSelect={() => patchFilters({ category: cat })}
                  preview={preview}
                  title={t(getCategoryLabelKey(cat))}
                />
              );
            })}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <p className={META}>
                {t("landing.showingPages", {
                  shown: showAllPages ? filteredPages.length : Math.min(24, filteredPages.length),
                  total: filteredPages.length,
                })}
              </p>
              {filters.category ? (
                <Badge size="xs" tone="accent" variant="soft">
                  {t(getCategoryLabelKey(filters.category))}
                </Badge>
              ) : null}
              {filters.tier ? (
                <Badge size="xs" tone="neutral" variant="outline">
                  {t(TIER_LABEL_KEYS[filters.tier])}
                </Badge>
              ) : null}
              {filters.role !== "component" ? (
                <Badge size="xs" tone="accent" variant="outline">
                  {roleFilterText(filters.role)}
                </Badge>
              ) : null}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button className="h-8 px-3 text-xs" onClick={() => patchFilters({ category: null })} variant="ghost">
                {t("ui.allCategories")}
              </Button>
              <Button className="h-8 px-3 text-xs" onClick={resetFilters} variant="outline">
                {t("landing.resetFilters")}
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {(showAllPages ? filteredPages : filteredPages.slice(0, 24)).map((item) => {
              const tokens = item.entry.components ?? [];
              const roleLabel =
                item.role === "design-token"
                  ? t("navRole.designToken")
                  : item.role === "skill"
                    ? t("navRole.skill")
                    : null;
              return (
                <SpotlightCard className="h-full p-0" href={`#/${item.routeId}`} key={item.routeId}>
                  <div className="flex h-full flex-col p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <code className="min-w-0 truncate font-mono text-xs text-accent">{item.entry.title}</code>
                      <span className="inline-flex shrink-0 items-center gap-1.5">
                        {item.tier ? (
                          <Badge size="xs" tone="neutral" variant="outline">
                            {t(TIER_LABEL_KEYS[item.tier])}
                          </Badge>
                        ) : null}
                        {roleLabel ? (
                          <Badge size="xs" tone="accent" variant="soft">
                            {roleLabel}
                          </Badge>
                        ) : null}
                        <ArrowUpRight aria-hidden="true" className="size-4 text-ink-3" />
                      </span>
                    </div>
                    <h3 className="mt-2 font-serif text-base font-semibold text-ink">{t(item.entry.titleKey)}</h3>
                    <p className="mt-1.5 line-clamp-2 flex-1 text-sm leading-relaxed text-ink-2">
                      {t(item.entry.descKey)}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-1.5">
                      <span className={cn(CHIP, "font-mono text-xs")}>{t(getCategoryLabelKey(item.category))}</span>
                      {tokens.slice(0, 3).map((token) => (
                        <span className={cn(CHIP, "max-w-full truncate font-mono text-xs")} key={token}>
                          {tokenDisplay(token).name}
                        </span>
                      ))}
                      {tokens.length > 3 ? (
                        <span className={cn(CHIP, "font-mono text-xs")}>+{tokens.length - 3}</span>
                      ) : null}
                    </div>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
          {filteredPages.length > 24 ? (
            <div className="flex justify-center pt-2">
              <Button onClick={() => setShowAllPages((v) => !v)} variant="outline">
                {showAllPages ? t("landing.showLess") : t("landing.showAllGroup", { n: filteredPages.length })}
              </Button>
            </div>
          ) : null}
          {filteredPages.length === 0 ? (
            <div className={cn(CARD_HOVER_LIFT, "p-10 text-center")}>
              <p className="font-serif text-lg font-semibold text-ink">{t("search.noResults")}</p>
              <Button className="mt-4" onClick={resetFilters} variant="outline">
                {t("landing.resetFilters")}
              </Button>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}

/** Standalone component catalog page ("#/components"): centered MEASURE page, no sidebar clutter. */
export function ComponentDirectoryPage() {
  const { t } = useT();
  return (
    <div className={cn(MEASURE, "py-8 sm:py-12")}>
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-7">
        <div>
          <p className={EYEBROW}>{t("landing.directoryEyebrow")}</p>
          <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {t("nav.components")}
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-2 sm:text-base">{t("landing.directoryLead")}</p>
        </div>
        <div
          className="hidden items-center gap-1.5 font-mono text-xs text-ink-3 pointer-fine:flex"
          data-shortcut-hint=""
        >
          <Kbd>{IS_MAC ? "⌘" : "Ctrl"}</Kbd>
          <Kbd>K</Kbd>
          <span className="ml-1">{t("search.title")}</span>
        </div>
      </header>
      <ComponentDirectory />
    </div>
  );
}
