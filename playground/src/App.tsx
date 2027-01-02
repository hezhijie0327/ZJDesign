import {
  Badge,
  BareLink,
  Button,
  CopyButton,
  Drawer,
  Hotkey,
  IconButton,
  InstallAppButton,
  LanguageToggle,
  type LinkProps,
  MotionProvider,
  PostNav,
  Segmented,
  ShortcutLayer,
  SiteNav,
  Skeleton,
  Switch,
  ThemeToggle,
} from "@hezhijie0327/zjdesign";
import { Wordmark } from "@hezhijie0327/zjdesign/brand";
import { type ThemeStyle, usePointerSheen, useTheme } from "@hezhijie0327/zjdesign/hooks";
import { AppShell, PageFrame } from "@hezhijie0327/zjdesign/layout";
import { CARD, CHIP, cn, EYEBROW, META, SEARCH_TRIGGER } from "@hezhijie0327/zjdesign/styles";
import { ChevronRight, FolderTree, RotateCcw, Search } from "lucide-react";
import { Component, lazy, type ReactNode, Suspense, useEffect, useMemo, useState } from "react";
import { HomePage } from "./HomePage.tsx";
import { runRouteArrowUnlessDeck } from "./lib/deckArrowScope.ts";
import { FLAT_DEMOS, resolveRoute } from "./lib/demos.ts";
import { LazySectionToc } from "./lib/docsOutline.tsx";
import { SKILL_PAGE_SECTIONS, sectionHashHref, TOKEN_PAGE_SECTIONS } from "./lib/docsSections.ts";
import { BASE_EN } from "./lib/i18n/baseEn.ts";
import { BASE_ZH } from "./lib/i18n/baseZh.ts";
import type { StringKey } from "./lib/i18n/en.ts";
import { useT } from "./lib/i18n.tsx";
import {
  compareRouteOrder,
  DEFAULT_COMPONENT_ROUTE,
  DEFAULT_SKILL_ROUTE,
  DEFAULT_TOKEN_ROUTE,
  getCategoryLabelKey,
  getRouteCategory,
  getRouteNavRole,
  getRouteTags,
  getRouteTier,
  type NavRole,
  TASK_CATEGORIES,
  TIER_LABEL_KEYS,
} from "./lib/taxonomy.ts";
import { SidebarNav } from "./SidebarNav.tsx";

const LazyCommandPalette = lazy(() => import("@hezhijie0327/zjdesign").then((m) => ({ default: m.CommandPalette })));

function tokenDisplayName(token: string): string {
  const at = token.indexOf(":");
  return at === -1 ? token : token.slice(at + 1);
}

function jumpToId(id: string): void {
  const el = document.getElementById(id);
  if (!el) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduced ? "instant" : "smooth", block: "start" });
}

function sectionFromRoute(route: string): string | null {
  const m = /[?&]section=([a-z0-9-]+)/i.exec(route);
  return m?.[1] ?? null;
}

/** Hash router: "#" / "#/" = home; "#/<group>/<demo>" = one lazy demo page;
 *  "#/?section=<id>" = home scrolled to a chapter. */
