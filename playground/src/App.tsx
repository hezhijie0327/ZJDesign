import {
  CommandPalette,
  IconButton,
  InstallAppButton,
  LanguageToggle,
  MobileMenu,
  PostNav,
  ScrollTo,
  SearchBox,
  ThemeToggle,
  useTheme,
} from "@hezhijie0327/zjdesign";
import { Wordmark } from "@hezhijie0327/zjdesign/brand";
import { AppShell } from "@hezhijie0327/zjdesign/layout";
import { cn, EYEBROW, ICON_BTN, META } from "@hezhijie0327/zjdesign/styles";
import { Menu, Search, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { GROUPS, resolveRoute } from "./lib/demos.ts";
import { useT } from "./lib/i18n.tsx";

/** The hash route: "#/<group>/<demo>" renders that demo alone, "#" the
 *  searchable index. Plain hash — the playground stays a static file
 *  bundle with no router dependency. */
function useHashRoute(): string {
  const [route, setRoute] = useState(() => window.location.hash.replace(/^#\/?/, ""));
  useEffect(() => {
    const onHash = () => {
      setRoute(window.location.hash.replace(/^#\/?/, ""));
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  return route;
}

/** The family index numeral for a group ("01"…). */
const groupIndex = (id: string): string => String(GROUPS.findIndex((g) => g.id === id) + 1).padStart(2, "0");

export function App() {
  const { t, pref, cycle: langCycle } = useT();
  const { style } = useTheme();
  const route = useHashRoute();

  const themeLabel =
    style === "auto"
      ? t("header.themeAuto")
      : style === "light"
        ? t("header.themeLight")
        : style === "dark"
          ? t("header.themeDark")
          : t("header.themeBlack");
  const langLabel =
    pref === "system" ? t("header.langSystem") : pref === "en" ? t("header.langEn") : t("header.langZh");
  const current = resolveRoute(route);
  // the mobile sheet: one dropdown listing every group with its demos
  const [menuOpen, setMenuOpen] = useState(false);
  // close the mobile sheet on navigation: route is the trigger, not a read value
  // biome-ignore lint/correctness/useExhaustiveDependencies: route is the trigger
  useEffect(() => {
    setMenuOpen(false);
  }, [route]);
  // the index page's component filter
  const [filter, setFilter] = useState("");
  // the site-wide command palette (the ZJBlog wiring): every demo is a jump
  // item, opened from the header's search button or Ctrl/⌘+K on any page
  const [searchOpen, setSearchOpen] = useState(false);
  const demoItems = useMemo(
    () =>
      GROUPS.flatMap((group) =>
        group.demos.map((demo) => ({
          badge: t(group.nameKey),
          description: t(demo.descKey),
          id: `${group.id}/${demo.id}`,
          title: t(demo.titleKey),
        })),
      ),
    [t],
  );

  const filtered = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) {
      return GROUPS;
    }
    return GROUPS.map((group) => ({
      ...group,
      demos: group.demos.filter(
        (d) =>
          d.title.toLowerCase().includes(q) ||
          d.id.includes(q) ||
          t(d.titleKey).toLowerCase().includes(q) ||
          t(d.descKey).toLowerCase().includes(q),
      ),
    })).filter((group) => group.demos.length > 0 || t(group.nameKey).toLowerCase().includes(q));
  }, [filter, t]);

  return (
    <AppShell
      actions={
        <>
          {/* the search button leads the chrome row (the ZJBlog order:
              search → install → theme → language → mobile menu) */}
          <IconButton
            label={t("search.title")}
            onClick={() => {
              setSearchOpen(true);
            }}
          >
            <Search aria-hidden="true" className="size-4" />
          </IconButton>
          <InstallAppButton label={t("header.install")} />
          <ThemeToggle
            labels={{ auto: themeLabel, light: themeLabel, dark: themeLabel, black: themeLabel }}
            variant="dynamic"
          />
          <LanguageToggle label={langLabel} onClick={langCycle} />
          <button
            aria-expanded={menuOpen}
            aria-label={t("nav.components")}
            className={cn(ICON_BTN, "lg:hidden")}
            onClick={() => {
              setMenuOpen((v) => !v);
            }}
            title={t("nav.components")}
            type="button"
          >
            {menuOpen ? <X aria-hidden="true" className="size-4" /> : <Menu aria-hidden="true" className="size-4" />}
          </button>
        </>
      }
      brand={
        <a className="flex items-baseline gap-3 text-ink" href="#/">
          <Wordmark className="text-xl">{t("brand.wordmark")}</Wordmark>
          <span className={META}>{__APP_VERSION__}</span>
        </a>
      }
      footer={
        <p className="text-center text-xs text-ink-3" suppressHydrationWarning>
          © {new Date().getFullYear()} Zhijie Online
        </p>
      }
    >
      <MobileMenu label={t("nav.components")} open={menuOpen}>
        {GROUPS.map((group) => (
          <div key={group.id} className="mb-3 [&:last-child]:mb-0">
            <p className={cn(EYEBROW, "mb-1.5 px-3")}>
              {groupIndex(group.id)} · {t(group.nameKey)}
            </p>
            <ul>
              {group.demos.map((demo) => (
                <li key={demo.id}>
                  <a
                    className={cn(
                      "block rounded-lg px-3 py-1.5 text-sm transition-colors hover:bg-surface-2 hover:text-ink",
                      current?.entry.id === demo.id ? "bg-surface-2 text-accent" : "text-ink-2",
                    )}
                    href={`#/${group.id}/${demo.id}`}
                  >
                    {t(demo.titleKey)}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </MobileMenu>

      {/* the global jump pair: back-to-top on every long page (the family
          rhythm — the reader page is where it earns its keep) */}
      <ScrollTo direction="top" label={t("brand.jumpTop")} />

      <div className="mx-auto flex w-full max-w-7xl min-w-0 flex-1 gap-8 px-4 pb-20 pt-8">
        {/* the sidebar: every group with its demo pages (desktop only; the
            phone gets the header's sheet) */}
        <nav
          aria-label={t("nav.components")}
          className="sticky top-[4.5rem] hidden max-h-[calc(100dvh-6rem)] w-56 shrink-0 overflow-y-auto pb-8 lg:block"
        >
          {GROUPS.map((group) => (
            <div className="mb-5" key={group.id}>
              <p className={cn(EYEBROW, "mb-1.5 px-2")}>
                {groupIndex(group.id)} · {t(group.nameKey)}
              </p>
              <ul>
                {group.demos.map((demo) => (
                  <li key={demo.id}>
                    <a
                      className={cn(
                        "block rounded-lg px-2 py-1 text-[13px] leading-relaxed transition-colors hover:bg-surface-2 hover:text-ink",
                        current?.entry.id === demo.id ? "bg-surface-2 font-medium text-accent" : "text-ink-2",
                      )}
                      href={`#/${group.id}/${demo.id}`}
                    >
                      {t(demo.titleKey)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <main className="min-w-0 flex-1">
          {current ? (
            <>
              <header className="mb-8">
                <p className={cn(EYEBROW, "mb-2")}>
                  {groupIndex(current.group.id)} · {t(current.group.nameKey)}
                </p>
                <h1 className="font-serif text-2xl font-black text-ink md:text-3xl">{t(current.entry.titleKey)}</h1>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-2">{t(current.entry.descKey)}</p>
              </header>
              <current.entry.component />
              {/* the previous / next demo (the PostNav contract): the whole
                  flat demo sequence is the adjacency list */}
              {(() => {
                const flat = GROUPS.flatMap((g) => g.demos.map((d) => ({ demo: d, group: g })));
                const at = flat.findIndex((x) => x.demo.id === current.entry.id && x.group.id === current.group.id);
                if (at === -1) {
                  return null;
                }
                const item = (x: (typeof flat)[number]) => ({
                  slug: `${x.group.id}/${x.demo.id}`,
                  title: t(x.demo.titleKey),
                });
                return (
                  <PostNav
                    className="print-hide"
                    hrefFor={(linked) => `#${linked.slug}`}
                    labels={{ nav: t("demo.navLabel"), next: t("demo.nextLabel"), prev: t("demo.prevLabel") }}
                    linkComponent={(props) => (
                      <a className={props.className} href={props.href}>
                        {props.children}
                      </a>
                    )}
                    next={flat[at + 1] ? item(flat[at + 1]!) : undefined}
                    prev={flat[at - 1] ? item(flat[at - 1]!) : undefined}
                  />
                );
              })()}
            </>
          ) : (
            <>
              <p className={EYEBROW}>{t("hero.eyebrow")}</p>
              <h1 className="mb-1 font-serif text-3xl font-black">
                {t("hero.title")}
                <span style={{ color: "var(--accent-strong)" }}>.</span>
              </h1>
              <p className="mb-6 text-sm text-ink-2">{t("hero.subtitle")}</p>
              {/* the searchable index: one card per group, chips jumping
                  straight to each demo page */}
              <div className="mb-8 max-w-md">
                <SearchBox
                  label={t("nav.components")}
                  onChange={setFilter}
                  onSubmit={() => {}}
                  placeholder={t("index.search")}
                  suggestions={[]}
                  value={filter}
                />
              </div>
              <div className="grid gap-[var(--card-gap)] sm:grid-cols-2 xl:grid-cols-3">
                {filtered.map((group) => (
                  <section className="border-line/70 border-b py-4" key={group.id}>
                    <p className="mb-2 flex items-baseline gap-2">
                      <span className={META}>{groupIndex(group.id)}</span>
                      <span className="font-serif text-lg font-bold text-ink">{t(group.nameKey)}</span>
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {group.demos.map((demo) => (
                        <a
                          className="border-line rounded-full border px-2.5 py-0.5 text-xs text-ink-2 transition-colors hover:border-accent hover:text-accent"
                          href={`#/${group.id}/${demo.id}`}
                          key={demo.id}
                        >
                          {t(demo.titleKey)}
                        </a>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            </>
          )}
        </main>
      </div>

      <CommandPalette
        items={demoItems}
        labels={{
          empty: t("search.empty"),
          hintClose: t("search.hintClose"),
          hintOpen: t("search.hintOpen"),
          hintSelect: t("search.hintSelect"),
          inputLabel: t("search.title"),
          loading: t("search.loading"),
          noResults: t("search.noResults"),
          placeholder: t("search.placeholder"),
          results: t("search.results"),
          title: t("search.title"),
        }}
        onSelect={(item) => {
          window.location.hash = `#/${item.id}`;
        }}
        onOpenChange={setSearchOpen}
        open={searchOpen}
      />
    </AppShell>
  );
}
