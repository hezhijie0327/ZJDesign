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
  InstallAppButton,
  InstallBanner,
  LogoMarquee,
  Meter,
  PingDot,
  SectionHeading,
  Segmented,
  Slider,
  Sparkline,
  SpotlightCard,
  Switch,
  Tag,
  Tape,
  toast,
  ViewAllLink,
} from "@hezhijie0327/zjdesign";
import { FamilyMark, type FamilyMarkKey, Wordmark } from "@hezhijie0327/zjdesign/brand";
import { jumpToSection } from "@hezhijie0327/zjdesign/hooks";
import { LocaleProvider, useZjT, ZJ_EN, type ZjLocale } from "@hezhijie0327/zjdesign/i18n";
import { StoryBar } from "@hezhijie0327/zjdesign/layout";
import { PaperSheet } from "@hezhijie0327/zjdesign/paper";
import {
  CARD,
  cn,
  EYEBROW,
  GLASS,
  GLASS_SHEEN,
  META,
  PAPER_CARD,
  SECTION,
  SECTION_CHAPTER,
} from "@hezhijie0327/zjdesign/styles";
import {
  ArrowUpRight,
  ChevronDown,
  ExternalLink,
  Feather,
  Globe2,
  Grid3x3,
  Hand,
  Layers,
  LayoutTemplate,
  MousePointer2,
  Play,
  Plus,
  Search,
  Shapes,
  Zap,
  ZoomIn,
} from "lucide-react";
import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from "react";
import { getComponentIndex } from "./lib/componentIndex.ts";
import { FLAT_DEMOS, GROUPS } from "./lib/demos.ts";
import type { StringKey } from "./lib/i18n/en.ts";
import { useT } from "./lib/i18n.tsx";
import { DEFAULT_COMPONENT_ROUTE, DEFAULT_SKILL_ROUTE, DEFAULT_TOKEN_ROUTE } from "./lib/taxonomy.ts";

