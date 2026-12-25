import {
  AgentSkillCard,
  Badge,
  BareLink,
  Button,
  CopyButton,
  Features,
  GridBackground,
  Hero,
  IconButton,
  Input,
  InstallAppButton,
  InstallBanner,
  Kbd,
  LogoMarquee,
  Meter,
  PingDot,
  Segmented,
  Slider,
  Sparkline,
  SpotlightCard,
  Switch,
  Tag,
  Tape,
  ToggleGroup,
  toast,
} from "@hezhijie0327/zjdesign";
import { FamilyMark, type FamilyMarkKey, Wordmark } from "@hezhijie0327/zjdesign/brand";
import { type ThemeStyle, usePointerSheen } from "@hezhijie0327/zjdesign/hooks";
import { LocaleProvider, useZjT, ZJ_EN, type ZjLocale } from "@hezhijie0327/zjdesign/i18n";
import { StoryBar } from "@hezhijie0327/zjdesign/layout";
import { PaperSheet } from "@hezhijie0327/zjdesign/paper";
import {
  CARD,
  CARD_HOVER_LIFT,
  CARD_SHEEN,
  CHIP,
  cn,
  EYEBROW,
  GLASS,
  GLASS_SHEEN,
  META,
  PAPER_CARD,
  SECTION,
} from "@hezhijie0327/zjdesign/styles";
import {
  ArrowUpRight,
  Box,
  ChevronRight,
  Feather,
  Globe2,
  Grid3x3,
  Hand,
  Layers,
  MousePointer2,
  Play,
  Search,
  Sparkles,
  WandSparkles,
  X,
  Zap,
  ZoomIn,
} from "lucide-react";
import { type CSSProperties, useEffect, useMemo, useRef, useState } from "react";
import { FLAT_DEMOS, GROUPS } from "./lib/demos.ts";
import { GROUP_ICONS } from "./lib/groupIcons.ts";
import type { StringKey } from "./lib/i18n/en.ts";
import { EN } from "./lib/i18n/en.ts";
import { ZH } from "./lib/i18n/zh.ts";
import { useT } from "./lib/i18n.tsx";

export interface HomePageProps {
  themeStyle: ThemeStyle;
  onThemeChange: (style: ThemeStyle) => void;
  onOpenSearch: () => void;
}

const FAMILY_CARDS: readonly { key: FamilyMarkKey; name: string; roleKey: StringKey; route: string }[] = [
  { key: "blog", name: "ZJBlog", roleKey: "landing.prodBlog", route: "markdown/reader" },
  { key: "search", name: "ZJSearch", roleKey: "landing.prodSearch", route: "results/row" },
  { key: "kvm", name: "ZJKVM", roleKey: "landing.prodKvm", route: "virtual-input/virtual-keyboard" },
  { key: "studio", name: "ZJStudio", roleKey: "landing.prodStudio", route: "ai/chat-kit" },
  { key: "design", name: "ZJDesign", roleKey: "landing.prodDesign", route: "tokens/palette" },
];

const HERO_ORBIT_MARKS = [
  {
    key: "blog",
    name: "ZJBlog",
    route: "markdown/reader",
    pos: "left-[max(2rem,calc(50%-38rem))] top-[22%]",
    dx: "-12px",
    dy: "-8px",
  },
  {
    key: "search",
    name: "ZJSearch",
    route: "results/row",
    pos: "left-[max(3rem,calc(50%-36rem))] top-[56%]",
    dx: "-10px",
    dy: "10px",
  },
  {
    key: "kvm",
    name: "ZJKVM",
    route: "virtual-input/virtual-keyboard",
    pos: "right-[max(2rem,calc(50%-38rem))] top-[24%]",
    dx: "12px",
    dy: "-10px",
  },
  {
    key: "studio",
    name: "ZJStudio",
    route: "ai/chat-kit",
    pos: "right-[max(3rem,calc(50%-36rem))] top-[58%]",
    dx: "10px",
    dy: "12px",
  },
] as const;

