import {
  BareLink,
  Button,
  CommandPalette,
  CopyButton,
  IconButton,
  Kbd,
  LanguageToggle,
  MotionProvider,
  PostNav,
  Segmented,
  ShortcutLayer,
  Skeleton,
  Switch,
  Tabs,
} from "@hezhijie0327/zjdesign";
import { FAMILY_GLYPHS, FamilyMark, Wordmark } from "@hezhijie0327/zjdesign/brand";
import { type ThemeStyle, useTheme } from "@hezhijie0327/zjdesign/hooks";
import { AppShell, PageFrame } from "@hezhijie0327/zjdesign/layout";
import { CHIP, cn, EYEBROW, GLASS, META, MONO_CHIP } from "@hezhijie0327/zjdesign/styles";
import { ChevronRight, Contrast, ExternalLink, Moon, RotateCcw, Search, Sun, SunMoon } from "lucide-react";
import { Component, type ReactNode, Suspense, useEffect, useMemo, useState } from "react";
import { HomePage } from "./HomePage.tsx";
import { FLAT_DEMOS, GROUPS, resolveRoute } from "./lib/demos.ts";
import { EN } from "./lib/i18n/en.ts";
import { ZH } from "./lib/i18n/zh.ts";
import { type LangPref, useT } from "./lib/i18n.tsx";
import { SidebarNav } from "./SidebarNav.tsx";

const IS_MAC = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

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

const groupIndex = (id: string) => String(GROUPS.findIndex((g) => g.id === id) + 1).padStart(2, "0");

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