export interface HomePageProps {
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

const GITHUB_SKILLS_ROOT = "https://github.com/hezhijie0327/ZJDesign/blob/main/skills";

/** The two real agent skills shipped in this repository (skills/<name>/SKILL.md). */
const REPO_SKILLS = [
  {
    name: "zj-brand-deck",
    rawPath: "/skills/zj-brand-deck/SKILL.md",
    repoUrl: `${GITHUB_SKILLS_ROOT}/zj-brand-deck/SKILL.md`,
    liveHref: "#/brand/deck-template",
    Icon: LayoutTemplate,
  },
  {
    name: "zj-brand-favicon",
    rawPath: "/skills/zj-brand-favicon/SKILL.md",
    repoUrl: `${GITHUB_SKILLS_ROOT}/zj-brand-favicon/SKILL.md`,
    liveHref: "#/brand/favicons",
    Icon: Shapes,
  },
] as const;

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

const groupDemoHref = (groupId: string, fallback: string) => {
  const found = FLAT_DEMOS.find((item) => item.group.id === groupId);
  return `#/${found ? found.route : fallback}`;
};

function groupLabel(groupId: string, t: ReturnType<typeof useT>["t"]): string {
  const g = GROUPS.find((item) => item.id === groupId);
  return g ? t(g.nameKey) : groupId;
}

/** One compact interactive specimen tile on the home "Featured Work" chapter (state stays local to the tile). */
function FeaturedSpecimenTile({
  token,
  groupId,
  href,
  children,
}: {
  token: string;
  groupId: string;
  href: string;
  children: ReactNode;
}) {
  const { t } = useT();
  return (
    <SpotlightCard className="flex flex-col">
      <div className="flex h-full flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <a className="font-mono text-sm font-semibold text-ink transition-colors hover:text-accent" href={href}>
            {token}
          </a>
          <span className={META}>{groupLabel(groupId, t)}</span>
        </div>
        <div className="my-4 flex min-h-32 flex-1 flex-col items-center justify-center gap-3 rounded-field border border-line/70 bg-bg p-4">
          {children}
        </div>
        <div className="flex justify-end">
          <a
            className="inline-flex items-center gap-1 text-xs font-medium text-accent transition-colors hover:text-accent-hover hover:underline"
            href={href}
          >
            {t("landing.openDemo")}
            <ArrowUpRight aria-hidden="true" className="size-3.5" />
          </a>
        </div>
      </div>
    </SpotlightCard>
  );
}

function FeaturedWorkGrid() {
  const { t } = useT();
  const [pressCount, setPressCount] = useState(0);
  const [switchOn, setSwitchOn] = useState(true);
  const [level, setLevel] = useState(64);
  const [tone, setTone] = useState<"neutral" | "ok" | "accent">("accent");
  const [sparkVariant, setSparkVariant] = useState<"line" | "area" | "bars">("area");
  const [tags, setTags] = useState<string[]>(["paper", "glass", "ink", "amber"]);

  const sparkOrder: Array<"line" | "area" | "bars"> = ["line", "area", "bars"];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <FeaturedSpecimenTile groupId="controls" href="#/controls/button" token="Button">
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <Button onClick={() => setPressCount((n) => n + 1)} variant="primary">
            {t("landing.pressInk")}
          </Button>
          <Badge tone="accent" variant="soft">
            ×{pressCount}
          </Badge>
        </div>
      </FeaturedSpecimenTile>

      <FeaturedSpecimenTile groupId="controls" href="#/controls/switch" token="Switch">
        <Switch checked={switchOn} label={t("home.samplerSwitch")} onChange={setSwitchOn} />
        <Badge tone={switchOn ? "ok" : "neutral"} variant="soft">
          {switchOn ? "on" : "off"}
        </Badge>
      </FeaturedSpecimenTile>

      <FeaturedSpecimenTile groupId="controls" href="#/controls/slider" token="Slider">
        <div className="w-full space-y-3">
          <Slider
            display={`${level}%`}
            label={t("landing.levelLabel")}
            max={100}
            min={0}
            onChange={setLevel}
            value={level}
          />
          <Meter ariaLabel={t("landing.levelLabel")} max={100} trackClassName="h-1.5 w-full" value={level} />
        </div>
      </FeaturedSpecimenTile>

      <FeaturedSpecimenTile groupId="controls" href="#/controls/segmented" token="Segmented">
        <Segmented
          label="Badge tone"
          onChange={(v) => setTone(v as typeof tone)}
          options={[
            { value: "neutral", label: "neutral" },
            { value: "ok", label: "ok" },
            { value: "accent", label: "accent" },
          ]}
          size="sm"
          value={tone}
        />
        <Badge tone={tone} variant="soft">
          tone=&quot;{tone}&quot;
        </Badge>
      </FeaturedSpecimenTile>

      <FeaturedSpecimenTile groupId="charts" href="#/charts/sparkline" token="Sparkline">
        <Sparkline data={[12, 18, 15, 24, 21, 30, 28, 36]} label={t("landing.dataSignal")} variant={sparkVariant} />
        <Button
          onClick={() => {
            const next = sparkOrder[(sparkOrder.indexOf(sparkVariant) + 1) % sparkOrder.length] ?? "area";
            setSparkVariant(next);
          }}
          size="sm"
          variant="ghost"
        >
          variant=&quot;{sparkVariant}&quot;
        </Button>
      </FeaturedSpecimenTile>

      <FeaturedSpecimenTile groupId="data" href="#/data/tag" token="Tag">
        {tags.length > 0 ? (
          <div className="flex flex-wrap items-center justify-center gap-2">
            {tags.map((tag, i) => (
              <Tag
                accent={i % 2 === 0}
                key={tag}
                mono
                onClose={() => setTags((prev) => prev.filter((item) => item !== tag))}
              >
                {tag}
              </Tag>
            ))}
          </div>
        ) : (
          <IconButton label={t("landing.specimenReset")} onClick={() => setTags(["paper", "glass", "ink", "amber"])}>
            <Plus aria-hidden="true" />
          </IconButton>
        )}
      </FeaturedSpecimenTile>
    </div>
  );
}