type PaletteTier = "light" | "dark" | "black";

function nextTier(tier: PaletteTier): PaletteTier {
  return tier === "light" ? "dark" : tier === "dark" ? "black" : "light";
}

const SERIES_BANK: readonly (readonly number[])[] = [
  [12, 18, 14, 24, 21, 32, 28, 39, 34, 46, 42, 56],
  [18, 22, 26, 19, 31, 35, 30, 44, 52, 48, 61, 68],
  [24, 19, 28, 35, 31, 27, 42, 38, 49, 55, 51, 64],
  [15, 25, 33, 29, 41, 38, 47, 56, 51, 66, 62, 74],
];

const SEEDS = ["zj-paper", "amber-gold", "ink-stamp", "cotton-rag", "warm-desk"] as const;

const QUICK_SNIPPETS = {
  bash: "pnpm add @hezhijie0327/zjdesign",
  css: `@import "tailwindcss";
@import "@hezhijie0327/zjdesign/tokens";

@custom-variant dark (&:where(.dark, .dark *));

@source "../node_modules/@hezhijie0327/zjdesign/dist";`,
  tsx: `import { Button, LocaleProvider } from "@hezhijie0327/zjdesign";

export function App() {
  return (
    <LocaleProvider initialLocale="zh-CN">
      <Button variant="primary">Get started</Button>
    </LocaleProvider>
  );
}`,
} as const;

const groupIndex = (id: string) => String(GROUPS.findIndex((g) => g.id === id) + 1).padStart(2, "0");

function tokenDisplay(token: string): { name: string; sub: string | null } {
  const at = token.indexOf(":");
  if (at === -1) return { name: token, sub: null };
  return { name: token.slice(at + 1), sub: token.slice(0, at) };
}

function jumpToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduced ? "instant" : "smooth", block: "start" });
}

/** Local-scope bilingual label row — follows previewLocale via LocaleProvider. */
function LocalizedSampleRow() {
  const t = useZjT();
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <CopyButton value="ZJDesign" variant="pill" />
        <Tag accent onClose={() => {}}>
          paper
        </Tag>
        <Badge tone="ok" variant="soft">
          {t("copy.copied")}
        </Badge>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-field bg-surface-2/50 px-3 py-2 text-xs text-ink-2">
        <span>{t("copy.idle")}</span>
        <span className="font-mono text-ink-3">
          {t("pagination.nav")} · {t("tag.remove")}
        </span>
      </div>
    </div>
  );
}

/** Self-contained palette specimen: its tier state is local to this card
 *  (`.theme-light` / `.dark` / `.dark.black` + inline @property resets for
 *  nested light on dark pages come from tokens.css's `.theme-light` class),
 *  so cycling a card NEVER touches document.documentElement or global theme. */
