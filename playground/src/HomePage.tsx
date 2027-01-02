import {
  AgentSkillCard,
  Badge,
  BareLink,
  Button,
  CopyButton,
  Features,
  GridBackground,
  Hero,
  Hotkey,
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
  Tabs,
  Tag,
  Tape,
  toast,
  ViewAllLink,
} from "@hezhijie0327/zjdesign";
import { FamilyMark, type FamilyMarkKey, Wordmark } from "@hezhijie0327/zjdesign/brand";
import { jumpToSection, useInView } from "@hezhijie0327/zjdesign/hooks";
import { LocaleProvider, useZjT, ZJ_EN, type ZjLocale } from "@hezhijie0327/zjdesign/i18n";
import { StoryBar } from "@hezhijie0327/zjdesign/layout";
import { PaperSheet } from "@hezhijie0327/zjdesign/paper";
import { CARD, cn, EYEBROW, GLASS, META, SECTION, SECTION_CHAPTER } from "@hezhijie0327/zjdesign/styles";
import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  Boxes,
  ExternalLink,
  Feather,
  Grid3x3,
  Layers,
  Palette,
  Play,
  Plus,
  Search,
  Zap,
} from "lucide-react";
import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from "react";
import { GoldenHeroCurve } from "./GoldenHeroCurve.tsx";
import { REPO_SKILLS } from "./lib/agentSkills.ts";
import { getComponentIndex } from "./lib/componentIndex.ts";
import { FLAT_DEMOS, GROUPS } from "./lib/demos.ts";
import type { StringKey } from "./lib/i18n/en.ts";
import { useT } from "./lib/i18n.tsx";
import { DEFAULT_COMPONENT_ROUTE, DEFAULT_SKILL_ROUTE, DEFAULT_TOKEN_ROUTE, getRouteNavRole } from "./lib/taxonomy.ts";

export interface HomePageProps {
  onOpenSearch: () => void;
}

const FAMILY_CARDS: readonly { key: FamilyMarkKey; name: string; roleKey: StringKey }[] = [
  { key: "blog", name: "ZJBlog", roleKey: "landing.prodBlog" },
  { key: "search", name: "ZJSearch", roleKey: "landing.prodSearch" },
  { key: "kvm", name: "ZJKVM", roleKey: "landing.prodKvm" },
  { key: "studio", name: "ZJStudio", roleKey: "landing.prodStudio" },
  { key: "design", name: "ZJDesign", roleKey: "landing.prodDesign" },
];

