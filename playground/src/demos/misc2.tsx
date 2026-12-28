import {
  AgentSkillCard,
  Button,
  ButtonGroup,
  Carousel,
  CodeEditor,
  Combobox,
  ConsoleShell,
  Features,
  GridBackground,
  Hero,
  IconButton,
  ImageSelect,
  InstallAppButton,
  InstallBanner,
  LabelWithKey,
  LogoMarquee,
  PageSkeleton,
  ProgressBar,
  SafeArea,
  SectionHeading,
  ServiceIcon,
  SpotlightCard,
  Statistic,
  TabBar,
  Tabs,
  toast,
  useIsMac,
} from "@hezhijie0327/zjdesign";
import { ChatHeader, LoadingDots } from "@hezhijie0327/zjdesign/chat";
import { CodeCard } from "@hezhijie0327/zjdesign/markdown";
import { cn } from "@hezhijie0327/zjdesign/styles";
import { Bell, BookOpen, Box, Compass, Home, MoreHorizontal, Settings } from "lucide-react";
import { useState } from "react";
import { RefSection } from "../lib/docsOutline.tsx";
import { useT } from "../lib/i18n.tsx";
import { ColorScales, CssVar } from "../lib/tokenScales.tsx";
import { DemoDoc } from "../workbench/DemoDoc.tsx";
import {
  buttonGroupDocData,
  carouselDocData,
  chatHeaderDocData,
  codeEditorDocData,
  comboboxDocData,
  consoleShellDocData,
  imageSelectDocData,
  serviceIconDocData,
  tabBarDocData,
} from "./docs/misc2DocData.ts";
import {
  buttonGroupDocExamples,
  carouselDocExamples,
  chatBitsDocExamples,
  codeEditorDocExamples,
  comboboxDocExamples,
  consoleShellDocExamples,
  imageSelectDocExamples,
  mobileChromeDocExamples,
  serviceIconDocExamples,
} from "./docs/misc2Examples.tsx";
import { CodeSnippet, DemoCard, DemoRow } from "./shared.tsx";

export function AutoCompleteDemo() {
  const { t } = useT();
  const [value, setValue] = useState("");
  return (
    <DemoDoc
      data={comboboxDocData}
      examples={comboboxDocExamples}
      playground={
        <DemoCard>
          <div className="max-w-sm">
            <Combobox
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
      }
    />
  );
}

export function CodeEditorDemo() {
  const { t } = useT();
  const [code, setCode] = useState("const paper = true;\nconsole.log(paper);");
  return (
    <DemoDoc
      data={codeEditorDocData}
      examples={codeEditorDocExamples}
      playground={
        <DemoCard>
          <CodeEditor
            label={t("demoTitle.misc2.codeEditor")}
            lang="typescript"
            lineNumbers
            onChange={setCode}
            value={code}
          />
        </DemoCard>
      }
    />
  );
}

export function ImageSelectDemo() {
  const { t } = useT();
  const [value, setValue] = useState<string | undefined>(undefined);
  return (
    <DemoDoc
      data={imageSelectDocData}
      examples={imageSelectDocExamples}
      playground={
        <DemoCard>
          <ImageSelect
            label={t("demoTitle.misc2.imageSelect")}
            onValueChange={(next) => setValue(next ?? undefined)}
            options={["/og-card.jpg", "/avatar.jpg"]}
            value={value ?? undefined}
          />
        </DemoCard>
      }
    />
  );
}

export function GroupsDemo() {
  const { t } = useT();
  return (
    <DemoDoc
      data={buttonGroupDocData}
      examples={buttonGroupDocExamples}
      playground={
        <DemoCard>
          <div className="space-y-5">
            <DemoRow>
              <ButtonGroup variant="divided">
                <IconButton label="bell">
                  <Bell className="size-4" />
                </IconButton>
                <IconButton label="settings">
                  <Settings className="size-4" />
                </IconButton>
                <IconButton label="compass">
                  <Compass className="size-4" />
                </IconButton>
              </ButtonGroup>
            </DemoRow>
            <DemoRow label={t("demo.misc2.buttonGroup")}>
              <ButtonGroup>
                <Button
                  variant="bare"
                  className="rounded-field px-3 py-2 text-control font-medium text-ink"
                  onClick={() => toast("day")}
                  type="button"
                >
                  {t("demo.misc2.day")}
                </Button>
                <Button
                  variant="bare"
                  className="rounded-field px-3 py-2 text-control text-ink-2"
                  onClick={() => toast("week")}
                  type="button"
                >
                  {t("demo.misc2.week")}
                </Button>
                <Button
                  variant="bare"
                  className="rounded-field px-3 py-2 text-control text-ink-2"
                  onClick={() => toast("month")}
                  type="button"
                >
                  {t("demo.misc2.month")}
                </Button>
              </ButtonGroup>
            </DemoRow>
          </div>
        </DemoCard>
      }
    />
  );
}

export function CarouselDemo() {
  const { t } = useT();
  return (
    <DemoDoc
      data={carouselDocData}
      examples={carouselDocExamples}
      playground={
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
      }
    />
  );
}