function ThemeTriptychCard({ initialTier }: { initialTier: PaletteTier }) {
  const { t } = useT();
  const [tier, setTier] = useState<PaletteTier>(initialTier);
  const [pressCount, setPressCount] = useState(0);
  const tierLabel = tier === "light" ? t("ui.themeLight") : tier === "dark" ? t("ui.themeDark") : t("ui.themeBlack");
  const baseValue = tier === "light" ? 64 : tier === "dark" ? 78 : 90;
  const meterValue = Math.min(100, baseValue + (pressCount % 4) * 8);

  return (
    <div
      className={cn(
        "flex flex-col justify-between gap-3 rounded-card border bg-bg p-3.5 text-ink transition-colors dur-base",
        tier === "dark" && "dark",
        tier === "black" && "dark black",
        tier === "light" && "theme-light",
        "border-line hover:border-accent-strong/45",
      )}
      data-local-theme={tier}
    >
      <div className="flex items-center justify-between gap-1">
        <span className="font-mono text-xs text-ink-3">{tierLabel}</span>
        <span className="font-mono text-xs text-accent">{t("landing.themeLocalTag")}</span>
      </div>
      <div className="space-y-2.5 rounded-field border border-line bg-paper p-3">
        <div className="flex items-center justify-between">
          <span className="font-serif text-sm font-semibold text-ink">Aa</span>
          <Badge tone="accent" variant="soft">
            amber
          </Badge>
        </div>
        <Meter
          ariaLabel={`${t("landing.levelLabel")} · ${tierLabel}`}
          trackClassName="block h-1.5 w-full"
          value={meterValue}
          max={100}
        />
        <div className="flex items-center gap-1.5">
          <Button
            aria-pressed={pressCount % 2 === 1}
            onClick={() => setPressCount((n) => n + 1)}
            size="sm"
            variant="primary"
          >
            {t("ui.primaryShort")}
          </Button>
          <span
            className={cn(
              "size-4 rounded-full ring-1 transition-colors",
              pressCount % 2 === 1 ? "bg-accent-soft ring-accent" : "bg-ok-soft ring-ok",
            )}
          />
        </div>
      </div>
      <Button className="w-full justify-center" onClick={() => setTier((cur) => nextTier(cur))} variant="outline">
        {t("landing.themeCycleLocal")}
      </Button>
    </div>
  );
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
      href="#/?section=landing-directory"
      onClick={onSelect}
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

export function HomePage({ themeStyle, onThemeChange, onOpenSearch }: HomePageProps) {
  const { t, lang, setPref } = useT();
  const heroRef = useRef<HTMLDivElement>(null);
  const [volume, setVolume] = useState(68);
  const [autoTune, setAutoTune] = useState(true);
  const [activeTool, setActiveTool] = useState("cursor");
  const [previewLocale, setPreviewLocale] = useState<ZjLocale>(lang === "zh" ? "zh-CN" : "en");
  const consoleSheen = usePointerSheen<HTMLDivElement>();

  const [seriesIdx, setSeriesIdx] = useState(0);
  const [running, setRunning] = useState(false);
  const [seedIdx, setSeedIdx] = useState(0);

  const [query, setQuery] = useState("");
  const [groupFilter, setGroupFilter] = useState<string | null>(null);
  const [view, setView] = useState<"pages" | "components">("pages");
  const [showAllFiltered, setShowAllFiltered] = useState(false);
  const [showAllComponents, setShowAllComponents] = useState(false);
  const [snippetLang, setSnippetLang] = useState<keyof typeof QUICK_SNIPPETS>("bash");

  useEffect(() => {
    setPreviewLocale(lang === "zh" ? "zh-CN" : "en");
  }, [lang]);

  // Bursty demo run — the PingDot loop lives ONLY while running, then settles.
  useEffect(() => {
    if (!running) return;
    let step = 0;
    const timer = window.setInterval(() => {
      step += 1;
      setSeriesIdx((i) => (i + 1) % SERIES_BANK.length);
      if (step >= 5) setRunning(false);
    }, 240);
    return () => window.clearInterval(timer);
  }, [running]);

  const onHeroPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const host = heroRef.current;
    if (!host || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = host.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    host.style.setProperty("--px", nx.toFixed(3));
    host.style.setProperty("--py", ny.toFixed(3));
  };

  const resetHeroPointer = () => {
    heroRef.current?.style.setProperty("--px", "0");
    heroRef.current?.style.setProperty("--py", "0");
  };

  const componentIndex = useMemo(() => {
    const seen = new Map<
      string,
      { token: string; name: string; sub: string | null; route: string; titleKey: StringKey; groupId: string }
    >();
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
    return [...seen.values()].sort((a, b) => a.name.localeCompare(b.name, "en") || a.token.localeCompare(b.token));
  }, []);

  const filteredDemos = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FLAT_DEMOS.filter(({ entry, group }) => {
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
  }, [query, groupFilter, t]);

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

  const totalCoveredTokens = componentIndex.length;
  const totalBuiltInKeys = Object.keys(ZJ_EN).length;

  const storySections = [
    { id: "landing-live", no: "01", label: t("landing.storyLive") },
    { id: "landing-family", no: "02", label: t("landing.storyFamily") },
    { id: "landing-directory", no: "03", label: t("landing.storyDirectory") },
    { id: "landing-start", no: "04", label: t("landing.storyStart") },
  ];

  const tools = [
    { key: "cursor", label: t("landing.toolCursor"), icon: <MousePointer2 className="size-4" /> },
    { key: "pan", label: t("landing.toolPan"), icon: <Hand className="size-4" /> },
    { key: "zoom", label: t("landing.toolZoom"), icon: <ZoomIn className="size-4" /> },
  ];

  return (
    <div>
      {/* ── Hero: brand marks + Awesome GridBackground / Hero + parallax glass chrome ── */}
      <div
        className="relative overflow-x-clip border-b border-line/70"
        ref={heroRef}
        onPointerMove={onHeroPointerMove}
        onPointerLeave={resetHeroPointer}
      >
        <GridBackground className="pointer-events-none absolute inset-0">{null}</GridBackground>
        {/* architectural halo rings & hollow monogram — token hairlines only, aria-hidden */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            className="absolute -top-40 right-[8%] size-[34rem] rounded-full opacity-50"
            style={{ background: "radial-gradient(closest-side, var(--accent-soft), transparent)" }}
          />
          <div className="absolute -right-24 top-8 size-[30rem] rounded-full border border-line/80" />
          <div className="absolute -right-10 top-24 size-[22rem] rounded-full border border-accent-strong/25" />
          <svg
            aria-hidden="true"
            className="absolute -bottom-10 left-[3%] h-56 w-auto text-line"
            fill="none"
            stroke="currentColor"
            strokeLinecap="square"
            strokeWidth={12}
            viewBox="0 0 196 128"
          >
            <path d="M20 22 H88 L20 106 H88" />
            <path d="M144 22 V78 C144 98 132 108 114 108 C100 108 92 102 88 94" />
          </svg>
        </div>

        {/* Floating optical-glass family orbit: center-relative anchors never hug
            the viewport edge; parallax transform sits on the outer wrapper so
            the glass link's own hover/sheen styles never collide with it. */}
        <nav
          aria-label={t("landing.familyOrbitLabel")}
          className="pointer-events-none absolute inset-0 z-10 hidden xl:block"
        >
          {HERO_ORBIT_MARKS.map((m) => (
            <div
              className={cn("absolute", m.pos)}
              data-hero-orbit={m.key}
              key={m.key}
              style={
                {
                  transform: `translate3d(calc(var(--px, 0) * ${m.dx}), calc(var(--py, 0) * ${m.dy}), 0)`,
                } as CSSProperties
              }
            >
              <a
                className={cn(
                  GLASS_SHEEN,
                  "pointer-events-auto flex items-center gap-2 rounded-full py-1.5 pr-3.5 pl-2 transition-transform dur-base ease-spring hover:scale-[1.03] motion-reduce:transition-none",
                )}
                href={`#/${m.route}`}
              >
                <FamilyMark product={m.key} size={24} />
                <span className="font-serif text-sm font-semibold text-ink">{m.name}</span>
              </a>
            </div>
          ))}
        </nav>

        <div className="relative mx-auto max-w-5xl px-4">
          <Hero
            className="py-12 sm:py-16"
            eyebrow={
              <span className="inline-flex flex-wrap items-center justify-center gap-2.5">
                <FamilyMark product="design" size={22} />
                <span>{t("landing.eyebrow")}</span>
              </span>
            }
            title={
              <>
                <span className="block">{t("landing.heroLine1")}</span>
                <span className="mt-1 block">
                  <span className="mark-highlight">{t("landing.heroAccent")}</span>
                  {t("landing.heroTail")}
                </span>
              </>
            }
            lead={t("landing.heroLead")}
            actions={
              <>
                <Button onClick={() => jumpToId("landing-directory")} variant="primary">
                  {t("landing.ctaDirectory")}
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </Button>
                <Button onClick={onOpenSearch}>
                  <Search aria-hidden="true" className="size-4" />
                  {t("landing.ctaSearch")}
                </Button>
                <a
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-hover"
                  href="#/i18n/lab"
                >
                  {t("landing.ctaI18n")}
                  <ChevronRight aria-hidden="true" className="size-4" />
                </a>
              </>
            }
          />

          {/* Live theme & language quick console + stats strip */}
          <div
            className={cn(
              GLASS_SHEEN,
              "mx-auto mt-2 mb-5 flex max-w-4xl flex-wrap items-center justify-center gap-x-6 gap-y-4 rounded-card px-5 py-3.5",
            )}
            {...consoleSheen}
          >
            <div className="flex items-center gap-2">
              <span className={META}>{t("landing.themeLabel")}</span>
              <Segmented
                label={t("landing.themeLabel")}
                onChange={(v) => onThemeChange(v as ThemeStyle)}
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
            <span aria-hidden="true" className="hidden h-5 w-px bg-line sm:block" />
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
          </div>

          <dl className="mx-auto grid max-w-3xl grid-cols-2 gap-3 pb-12 text-center sm:grid-cols-4">
            {[
              { value: String(FLAT_DEMOS.length), label: t("landing.statPages") },
              { value: String(totalCoveredTokens), label: t("landing.statComponents") },
              { value: String(totalBuiltInKeys), label: t("landing.statLabels") },
              { value: "4", label: t("landing.statTiers") },
            ].map((s) => (
              <div className="rounded-card border border-line/70 bg-surface/90 px-3 py-3" key={s.label}>
                <dt className="font-mono text-xs text-ink-3">{s.label}</dt>
                <dd className="mt-0.5 font-serif text-2xl font-semibold tabular-nums text-ink">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* ── Sanctioned brand marquee ── */}
      <div className="border-b border-line/70 bg-surface/70 py-3">
        <div className="mx-auto max-w-7xl px-4">
          <LogoMarquee
            logos={FAMILY_CARDS.map((p) => (
              <span
                className="flex items-center gap-3 rounded-full border border-line bg-surface px-4 py-2 shadow-card"
                key={p.key}
              >
                <FamilyMark product={p.key} size={26} />
                <Wordmark className="text-base">{p.name}</Wordmark>
              </span>
            ))}
          />
        </div>
      </div>

      <StoryBar label={t("landing.storyLabel")} sections={storySections} />

      {/* ── 01 Live Bento lab ── */}
      <section className={cn(SECTION, "scroll-mt-28 space-y-8")} id="landing-live">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className={EYEBROW}>{t("landing.liveEyebrow")}</p>
            <h2 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              {t("landing.liveTitle")}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-2">{t("landing.liveLead")}</p>
          </div>
          <Badge tone="accent" variant="soft">
            <Sparkles aria-hidden="true" className="size-3.5" />
            {t("landing.liveBadge")}
          </Badge>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {/* Theme triptych — 3 live palettes at once */}
          <SpotlightCard className="md:col-span-12 lg:col-span-7">
            <div className="space-y-4 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className={META}>tokens.css · @property</p>
                  <h3 className="mt-1 font-serif text-lg font-semibold text-ink">{t("landing.triptychTitle")}</h3>
                </div>
                <a className="text-xs font-medium text-accent hover:text-accent-hover" href="#/tokens/palette">
                  {t("landing.openPalette")}
                </a>
              </div>
              <p className="text-xs leading-relaxed text-ink-3">{t("landing.themeLocalHint")}</p>
              <div className="grid gap-3 sm:grid-cols-3">
                {(["light", "dark", "black"] as const).map((tier) => (
                  <ThemeTriptychCard initialTier={tier} key={tier} />
                ))}
              </div>
            </div>
          </SpotlightCard>

          {/* Material trinity interactive desk */}
          <SpotlightCard className="md:col-span-12 lg:col-span-5">
            <div className="space-y-4 p-5">
              <p className={META}>{t("landing.materialsEyebrow")}</p>
              <h3 className="font-serif text-lg font-semibold text-ink">{t("landing.materialsTitle")}</h3>

              {/* Glass floating chrome above cotton paper */}
              <div className="relative rounded-card border border-line bg-bg p-4 pt-7">
                <div
                  className={cn(
                    GLASS,
                    "absolute -top-0 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1 rounded-full p-1",
                  )}
                >
                  {tools.map((tool) => (
                    <IconButton
                      active={activeTool === tool.key}
                      key={tool.key}
                      label={tool.label}
                      onClick={() => setActiveTool(tool.key)}
                      size="sm"
                    >
                      {tool.icon}
                    </IconButton>
                  ))}
                </div>
                <div className={cn(PAPER_CARD, "relative border border-line p-4")}>
                  <Tape corner="start" seed="home-desk-tape" />
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-serif text-sm font-semibold text-ink">{t("landing.paperTitle")}</p>
                      <p className="mt-1 text-xs text-ink-2">{t("landing.paperBody")}</p>
                    </div>
                    <Badge tone={autoTune ? "ok" : "neutral"} variant="soft">
                      {autoTune ? t("home.samplerOk") : t("ui.paused")}
                    </Badge>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <Slider
                  display={`${volume}%`}
                  label={t("landing.levelLabel")}
                  max={100}
                  min={0}
                  onChange={setVolume}
                  value={volume}
                />
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <Switch checked={autoTune} label={t("home.samplerSwitch")} onChange={setAutoTune} />
                  <Button onClick={() => toast(t("landing.toastPressed"), "ok")} variant="primary">
                    {t("landing.pressInk")}
                  </Button>
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* Local i18n scope preview */}
          <SpotlightCard className="md:col-span-6 lg:col-span-4">
            <div className="space-y-4 p-5">
              <div className="flex items-center justify-between gap-2">
                <p className={META}>LocaleProvider</p>
                <Segmented
                  label={t("landing.i18nPreviewLabel")}
                  onChange={(v) => setPreviewLocale(v as ZjLocale)}
                  options={[
                    { value: "en", label: "EN" },
                    { value: "zh-CN", label: t("ui.langZhShort") },
                  ]}
                  size="sm"
                  value={previewLocale}
                />
              </div>
              <h3 className="font-serif text-lg font-semibold text-ink">{t("landing.i18nCardTitle")}</h3>
              <LocaleProvider locale={previewLocale} storageKey={false} syncDocumentLang={false}>
                <div className="rounded-card border border-line bg-bg p-3">
                  <LocalizedSampleRow />
                </div>
              </LocaleProvider>
              <p className="text-xs leading-relaxed text-ink-3">{t("landing.i18nCardHint")}</p>
            </div>
          </SpotlightCard>

          {/* Live data pulse — PingDot loop gated on running only */}
          <SpotlightCard className="md:col-span-6 lg:col-span-4">
            <div className="space-y-4 p-5">
              <div className="flex items-center justify-between gap-2">
                <p className={META}>Charts · SVG</p>
                <Badge tone={running ? "accent" : "ok"} variant="soft">
                  {running ? t("landing.liveStreaming") : t("landing.liveSettled")}
                </Badge>
              </div>
              <h3 className="font-serif text-lg font-semibold text-ink">{t("landing.dataCardTitle")}</h3>
              <div className="rounded-card border border-line bg-bg p-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-xs text-ink-2">
                    <PingDot live={running} state={running ? "active" : "pending"} />
                    {t("landing.dataSignal")}
                  </span>
                  <span className="font-serif text-xl font-semibold tabular-nums text-ink">
                    {SERIES_BANK[seriesIdx]?.at(-1) ?? 0}
                    <span className="ml-1 font-sans text-xs font-normal text-ok">↑</span>
                  </span>
                </div>
                <Sparkline
                  className="mt-2"
                  data={[...(SERIES_BANK[seriesIdx] ?? [])]}
                  label={t("landing.dataSignal")}
                  variant="area"
                />
              </div>
              <Button
                className="w-full justify-center"
                disabled={running}
                onClick={() => setRunning(true)}
                variant="outline"
              >
                <Play aria-hidden="true" className="size-3.5" />
                {running ? t("landing.liveRunning") : t("landing.dataReplay")}
              </Button>
            </div>
          </SpotlightCard>

          {/* Seed physics paper card */}
          <SpotlightCard className="md:col-span-12 lg:col-span-4">
            <div className="space-y-4 p-5">
              <div className="flex items-center justify-between gap-2">
                <p className={META}>tapePhysics(seed)</p>
                <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-mono text-xs text-accent">
                  {SEEDS[seedIdx]}
                </span>
              </div>
              <h3 className="font-serif text-lg font-semibold text-ink">{t("landing.seedCardTitle")}</h3>
              <div className="grid min-h-36 place-items-center rounded-card border border-dashed border-line bg-surface-2/35 p-4">
                <PaperSheet
                  className="w-56 p-4"
                  tape={{ corner: "start", seed: SEEDS[seedIdx] ?? SEEDS[0] }}
                  tilt="auto"
                >
                  <p className="font-serif text-sm font-semibold text-ink">{t("landing.seedNoteTitle")}</p>
                  <p className="mt-1 font-mono text-xs text-ink-3">{t("landing.seedNoteBody")}</p>
                </PaperSheet>
              </div>
              <div className="flex items-center justify-between gap-2">
                <Button onClick={() => setSeedIdx((i) => (i + SEEDS.length - 1) % SEEDS.length)} variant="ghost">
                  ←
                </Button>
                <a className="font-mono text-xs text-accent hover:underline" href="#/paper/tape-physics">
                  {t("landing.seedPhysicsLink")}
                </a>
                <Button onClick={() => setSeedIdx((i) => (i + 1) % SEEDS.length)} variant="ghost">
                  →
                </Button>
              </div>
            </div>
          </SpotlightCard>
        </div>

        {/* Awesome BentoGrid — family product matrix (no nested cards inside) */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-6">
          {FAMILY_CARDS.map((p) => (
            <div className={cn(CARD, "p-5 sm:col-span-3")} key={p.key}>
              <a className="group block" href={`#/${p.route}`}>
                <div className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-3">
                    <FamilyMark product={p.key} size={34} />
                    <Wordmark className="text-lg">{p.name}</Wordmark>
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 text-ink-3 transition-transform dur-base group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                  />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink-2">{t(p.roleKey)}</p>
              </a>
            </div>
          ))}
          <div className={cn(CARD, "p-5 sm:col-span-6")}>
            <a className="group block" href="#/tokens/fragments">
              <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-3">
                  <span className="grid size-9 place-items-center rounded-field bg-accent-soft text-accent">
                    <Layers aria-hidden="true" className="size-5" />
                  </span>
                  <span className="font-serif text-lg font-semibold text-ink">Fragments</span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 text-ink-3 transition-transform dur-base group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-2">{t("landing.prodFragments")}</p>
            </a>
          </div>
        </div>
      </section>

      {/* ── Foundations: Awesome FeatureGrid + AgentSkillCard strip ── */}
      <section className="border-t border-line/70 bg-surface/50">
        <div className={SECTION}>
          <section className="scroll-mt-24 py-0">
            <h2 className="mb-8 font-serif text-2xl font-bold text-ink">{t("landing.foundationsTitle")}</h2>
            <Features
              items={[
                { icon: <Layers />, title: t("home.phi.tokensTitle"), description: t("home.phi.tokensDesc") },
                { icon: <Feather />, title: t("home.phi.paperTitle"), description: t("home.phi.paperDesc") },
                { icon: <Zap />, title: t("home.phi.runtimeTitle"), description: t("home.phi.runtimeDesc") },
                { icon: <Grid3x3 />, title: t("home.phi.fragmentsTitle"), description: t("home.phi.fragmentsDesc") },
              ]}
            />
          </section>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <AgentSkillCard
              description={t("landing.skillTokensDesc")}
              icon={<Box className="size-4" />}
              name={t("landing.skillTokensName")}
              onClick={() => {
                window.location.hash = "#/tokens/palette";
              }}
              usage="./tokens"
            />
            <AgentSkillCard
              description={t("landing.skillI18nDesc")}
              icon={<Globe2 className="size-4" />}
              name={t("landing.skillI18nName")}
              onClick={() => {
                window.location.hash = "#/i18n/lab";
              }}
              usage={`${totalBuiltInKeys} keys`}
            />
            <AgentSkillCard
              description={t("landing.skillAwesomeDesc")}
              icon={<WandSparkles className="size-4" />}
              name={t("landing.skillAwesomeName")}
              onClick={() => {
                window.location.hash = "#/brand/awesome";
              }}
              usage="Awesome"
            />
          </div>
        </div>
      </section>

      {/* ── 03 Complete component directory ── */}
      <section className={cn(SECTION, "scroll-mt-28 space-y-6")} id="landing-directory">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className={EYEBROW}>{t("landing.directoryEyebrow")}</p>
            <h2 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              {t("landing.directoryTitle")}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-2">{t("landing.directoryLead")}</p>
          </div>
          <div className="flex items-center gap-2 font-mono text-xs text-ink-3">
            <Kbd>Ctrl</Kbd>
            <Kbd>K</Kbd>
            <span>{t("search.title")}</span>
          </div>
        </div>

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
                const preview = g.demos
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
                <SpotlightCard className="h-full p-0" key={`${g.id}/${entry.id}`}>
                  <a className="flex h-full flex-col p-5" href={`#/${g.id}/${entry.id}`}>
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
                  </a>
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
      </section>

      {/* ── 04 Quick start: CodeShowcase + InstallBanner ── */}
      <section className={cn(SECTION, "scroll-mt-28 border-t border-line/70")} id="landing-start">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-6">
            <p className={EYEBROW}>{t("home.installTitle")}</p>
            <h2 className="font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              {t("landing.startTitle")}
            </h2>
            <ol className="space-y-5">
              {[
                { no: "01", title: t("home.installStep1"), desc: "pnpm add @hezhijie0327/zjdesign" },
                { no: "02", title: t("home.installStep2"), desc: "tokens.css + @source" },
                { no: "03", title: t("home.installStep3"), desc: t("home.installStep3Desc") },
              ].map((s) => (
                <li className="flex gap-3.5" key={s.no}>
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-accent-soft font-mono text-xs font-medium text-accent">
                    {s.no}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">{s.title}</p>
                    <p className="mt-1 font-mono text-xs leading-relaxed text-ink-3">{s.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Segmented
                label="Code snippet language"
                onChange={(v) => setSnippetLang(v as keyof typeof QUICK_SNIPPETS)}
                options={[
                  { value: "bash", label: "bash" },
                  { value: "css", label: "css" },
                  { value: "tsx", label: "tsx" },
                ]}
                size="sm"
                value={snippetLang}
              />
              <CopyButton text={t("label.copy")} value={QUICK_SNIPPETS[snippetLang]} variant="pill" />
            </div>
            <figure className="code-card m-0 overflow-hidden rounded-card border border-line bg-code-bg">
              <figcaption className="code-card-head flex h-9 items-center border-b border-line/60 px-3 font-mono text-xs text-ink-3">
                {snippetLang}
              </figcaption>
              <pre className="m-0 overflow-x-auto p-3 font-mono text-sm leading-relaxed text-code-fg">
                <code>{QUICK_SNIPPETS[snippetLang]}</code>
              </pre>
            </figure>
            <InstallBanner
              action={<InstallAppButton label={t("header.install")} />}
              description={t("demo.misc2.installDesc")}
              title={t("landing.installBannerTitle")}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
