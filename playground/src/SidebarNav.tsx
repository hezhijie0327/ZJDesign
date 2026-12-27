import { BareLink, Button, IconButton, Input, Kbd } from "@hezhijie0327/zjdesign";
import { cn, EYEBROW, META } from "@hezhijie0327/zjdesign/styles";
import { ChevronRight, ChevronsDownUp, ChevronsUpDown, Home, RotateCcw, Search } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { FLAT_DEMOS, GROUPS, sortDemoEntries } from "./lib/demos.ts";
import { GROUP_ICONS } from "./lib/groupIcons.ts";
import type { StringKey } from "./lib/i18n/en.ts";
import { EN } from "./lib/i18n/en.ts";
import { ZH } from "./lib/i18n/zh.ts";
import { useT } from "./lib/i18n.tsx";

export interface SidebarNavProps {
  currentRoute: string | null;
  variant: "rail" | "sheet";
}

function matchesQuery(text: string, q: string): boolean {
  return text.toLowerCase().includes(q);
}

export function SidebarNav({ currentRoute, variant }: SidebarNavProps) {
  const { t, lang } = useT();
  const [query, setQuery] = useState("");
  const currentGroupId = useMemo(() => {
    const found = FLAT_DEMOS.find((d) => d.route === currentRoute);
    return found?.group.id ?? null;
  }, [currentRoute]);
  const [openIds, setOpenIds] = useState<ReadonlySet<string>>(() => new Set(currentGroupId ? [currentGroupId] : []));
  const activeLinkRef = useRef<HTMLLIElement>(null);

  // Accordion rhythm on navigation: the active group is open and scrolled into view.
  useEffect(() => {
    setOpenIds(currentGroupId ? new Set([currentGroupId]) : new Set());
  }, [currentGroupId]);
  useEffect(() => {
    activeLinkRef.current?.scrollIntoView({ block: "nearest" });
  }, []);

  const groupsWithMatches = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GROUPS.map((group) => {
      const demos = group.demos.filter((d) => {
        if (!q) return true;
        const hay = [
          d.title,
          t(d.titleKey),
          EN[d.titleKey as StringKey] ?? "",
          ZH[d.titleKey as StringKey] ?? "",
          ...(d.components ?? []),
        ].join(" ");
        return matchesQuery(hay, q);
      });
      return { group, demos: sortDemoEntries(demos, (d) => t(d.titleKey), lang) };
    }).filter((g) => g.demos.length > 0);
  }, [query, t, lang]);

  const matchCount = groupsWithMatches.reduce((sum, g) => sum + g.demos.length, 0);
  const allOpen = GROUPS.every((g) => openIds.has(g.id));
  const toggleAll = () => {
    setOpenIds(allOpen ? new Set() : new Set(GROUPS.map((g) => g.id)));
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
            {query.trim() ? t("ui.matchCount", { n: matchCount }) : t("ui.groupCount", { n: GROUPS.length })}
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

        {groupsWithMatches.map(({ group, demos }) => {
          const open = query.trim() !== "" || openIds.has(group.id);
          const Icon = GROUP_ICONS[group.id];
          return (
            <div className="mb-1.5" key={group.id}>
              <Button
                aria-expanded={open}
                className={cn(
                  "w-full justify-start rounded-field px-2.5 font-medium",
                  group.id === currentGroupId && "text-accent",
                )}
                onClick={() =>
                  setOpenIds((prev) => {
                    const next = new Set(prev);
                    if (next.has(group.id)) next.delete(group.id);
                    else next.add(group.id);
                    return next;
                  })
                }
                size="sm"
                variant="ghost"
              >
                <ChevronRight
                  aria-hidden="true"
                  className={cn("size-3.5 shrink-0 text-ink-3 transition-transform dur-fast", open && "rotate-90")}
                />
                {Icon ? <Icon aria-hidden="true" className="size-4 shrink-0 text-ink-3" /> : null}
                <span className="min-w-0 flex-1 truncate text-left">{t(group.nameKey)}</span>
                <span className="ml-auto font-mono text-xs font-normal text-ink-3">{demos.length}</span>
              </Button>

              {open ? (
                <ul className="mt-0.5 space-y-0.5 border-l border-line/80 pl-3 ml-3.5">
                  {demos.map((demo) => {
                    const fullRoute = `${group.id}/${demo.id}`;
                    const active = currentRoute === fullRoute;
                    return (
                      <li key={demo.id} ref={active ? activeLinkRef : undefined}>
                        <BareLink
                          ariaCurrent={active ? "page" : undefined}
                          className={cn(
                            "block truncate rounded-field px-2.5 py-1.5 text-control transition-colors dur-fast",
                            active
                              ? "bg-accent-soft font-medium text-accent"
                              : "text-ink-2 hover:bg-surface-2 hover:text-ink",
                          )}
                          href={`#/${fullRoute}`}
                          title={demo.title === t(demo.titleKey) ? demo.title : `${t(demo.titleKey)} · ${demo.title}`}
                        >
                          {t(demo.titleKey)}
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
