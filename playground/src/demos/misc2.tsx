import {
  ActionIconGroup,
  AgentSkillCard,
  AutoComplete,
  BentoGrid,
  ButtonGroup,
  Carousel,
  CodeEditor,
  ColorScales,
  ConsoleShell,
  CssVar,
  FeatureGrid,
  GridBackground,
  Hero,
  IconButton,
  ImageSelect,
  InstallBanner,
  LabelWithKey,
  LogoMarquee,
  PageHeader,
  PageSkeleton,
  PageTabs,
  RouteProgress,
  SafeArea,
  ServiceIcon,
  SpotlightCard,
  Statistic,
  TabBar,
  toast,
} from "@hezhijie0327/zjdesign";
import { LoadingDots } from "@hezhijie0327/zjdesign/chat";
import { Bell, BookOpen, Box, Compass, Home, Settings } from "lucide-react";
import { useState } from "react";
import { useT } from "../lib/i18n.tsx";
import { DemoCard, DemoRow } from "./shared.tsx";

export function AutoCompleteDemo() {
  const { t } = useT();
  const [value, setValue] = useState("");
  return (
    <DemoCard>
      <div className="max-w-sm">
        <AutoComplete
          label={t("demoTitle.misc2.autoComplete")}
          onValueChange={(next) => setValue(next ?? undefined)}
          placeholder={t("demo.misc2.autoCompletePh")}
          suggestions={(q) =>
            ["Button", "Breadcrumb", "Bubble", "Carousel", "Checkbox", "Combobox"]
              .filter((name) => name.toLowerCase().includes(q.toLowerCase()))
              .map((name) => ({ value: name, label: name }))
          }
          value={value ?? undefined}
        />
        <p className="mt-2 font-mono text-xs text-ink-3">{value || "—"}</p>
      </div>
    </DemoCard>
  );
}

export function CodeEditorDemo() {
  const { t } = useT();
  const [code, setCode] = useState("const paper = true;\nconsole.log(paper);");
  return (
    <DemoCard>
      <CodeEditor
        label={t("demoTitle.misc2.codeEditor")}
        lang="typescript"
        lineNumbers
        onChange={setCode}
        value={code}
      />
    </DemoCard>
  );
}

export function ImageSelectDemo() {
  const { t } = useT();
  const [value, setValue] = useState<string | undefined>(undefined);
  return (
    <DemoCard>
      <ImageSelect
        label={t("demoTitle.misc2.imageSelect")}
        onValueChange={(next) => setValue(next ?? undefined)}
        options={["/og-card.jpg", "/avatar.jpg"]}
        value={value ?? undefined}
      />
    </DemoCard>
  );
}

export function GroupsDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="space-y-5">
        <DemoRow>
          <ActionIconGroup>
            <IconButton label="bell">
              <Bell className="size-4" />
            </IconButton>
            <IconButton label="settings">
              <Settings className="size-4" />
            </IconButton>
            <IconButton label="compass">
              <Compass className="size-4" />
            </IconButton>
          </ActionIconGroup>
        </DemoRow>
        <DemoRow label={t("demo.misc2.buttonGroup")}>
          <ButtonGroup>
            <button className="px-4 text-[13px] font-medium text-ink" onClick={() => toast("day")} type="button">
              {t("demo.misc2.day")}
            </button>
            <button className="px-4 text-[13px] text-ink-2" onClick={() => toast("week")} type="button">
              {t("demo.misc2.week")}
            </button>
            <button className="px-4 text-[13px] text-ink-2" onClick={() => toast("month")} type="button">
              {t("demo.misc2.month")}
            </button>
          </ButtonGroup>
        </DemoRow>
      </div>
    </DemoCard>
  );
}

export function CarouselDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <Carousel
        label={t("demoTitle.misc2.carousel")}
        slides={[
          <Statistic key="a" label={t("demo.misc2.slide1")} value="1" />,
          <Statistic key="b" label={t("demo.misc2.slide2")} tone="accent" value="2" />,
          <Statistic key="c" label={t("demo.misc2.slide3")} value="3" />,
        ]}
      />
    </DemoCard>
  );
}

export function TokensDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="space-y-6">
        <ColorScales
          families={[
            {
              name: "accent",
              tokens: [
                { name: "--accent-strong", value: "var(--accent-strong)" },
                { name: "--accent", value: "var(--accent)" },
                { name: "--accent-soft", value: "var(--accent-soft)" },
              ],
            },
            {
              name: "charts",
              tokens: [
                { name: "--chart-blue", value: "var(--chart-blue)" },
                { name: "--chart-teal", value: "var(--chart-teal)" },
                { name: "--chart-rust", value: "var(--chart-rust)" },
                { name: "--chart-plum", value: "var(--chart-plum)" },
              ],
            },
          ]}
        />
        <DemoRow label={t("demo.misc2.cssVar")}>
          <div className="flex flex-wrap gap-4">
            <CssVar name="--bg" />
            <CssVar name="--accent" />
            <CssVar name="--highlight-bg" />
          </div>
        </DemoRow>
      </div>
    </DemoCard>
  );
}

export function ServiceIconDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="flex flex-wrap items-center gap-5">
        {["github", "wechat", "telegram", "discord", "cloudflare", "qq", "not-a-service"].map((service) => (
          <span className="flex items-center gap-2 font-mono text-xs text-ink-2" key={service}>
            <ServiceIcon service={service} /> {service}
          </span>
        ))}
      </div>
      <p className="mt-3 text-xs text-ink-3">{t("demo.misc2.serviceNote")}</p>
    </DemoCard>
  );
}