export function App() {
  const { t, pref, lang, setPref, cycle: langCycle } = useT();
  const { style: themeStyle, setStyle: setThemeStyle, cycle: themeCycle } = useTheme();
  const route = useHashRoute();

  const [searchOpen, setSearchOpen] = useState(false);
  const [motionEnabled, setMotionEnabled] = useState(true);
  const [demoNonce, setDemoNonce] = useState(0);

  const current = resolveRoute(route);
  const currentRoute = current ? `${current.group.id}/${current.entry.id}` : null;
  const flatIndex = FLAT_DEMOS.findIndex((d) => d.route === currentRoute);
  const prevDemo = flatIndex > 0 ? FLAT_DEMOS[flatIndex - 1] : undefined;
  const nextDemo = flatIndex >= 0 && flatIndex < FLAT_DEMOS.length - 1 ? FLAT_DEMOS[flatIndex + 1] : undefined;

  useEffect(() => {
    const section = sectionFromRoute(route);
    if (section) {
      const timer = window.setTimeout(() => jumpToId(section), 60);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    return undefined;
  }, [route]);

  // Cross-language, cross-component search index for CommandPalette.
  const paletteItems = useMemo(
    () =>
      FLAT_DEMOS.map(({ group, entry, route: r }) => ({
        badge: t(group.nameKey),
        description: t(entry.descKey),
        id: r,
        tags: [
          ...new Set(
            [
              entry.title,
              EN[entry.titleKey],
              ZH[entry.titleKey],
              ...(entry.components ?? []).map(tokenDisplayName),
            ].filter((s): s is string => Boolean(s) && s !== t(entry.titleKey)),
          ),
        ],
        title: t(entry.titleKey),
      })),
    [t],
  );

  const langLabel =
    pref === "system" ? t("header.langSystem") : pref === "en" ? t("header.langEn") : t("header.langZh");

  const ThemeGlyph =
    themeStyle === "black" ? Contrast : themeStyle === "dark" ? Moon : themeStyle === "light" ? Sun : SunMoon;
  const themeLabel =
    themeStyle === "auto"
      ? t("header.themeAuto")
      : themeStyle === "light"
        ? t("header.themeLight")
        : themeStyle === "dark"
          ? t("header.themeDark")
          : t("header.themeBlack");

  const importSpecifier = (subpath?: string) =>
    !subpath || subpath === "." ? "@hezhijie0327/zjdesign" : `@hezhijie0327/zjdesign/${subpath.replace(/^\.\//, "")}`;

  const navLinks = [
    { id: "catalog", label: t("ui.navCatalog"), href: "#/?section=landing-directory", active: !current },
    {
      id: "components",
      label: t("nav.components"),
      href: "#/controls/button",
      active: current?.group.id === "controls" || current?.group.id === "atoms",
    },
    { id: "tokens", label: t("section.tokens"), href: "#/tokens/palette", active: current?.group.id === "tokens" },
    { id: "i18n", label: "i18n", href: "#/i18n/lab", active: current?.group.id === "i18n" },
    { id: "paper", label: t("section.paper"), href: "#/paper/tape", active: current?.group.id === "paper" },
    { id: "ai", label: t("section.ai"), href: "#/ai/chat-kit", active: current?.group.id === "ai" },
  ];
  const activeNavId = navLinks.find((l) => l.active)?.id ?? "";
  const onNavSelect = (id: string) => {
    const target = navLinks.find((l) => l.id === id);
    if (!target) return;
    if (target.id === "catalog") {
      if (!current) {
        window.history.replaceState(null, "", target.href);
        jumpToId("landing-directory");
      } else {
        window.location.hash = target.href;
      }
      return;
    }
    window.location.hash = target.href;
  };

  return (
    <AppShell
      backToTopLabel
      brand={
        <BareLink className="flex items-center gap-2.5 text-ink" href="#/">
          <FamilyMark glyph={FAMILY_GLYPHS.design} label={t("brand.wordmark")} size={28} />
          <Wordmark>{t("brand.wordmark")}</Wordmark>
        </BareLink>
      }
      center={
        <Tabs
          ariaLabel={t("nav.components")}
          onSelect={onNavSelect}
          selected={activeNavId}
          tabs={navLinks.map((l) => ({ id: l.id, label: l.label }))}
          variant="underline"
        />
      }
      centerClass="hidden lg:block"
      actions={
        <>
          <Button className="font-normal" onClick={() => setSearchOpen(true)} size="sm" type="button" variant="outline">
            <Search aria-hidden="true" className="size-4" />
            <span className="sr-only lg:hidden">{t("search.title")}</span>
            <span className="hidden lg:inline">{t("search.title")}</span>
            <span aria-hidden="true" className="hidden items-center gap-0.5 xl:flex">
              <Kbd>{IS_MAC ? "⌘" : "Ctrl"}</Kbd>
              <Kbd>K</Kbd>
            </span>
          </Button>
          <IconButton label={themeLabel} onClick={themeCycle} title={themeLabel}>
            <ThemeGlyph aria-hidden="true" className="size-4" />
          </IconButton>
          <LanguageToggle
            label={langLabel}
            onValueChange={(v) => setPref(v as LangPref)}
            options={[
              { value: "system", label: t("header.langSystem") },
              { value: "en", label: "English" },
              { value: "zh", label: t("header.langZh") },
            ]}
            value={pref}
          />
        </>
      }
      footer={
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-ink-3">
          <span>© {new Date().getFullYear()} Zhijie Online</span>
          <BareLink className="transition-colors hover:text-accent" href="#/i18n/lab">
            i18n Lab
          </BareLink>
          <BareLink className="transition-colors hover:text-accent" href="#/tokens/fragments">
            Fragments
          </BareLink>
          <a
            className="inline-flex items-center gap-1 transition-colors hover:text-accent"
            href="https://github.com/hezhijie0327/ZJDesign"
            rel="noreferrer"
            target="_blank"
          >
            GitHub
            <ExternalLink aria-hidden="true" className="size-3" />
          </a>
        </div>
      }
      menu={<SidebarNav currentRoute={currentRoute} variant="sheet" />}
      menuLabel={t("nav.components")}
      skipLabel
    >
      {current ? (
        <PageFrame aside={<SidebarNav currentRoute={currentRoute} variant="rail" />} width="full">
          {/* Editorial page header */}
          <header className="border-b border-line pb-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <nav aria-label={t("demo.navLabel")} className="flex items-center gap-1.5 text-xs text-ink-3">
                <BareLink className="transition-colors hover:text-accent" href="#/">
                  {t("nav.home")}
                </BareLink>
                <ChevronRight aria-hidden="true" className="size-3.5" />
                <span>{t(current.group.nameKey)}</span>
              </nav>
              <a
                className="text-xs font-medium text-accent hover:text-accent-hover"
                href="#/?section=landing-directory"
              >
                {t("ui.backToCatalog")}
              </a>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className={EYEBROW}>
                {groupIndex(current.group.id)} · {t(current.group.nameKey)}
              </span>
              <span className={MONO_CHIP}>{importSpecifier(current.entry.subpath)}</span>
              <CopyButton
                label={importSpecifier(current.entry.subpath)}
                value={importSpecifier(current.entry.subpath)}
              />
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

          {/* Sticky specimen test bench: locale × theme × motion × reset */}
          <div className="sticky top-[calc(3.5rem+0.5rem)] z-30 my-6">
            <div
              role="toolbar"
              aria-label={t("ui.benchBarLabel")}
              className={cn(
                GLASS,
                "flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-card px-3 py-2",
              )}
            >
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <div className="flex items-center gap-2">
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
                <div className="flex items-center gap-2">
                  <span className={META}>{t("landing.themeLabel")}</span>
                  <Segmented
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
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 text-xs text-ink-2">
                  <Switch checked={motionEnabled} label={t("ui.motionLabel")} onChange={setMotionEnabled} />
                  <span className="hidden sm:inline">{t("ui.motionLabel")}</span>
                </div>
                <IconButton
                  label={t("ui.resetDemo")}
                  onClick={() => setDemoNonce((n) => n + 1)}
                  title={t("ui.resetDemo")}
                >
                  <RotateCcw aria-hidden="true" className="size-4" />
                </IconButton>
              </div>
            </div>
          </div>

          <MotionProvider enabled={motionEnabled}>
            <SpecimenErrorBoundary
              key={`${currentRoute}:${demoNonce}`}
              labels={{ title: t("ui.demoErrorTitle"), retry: t("ui.retryDemo"), hint: t("ui.demoErrorHint") }}
            >
              <Suspense
                fallback={
                  <div
                    aria-busy="true"
                    className="space-y-4 rounded-card border border-line bg-surface p-6"
                    data-demo-loading=""
                  >
                    <Skeleton className="h-6 w-2/5" />
                    <Skeleton className="h-40 w-full" />
                    <Skeleton className="h-40 w-full" />
                  </div>
                }
              >
                <current.entry.component />
              </Suspense>
            </SpecimenErrorBoundary>
          </MotionProvider>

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
        </PageFrame>
      ) : (
        <HomePage onOpenSearch={() => setSearchOpen(true)} onThemeChange={setThemeStyle} themeStyle={themeStyle} />
      )}

      <ShortcutLayer
        entries={[
          {
            key: "k",
            mod: "meta",
            allowInInput: true,
            display: IS_MAC ? ["⌘", "K"] : ["Ctrl", "K"],
            label: t("shortcuts.search"),
            onFire: () => setSearchOpen((open) => !open),
          },
          {
            key: "ArrowLeft",
            display: ["←"],
            label: t("shortcuts.prev"),
            onFire: () => {
              if (prevDemo) window.location.hash = `#/${prevDemo.route}`;
            },
          },
          {
            key: "ArrowRight",
            display: ["→"],
            label: t("shortcuts.next"),
            onFire: () => {
              if (nextDemo) window.location.hash = `#/${nextDemo.route}`;
            },
          },
          { key: "t", label: t("shortcuts.theme"), onFire: themeCycle },
          { key: "l", label: t("shortcuts.lang"), onFire: langCycle },
        ]}
      />
      <CommandPalette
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
    </AppShell>
  );
}