export function TokensDemo() {
  const families = [
    {
      name: "amber / accent",
      tokens: [
        { name: "--accent-soft", value: "var(--accent-soft)" },
        { name: "--highlight-bg", value: "var(--highlight-bg)" },
        { name: "--accent-strong", value: "var(--accent-strong)" },
        { name: "--accent-strong-hover", value: "var(--accent-strong-hover)" },
        { name: "--accent", value: "var(--accent)" },
      ],
    },
    {
      name: "paper → ink",
      tokens: [
        { name: "--paper", value: "var(--paper)" },
        { name: "--surface", value: "var(--surface)" },
        { name: "--bg", value: "var(--bg)" },
        { name: "--surface-2", value: "var(--surface-2)" },
        { name: "--line", value: "var(--line)" },
        { name: "--ink-3", value: "var(--ink-3)" },
        { name: "--ink-2", value: "var(--ink-2)" },
        { name: "--ink", value: "var(--ink)" },
      ],
    },
    {
      name: "status",
      tokens: [
        { name: "--accent-soft", value: "var(--accent-soft)" },
        { name: "--danger-soft", value: "var(--danger-soft)" },
        { name: "--warning-soft", value: "var(--warning-soft)" },
        { name: "--ok-soft", value: "var(--ok-soft)" },
        { name: "--accent", value: "var(--accent)" },
        { name: "--danger", value: "var(--danger)" },
        { name: "--warning", value: "var(--warning)" },
        { name: "--ok", value: "var(--ok)" },
      ],
    },
    {
      name: "chart ladder",
      tokens: [
        { name: "--chart-gold", value: "var(--chart-gold)" },
        { name: "--chart-blue", value: "var(--chart-blue)" },
        { name: "--chart-teal", value: "var(--chart-teal)" },
        { name: "--chart-rust", value: "var(--chart-rust)" },
        { name: "--chart-plum", value: "var(--chart-plum)" },
        { name: "--chart-green", value: "var(--chart-green)" },
        { name: "--chart-slate", value: "var(--chart-slate)" },
        { name: "--chart-clay", value: "var(--chart-clay)" },
        { name: "--chart-iris", value: "var(--chart-iris)" },
      ],
    },
  ];

  const cssVarGroups = [
    {
      title: "Surface & ink",
      names: ["--bg", "--paper", "--surface", "--surface-2", "--line", "--ink", "--ink-2", "--ink-3"],
    },
    {
      title: "Amber accent",
      names: ["--accent", "--accent-strong", "--accent-soft", "--accent-contrast", "--highlight-bg", "--brand-period"],
    },
    {
      title: "Status & chart",
      names: ["--danger", "--warning", "--ok", "--danger-soft", "--chart-gold", "--chart-blue"],
    },
  ];

  return (
    <div className="min-w-0">
      <RefSection first id="scales" labelKey="tokenRef.secScales" leadKey="tokenRef.leadScales">
        <div className="rounded-card border border-line bg-paper p-4 paper-optics shadow-card sm:p-5">
          <ColorScales families={families} />
        </div>
        <CodeSnippet
          code={`// Playground docs helper: playground/src/lib/tokenScales.tsx
<ColorScales
  families={[
    { name: "accent", tokens: [{ name: "--accent", value: "var(--accent)" }] },
  ]}
/>`}
          lang="tsx"
        />
      </RefSection>

      <RefSection id="cssvar" labelKey="tokenRef.secCssVar" leadKey="tokenRef.leadCssVar">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {cssVarGroups.map((group) => (
            <div className="min-w-0 rounded-card border border-line bg-surface p-3.5" key={group.title}>
              <p className="mb-2.5 text-xs font-medium text-ink-2">{group.title}</p>
              <div className="flex flex-wrap gap-2">
                {group.names.map((name) => (
                  <CssVar key={name} name={name} />
                ))}
              </div>
            </div>
          ))}
        </div>
        <CodeSnippet
          code={`// Inline chip with a live swatch dot + mono var name
<CssVar name="--accent" />

/* Plain CSS */
color: var(--accent);`}
          lang="tsx"
        />
      </RefSection>
    </div>
  );
}

export function ServiceIconDemo() {
  const { t } = useT();
  return (
    <DemoDoc
      data={serviceIconDocData}
      examples={serviceIconDocExamples}
      playground={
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
      }
    />
  );
}

export function MobileChromeDemo() {
  const { t } = useT();
  const [tab, setTab] = useState("home");
  return (
    <DemoDoc
      data={tabBarDocData}
      examples={mobileChromeDocExamples}
      playground={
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
      }
    />
  );
}