export function MobileChromeDemo() {
  const { t } = useT();
  const [tab, setTab] = useState("home");
  return (
    <DemoCard>
      <div className="mx-auto w-full max-w-sm overflow-hidden rounded-2xl border border-line">
        <div className="bg-bg p-6">
          <p className="text-center text-sm text-ink-2">{t("demo.misc2.mobileBody")}</p>
        </div>
        <SafeArea edges="bottom">
          <TabBar
            activeKey={tab}
            items={[
              { icon: <Home />, key: "home", label: t("demo.misc2.tabHome") },
              { icon: <BookOpen />, key: "blog", label: t("demo.misc2.tabBlog") },
              { icon: <Box />, key: "apps", label: t("demo.misc2.tabApps") },
            ]}
            onPick={setTab}
          />
        </SafeArea>
      </div>
    </DemoCard>
  );
}

export function ConsoleDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="space-y-6">
        <PageHeader
          actions={
            <button className="rounded-full border border-line px-4 py-2 text-[13px] text-ink" type="button">
              {t("demo.misc2.consoleExport")}
            </button>
          }
          description={t("demo.misc2.consoleDesc")}
          eyebrow="console"
          title={t("demo.misc2.consoleTitle")}
        />
        <PageTabs
          tabs={[
            { key: "runs", label: t("demo.misc2.tabRuns") },
            { key: "models", label: t("demo.misc2.tabModels") },
            { key: "keys", label: t("demo.misc2.tabKeys") },
          ]}
          value="runs"
        />
        <LabelWithKey keys={["Ctrl", "K"]} label={t("demo.misc2.consoleSearch")} />
        <RouteProgress pending />
        <div className="max-w-md">
          <ConsoleShell
            activeId="runs"
            nav={[
              { icon: <Home className="size-4" />, id: "runs", label: t("demo.misc2.tabRuns") },
              { icon: <Settings className="size-4" />, id: "keys", label: t("demo.misc2.tabKeys") },
            ]}
          >
            <PageSkeleton />
          </ConsoleShell>
        </div>
      </div>
    </DemoCard>
  );
}

export function AwesomeDemo() {
  const { t } = useT();
  return (
    <div className="space-y-6">
      <DemoCard className="!p-0">
        <GridBackground>
          <Hero
            actions={
              <button
                className="rounded-full bg-accent-strong px-5 py-2.5 text-sm font-medium text-accent-contrast"
                type="button"
              >
                {t("demo.misc2.heroCta")}
              </button>
            }
            eyebrow="ZJDesign"
            lead={t("demo.misc2.heroLead")}
            title={t("demo.misc2.heroTitle")}
          />
        </GridBackground>
      </DemoCard>
      <DemoCard>
        <FeatureGrid
          items={[
            { icon: <Box />, title: t("demo.misc2.feat1"), description: t("demo.misc2.feat1Desc") },
            { icon: <Compass />, title: t("demo.misc2.feat2"), description: t("demo.misc2.feat2Desc") },
            { icon: <Bell />, title: t("demo.misc2.feat3"), description: t("demo.misc2.feat3Desc") },
          ]}
        />
      </DemoCard>
      <DemoCard>
        <BentoGrid
          cells={[
            { content: <Statistic label={t("demo.misc2.bentoRuns")} value="12.8k" />, span: 2 },
            { content: <Statistic label={t("demo.misc2.bentoModels")} tone="accent" value="18" />, span: 1 },
            { content: <Statistic label={t("demo.misc2.bentoUptime")} value="99.9%" />, span: 1 },
            { content: <Statistic label={t("demo.misc2.bentoCache")} value="41%" />, span: 2 },
          ]}
        />
      </DemoCard>
      <DemoCard>
        <div className="grid gap-4 sm:grid-cols-2">
          <SpotlightCard>
            <p className="text-sm font-medium text-ink">{t("demo.misc2.spotTitle")}</p>
            <p className="mt-1 text-xs text-ink-2">{t("demo.misc2.spotDesc")}</p>
          </SpotlightCard>
          <AgentSkillCard description={t("demo.misc2.skillDesc")} name={t("demo.misc2.skillName")} usage="1.2k" />
        </div>
      </DemoCard>
      <DemoCard>
        <LogoMarquee
          logos={[
            <span className="font-serif text-lg" key="blog">
              ZJBlog
            </span>,
            <span className="font-serif text-lg" key="search">
              ZJSearch
            </span>,
            <span className="font-serif text-lg" key="kvm">
              ZJKVM
            </span>,
            <span className="font-serif text-lg" key="studio">
              ZJStudio
            </span>,
            <span className="font-serif text-lg" key="design">
              ZJDesign
            </span>,
          ]}
        />
        <div className="mt-4">
          <InstallBanner
            action={
              <button
                className="rounded-full bg-accent-strong px-4 py-2 text-[13px] font-medium text-accent-contrast"
                type="button"
              >
                {t("demo.misc2.install")}
              </button>
            }
            description={t("demo.misc2.installDesc")}
            title={t("demo.misc2.installTitle")}
          />
        </div>
      </DemoCard>
    </div>
  );
}

export function ChatBitsDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="space-y-5">
        <DemoRow>
          <LoadingDots />
        </DemoRow>
        <DemoRow label={t("demo.misc2.chatHeader")}>
          <div className="rounded-xl border border-line">
            <div className="flex items-center gap-3 border-b border-line/70 px-4 py-3">
              <span
                aria-hidden="true"
                className="grid size-8 place-items-center rounded-full bg-accent-soft text-accent"
              >
                <Box className="size-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-ink">{t("demo.misc2.chatTitle")}</p>
                <p className="truncate text-xs text-ink-3">online</p>
              </div>
            </div>
          </div>
        </DemoRow>
      </div>
    </DemoCard>
  );
}