export function HomePage({ onOpenSearch }: HomePageProps) {
  const { t, lang } = useT();
  const heroRef = useRef<HTMLDivElement>(null);
  const [volume, setVolume] = useState(68);
  const [autoTune, setAutoTune] = useState(true);
  const [activeTool, setActiveTool] = useState("cursor");
  const [previewLocale, setPreviewLocale] = useState<ZjLocale>(lang === "zh" ? "zh-CN" : "en");

  const [seriesIdx, setSeriesIdx] = useState(0);
  const [running, setRunning] = useState(false);
  const [seedIdx, setSeedIdx] = useState(0);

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

  const totalCoveredTokens = getComponentIndex().length;
  const totalBuiltInKeys = Object.keys(ZJ_EN).length;
  const liveOrigin =
    typeof window !== "undefined" && window.location.origin && window.location.origin !== "null"
      ? window.location.origin
      : "";
  const skillMdUrl = `${liveOrigin}/skills.md`;
  const agentPrompt = `Read ${skillMdUrl} and follow it to build UI with @hezhijie0327/zjdesign.`;

  const storySections = [
    { id: "landing-featured", no: "01", label: t("landing.featured.title") },
    { id: "landing-live", no: "02", label: t("landing.palette.title") },
    { id: "landing-paper", no: "03", label: t("landing.paper.title") },
    { id: "landing-signal", no: "04", label: t("landing.pulse.title") },
    { id: "landing-locale", no: "05", label: t("landing.locale.title") },
    { id: "landing-family", no: "06", label: t("landing.familyChapter.title") },
    { id: "landing-skills", no: "07", label: t("landing.skills.title") },
    { id: "landing-start", no: "08", label: t("landing.storyStart") },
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
        className="relative flex min-h-[calc(100svh-3.5rem-env(safe-area-inset-top))] flex-col overflow-x-clip border-b border-line/70"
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
            className="absolute bottom-20 left-[3%] h-56 w-auto text-line"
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

        <div className="relative mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-4">
          <Hero
            className="py-12 sm:py-16"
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
                <Button
                  onClick={() => {
                    window.location.hash = `#/${DEFAULT_COMPONENT_ROUTE}`;
                  }}
                  variant="primary"
                >
                  {t("landing.ctaDirectory")}
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </Button>
                <Button onClick={onOpenSearch}>
                  <Search aria-hidden="true" className="size-4" />
                  {t("landing.ctaSearch")}
                </Button>
              </>
            }
          />

          {/* Hero summary stats */}
          <dl className="mx-auto grid w-full max-w-3xl grid-cols-2 gap-3 pb-4 text-center sm:grid-cols-4">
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
          <div className="flex justify-center pb-4">
            <Button onClick={() => jumpToId("landing-live")} size="sm" variant="ghost">
              {t("landing.scrollHint")}
              <ChevronDown aria-hidden="true" className="size-3.5" />
            </Button>
          </div>
        </div>

        {/* Brand marquee docked at hero bottom so Hero flows straight into StoryBar like ZJBlog */}
        <div className="relative mt-auto w-full border-t border-line/70 bg-surface/60 py-3">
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
      </div>

      <StoryBar
        label={t("landing.storybar")}
        onJump={jumpToSection}
        sections={storySections}
        trailing={
          <a
            className="hidden shrink-0 items-center gap-1 text-xs text-ink-3 transition-colors hover:text-ink lg:flex"
            href={`#/${DEFAULT_COMPONENT_ROUTE}`}
          >
            {t("nav.components")}
            <ArrowUpRight aria-hidden="true" className="inline size-3.5" />
          </a>
        }
      />

      {/* ── 01 Featured components (curated subset for the components nav board) ── */}
      <section className={SECTION_CHAPTER} id="landing-featured">
        <SectionHeading
          description={t("landing.featuredLead")}
          en={t("landing.featured.en")}
          eyebrow="01"
          hint={t("landing.hintCount", { n: totalCoveredTokens })}
          title={t("landing.featured.title")}
          variant="plain"
        />
        <FeaturedWorkGrid />
        <ViewAllLink href={`#/${DEFAULT_COMPONENT_ROUTE}`} label={t("landing.viewAllFeatured")} />
      </section>

      {/* ── 02 Palette tiers (editorial chapter for tokens nav; keeps #landing-live + data-local-theme for S3) ── */}
      <section className={SECTION_CHAPTER} id="landing-live">
        <SectionHeading
          description={t("landing.paletteLead")}
          en={t("landing.palette.en")}
          eyebrow="02"
          hint="tokens.css"
          title={t("landing.palette.title")}
          variant="plain"
        />
        {/* Theme triptych — 3 live palettes at once */}
        <SpotlightCard>
          <div className="space-y-4 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className={META}>tokens.css · @property</p>
                <h3 className="mt-1 font-serif text-lg font-semibold text-ink">{t("landing.triptychTitle")}</h3>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-ink-3">{t("landing.themeLocalHint")}</p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {(["light", "dark", "black"] as const).map((tier) => (
                <ThemeTriptychCard initialTier={tier} key={tier} />
              ))}
            </div>
          </div>
        </SpotlightCard>
        <ViewAllLink href={`#/${DEFAULT_TOKEN_ROUTE}`} label={t("landing.viewAllTokens")} />
      </section>

      {/* ── 03 Paper physics (editorial chapter for paper nav) ── */}
      <section className={SECTION_CHAPTER} id="landing-paper">
        <SectionHeading
          description={t("landing.paperLead")}
          en={t("landing.paper.en")}
          eyebrow="03"
          hint="paper-optics · tapePhysics"
          title={t("landing.paper.title")}
          variant="plain"
        />
        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-2">
          {/* Material trinity interactive desk */}
          <SpotlightCard className="h-full">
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
          {/* Seed physics paper card */}
          <SpotlightCard className="h-full">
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
        <ViewAllLink href={groupDemoHref("paper", "paper/tape")} label={t("landing.viewAllPaper")} />
      </section>

      {/* ── 04 Live signal pulse (nav AI → editorial chapter) ── */}
      <section className={SECTION_CHAPTER} id="landing-signal">
        <SectionHeading
          description={t("landing.pulseLead")}
          en={t("landing.pulse.en")}
          eyebrow="04"
          hint="PingDot · Sparkline"
          title={t("landing.pulse.title")}
          variant="plain"
        />
        <SpotlightCard>
          <div className="grid items-center gap-6 p-5 lg:grid-cols-[1fr_1.2fr]">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <p className={META}>Charts · SVG</p>
                <Badge tone={running ? "accent" : "ok"} variant="soft">
                  {running ? t("landing.liveStreaming") : t("landing.liveSettled")}
                </Badge>
              </div>
              <h3 className="font-serif text-lg font-semibold text-ink">{t("landing.dataCardTitle")}</h3>
              <Button disabled={running} onClick={() => setRunning(true)} variant="outline">
                <Play aria-hidden="true" className="size-3.5" />
                {running ? t("landing.liveRunning") : t("landing.dataReplay")}
              </Button>
            </div>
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
          </div>
        </SpotlightCard>
        <ViewAllLink href={groupDemoHref("ai", "ai/chat-kit")} label={t("landing.viewAllAi")} />
      </section>

      {/* ── 05 Local i18n scope (editorial chapter for locales nav) ── */}
      <section className={SECTION_CHAPTER} id="landing-locale">
        <SectionHeading
          description={t("landing.localeLead")}
          en={t("landing.locale.en")}
          eyebrow="05"
          hint={`${totalBuiltInKeys} keys · en / zh-CN`}
          title={t("landing.locale.title")}
          variant="plain"
        />
        <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {/* Local i18n scope preview */}
            <SpotlightCard className="h-full">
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
          </div>
          <div className="lg:col-span-5">
            <SpotlightCard className="h-full">
              <div className="flex h-full flex-col justify-between gap-4 p-5">
                <div>
                  <div className="flex items-center justify-between gap-2 text-accent">
                    <Globe2 aria-hidden="true" className="size-4" />
                    <span className="font-mono text-xs">{totalBuiltInKeys} keys</span>
                  </div>
                  <h3 className="mt-3 font-serif text-lg font-semibold text-ink">{t("landing.locale.en")}</h3>
                  <p className="mt-1.5 font-mono text-xs text-ink-3">en / zh-CN · LocaleProvider</p>
                </div>
                <a
                  className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
                  href={groupDemoHref("i18n", "i18n/lab")}
                >
                  {t("landing.viewAllLocale")}
                  <ArrowUpRight aria-hidden="true" className="size-3.5" />
                </a>
              </div>
            </SpotlightCard>
          </div>
        </div>
        <ViewAllLink href={groupDemoHref("i18n", "i18n/lab")} label={t("landing.viewAllLocale")} />
      </section>

      {/* ── 06 Family matrix (closing chapter) ── */}
      <section className={SECTION_CHAPTER} id="landing-family">
        <SectionHeading
          description={t("landing.familyLead")}
          en={t("landing.familyChapter.en")}
          eyebrow="06"
          hint={t("landing.familyHint")}
          title={t("landing.familyChapter.title")}
          variant="plain"
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FAMILY_CARDS.map((p) => (
            <div className={cn(CARD, "p-5")} key={p.key}>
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
          <div className={cn(CARD, "p-5")}>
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
        <ViewAllLink href={groupDemoHref("brand", "brand/awesome")} label={t("landing.viewAllBrand")} />
      </section>

      {/* ── Foundations: family rules ── */}
      <section className="border-t border-line/70 bg-surface/50">
        <div className={SECTION}>
          <section className="scroll-mt-24 py-0">
            <h2 className="mb-8 font-serif text-2xl font-bold text-ink">{t("landing.foundationsTitle")}</h2>
            <Features
              columns={4}
              items={[
                { icon: <Layers />, title: t("home.phi.tokensTitle"), description: t("home.phi.tokensDesc") },
                { icon: <Feather />, title: t("home.phi.paperTitle"), description: t("home.phi.paperDesc") },
                { icon: <Zap />, title: t("home.phi.runtimeTitle"), description: t("home.phi.runtimeDesc") },
                { icon: <Grid3x3 />, title: t("home.phi.fragmentsTitle"), description: t("home.phi.fragmentsDesc") },
              ]}
            />
          </section>
        </div>
      </section>

      {/* ── 07 Agent skills & machine-readable docs (real repo skills only) ── */}
      <section className={SECTION_CHAPTER} id="landing-skills">
        <SectionHeading
          description={t("landing.skills.lead")}
          en={t("landing.skills.en")}
          eyebrow="07"
          hint="/skills.md · /llms.txt"
          title={t("landing.skills.title")}
          variant="plain"
        />
        <div className="grid items-start gap-5 lg:grid-cols-12">
          <div className={cn(CARD, "min-w-0 p-5 lg:col-span-5")} data-agent-prompt-box="">
            <p className={META}>{t("landing.skills.agentEyebrow")}</p>
            <h3 className="mt-1 font-serif text-lg font-semibold text-ink">{t("landing.skills.agentTitle")}</h3>
            <p className="mt-2 text-xs leading-relaxed text-ink-2">{t("landing.skills.agentBody")}</p>

            <div className="mt-4 min-w-0 rounded-field border border-line bg-code-bg p-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line/50 pb-2 font-mono text-xs text-ink-3">
                <span>/skills.md</span>
                <CopyButton text={t("label.copy")} value={agentPrompt} variant="pill" />
              </div>
              <code
                className="mt-2 block font-mono text-xs leading-relaxed whitespace-pre-wrap text-code-fg break-words"
                data-agent-prompt={skillMdUrl}
              >
                {agentPrompt}
              </code>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
              <BareLink
                className="font-mono font-medium text-accent hover:underline"
                href="/skills.md"
                rel="noreferrer"
                target="_blank"
              >
                /skills.md
              </BareLink>
              <BareLink
                className="font-mono font-medium text-accent hover:underline"
                href="/llms.txt"
                rel="noreferrer"
                target="_blank"
              >
                /llms.txt
              </BareLink>
              <BareLink
                className="font-mono text-ink-2 hover:text-accent hover:underline"
                href="/skills/design-tokens.md"
                rel="noreferrer"
                target="_blank"
              >
                /skills/design-tokens.md
              </BareLink>
            </div>

            <ul className="mt-4 space-y-1.5 border-t border-line/70 pt-3 text-xs leading-relaxed text-ink-2">
              <li>{t("landing.skills.workflow1")}</li>
              <li>{t("landing.skills.workflow2")}</li>
              <li>{t("landing.skills.workflow3")}</li>
            </ul>
          </div>

          <div className="grid min-w-0 gap-5 sm:grid-cols-2 lg:col-span-7">
            {REPO_SKILLS.map((skill) => {
              const Icon = skill.Icon;
              const summaryKey =
                skill.name === "zj-brand-deck" ? "landing.skills.deckSummary" : "landing.skills.faviconSummary";
              const shortKey =
                skill.name === "zj-brand-deck" ? "landing.skills.deckShort" : "landing.skills.faviconShort";
              return (
                <div className="flex min-w-0 flex-col gap-2.5" key={skill.name}>
                  <AgentSkillCard
                    className="w-full"
                    description={t(shortKey)}
                    icon={<Icon className="size-4" />}
                    name={skill.name}
                    usage="SKILL.md"
                  />
                  <p className="px-1 text-xs leading-relaxed text-ink-2">{t(summaryKey)}</p>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 px-1">
                    <BareLink
                      className="font-mono text-xs text-accent break-all hover:underline"
                      href={skill.rawPath}
                      rel="noreferrer"
                      target="_blank"
                    >
                      {skill.rawPath}
                    </BareLink>
                    <BareLink
                      className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
                      href={skill.liveHref}
                    >
                      {t("landing.skills.liveDemo")}
                      <ArrowUpRight aria-hidden="true" className="size-3.5" />
                    </BareLink>
                    <BareLink
                      ariaLabel={`${skill.name} on GitHub`}
                      className="inline-flex items-center gap-1 text-xs text-ink-2 hover:text-accent"
                      href={skill.repoUrl}
                      rel="noreferrer"
                      target="_blank"
                    >
                      GitHub
                      <ExternalLink aria-hidden="true" className="size-3" />
                    </BareLink>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <ViewAllLink href={`#/${DEFAULT_SKILL_ROUTE}`} label={t("nav.skills")} />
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

          <div className="flex flex-col gap-4">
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