const HERO_ORBIT_MARKS = [
  {
    key: "blog",
    name: "ZJBlog",
    pos: "left-[max(2rem,calc(50%-38rem))] top-[22%]",
    dx: "-12px",
    dy: "-8px",
  },
  {
    key: "search",
    name: "ZJSearch",
    pos: "left-[max(3rem,calc(50%-36rem))] top-[56%]",
    dx: "-10px",
    dy: "10px",
  },
  {
    key: "kvm",
    name: "ZJKVM",
    pos: "right-[max(2rem,calc(50%-38rem))] top-[24%]",
    dx: "12px",
    dy: "-10px",
  },
  {
    key: "studio",
    name: "ZJStudio",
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
  bash: "pnpm add --save-exact @hezhijie0327/zjdesign",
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

const LOCALE_SCOPE_SNIPPET = `import { LocaleProvider } from "@hezhijie0327/zjdesign/i18n";

export function ScopedToolbar() {
  return (
    <LocaleProvider
      locale="zh-CN"
      storageKey={false}
      syncDocumentLang={false}
    >
      {/* Only built-in labels inside this subtree switch */}
      <Toolbar />
    </LocaleProvider>
  );
}`;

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
          <span className="font-mono text-sm font-semibold text-ink">{token}</span>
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
  const [seriesIdx, setSeriesIdx] = useState(0);
  const [running, setRunning] = useState(false);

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

  const sparkOrder: Array<"line" | "area" | "bars"> = ["line", "area", "bars"];
  const data = [...(SERIES_BANK[seriesIdx] ?? SERIES_BANK[0]!)];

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
        <div className="w-full space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-2">
            <span className="inline-flex items-center gap-1.5">
              <PingDot live={running} state={running ? "active" : "pending"} />
              {t("landing.dataSignal")}
            </span>
            <span className="font-mono font-semibold tabular-nums text-ink">{data.at(-1)}</span>
          </div>
          <Sparkline data={data} label={t("landing.dataSignal")} variant={sparkVariant} />
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Button disabled={running} onClick={() => setRunning(true)} size="xs" variant="outline">
              <Play aria-hidden="true" className="size-3" />
              {running ? t("landing.liveRunning") : t("landing.dataReplay")}
            </Button>
            <Button
              onClick={() => {
                const next = sparkOrder[(sparkOrder.indexOf(sparkVariant) + 1) % sparkOrder.length] ?? "area";
                setSparkVariant(next);
              }}
              size="xs"
              variant="ghost"
            >
              {sparkVariant}
            </Button>
          </div>
        </div>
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

const LIQUID_TAB_LEVELS = { paper: 34, glass: 68, ink: 88 } as const;

/** Full-width CJK commas carry ~0.5em blank advance on their right; cancelling that blank
 *  keeps phrases tight and centers trailing punctuation optically (font-independent). */
function tightHeroPunctuation(text: string, side: "leading" | "trailing") {
  if (side === "leading") {
    const m = text.match(/^([，。、；：])([\s\S]*)$/);
    if (!m) return text;
    return (
      <>
        <span className="mr-[-0.3em]">{m[1]}</span>
        {m[2]}
      </>
    );
  }
  const m = text.match(/^([\s\S]*)([，。、；：])$/);
  if (!m) return text;
  return (
    <>
      {m[1]}
      <span className="mr-[-0.45em]">{m[2]}</span>
    </>
  );
}

export function HomePage({ onOpenSearch }: HomePageProps) {
  const { t, lang } = useT();
  const zjT = useZjT();
  const heroRef = useRef<HTMLDivElement>(null);
  const { ref: heroInViewRef, inView: heroInView } = useInView<HTMLDivElement>({ rootMargin: "0px" });
  const [lift, setLift] = useState(0);
  const [material, setMaterial] = useState<"paper" | "glass" | "ink" | "liquid">("paper");
  const [liquidTab, setLiquidTab] = useState<"paper" | "glass" | "ink">("ink");
  const [liquidLevel, setLiquidLevel] = useState<number>(LIQUID_TAB_LEVELS.ink);
  const [previewLocale, setPreviewLocale] = useState<ZjLocale>(lang === "zh" ? "zh-CN" : "en");
  const [seedIdx, setSeedIdx] = useState(0);
  const [snippetLang, setSnippetLang] = useState<keyof typeof QUICK_SNIPPETS>("bash");

  useEffect(() => {
    setPreviewLocale(lang === "zh" ? "zh-CN" : "en");
  }, [lang]);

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

  const tokenTopicCount = FLAT_DEMOS.filter(({ route }) => getRouteNavRole(route) === "design-token").length;
  const storySections = [
    { id: "landing-live", no: "01", label: t("landing.palette.title") },
    { id: "landing-featured", no: "02", label: t("landing.featured.title") },
    { id: "landing-paper", no: "03", label: t("landing.paper.title") },
    { id: "landing-locale", no: "04", label: t("landing.locale.title") },
    { id: "landing-family", no: "05", label: t("landing.familyChapter.title") },
    { id: "landing-skills", no: "06", label: t("nav.skills") },
    { id: "landing-start", no: "07", label: t("landing.storyStart") },
  ];

  return (
    <div>
      {/* ── Hero: brand marks + Awesome GridBackground / Hero + parallax glass chrome ── */}
      <div
        className="relative flex min-h-[calc(100svh-3.5rem-env(safe-area-inset-top))] items-center overflow-x-clip pb-14 pt-6 sm:py-16"
        ref={(node) => {
          heroRef.current = node;
          heroInViewRef.current = node;
        }}
        onPointerMove={onHeroPointerMove}
        onPointerLeave={resetHeroPointer}
      >
        <GridBackground className="pointer-events-none absolute inset-0">{null}</GridBackground>
        {/* paper light pool & hollow monogram — token hairlines only, aria-hidden */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            className="absolute -top-40 right-[8%] size-[34rem] rounded-full opacity-50"
            style={{ background: "radial-gradient(closest-side, var(--accent-soft), transparent)" }}
          />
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

        {/* Decorative optical-glass family orbit: brand badges only, never clickable
            navigation. Parallax stays on the outer wrapper; pointer-events-none keeps
            the badges from ever intercepting clicks on the hero. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 hidden xl:block">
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
              <div className={cn(GLASS, "flex items-center gap-2 rounded-full py-1.5 pr-3.5 pl-2")}>
                <FamilyMark product={m.key} size={24} />
                <span className="font-serif text-sm font-semibold text-ink">{m.name}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="relative mx-auto w-full max-w-5xl px-4">
          <div className="relative">
            <GoldenHeroCurve />
            <div className="relative z-10">
              <Hero
                className="py-4 sm:py-8"
                title={
                  <>
                    <span className="block">{tightHeroPunctuation(t("landing.heroLine1"), "trailing")}</span>
                    <span className="mt-1 block">
                      <span className="mark-highlight">{t("landing.heroAccent")}</span>
                      {tightHeroPunctuation(t("landing.heroTail"), "leading")}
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
                      <span aria-hidden="true" className="hidden items-center gap-1 pointer-fine:inline-flex">
                        <Hotkey keys={["Ctrl", "K"]} />
                      </span>
                    </Button>
                  </>
                }
              />
            </div>
          </div>

          {/* Three domain gateways as compact 3-up mini tiles INSIDE the one-page Hero —
              never stacked into tall slabs below StoryBar (which visually merged them into
              chapter 01). Grid stays grid-cols-3 at every tier so total Hero height never
              exceeds min-h(100svh - 3.5rem) and nothing leaks below the fold. */}
          <div className="mt-4 grid w-full grid-cols-3 gap-2 sm:mt-6 sm:gap-3" data-hero-gateways>
            {[
              {
                href: `#/${DEFAULT_TOKEN_ROUTE}`,
                title: t("nav.tokens"),
                Icon: Palette,
                stat: String(tokenTopicCount),
                statLabel: t("landing.gwTokensLabel"),
                desc: t("landing.gwTokensDesc"),
              },
              {
                href: `#/${DEFAULT_COMPONENT_ROUTE}`,
                title: t("nav.components"),
                Icon: Boxes,
                stat: String(totalCoveredTokens),
                statLabel: t("landing.statComponents"),
                desc: t("landing.gwComponentsDesc"),
              },
              {
                href: `#/${DEFAULT_SKILL_ROUTE}`,
                title: t("nav.skills"),
                Icon: BookOpen,
                stat: String(FLAT_DEMOS.length),
                statLabel: t("landing.gwMdRefLabel"),
                desc: t("landing.gwSkillsDesc"),
              },
            ].map((card) => {
              const Icon = card.Icon;
              return (
                <BareLink
                  className={cn(
                    CARD,
                    "group flex min-w-0 flex-col gap-1.5 p-2.5 transition-colors dur-base ease-standard hover:border-accent-strong/45 hover:shadow-pop sm:gap-2 sm:p-3.5",
                  )}
                  href={card.href}
                  key={card.href}
                >
                  <span className="flex items-center justify-between gap-1">
                    <span className="grid size-6 shrink-0 place-items-center rounded-field bg-accent-soft text-accent sm:size-7">
                      <Icon aria-hidden="true" className="size-3.5 sm:size-4" />
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-3.5 shrink-0 text-ink-3 transition-colors group-hover:text-accent sm:size-4"
                    />
                  </span>
                  <span className="truncate text-xs font-semibold text-ink transition-colors group-hover:text-accent sm:text-sm">
                    {card.title}
                  </span>
                  <span className="flex min-w-0 items-baseline gap-1.5">
                    <span className="font-serif text-base font-semibold tabular-nums text-ink sm:text-xl">
                      {card.stat}
                    </span>
                    <span className="hidden truncate text-micro text-ink-3 sm:inline">{card.statLabel}</span>
                  </span>
                  <span className="sr-only">{card.desc}</span>
                </BareLink>
              );
            })}
          </div>
        </div>

        {/* Bottom scroll hint pinned to Hero bottom (ZJBlog Hero parity) — never in flow so
            it never pushes LogoMarquee or StoryBar into or out of the one-page viewport */}
        <p className="absolute inset-x-0 bottom-5 z-10 flex items-center justify-center gap-2 font-mono text-xs tracking-[0.2em] text-ink-3">
          {zjT("misc.scrollDown")}
          <ArrowDown aria-hidden="true" className={cn("size-3.5", heroInView && "animate-hint-bob")} />
        </p>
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

      {/* Brand marquee lives below StoryBar so the first viewport contains only the Hero
          (nothing from the next module peeks into the first screen on iOS Safari). */}
      <div className="mx-auto w-full max-w-7xl px-4 pt-6 sm:pt-8">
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

      {/* ── 01 Palette tiers (editorial chapter for tokens nav; keeps #landing-live + data-local-theme for S3) ── */}
      <section className={SECTION_CHAPTER} id="landing-live">
        <SectionHeading
          description={t("landing.paletteLead")}
          en={t("landing.palette.en")}
          eyebrow="01"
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

      {/* ── 02 Featured components (curated subset for the components nav board) ── */}
      <section className={SECTION_CHAPTER} id="landing-featured">
        <SectionHeading
          description={t("landing.featuredLead")}
          en={t("landing.featured.en")}
          eyebrow="02"
          hint={t("landing.hintCount", { n: totalCoveredTokens })}
          title={t("landing.featured.title")}
          variant="plain"
        />
        <FeaturedWorkGrid />
        <ViewAllLink href={`#/${DEFAULT_COMPONENT_ROUTE}`} label={t("landing.viewAllFeatured")} />
      </section>

      {/* ── 03 Paper physics (editorial chapter for paper nav) ── */}
      <section className={SECTION_CHAPTER} id="landing-paper">
        <SectionHeading
          description={t("landing.paperLead")}
          en={t("landing.paper.en")}
          eyebrow="03"
          hint="paper · glass · ink · liquid"
          title={t("landing.paper.title")}
          variant="plain"
        />
        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-2">
          {/* Four-material interactive desk: paper / glass / ink / liquid */}
          <SpotlightCard className="h-full">
            <div className="space-y-4 p-5">
              <p className={META}>{t("landing.materialsEyebrow")}</p>
              <h3 className="font-serif text-lg font-semibold text-ink">{t("landing.materialsTitle")}</h3>

              <Segmented
                label={t("landing.materialsTitle")}
                onChange={(v) => setMaterial(v as "paper" | "glass" | "ink" | "liquid")}
                options={[
                  { value: "paper", label: "paper" },
                  { value: "glass", label: "glass" },
                  { value: "ink", label: "ink" },
                  { value: "liquid", label: "liquid" },
                ]}
                size="sm"
                value={material}
              />

              <div className="rounded-card border border-line bg-bg p-5 pt-7">
                {material === "liquid" ? (
                  <div className="rounded-card border border-line bg-paper p-4 paper-optics shadow-card">
                    <Tabs
                      ariaLabel={t("landing.liquidTabsLabel")}
                      onSelect={(id) => {
                        setLiquidTab(id);
                        setLiquidLevel(LIQUID_TAB_LEVELS[id]);
                      }}
                      selected={liquidTab}
                      tabs={[
                        { id: "paper", label: t("landing.matTabPaper") },
                        { id: "glass", label: t("landing.matTabGlass") },
                        { id: "ink", label: t("landing.matTabInk") },
                      ]}
                      variant="underline"
                    />
                    <div className="mt-4 space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xs text-ink-2">{t("landing.liquidStageNote")}</span>
                        <span className="shrink-0 rounded-full bg-accent-soft px-2 py-0.5 font-mono text-micro text-accent">
                          liquid
                        </span>
                      </div>
                      <Meter
                        ariaLabel={t("landing.liquidMeterLabel")}
                        max={100}
                        trackClassName="h-2 w-full"
                        value={liquidLevel}
                      />
                    </div>
                  </div>
                ) : (
                  <div
                    className={cn(
                      "relative rounded-card border p-4 transition-transform dur-base ease-standard",
                      material === "paper" && "border-line bg-paper paper-optics",
                      material === "glass" &&
                        "border-glass-line bg-glass glass-optics backdrop-blur-glass backdrop-saturate-125",
                      material === "ink" && "ink-stamp border-accent-strong/40 bg-accent-strong",
                      lift >= 10 ? "shadow-pop" : material === "glass" ? "shadow-glass" : "shadow-card",
                    )}
                    style={{ transform: lift > 0 ? `translateY(-${lift}px)` : undefined }}
                  >
                    {material === "paper" ? <Tape corner="start" seed="home-desk-tape" /> : null}
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p
                          className={cn(
                            "font-serif text-sm font-semibold",
                            material === "ink" ? "text-accent-contrast" : "text-ink",
                          )}
                        >
                          {t("landing.paperTitle")}
                        </p>
                        <p className={cn("mt-1 text-xs", material === "ink" ? "text-accent-contrast" : "text-ink-2")}>
                          {t("landing.paperBody")}
                        </p>
                      </div>
                      <span
                        className={cn(
                          "shrink-0 rounded-full px-2 py-0.5 font-mono text-micro",
                          material === "ink"
                            ? "bg-accent-contrast/10 text-accent-contrast"
                            : "bg-accent-soft text-accent",
                        )}
                      >
                        {material}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {material === "liquid" ? (
                <Slider
                  display={`${liquidLevel}%`}
                  label={t("landing.liquidFlowLabel")}
                  max={100}
                  min={0}
                  onChange={setLiquidLevel}
                  value={liquidLevel}
                />
              ) : (
                <Slider
                  display={`${lift}px`}
                  label={t("landing.liftLabel")}
                  max={24}
                  min={0}
                  onChange={setLift}
                  value={lift}
                />
              )}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <code className="font-mono text-xs text-ink-3">
                  {material === "paper"
                    ? "PAPER_CARD"
                    : material === "glass"
                      ? "GLASS"
                      : material === "ink"
                        ? "BTN_PRIMARY"
                        : "liquid-progress-fill"}
                </code>
                <Button
                  onClick={() => {
                    if (material === "liquid") {
                      setLiquidLevel((v) => (v > 50 ? 18 : 88));
                      return;
                    }
                    toast(t("landing.toastPressed"), "ok");
                  }}
                  size="sm"
                  variant="primary"
                >
                  {material === "liquid" ? t("landing.liquidSurge") : t("landing.pressInk")}
                </Button>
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

      {/* ── 05 Local i18n scope (editorial chapter for locales nav) ── */}
      <section className={SECTION_CHAPTER} id="landing-locale">
        <SectionHeading
          description={t("landing.localeLead")}
          en={t("landing.locale.en")}
          eyebrow="04"
          hint={`${totalBuiltInKeys} keys · en / zh-CN`}
          title={t("landing.locale.title")}
          variant="plain"
        />
        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SpotlightCard className="h-full">
              <div className="space-y-4 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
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
            <div className="flex h-full min-w-0 flex-col overflow-hidden rounded-card border border-line bg-code-bg shadow-card">
              <div className="flex h-10 items-center justify-between gap-2 border-b border-line/60 px-3.5">
                <span className="font-mono text-xs text-ink-3">
                  LocaleProvider · locale=&quot;{previewLocale}&quot;
                </span>
                <CopyButton label={t("label.copy")} value={LOCALE_SCOPE_SNIPPET} variant="icon" />
              </div>
              <pre className="m-0 flex-1 overflow-x-auto p-4 font-mono text-xs leading-relaxed text-code-fg">
                <code>{LOCALE_SCOPE_SNIPPET}</code>
              </pre>
            </div>
          </div>
        </div>
        <ViewAllLink href={groupDemoHref("i18n", "i18n/lab")} label={t("landing.viewAllLocale")} />
      </section>

      {/* ── 06 Family matrix (closing chapter) ── */}
      <section className={SECTION_CHAPTER} id="landing-family">
        <SectionHeading
          description={t("landing.familyLead")}
          en={t("landing.familyChapter.en")}
          eyebrow="05"
          hint={t("landing.familyHint")}
          title={t("landing.familyChapter.title")}
          variant="plain"
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FAMILY_CARDS.map((p) => (
            <div className={cn(CARD, "flex h-full flex-col gap-3 p-5")} key={p.key}>
              <span className="flex items-center gap-3">
                <FamilyMark product={p.key} size={34} />
                <Wordmark className="text-lg">{p.name}</Wordmark>
              </span>
              <p className="text-sm leading-relaxed text-ink-2">{t(p.roleKey)}</p>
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

      {/* ── 06 Skills & Guides (real repo skills only) ── */}
      <section className={SECTION_CHAPTER} id="landing-skills">
        <SectionHeading
          description={t("landing.skills.lead")}
          en={t("landing.skills.en")}
          eyebrow="06"
          hint="/skills.md · /llms.txt"
          title={t("nav.skills")}
          variant="plain"
        />
        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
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

          <div className="grid grid-cols-1 min-w-0 gap-5 sm:grid-cols-2 lg:col-span-7">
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
                      className="inline-flex items-center gap-1 font-mono text-xs text-accent hover:underline"
                      href={skill.rawPath}
                      rel="noreferrer"
                      target="_blank"
                    >
                      SKILL.md
                      <ExternalLink aria-hidden="true" className="size-3" />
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
        <ViewAllLink href={`#/${DEFAULT_SKILL_ROUTE}`} label={t("landing.openFullSkillsGuide")} />
      </section>

      {/* ── 04 Quick start: CodeShowcase + InstallBanner ── */}
      <section className={cn(SECTION, "scroll-mt-28 border-t border-line/70")} id="landing-start">
        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          <div className="min-w-0 space-y-6">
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
                <li className="flex min-w-0 gap-3.5" key={s.no}>
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-accent-soft font-mono text-xs font-medium text-accent">
                    {s.no}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-ink">{s.title}</p>
                    <p className="mt-1 font-mono text-xs leading-relaxed text-ink-3">{s.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="flex min-w-0 flex-col gap-4">
            <div className="flex min-w-0 flex-wrap items-center justify-between gap-2">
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