export function ConsoleDemo() {
  const { t } = useT();
  const isMac = useIsMac();
  return (
    <DemoDoc
      data={consoleShellDocData}
      examples={consoleShellDocExamples}
      playground={
        <DemoCard>
          <div className="space-y-6">
            <SectionHeading
              description={t("demo.misc2.consoleDesc")}
              eyebrow="console"
              title={t("demo.misc2.consoleTitle")}
              variant="plain"
            />
            <Tabs
              ariaLabel={t("demo.misc2.consoleTitle")}
              onSelect={() => {}}
              selected="runs"
              tabs={[
                { id: "runs", label: t("demo.misc2.tabRuns") },
                { id: "models", label: t("demo.misc2.tabModels") },
                { id: "keys", label: t("demo.misc2.tabKeys") },
              ]}
            />
            <LabelWithKey keys={isMac ? ["⌘", "K"] : ["Ctrl", "K"]} label={t("demo.misc2.consoleSearch")} />
            <ProgressBar />
            <div className="max-w-md">
              <ConsoleShell
                as="div"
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
      }
    />
  );
}

export function AwesomeDemo() {
  const { t } = useT();
  return (
    <div className="space-y-6">
      <DemoCard className="relative overflow-hidden p-0">
        <GridBackground className="pointer-events-none absolute inset-0">{null}</GridBackground>
        <div className="relative">
          <Hero
            actions={
              <>
                <Button variant="primary" onClick={() => toast(t("toast.done"), "ok")}>
                  {t("demo.misc2.heroCta")}
                </Button>
                <Button onClick={() => toast(t("demo.misc2.heroLead"))}>{t("home.ctaBrowse")}</Button>
              </>
            }
            eyebrow="ZJDesign · Awesome"
            lead={t("demo.misc2.heroLead")}
            title={t("demo.misc2.heroTitle")}
          />
        </div>
      </DemoCard>
      <DemoCard>
        <Features
          className="py-0"
          items={[
            { icon: <Box />, title: t("demo.misc2.feat1"), description: t("demo.misc2.feat1Desc") },
            { icon: <Compass />, title: t("demo.misc2.feat2"), description: t("demo.misc2.feat2Desc") },
            { icon: <Bell />, title: t("demo.misc2.feat3"), description: t("demo.misc2.feat3Desc") },
          ]}
        />
      </DemoCard>
      <DemoCard className="space-y-4">
        <DemoRow label="Bento card grid (playground layout)">
          <div className="grid grid-cols-1 gap-[var(--card-gap)] sm:grid-cols-6">
            {[
              {
                id: "bento-runs",
                content: <Statistic label={t("demo.misc2.bentoRuns")} value="12.8k" />,
                span: "sm:col-span-3",
              },
              {
                id: "bento-models",
                content: <Statistic label={t("demo.misc2.bentoModels")} tone="accent" value="18" />,
                span: "sm:col-span-2",
              },
              {
                id: "bento-uptime",
                content: <Statistic label={t("demo.misc2.bentoUptime")} value="99.9%" />,
                span: "sm:col-span-2",
              },
              {
                id: "bento-cache",
                content: <Statistic label={t("demo.misc2.bentoCache")} value="41%" />,
                span: "sm:col-span-5",
              },
            ].map((cell) => (
              <div className={cn("rounded-card border border-line bg-surface p-5", cell.span)} key={cell.id}>
                {cell.content}
              </div>
            ))}
          </div>
        </DemoRow>
        <DemoRow label="SpotlightCard & AgentSkillCard">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <SpotlightCard className="p-5" href="#/tokens/fragments">
              <p className="text-sm font-medium text-ink">{t("demo.misc2.spotTitle")}</p>
              <p className="mt-1 text-xs text-ink-2">{t("demo.misc2.spotDesc")}</p>
            </SpotlightCard>
            <AgentSkillCard
              description={t("demo.misc2.skillDesc")}
              name={t("demo.misc2.skillName")}
              usage="1.2k"
              onClick={() => toast(t("demo.misc2.skillName"), "ok")}
            />
          </div>
        </DemoRow>
        <DemoRow label="CodeCard">
          <CodeCard
            lang="tsx"
            code={'import { Button } from "@hezhijie0327/zjdesign";\n\n<Button variant="primary">Get started</Button>'}
          />
        </DemoRow>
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
            action={<InstallAppButton label={t("header.install")} />}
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
    <DemoDoc
      data={chatHeaderDocData}
      examples={chatBitsDocExamples}
      playground={
        <DemoCard>
          <div className="space-y-5">
            <DemoRow label="LoadingDots">
              <LoadingDots />
            </DemoRow>
            <DemoRow label={t("demo.misc2.chatHeader")}>
              <div className="overflow-hidden rounded-card border border-line">
                <ChatHeader
                  icon={
                    <span
                      aria-hidden="true"
                      className="grid size-9 place-items-center rounded-full bg-accent-soft text-accent"
                    >
                      <Box className="size-4" />
                    </span>
                  }
                  status={t("demo.chat.badgeLive")}
                  subtitle="glm-4.7-flash · context 12k"
                  title={t("demo.misc2.chatTitle")}
                  actions={
                    <IconButton label={t("demo.chat.more")}>
                      <MoreHorizontal aria-hidden="true" className="size-4" />
                    </IconButton>
                  }
                />
              </div>
            </DemoRow>
          </div>
        </DemoCard>
      }
    />
  );
}
