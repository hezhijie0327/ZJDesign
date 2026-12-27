import {
  BareLink,
  Button,
  IconButton,
  Input,
  Kbd,
  Segmented,
  SpotlightCard,
  ToggleGroup,
} from "@hezhijie0327/zjdesign";
import { usePointerSheen } from "@hezhijie0327/zjdesign/hooks";
import { CARD, CARD_HOVER_LIFT, CARD_SHEEN, CHIP, cn, EYEBROW, MEASURE, META } from "@hezhijie0327/zjdesign/styles";
import { ArrowUpRight, Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { FLAT_DEMOS, GROUPS, sortDemoEntries } from "./lib/demos.ts";
import { GROUP_ICONS } from "./lib/groupIcons.ts";
import { EN, type StringKey } from "./lib/i18n/en.ts";
import { ZH } from "./lib/i18n/zh.ts";
import { useT } from "./lib/i18n.tsx";

const IS_MAC = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

const groupIndex = (id: string) => String(GROUPS.findIndex((g) => g.id === id) + 1).padStart(2, "0");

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
}

let cachedComponentIndex: ComponentIndexEntry[] | null = null;

/** Unique public component tokens mapped to their canonical demo route (module-cached identity). */
export function getComponentIndex(): ComponentIndexEntry[] {
  if (cachedComponentIndex) return cachedComponentIndex;
  const seen = new Map<string, ComponentIndexEntry>();
  for (const item of FLAT_DEMOS) {
    for (const token of item.entry.components ?? []) {
      if (seen.has(token)) continue;
      const d = tokenDisplay(token);
      seen.set(token, {
        token,
        name: d.name,
        sub: d.sub,
        route: item.route,
        titleKey: item.entry.titleKey,
        groupId: item.group.id,
      });
    }
  }
  cachedComponentIndex = [...seen.values()].sort(
    (a, b) => a.name.localeCompare(b.name, "en") || a.token.localeCompare(b.token),
  );
  return cachedComponentIndex;
}

