import { ThemeToggle, usePwaInstall, useTheme } from "@hezhijie0327/zjdesign";
import { Wordmark } from "@hezhijie0327/zjdesign/brand";
import { ScrollTo } from "@hezhijie0327/zjdesign/layout";
import { cn, EYEBROW, ICON_BTN, META } from "@hezhijie0327/zjdesign/styles";
import { Languages, Menu, MonitorDown, X } from "lucide-react";
import { useEffect, useState } from "react";
import { ActionsSection } from "./components/ActionsSection.tsx";
import { BrandSection } from "./components/BrandSection.tsx";
import { ChartsSection } from "./components/ChartsSection.tsx";
import { DisplaySection } from "./components/DisplaySection.tsx";
import { MarkdownSection } from "./components/MarkdownSection.tsx";
import { OverlaySection } from "./components/OverlaySection.tsx";
import { PaperSection } from "./components/PaperSection.tsx";
import { SectionHeading } from "./components/SectionHeading.tsx";
import { TokensSection } from "./components/TokensSection.tsx";
import { useT } from "./lib/i18n.tsx";

const NAV = [
  { id: "actions", eyebrow: "01", key: "section.actions" },
  { id: "display", eyebrow: "02", key: "section.display" },
  { id: "charts", eyebrow: "03", key: "section.charts" },
  { id: "paper", eyebrow: "04", key: "section.paper" },
  { id: "overlay", eyebrow: "05", key: "section.overlay" },
  { id: "markdown", eyebrow: "06", key: "section.markdown" },
  { id: "tokens", eyebrow: "07", key: "section.tokens" },
  { id: "brand", eyebrow: "08", key: "section.brand" },
] as const;

type SectionId = (typeof NAV)[number]["id"];

/** The hash route: "#/charts" renders that section alone, "#" the whole
 *  showcase. Plain hash — the playground stays a static file bundle with
 *  no router dependency. */
function useHashRoute(): string {
  const [route, setRoute] = useState(() => window.location.hash.replace(/^#\/?/, ""));
  useEffect(() => {
    const onHash = () => setRoute(window.location.hash.replace(/^#\/?/, ""));
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  return route;
}

function SectionBody({ id }: { id: SectionId }) {
  return (
    <>
      {id === "actions" && <ActionsSection />}
      {id === "display" && <DisplaySection />}
      {id === "charts" && <ChartsSection />}
      {id === "paper" && <PaperSection />}
      {id === "markdown" && <MarkdownSection />}
      {id === "tokens" && <TokensSection />}
      {id === "overlay" && <OverlaySection />}
      {id === "brand" && <BrandSection />}
    </>
  );
}

export function App() {
  const { t, pref, cycle: langCycle } = useT();
  const { style } = useTheme();
  const route = useHashRoute();
  const { installable, promptInstall } = usePwaInstall();

  // the tab title follows the UI language
  useEffect(() => {
    document.title = t("site.title");
  }, [t]); // t flips when the locale (or its resolved language) changes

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
  const current = NAV.find((item) => item.id === route);
  const overview = !current;
  // the mobile hamburger: the sidebar is desktop-only, so the phone gets a
  // capped dropdown sheet listing every section (capped + scrollable — a
  // menu taller than the viewport would trap its own tail)
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex min-h-dvh flex-col bg-bg text-ink">
      <header className="app-bar sticky top-0 z-50 flex h-14 items-center justify-between border-b border-line/80 bg-bg/80 px-4 backdrop-blur-md">
        <div className="flex items-baseline gap-3">
          <a className="text-ink" href="#/">
            <Wordmark className="text-xl">{t("brand.wordmark")}</Wordmark>
          </a>
          <span className={META}>{__APP_VERSION__}</span>
        </div>
        <div className="flex items-center gap-0.5">
          {installable ? (
            <button
              aria-label={t("header.install")}
              className={cn(ICON_BTN)}
              onClick={() => {
                void promptInstall();
              }}
              title={t("header.install")}
              type="button"
            >
              <MonitorDown aria-hidden="true" className="size-4" />
            </button>
          ) : null}
          <ThemeToggle
            labels={{ auto: themeLabel, light: themeLabel, dark: themeLabel, black: themeLabel }}
            variant="dynamic"
          />
          <button aria-label={langLabel} className={cn(ICON_BTN)} onClick={langCycle} title={langLabel} type="button">
            <Languages aria-hidden="true" className="size-4" />
          </button>
          <button
            aria-expanded={menuOpen}
            aria-label={t("nav.components")}
            className={cn(ICON_BTN, "md:hidden")}
            onClick={() => {
              setMenuOpen((v) => !v);
            }}
            title={t("nav.components")}
            type="button"
          >
            {menuOpen ? <X aria-hidden="true" className="size-4" /> : <Menu aria-hidden="true" className="size-4" />}
          </button>
        </div>
      </header>
      {menuOpen ? (
        <nav
          aria-label={t("nav.components")}
          className="absolute inset-x-0 top-14 z-40 border-b border-line bg-bg/95 shadow-pop backdrop-blur-md md:hidden"
        >
          <ul className="max-h-[60dvh] overflow-y-auto p-3">
            {NAV.map((item) => (
              <li key={item.id}>
                <a
                  className={cn(
                    "flex items-baseline gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors hover:bg-surface-2 hover:text-ink",
                    route === item.id ? "bg-surface-2 text-accent" : "text-ink-2",
                  )}
                  href={`#/${item.id}`}
                >
                  <span className={cn(META)}>{item.eyebrow}</span>
                  {t(item.key)}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}

      <div className="container mx-auto flex min-w-0 flex-1 gap-8 px-4 pb-20 pt-10">
        <nav aria-label={t("nav.components")} className="sticky top-[4.5rem] hidden h-fit w-44 shrink-0 md:block">
          <p className={cn(EYEBROW, "mb-3")}>{t("nav.components")}</p>
          <ul className="space-y-1.5">
            {NAV.map((item) => (
              <li key={item.id}>
                <a
                  className={cn(
                    "block rounded-lg px-2 py-1 text-sm transition-colors hover:bg-surface-2 hover:text-ink",
                    route === item.id ? "bg-surface-2 text-accent" : "text-ink-2",
                  )}
                  href={`#/${item.id}`}
                >
                  {t(item.key)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <main className="min-w-0 flex-1">
          {overview ? (
            <>
              <p className={EYEBROW}>{t("hero.eyebrow")}</p>
              <h1 className="mb-1 font-serif text-3xl font-black">
                {t("hero.title")}
                <span style={{ color: "var(--accent-strong)" }}>.</span>
              </h1>
              <p className="mb-10 text-sm text-ink-2">{t("hero.subtitle")}</p>
              {NAV.map((item) => (
                <section key={item.id} aria-labelledby={item.id}>
                  <SectionHeading id={item.id} eyebrow={item.eyebrow} title={t(item.key)} />
                  <SectionBody id={item.id} />
                </section>
              ))}
            </>
          ) : (
            <section aria-labelledby={current.id}>
              <SectionHeading id={current.id} eyebrow={current.eyebrow} title={t(current.key)} />
              <SectionBody id={current.id} />
            </section>
          )}
        </main>
      </div>
      {/* the global jump pair: back-to-top after the fold; the bottom twin
          demos inside the brand section */}
      <ScrollTo direction="top" label={t("brand.jumpTop")} />
    </div>
  );
}