function useHashRoute(): string {
  const [route, setRoute] = useState(() => window.location.hash.replace(/^#\/?/, ""));
  useEffect(() => {
    const onHash = () => {
      setRoute(window.location.hash.replace(/^#\/?/, ""));
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  return route;
}

const NAV_ROLE_LABEL_KEY: Record<NavRole, StringKey> = {
  component: "navRole.component",
  "design-token": "navRole.designToken",
  skill: "navRole.skill",
};

const ROLE_BADGE_LABEL_KEY: Record<NavRole, StringKey> = {
  component: "roleBadge.component",
  "design-token": "roleBadge.designToken",
  skill: "roleBadge.skill",
};

const DOMAIN_DEFAULT_ROUTE: Record<NavRole, string> = {
  component: DEFAULT_COMPONENT_ROUTE,
  "design-token": DEFAULT_TOKEN_ROUTE,
  skill: DEFAULT_SKILL_ROUTE,
};

/** Per-demo error boundary: a broken specimen never takes down the shell or sidebar.
 *  Remounted per route + nonce so navigation or the reset button always retries cleanly. */
class SpecimenErrorBoundary extends Component<
  { children: ReactNode; labels: { title: string; retry: string; hint: string } },
  { error: Error | null }
> {
  state: { error: Error | null } = { error: null };
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  render() {
    if (this.state.error) {
      return (
        <section
          className="rounded-card border border-danger/50 bg-danger-soft p-6 text-danger"
          data-specimen-error=""
          role="alert"
        >
          <h2 className="font-serif text-lg font-semibold">{this.props.labels.title}</h2>
          <p className="mt-1 text-sm">{this.props.labels.hint}</p>
          <pre className="mt-3 max-h-56 overflow-auto rounded-field bg-surface p-3 font-mono text-xs whitespace-pre-wrap text-ink">
            {String(this.state.error.message || this.state.error)}
          </pre>
          <Button className="mt-4" onClick={() => this.setState({ error: null })} variant="outline">
            {this.props.labels.retry}
          </Button>
        </section>
      );
    }
    return this.props.children;
  }
}

/** Hash SPA link for SiteNav (preserves aria-current & sheet-close onClick, and scrolls home to top on repeat click). */
function SiteNavHashLink({ href, className, children, ariaCurrent, ariaLabel, title, onClick }: LinkProps) {
  return (
    <BareLink
      ariaLabel={ariaLabel}
      ariaCurrent={ariaCurrent}
      className={className}
      href={href}
      onClick={(event) => {
        onClick?.();
        const currentHash = window.location.hash || "#/";
        const homeAnchorHash = currentHash.startsWith("#landing-");
        const sameTarget =
          currentHash === href || (currentHash === "#/" && href === "#") || (currentHash === "" && href === "#/");
        if (sameTarget || (href === "#/" && homeAnchorHash)) {
          event.preventDefault();
          if (href === "#/") window.history.replaceState(null, "", "#/");
          const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          window.scrollTo({ top: 0, behavior: reduced ? "instant" : "smooth" });
        }
      }}
      title={title}
    >
      {children}
    </BareLink>
  );
}

/** Mobile component/domain tree Drawer opened from the PageNavDock `actions`
 *  slot (ONE unified bottom-right capsule — never a separate overlapping fixed FAB).
 *  Trigger label follows the active nav domain. */
function mobileTreeLabelFor(currentRoute: string, t: (k: StringKey) => string): string {
  const role = getRouteNavRole(currentRoute);
  return role === "component" ? t("ui.componentTree") : t(NAV_ROLE_LABEL_KEY[role]);
}

export function App() {
  const { t, pref, lang, setPref, cycle: langCycle } = useT();
  const { style: themeStyle, setStyle: setThemeStyle, cycle: themeCycle } = useTheme();
  const searchSheen = usePointerSheen<HTMLButtonElement>();
  const route = useHashRoute();

  const [mobileTreeOpen, setMobileTreeOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchMounted, setSearchMounted] = useState(false);
  useEffect(() => {
    if (searchOpen) setSearchMounted(true);
  }, [searchOpen]);
  const [motionEnabled, setMotionEnabled] = useState(true);
  const [motionSpeed, setMotionSpeed] = useState(1);
  const [demoNonce, setDemoNonce] = useState(0);

  const current = resolveRoute(route);
  const currentRoute = current ? `${current.group.id}/${current.entry.id}` : null;
  const isHomeRoute = !current;
  const currentNavRole: NavRole | null = currentRoute ? getRouteNavRole(currentRoute) : null;
  const isReferenceDomain = currentNavRole === "design-token" || currentNavRole === "skill";

  const orderedDemos = useMemo(
    () =>
      FLAT_DEMOS.map(({ group, entry, route: r }) => ({ group, entry, route: r })).sort((a, b) =>
        compareRouteOrder(a.route, b.route),
      ),
    [],
  );
  // Prev/Next and arrow navigation stay strictly inside the current navRole domain
  // (Home and unknown-route fallbacks never run PostNav or route arrows).
  const domainDemos = useMemo(
    () =>
      currentRoute && currentNavRole ? orderedDemos.filter((d) => getRouteNavRole(d.route) === currentNavRole) : [],
    [orderedDemos, currentRoute, currentNavRole],
  );
  const flatIndex = domainDemos.findIndex((d) => d.route === currentRoute);
  const prevDemo = flatIndex > 0 ? domainDemos[flatIndex - 1] : undefined;
  const nextDemo = flatIndex >= 0 && flatIndex < domainDemos.length - 1 ? domainDemos[flatIndex + 1] : undefined;

  const referenceSections =
    currentNavRole === "design-token" && currentRoute
      ? (TOKEN_PAGE_SECTIONS[currentRoute] ?? [])
      : currentNavRole === "skill"
        ? SKILL_PAGE_SECTIONS
        : [];
  const referenceTocItems = useMemo(
    () =>
      referenceSections.map((sec) => ({
        id: sec.id,
        text: t(sec.labelKey),
        depth: 2 as const,
        href: sectionHashHref(currentRoute ?? "", sec.id),
      })),
    [referenceSections, currentRoute, t],
  );
  const tokenTopicDemos = useMemo(
    () => orderedDemos.filter((d) => getRouteNavRole(d.route) === "design-token"),
    [orderedDemos],
  );

  const [prevRoute, setPrevRoute] = useState(route);
  if (prevRoute !== route) {
    setPrevRoute(route);
    setMobileTreeOpen(false);
  }

  useEffect(() => {
    const section = sectionFromRoute(route);
    if (section) {
      const timer = window.setTimeout(() => jumpToId(section), 60);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    return undefined;
  }, [route]);

  // Cross-language, cross-component search index for CommandPalette (pure metadata, never loads demo chunks).
  const paletteItems = useMemo(
    () =>
      FLAT_DEMOS.map(({ entry, route: r }) => {
        const cat = getRouteCategory(r) ?? "general";
        const catKey = getCategoryLabelKey(cat);
        const tier = getRouteTier(r, entry.components);
        const role = getRouteNavRole(r);
        return {
          badge: t(ROLE_BADGE_LABEL_KEY[role]),
          description: t(entry.descKey),
          id: r,
          tags: [
            ...new Set(
              [
                entry.title,
                BASE_EN[entry.titleKey],
                BASE_ZH[entry.titleKey],
                t(catKey),
                BASE_EN[catKey],
                BASE_ZH[catKey],
                tier ?? "",
                t(NAV_ROLE_LABEL_KEY[role]),
                ...getRouteTags(r),
                ...(entry.components ?? []).map(tokenDisplayName),
              ].filter((s): s is string => Boolean(s) && s !== t(entry.titleKey)),
            ),
          ],
          title: t(entry.titleKey),
        };
      }),
    [t],
  );

  const langLabel =
    pref === "system" ? t("header.langSystem") : pref === "en" ? t("header.langEn") : t("header.langZh");

  const importSpecifier = (subpath?: string) =>
    !subpath || subpath === "." ? "@hezhijie0327/zjdesign" : `@hezhijie0327/zjdesign/${subpath.replace(/^\.\//, "")}`;

  const siteNavItems = [
    { href: "#/", label: t("nav.home"), active: isHomeRoute },
    { href: `#/${DEFAULT_TOKEN_ROUTE}`, label: t("nav.tokens"), active: currentNavRole === "design-token" },
    { href: `#/${DEFAULT_COMPONENT_ROUTE}`, label: t("nav.components"), active: currentNavRole === "component" },
    { href: `#/${DEFAULT_SKILL_ROUTE}`, label: t("nav.skills"), active: currentNavRole === "skill" },
  ];

  const currentCategory = currentRoute ? getRouteCategory(currentRoute) : undefined;
  const currentCategoryLabelKey = getCategoryLabelKey(currentCategory ?? "general");
  const currentCategoryIndex = currentCategory
    ? Math.max(1, TASK_CATEGORIES.findIndex((c) => c.id === currentCategory) + 1)
    : 1;
  const currentTier = currentRoute ? getRouteTier(currentRoute, current?.entry.components) : undefined;
  const currentDetailRole = currentNavRole ?? "component";
  const domainDefaultHref = `#/${DOMAIN_DEFAULT_ROUTE[currentDetailRole]}`;

  /** Shared view controls for component benches and token reference bars. */
  const renderBenchControls = (withReset: boolean) => (
    <>
      <div className="flex min-w-0 items-center gap-2">
        <span className={META}>{t("landing.langLabel")}</span>
        <Segmented
          label={t("landing.langLabel")}
          onChange={(v) => setPref(v as "en" | "zh")}
          options={[
            { value: "en", label: "EN" },
            { value: "zh", label: t("ui.langZhShort") },
          ]}
          size="sm"
          value={lang}
        />
      </div>
      <div className="flex min-w-0 max-w-full items-center gap-2">
        <span className={META}>{t("landing.themeLabel")}</span>
        <Segmented
          className="max-w-full"
          label={t("landing.themeLabel")}
          onChange={(v) => setThemeStyle(v as ThemeStyle)}
          options={[
            { value: "light", label: t("ui.themeLight") },
            { value: "dark", label: t("ui.themeDark") },
            { value: "black", label: t("ui.themeBlack") },
            { value: "auto", label: t("ui.themeAuto") },
          ]}
          size="sm"
          value={themeStyle}
        />
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 text-xs whitespace-nowrap text-ink-2">
          <span>{t("ui.motionLabel")}</span>
          <Switch checked={motionEnabled} label={t("ui.motionLabel")} onChange={setMotionEnabled} />
          {motionEnabled ? (
            <Segmented
              label={t("ui.motionLabel")}
              onChange={(v) => setMotionSpeed(Number(v))}
              options={[
                { value: "0.5", label: "0.5×" },
                { value: "1", label: "1×" },
                { value: "2", label: "2×" },
              ]}
              size="sm"
              value={String(motionSpeed)}
            />
          ) : null}
        </div>
        {withReset ? (
          <IconButton label={t("ui.resetDemo")} onClick={() => setDemoNonce((n) => n + 1)} title={t("ui.resetDemo")}>
            <RotateCcw aria-hidden="true" className="size-4" />
          </IconButton>
        ) : null}
      </div>
    </>
  );

  const renderDemoSuspense = (children: ReactNode) => (
    <Suspense
      fallback={
        <div aria-busy="true" className={cn(CARD, "min-w-0 p-3 sm:p-6")} data-demo-loading="">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <Skeleton className="h-3 w-0.5 shrink-0 rounded-full" />
              <Skeleton className="h-4 w-36 max-w-1/2 rounded" />
            </div>
            <Skeleton className="h-44 w-full rounded-card" />
          </div>
          <div className="mt-5 border-t border-line/70 pt-5">
            <Skeleton className="mb-3 h-4 w-28 rounded" />
            <Skeleton className="h-28 w-full rounded-card" />
          </div>
        </div>
      }
    >
      {children}
    </Suspense>
  );

  const renderPostNav = () => (
    <PostNav
      className="print-hide"
      hrefFor={(linked) => `#/${linked.slug}`}
      labels={{ nav: t("demo.navLabel"), next: t("demo.nextLabel"), prev: t("demo.prevLabel") }}
      linkComponent={(props) => (
        <a className={props.className} href={props.href}>
          {props.children}
        </a>
      )}
      next={nextDemo ? { slug: nextDemo.route, title: t(nextDemo.entry.titleKey) } : undefined}
      prev={prevDemo ? { slug: prevDemo.route, title: t(prevDemo.entry.titleKey) } : undefined}
    />
  );
  return (
    <AppShell
      backToTopLabel
      pageNav={
        currentRoute && currentNavRole
          ? {
              label: t("docs.onThisPage"),
              actions: (
                <IconButton
                  aria-haspopup="dialog"
                  className="size-mod-sm"
                  expanded={mobileTreeOpen}
                  label={mobileTreeLabelFor(currentRoute, t)}
                  onClick={() => setMobileTreeOpen(true)}
                  variant="ghost"
                >
                  <FolderTree aria-hidden="true" className="size-4" />
                </IconButton>
              ),
              actionsClassName: "lg:hidden",
            }
          : undefined
      }
      header={
        <SiteNav
          actions={
            <>
              <Button
                aria-label={t("search.title")}
                className={cn(SEARCH_TRIGGER, "w-9 shrink-0 justify-center px-0 xl:w-auto xl:px-3.5")}
                onClick={() => setSearchOpen(true)}
                onPointerLeave={searchSheen.onPointerLeave}
                onPointerMove={searchSheen.onPointerMove}
                title={t("search.title")}
                variant="bare"
              >
                <Search aria-hidden="true" className="size-4 shrink-0" />
                <span className="hidden xl:inline">{t("search.title")}</span>
                <span
                  aria-hidden="true"
                  className="hidden items-center gap-1 pointer-fine:xl:inline-flex"
                  data-shortcut-hint=""
                >
                  <Hotkey keys={["Ctrl", "K"]} />
                </span>
              </Button>
              <InstallAppButton />
              <ThemeToggle variant="dynamic" />
              <LanguageToggle label={langLabel} onClick={langCycle} />
            </>
          }
          brand={
            <BareLink className="group flex items-center text-ink" href="#/">
              <Wordmark>{t("brand.wordmark")}</Wordmark>
            </BareLink>
          }
          collapseKey={route}
          items={siteNavItems}
          linkComponent={SiteNavHashLink}
          menuId="pg-site-menu"
        />
      }
      skipLabel
    >
      {currentRoute ? (
        <Drawer
          className="max-w-xs"
          onClose={() => setMobileTreeOpen(false)}
          open={mobileTreeOpen}
          title={mobileTreeLabelFor(currentRoute, t)}
        >
          <div id="mobile-domain-tree-panel">
            <SidebarNav currentRoute={currentRoute} onNavigate={() => setMobileTreeOpen(false)} variant="sheet" />
          </div>
        </Drawer>
      ) : null}
      {current && isReferenceDomain ? (
        <PageFrame width="full">
          {/* Reference article header — clean documentation masthead, not a specimen bench. */}
          <header className="border-b border-line pb-6">
            <nav aria-label={t("demo.navLabel")} className="flex flex-wrap items-center gap-1.5 text-xs text-ink-3">
              <BareLink className="transition-colors hover:text-accent" href="#/">
                {t("nav.home")}
              </BareLink>
              <ChevronRight aria-hidden="true" className="size-3.5" />
              {currentNavRole === "design-token" ? (
                <>
                  <BareLink
                    className="font-medium text-accent transition-colors hover:underline"
                    href={`#/${DEFAULT_TOKEN_ROUTE}`}
                  >
                    {t("nav.tokens")}
                  </BareLink>
                  <ChevronRight aria-hidden="true" className="size-3.5" />
                </>
              ) : null}
              <span className="text-ink-2">
                {t(currentNavRole === "skill" ? "nav.skills" : current.entry.titleKey)}
              </span>
            </nav>

            <h1 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              {t(current.entry.titleKey)}
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-2 sm:text-base">{t(current.entry.descKey)}</p>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="inline-flex max-w-full min-w-0 items-center rounded-full border border-line bg-surface py-0.5 ps-2.5 pe-1 font-mono text-xs text-ink-2">
                <span className="min-w-0 truncate">{importSpecifier(current.entry.subpath)}</span>
                <CopyButton
                  className="size-8 shrink-0"
                  label={t("label.copy")}
                  value={importSpecifier(current.entry.subpath)}
                />
              </span>
            </div>
          </header>

          {/* Design Token topic switcher — plain unboxed text links across the 6 token pages. */}
          {currentNavRole === "design-token" ? (
            <nav
              aria-label={t("nav.tokens")}
              className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs"
              data-token-topics=""
            >
              {tokenTopicDemos.map((d) => {
                const active = currentRoute === d.route;
                return (
                  <BareLink
                    ariaCurrent={active ? "page" : undefined}
                    className={cn(
                      "transition-colors dur-fast",
                      active
                        ? "font-semibold text-accent underline decoration-accent/60 underline-offset-4"
                        : "text-ink-3 hover:text-ink",
                    )}
                    href={`#/${d.route}`}
                    key={d.route}
                  >
                    {t(d.entry.titleKey)}
                  </BareLink>
                );
              })}
            </nav>
          ) : null}

          {/* Token view bar: theme / language / motion controls (live values respond). */}
          {currentNavRole === "design-token" ? (
            <div className="my-4 min-w-0 lg:sticky lg:top-14 lg:z-30 lg:my-5">
              <div
                role="toolbar"
                aria-label={t("ui.benchBarLabel")}
                className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-card border border-line bg-surface px-3 py-2 shadow-card"
              >
                {renderBenchControls(false)}
              </div>
            </div>
          ) : null}

          {referenceSections.length > 0 ? (
            <div className="mt-6 flex min-w-0 flex-col lg:mt-0 lg:grid lg:grid-cols-[minmax(0,1fr)_12rem] lg:items-start lg:gap-8">
              <LazySectionToc
                items={referenceTocItems}
                key={`${currentRoute}:toc`}
                label={t("docs.onThisPage")}
                routeId={currentRoute ?? ""}
              />
              <div className="min-w-0 lg:col-start-1 lg:row-start-1">
                <SpecimenErrorBoundary
                  key={`${currentRoute}:${demoNonce}`}
                  labels={{ title: t("ui.demoErrorTitle"), retry: t("ui.retryDemo"), hint: t("ui.demoErrorHint") }}
                >
                  {currentNavRole === "design-token" ? (
                    <MotionProvider enabled={motionEnabled} speed={motionSpeed}>
                      {renderDemoSuspense(<current.entry.component />)}
                    </MotionProvider>
                  ) : (
                    renderDemoSuspense(<current.entry.component />)
                  )}
                </SpecimenErrorBoundary>
                {currentNavRole === "design-token" ? renderPostNav() : null}
              </div>
            </div>
          ) : (
            <div className="mt-6 min-w-0">
              <MotionProvider enabled={motionEnabled} speed={motionSpeed}>
                <SpecimenErrorBoundary
                  key={`${currentRoute}:${demoNonce}`}
                  labels={{ title: t("ui.demoErrorTitle"), retry: t("ui.retryDemo"), hint: t("ui.demoErrorHint") }}
                >
                  {renderDemoSuspense(<current.entry.component />)}
                </SpecimenErrorBoundary>
              </MotionProvider>
              {currentNavRole === "design-token" ? renderPostNav() : null}
            </div>
          )}
        </PageFrame>
      ) : current ? (
        <PageFrame aside={<SidebarNav currentRoute={currentRoute} variant="rail" />} width="full">
          {/* Editorial page header */}
          <header className="border-b border-line pb-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <nav aria-label={t("demo.navLabel")} className="flex flex-wrap items-center gap-1.5 text-xs text-ink-3">
                <BareLink className="transition-colors hover:text-accent" href="#/">
                  {t("nav.home")}
                </BareLink>
                <ChevronRight aria-hidden="true" className="size-3.5" />
                <BareLink
                  className="font-medium text-accent transition-colors hover:underline"
                  href={domainDefaultHref}
                >
                  {currentDetailRole === "component" ? t("nav.components") : t(NAV_ROLE_LABEL_KEY[currentDetailRole])}
                </BareLink>
                <ChevronRight aria-hidden="true" className="size-3.5" />
                <span>{t(currentCategoryLabelKey)}</span>
              </nav>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-2">
              <span className={EYEBROW}>
                {String(currentCategoryIndex).padStart(2, "0")} · {t(currentCategoryLabelKey)}
              </span>
              {currentTier ? (
                <Badge size="xs" tone="neutral" variant="outline">
                  {t(TIER_LABEL_KEYS[currentTier])}
                </Badge>
              ) : null}
              <span className="inline-flex max-w-full min-w-0 items-center rounded-full border border-line bg-surface py-0.5 ps-2.5 pe-1 font-mono text-xs text-ink-2">
                <span className="min-w-0 truncate">{importSpecifier(current.entry.subpath)}</span>
                <CopyButton
                  className="size-8 shrink-0"
                  label={t("label.copy")}
                  value={importSpecifier(current.entry.subpath)}
                />
              </span>
            </div>

            <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              {t(current.entry.titleKey)}
            </h1>
            {t(current.entry.titleKey) !== current.entry.title ? (
              <p className="mt-2 font-mono text-xs text-ink-3">{current.entry.title}</p>
            ) : null}
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-2 sm:text-base">{t(current.entry.descKey)}</p>

            {current.entry.components && current.entry.components.length > 0 ? (
              <div className="mt-4 flex flex-wrap items-center gap-1.5">
                <span className={cn(META, "mr-1")}>{t("ui.coversLabel")}</span>
                {current.entry.components.slice(0, 10).map((token) => (
                  <span className={cn(CHIP, "font-mono text-xs")} key={token} title={token}>
                    {tokenDisplayName(token)}
                  </span>
                ))}
                {current.entry.components.length > 10 ? (
                  <span className={cn(CHIP, "font-mono text-xs")}>+{current.entry.components.length - 10}</span>
                ) : null}
              </div>
            ) : null}
          </header>

          {/* Specimen test bench: in-flow on narrow screens so it never covers
              specimens; compact opaque strip flush under NavBar on lg+. */}
          <div className="my-4 min-w-0 lg:sticky lg:top-14 lg:z-30 lg:my-5">
            <div
              role="toolbar"
              aria-label={t("ui.benchBarLabel")}
              className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-card border border-line bg-surface px-3 py-2 shadow-card"
            >
              {renderBenchControls(true)}
            </div>
          </div>

          <MotionProvider enabled={motionEnabled} speed={motionSpeed}>
            <SpecimenErrorBoundary
              key={`${currentRoute}:${demoNonce}`}
              labels={{ title: t("ui.demoErrorTitle"), retry: t("ui.retryDemo"), hint: t("ui.demoErrorHint") }}
            >
              {renderDemoSuspense(<current.entry.component />)}
            </SpecimenErrorBoundary>
          </MotionProvider>

          {renderPostNav()}
        </PageFrame>
      ) : (
        <HomePage onOpenSearch={() => setSearchOpen(true)} />
      )}

      <ShortcutLayer
        entries={[
          {
            key: "k",
            mod: "meta",
            allowInInput: true,
            display: ["Ctrl", "K"],
            label: t("shortcuts.search"),
            onFire: () => setSearchOpen((open) => !open),
          },
          {
            key: "ArrowLeft",
            display: ["←"],
            label: t("shortcuts.prev"),
            onFire: (...args: unknown[]) => {
              runRouteArrowUnlessDeck(args, () => {
                if (prevDemo) window.location.hash = `#/${prevDemo.route}`;
              });
            },
          },
          {
            key: "ArrowRight",
            display: ["→"],
            label: t("shortcuts.next"),
            onFire: (...args: unknown[]) => {
              runRouteArrowUnlessDeck(args, () => {
                if (nextDemo) window.location.hash = `#/${nextDemo.route}`;
              });
            },
          },
          { key: "t", label: t("shortcuts.theme"), onFire: themeCycle },
          { key: "l", label: t("shortcuts.lang"), onFire: langCycle },
        ]}
      />
      {searchMounted ? (
        <Suspense fallback={null}>
          <LazyCommandPalette
            emptyLimit={10}
            hotkey={false}
            items={paletteItems}
            onOpenChange={setSearchOpen}
            onSelect={(item) => {
              window.location.hash = `#/${item.id}`;
              setSearchOpen(false);
            }}
            open={searchOpen}
            resultLimit={16}
          />
        </Suspense>
      ) : null}
    </AppShell>
  );
}