/** Group overview link card with its own pointer-sheen hook instance. */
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
  const { t, lang } = useT();
  const [query, setQuery] = useState("");
  const [groupFilter, setGroupFilter] = useState<string | null>(null);
  const [view, setView] = useState<"pages" | "components">("pages");
  const [showAllFiltered, setShowAllFiltered] = useState(false);
  const [showAllComponents, setShowAllComponents] = useState(false);

  const componentIndex = useMemo(() => getComponentIndex(), []);

  const sortedDemos = useMemo(
    () =>
      GROUPS.flatMap((group) =>
        sortDemoEntries(group.demos, (entry) => t(entry.titleKey), lang).map((entry) => ({
          group,
          entry,
          route: `${group.id}/${entry.id}`,
        })),
      ),
    [t, lang],
  );

  const filteredDemos = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sortedDemos.filter(({ entry, group }) => {
      if (groupFilter && group.id !== groupFilter) return false;
      if (!q) return true;
      const haystack = [
        entry.title,
        t(entry.titleKey),
        EN[entry.titleKey],
        ZH[entry.titleKey],
        t(entry.descKey),
        ...(entry.components ?? []),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, groupFilter, sortedDemos, t]);

  const filteredComponents = useMemo(() => {
    const q = query.trim().toLowerCase();
    return componentIndex.filter((c) => {
      if (groupFilter && c.groupId !== groupFilter) return false;
      if (!q) return true;
      return (
        c.token.toLowerCase().includes(q) ||
        c.name.toLowerCase().includes(q) ||
        t(c.titleKey).toLowerCase().includes(q) ||
        EN[c.titleKey].toLowerCase().includes(q) ||
        ZH[c.titleKey].toLowerCase().includes(q)
      );
    });
  }, [query, groupFilter, componentIndex, t]);

  return (
    <div className="space-y-6">
      <div className="space-y-4 rounded-card border border-line bg-surface p-4 shadow-card sm:p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex-1 md:max-w-xl">
            <Input
              aria-label={t("search.title")}
              onChange={(e) => {
                setQuery(e.target.value);
                setShowAllComponents(false);
                setShowAllFiltered(false);
              }}
              placeholder={t("landing.directorySearchPh")}
              prefix={<Search aria-hidden="true" className="size-4" />}
              suffix={
                query ? (
                  <IconButton
                    label={t("search.clear")}
                    onClick={() => {
                      setQuery("");
                      setShowAllFiltered(false);
                    }}
                    size="sm"
                  >
                    <X aria-hidden="true" className="size-3.5" />
                  </IconButton>
                ) : undefined
              }
              value={query}
            />
          </div>
          <Segmented
            label={t("landing.viewModeLabel")}
            onChange={(v) => {
              setView(v as "pages" | "components");
              setShowAllComponents(false);
              setShowAllFiltered(false);
            }}
            options={[
              { value: "pages", label: t("landing.viewPages", { n: filteredDemos.length }) },
              { value: "components", label: t("landing.viewComponents", { n: filteredComponents.length }) },
            ]}
            value={view}
          />
        </div>

        <ToggleGroup
          label={t("landing.filterAllGroups")}
          onValueChange={(v) => {
            setGroupFilter(v === "" ? null : String(v));
            setShowAllFiltered(false);
          }}
          options={[
            { value: "", label: t("landing.filterAllGroups") },
            ...GROUPS.map((g) => {
              const Icon = GROUP_ICONS[g.id];
              return {
                value: g.id,
                icon: Icon ? <Icon aria-hidden="true" className="size-3.5" /> : undefined,
                label: (
                  <span className="inline-flex items-center gap-1.5">
                    {t(g.nameKey)}
                    <span className="font-mono text-xs">{g.demos.length}</span>
                  </span>
                ),
              };
            }),
          ]}
          value={groupFilter ?? ""}
        />
      </div>

      {view === "pages" && groupFilter === null && query.trim() === "" ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <p className={cn(META)}>
              {t("landing.groupOverviewCount", { groups: GROUPS.length, demos: FLAT_DEMOS.length })}
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {GROUPS.map((g) => {
              const Icon = GROUP_ICONS[g.id];
              const preview = sortDemoEntries(g.demos, (d) => t(d.titleKey), lang)
                .slice(0, 4)
                .map((d) => t(d.titleKey))
                .join(" · ");
              return (
                <GroupSheenCard
                  count={g.demos.length}
                  cta={t("landing.browseGroup", { n: g.demos.length })}
                  icon={Icon ? <Icon aria-hidden="true" className="size-5" /> : undefined}
                  indexLabel={groupIndex(g.id)}
                  key={g.id}
                  onSelect={() => {
                    setGroupFilter(g.id);
                    setShowAllFiltered(false);
                  }}
                  preview={preview}
                  title={t(g.nameKey)}
                />
              );
            })}
          </div>
        </div>
      ) : view === "pages" ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className={cn(META)}>
              {t("landing.showingPages", {
                shown: showAllFiltered ? filteredDemos.length : Math.min(24, filteredDemos.length),
                total: filteredDemos.length,
              })}
            </p>
            <Button
              className="h-8 px-3 text-xs"
              onClick={() => {
                setGroupFilter(null);
                setQuery("");
                setShowAllFiltered(false);
              }}
              variant="ghost"
            >
              {t("landing.backToGroups")}
            </Button>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {(showAllFiltered ? filteredDemos : filteredDemos.slice(0, 24)).map(({ entry, group: g }) => (
              <SpotlightCard className="h-full p-0" href={`#/${g.id}/${entry.id}`} key={`${g.id}/${entry.id}`}>
                <div className="flex h-full flex-col p-5">
                  <div className="flex items-center justify-between gap-2">
                    <code className="truncate font-mono text-xs text-accent">{entry.title}</code>
                    <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-ink-3" />
                  </div>
                  <h3 className="mt-2 font-serif text-base font-semibold text-ink">{t(entry.titleKey)}</h3>
                  <p className="mt-1.5 line-clamp-2 flex-1 text-sm leading-relaxed text-ink-2">{t(entry.descKey)}</p>
                  {entry.components && entry.components.length > 0 ? (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {entry.components.slice(0, 3).map((token) => (
                        <span className={cn(CHIP, "max-w-full truncate font-mono text-xs")} key={token}>
                          {tokenDisplay(token).name}
                        </span>
                      ))}
                      {entry.components.length > 3 ? (
                        <span className={cn(CHIP, "font-mono text-xs")}>+{entry.components.length - 3}</span>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              </SpotlightCard>
            ))}
          </div>
          {filteredDemos.length > 24 ? (
            <div className="flex justify-center pt-2">
              <Button onClick={() => setShowAllFiltered((v) => !v)} variant="outline">
                {showAllFiltered ? t("landing.showLess") : t("landing.showAllGroup", { n: filteredDemos.length })}
              </Button>
            </div>
          ) : null}
          {filteredDemos.length === 0 ? (
            <div className={cn(CARD_HOVER_LIFT, "p-10 text-center")}>
              <p className="font-serif text-lg font-semibold text-ink">{t("search.noResults")}</p>
              <Button
                className="mt-4"
                onClick={() => {
                  setQuery("");
                  setGroupFilter(null);
                }}
                variant="outline"
              >
                {t("landing.resetFilters")}
              </Button>
            </div>
          ) : null}
        </div>
      ) : (
        <div className="space-y-4">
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
            <p className="py-8 text-center text-sm text-ink-3">{t("search.noResults")}</p>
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
            {t("landing.storyDirectory")}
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
