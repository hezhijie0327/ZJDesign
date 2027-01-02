import {
  BareLink,
  Button,
  CapList,
  DetailHeader,
  EmptyState,
  FloatPanel,
  formatTokens,
  GripDots,
  Icon,
  IconButton,
  InlineEdit,
  Meter,
  PostNav,
  ProgressBar,
  ProjectCard,
  RingProgress,
  SearchBox,
  SectionHeading,
  SectionLabel,
  SettingRow,
  SettingsCard,
  Skeleton,
  Slider,
  SortHeader,
  TabButton,
  type TabItem,
  Table,
  Tabs,
  Text,
  Typewriter,
  toast,
  UsageFooter,
  useSortState,
} from "@hezhijie0327/zjdesign";
import { type FloatPanelState, useDragPosition } from "@hezhijie0327/zjdesign/hooks";
import { ExportActions } from "@hezhijie0327/zjdesign/print";
import {
  BADGE,
  BADGE_SOFT_ACCENT,
  BADGE_SOFT_DANGER,
  BADGE_SOFT_NEUTRAL,
  BADGE_SOFT_OK,
  BADGE_SOFT_WARNING,
  BADGE_SOLID_ACCENT,
  BADGE_SOLID_DANGER,
  BADGE_SOLID_NEUTRAL,
  BADGE_SOLID_OK,
  BADGE_SOLID_WARNING,
  CARD_HOVER,
  CHIP,
  CODE_CHIP,
  cn,
  DIVIDE_LIST,
  LIST_ROW,
  META,
  MONO_CHIP,
  STATUS_CHIP,
} from "@hezhijie0327/zjdesign/styles";
import {
  ArrowDown,
  ArrowUp,
  BookOpen,
  BrainCircuit,
  Camera,
  Check,
  Database,
  Inbox,
  ListTodo,
  Printer,
  Settings,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useT } from "../lib/i18n.tsx";
import { DemoDoc } from "../workbench/DemoDoc.tsx";
import {
  meterDocData,
  progressBarDocData,
  settingsDocData,
  skeletonDocData,
  sortHeaderDocData,
  tableDocData,
  usageFooterDocData,
} from "./docs/dataDisplayDocData.ts";
import {
  meterExamples,
  settingsExamples,
  sortHeaderExamples,
  tableExamples,
  usageFooterExamples,
} from "./docs/dataDisplayExamples.tsx";
import {
  autoGrowDocData,
  bareLinkDocData,
  capListDocData,
  detailHeaderDocData,
  floatPanelDocData,
  gripDotsDocData,
  iconDocData,
  inlineEditDocData,
  postNavDocData,
  projectCardDocData,
  sectionHeadingDocData,
  tabsDocData,
  typographyDocData,
} from "./docs/displayDocData.ts";
import {
  autoGrowExamples,
  bareLinkExamples,
  capListControlledExamples,
  capListExamples,
  iconExamples,
  postNavExamples,
  projectCardExamples,
  sectionHeadingExamples,
  tabsExamples,
  textExamples,
} from "./docs/displayExamples.tsx";
import { CodeSnippet, DemoCard, DemoRow } from "./shared.tsx";

export function TypographyDemo() {
  const { t } = useT();
  return (
    <DemoDoc
      data={typographyDocData}
      examples={textExamples}
      playground={
        <DemoCard>
          <div className="space-y-3">
            <DemoRow>
              <div className="flex flex-col gap-2">
                <Text font="serif" size="lg" tone="ink">
                  {t("demo.display.typeSerif")}
                </Text>
                <Text size="base" tone="ink">
                  {t("demo.display.typeBody")}
                </Text>
                <Text size="xs" font="mono" tone="ink-3">
                  {t("demo.display.typeMeta")}
                </Text>
              </div>
            </DemoRow>
          </div>
        </DemoCard>
      }
    />
  );
}

export function IconDemo() {
  const { t } = useT();
  return (
    <DemoDoc
      data={iconDocData}
      examples={iconExamples}
      playground={
        <DemoCard>
          <div className="flex flex-wrap items-center gap-4">
            <Icon label={t("demo.display.camera")} size={3}>
              <Camera aria-hidden="true" />
            </Icon>
            <Icon label={t("demo.display.camera")} size={4}>
              <Camera aria-hidden="true" />
            </Icon>
            <Icon label={t("demo.display.camera")} size={5}>
              <Camera aria-hidden="true" />
            </Icon>
            <Icon label={t("demo.display.printer")} size={4.5}>
              <Printer aria-hidden="true" />
            </Icon>
          </div>
        </DemoCard>
      }
    />
  );
}

const BADGE_MATRIX: Array<[string, string, string]> = [
  ["neutral", BADGE_SOFT_NEUTRAL, BADGE_SOLID_NEUTRAL],
  ["accent", BADGE_SOFT_ACCENT, BADGE_SOLID_ACCENT],
  ["ok", BADGE_SOFT_OK, BADGE_SOLID_OK],
  ["warning", BADGE_SOFT_WARNING, BADGE_SOLID_WARNING],
  ["danger", BADGE_SOFT_DANGER, BADGE_SOLID_DANGER],
];

export function ChipsDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="space-y-5">
        <div className="flex flex-wrap items-center gap-3">
          <span className={CHIP}>chip</span>
          <span className={MONO_CHIP}>mono-chip</span>
          <span className={META}>2026-12-01</span>
          <span className={cn(META, "rounded bg-surface-2 px-1.5 py-0.5")}>meta chip</span>
          <span className={STATUS_CHIP}>status chip</span>
        </div>
        <div className="space-y-2">
          {BADGE_MATRIX.map(([tone, soft, solid]) => (
            <div className="flex flex-wrap items-center gap-2" key={tone}>
              <span className="w-20 font-mono text-xs text-ink-3">{tone}</span>
              <span className={cn(BADGE, soft)}>{t("demo.display.badgeSoft")}</span>
              <span className={cn(BADGE, solid)}>{t("demo.display.badgeSolid")}</span>
            </div>
          ))}
        </div>
      </div>
    </DemoCard>
  );
}

export function CardListDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="space-y-4">
        <DemoRow label={t("demo.display.rowCard")}>
          <div className={cn(CARD_HOVER, "p-4")}>
            <p className="font-serif text-lg font-semibold text-ink">{t("demo.display.paperCardTitle")}</p>
            <p className="mt-1 text-sm text-ink-2">{t("overlay.collapsed")}</p>
          </div>
        </DemoRow>
        <DemoRow label={t("demo.display.rowDivide")}>
          <div className={cn(DIVIDE_LIST, CARD_HOVER, "overflow-hidden")}>
            <div className={LIST_ROW}>
              <span className="text-sm">{t("overlay.popoverRow")}</span>
              <Check aria-hidden="true" className="size-4 text-ink-3" />
            </div>
            <div className={LIST_ROW}>
              <span className="text-sm">{t("control.device")}</span>
              <Check aria-hidden="true" className="size-4 text-accent" />
            </div>
          </div>
        </DemoRow>
      </div>
    </DemoCard>
  );
}

export function ProgressBarDemo() {
  const { t } = useT();
  const [value, setValue] = useState(64);
  const rafRef = useRef<number | null>(null);

  const cancelReplay = () => {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
  };

  useEffect(
    () => () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    },
    [],
  );

  const replay = () => {
    cancelReplay();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(100);
      return;
    }
    setValue(0);
    const t0 = performance.now();
    const duration = 1000;
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      // Smooth ease-out drive feeding the bar's own liquid spring transition
      setValue(Math.round((1 - (1 - p) ** 3) * 100));
      if (p < 1) rafRef.current = requestAnimationFrame(tick);
      else rafRef.current = null;
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  return (
    <DemoDoc
      data={progressBarDocData}
      playground={
        <DemoCard>
          <ProgressBar value={value} />
          <p className="text-sm text-ink-2">{t("demo.display.progressNote")}</p>
          <div className="mt-4 flex items-center gap-3">
            <Button onClick={replay} size="sm" variant="outline">
              {t("demo.display.replayStream")}
            </Button>
            <Slider
              className="min-w-0 flex-1"
              label={t("demo.display.progressBar")}
              max={100}
              min={0}
              onChange={(v) => {
                cancelReplay();
                setValue(v);
              }}
              value={value}
            />
            <span className="w-11 shrink-0 text-right font-mono text-xs tabular-nums text-ink-3">{value}%</span>
          </div>
          <div className="mt-4 rounded-field border border-line bg-surface p-3">
            <Meter ariaLabel={t("demo.display.progressBar")} max={100} trackClassName="h-1.5 w-full" value={value} />
          </div>
        </DemoCard>
      }
    />
  );
}

export function TableDemo() {
  const { t } = useT();
  const rows = [
    { id: "a", name: t("device.macbook"), kind: "device" },
    { id: "b", name: t("device.display"), kind: "display" },
    { id: "c", name: "Magic Keyboard", kind: "input" },
  ];
  return (
    <DemoDoc
      data={tableDocData}
      examples={tableExamples}
      playground={
        <DemoCard className="overflow-x-auto">
          <Table
            caption={t("demo.display.tableCaption")}
            columns={[
              { key: "name", label: t("demo.display.colName") },
              { key: "kind", label: t("demo.display.colKind") },
            ]}
            rows={rows}
            rowKey={(row) => row.id}
          />
        </DemoCard>
      }
    />
  );
}

type SortDemoKey = "name" | "kind";

export function SortHeaderDemo() {
  const { t } = useT();
  const { cycleSort, sort } = useSortState<SortDemoKey>({ key: "name", asc: true });
  const rows = [
    { id: "a", name: "MacBook Pro", kind: "device" },
    { id: "b", name: "Studio Display", kind: "display" },
    { id: "c", name: "Magic Keyboard", kind: "input" },
  ];
  const sorted = [...rows].sort((a, b) => {
    if (sort.key === null) {
      return 0;
    }
    const dir = sort.asc ? 1 : -1;
    return sort.key === "name" ? a.name.localeCompare(b.name) * dir : (a.kind < b.kind ? -1 : 1) * dir;
  });
  return (
    <DemoDoc
      data={sortHeaderDocData}
      examples={sortHeaderExamples}
      playground={
        <DemoCard className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line/70">
                <th
                  aria-sort={sort.key === "name" ? (sort.asc ? "ascending" : "descending") : "none"}
                  className="px-4 py-2.5"
                >
                  <SortHeader columnKey="name" label={t("demo.display.colName")} onCycle={cycleSort} sort={sort} />
                </th>
                <th
                  aria-sort={sort.key === "kind" ? (sort.asc ? "ascending" : "descending") : "none"}
                  className="px-4 py-2.5"
                >
                  <SortHeader columnKey="kind" label={t("demo.display.colKind")} onCycle={cycleSort} sort={sort} />
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line/70">
              {sorted.map((row) => (
                <tr key={row.id}>
                  <td className="px-4 py-2.5 text-ink">{row.name}</td>
                  <td className="px-4 py-2.5 text-ink-2">{row.kind}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </DemoCard>
      }
    />
  );
}

export function MeterDemo() {
  const rows: Array<[string, number]> = [
    ["blog.hezhijie.dev", 48210],
    ["kvm.hezhijie.dev", 31405],
    ["search.hezhijie.dev", 22867],
  ];
  return (
    <DemoDoc
      data={meterDocData}
      examples={meterExamples}
      playground={
        <DemoCard>
          <div className="flex flex-col gap-3">
            {rows.map(([host, value]) => (
              <div className="flex items-center gap-3" key={host}>
                <span className="w-40 font-mono text-xs text-ink-2">{host}</span>
                <Meter fillClassName="bg-accent" max={48210} trackClassName="h-1.5 flex-1" value={value} />
                <span className="w-14 text-right font-mono text-xs tabular-nums text-ink-3">
                  {Math.round((value / 48210) * 100)}%
                </span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-4 border-t border-line pt-3">
            <RingProgress size={28} value={14} />
            <RingProgress fillClassName="stroke-ok" size={28} value={64} />
            <RingProgress fillClassName="stroke-warning" size={28} value={82} />
            <RingProgress fillClassName="stroke-danger" size={28} value={94} />
          </div>
        </DemoCard>
      }
    />
  );
}

export function SectionHeadingDemo() {
  const { t } = useT();
  return (
    <DemoDoc
      data={sectionHeadingDocData}
      examples={sectionHeadingExamples}
      playground={
        <DemoCard>
          <div className="space-y-6">
            <DemoRow label={t("demo.display.rowLevel1")}>
              <SectionHeading en="Selected work" level={1} title={t("demo.display.sectionHeadingTitle")} />
            </DemoRow>
            <DemoRow label={t("demo.display.rowLevel2")}>
              <SectionHeading eyebrow="01" title={t("demo.display.sectionHeadingSection")} />
            </DemoRow>
            <DemoRow label={t("demo.display.rowEmpty")}>
              <EmptyState
                icon={<Inbox aria-hidden="true" />}
                line={t("demo.display.emptyLine")}
                title={t("demo.display.emptyTitle")}
              >
                {t("demo.display.emptyBody")}
              </EmptyState>
            </DemoRow>
            <DemoRow label={t("demo.display.rowEmptyProgress")}>
              <EmptyState
                icon={<Inbox aria-hidden="true" />}
                line={t("demo.display.emptyLine")}
                progress={{
                  cancelLabel: t("demo.display.progressCancel"),
                  done: 7,
                  label: t("demo.display.progressLabel"),
                  onCancel: () => {},
                  total: 12,
                }}
                title={t("demo.display.emptyTitle")}
              />
            </DemoRow>
            <DemoRow label={t("demo.display.rowTypewriter")}>
              <Typewriter
                className="font-serif text-2xl font-bold tracking-tight text-ink"
                text={t("demo.display.typewriterText")}
              />
            </DemoRow>
          </div>
        </DemoCard>
      }
    />
  );
}

const WIDE_PROJECT_SNIPPET = `<ProjectCard
  compact
  mediaAspect="wide"
  title="ZJSearch"
  description="Self-hosted search: SearXNG metasearch with an AI answer thread."
  domain="search.hezhijie.dev"
  index={1}
  link="https://github.com/hezhijie0327/ZJSearch"
/>`;

export function ProjectCardDemo() {
  return (
    <DemoDoc
      data={projectCardDocData}
      examples={projectCardExamples}
      playground={
        <DemoCard className="space-y-5">
          <DemoRow label="mediaAspect='phi' (default · 1.618:1)">
            <div className="grid gap-[var(--card-gap)] sm:grid-cols-2" data-project-matrix="phi">
              <ProjectCard
                date="2026-06"
                description="The family blog — warm paper, ink text, deck posts and a resume dossier."
                domain="blog.hezhijie.dev"
                index={0}
                link="#/feedback/project-card"
                title="ZJBlog"
              />
              <ProjectCard
                date="2026-06"
                description="Paper and studio photography on a concentric φ cover."
                domain="blog.hezhijie.dev"
                image="/media/paper-photo.webp"
                index={1}
                link="https://blog.hezhijie.dev"
                title="ZJBlog — Studio"
              />
            </div>
          </DemoRow>
          <DemoRow label="mediaAspect='wide' (21:9 canonical cover — replaces deep .aspect-phi overrides)">
            <div className="grid gap-[var(--card-gap)] sm:grid-cols-2" data-project-matrix="wide">
              <ProjectCard
                compact
                date="2026-09"
                description="Self-hosted search: SearXNG metasearch with an AI answer thread."
                domain="search.hezhijie.dev"
                index={2}
                link="#/feedback/project-card"
                mediaAspect="wide"
                title="ZJSearch"
              />
              <ProjectCard
                mediaAspect="wide"
                date="2026-09"
                description="Wide studio banner with canonical paper lift and view response."
                domain="studio.hezhijie.dev"
                image="/media/paper-photo.webp"
                index={3}
                link="https://github.com/hezhijie0327/ZJDesign"
                title="ZJStudio"
              />
            </div>
          </DemoRow>
          <DemoRow label="Canonical wide usage snippet">
            <CodeSnippet code={WIDE_PROJECT_SNIPPET} />
          </DemoRow>
        </DemoCard>
      }
    />
  );
}

export function TabsDemo() {
  const { t } = useT();
  const [tab, setTab] = useState<"results" | "images" | "knowledge">("results");
  const tabs: TabItem<"results" | "images" | "knowledge">[] = [
    { id: "results", label: t("demo.display.tabResults") },
    { id: "images", label: t("demo.display.tabImages") },
    { id: "knowledge", icon: BookOpen, label: t("demo.display.tabKnowledge") },
  ];
  return (
    <DemoDoc
      data={tabsDocData}
      examples={tabsExamples}
      playground={
        <DemoCard>
          <div className="space-y-4">
            <DemoRow label={t("demo.display.rowTabUnderline")}>
              <Tabs
                ariaLabel="Demo tabs"
                className="max-w-full overflow-x-auto"
                onSelect={setTab}
                selected={tab}
                tabs={tabs}
              />
            </DemoRow>
            <DemoRow label={t("demo.display.rowTabPill")}>
              <Tabs
                ariaLabel="Demo pill tabs"
                className="max-w-full overflow-x-auto"
                onSelect={setTab}
                selected={tab}
                tabs={tabs}
                variant="pill"
              />
            </DemoRow>
            <DemoRow label={t("demo.display.rowTabTouch")}>
              <Tabs
                ariaLabel="Demo touch tabs"
                idPrefix="demo-tab"
                onSelect={setTab}
                selected={tab}
                tabs={tabs.map((tab) => ({ ...tab, controls: "demo-tab-panel" }))}
                variant="touch"
              />
            </DemoRow>
            <DemoRow label={t("demo.display.rowTabAtom")}>
              <div className="flex items-center gap-1 border-line/70 border-b">
                <TabButton
                  label={t("demo.display.tabResults")}
                  onClick={() => setTab("results")}
                  selected={tab === "results"}
                />
                <TabButton
                  icon={BookOpen}
                  label={t("demo.display.tabKnowledge")}
                  onClick={() => setTab("knowledge")}
                  selected={tab === "knowledge"}
                />
                <TabButton
                  label={t("demo.display.tabImages")}
                  onClick={() => setTab("images")}
                  selected={tab === "images"}
                />
              </div>
            </DemoRow>
            <p className="text-sm text-ink-2">{t("demo.display.tabSelected").replace("{id}", tab)}</p>
          </div>
        </DemoCard>
      }
    />
  );
}

export function SettingsDemo() {
  const { t } = useT();
  return (
    <DemoDoc
      data={settingsDocData}
      examples={settingsExamples}
      playground={
        <DemoCard>
          <div className="space-y-4">
            <DemoRow label="SettingsCard / SettingRow">
              <SettingsCard>
                <SettingRow
                  description={t("demo.display.settingRowDesc")}
                  icon={<Settings aria-hidden="true" className="size-4" />}
                  title={t("demo.display.settingRowTitle")}
                >
                  <span className={META}>auto</span>
                </SettingRow>
                <SettingRow
                  description={t("device.display")}
                  icon={<ListTodo aria-hidden="true" className="size-4" />}
                  stacked
                  title={t("demo.display.settingRowStacked")}
                >
                  <span className={CHIP}>{t("demo.display.chipOn")}</span>
                </SettingRow>
                <SectionLabel actions={<span className={META}>3 / 12</span>} label={t("demo.display.sectionLabel")} />
              </SettingsCard>
            </DemoRow>
          </div>
        </DemoCard>
      }
    />
  );
}

export function AutoGrowDemo() {
  const { t } = useT();
  const [text, setText] = useState<string | null>(null);
  return (
    <DemoDoc
      data={autoGrowDocData}
      examples={autoGrowExamples}
      playground={
        <DemoCard>
          <SearchBox
            format="text"
            label={t("demo.display.autoGrowAria")}
            maxHeight="120px"
            onChange={(next) => setText(next)}
            placeholder={t("demo.display.autoGrowPlaceholder")}
            singleLine={false}
            value={text ?? t("demo.display.autoGrowValue")}
            variant="field"
          />
        </DemoCard>
      }
    />
  );
}

export function PostNavDemo() {
  const { t } = useT();
  return (
    <DemoDoc
      data={postNavDocData}
      examples={postNavExamples}
      playground={
        <DemoCard>
          <PostNav
            hrefBase="#/navigation/"
            labels={{
              nav: t("demo.display.postNav"),
              prev: t("demo.display.postNavPrev"),
              next: t("demo.display.postNavNext"),
            }}
            next={{ slug: "mobile-menu", title: t("demo.display.postNavNextTitle") }}
            prev={{ slug: "tabs", title: t("demo.display.postNavPrevTitle") }}
          />
        </DemoCard>
      }
    />
  );
}

export function UsageFooterDemo() {
  const { t } = useT();
  return (
    <DemoDoc
      data={usageFooterDocData}
      examples={usageFooterExamples}
      playground={
        <DemoCard>
          <div className="space-y-5">
            <UsageFooter
              model={{
                icon: <BrainCircuit aria-hidden="true" className="size-3" />,
                name: "glm-5.3",
                title: t("usage.modelTitle"),
              }}
              outcome={{ text: t("usage.finishOk"), tone: "ok" }}
              segments={[
                {
                  icon: <ArrowUp aria-hidden="true" className="size-3" />,
                  title: t("usage.input"),
                  value: formatTokens(128_400),
                },
                {
                  icon: <ArrowDown aria-hidden="true" className="size-3" />,
                  title: t("usage.output"),
                  value: formatTokens(4_211),
                },
                {
                  icon: <Database aria-hidden="true" className="size-3" />,
                  title: t("usage.cached"),
                  value: formatTokens(96_300),
                },
              ]}
            />
            <UsageFooter
              halt={{ detail: t("usage.haltDetail"), label: t("usage.haltLabel") }}
              model={{
                icon: <BrainCircuit aria-hidden="true" className="size-3" />,
                name: "glm-5.3-air",
                title: t("usage.modelTitle"),
              }}
              outcome={{ text: t("usage.finishLength"), tone: "warn" }}
              segments={[
                {
                  icon: <ArrowUp aria-hidden="true" className="size-3" />,
                  title: t("usage.input"),
                  value: formatTokens(900_000),
                },
                {
                  icon: <ArrowDown aria-hidden="true" className="size-3" />,
                  title: t("usage.output"),
                  value: formatTokens(64),
                },
              ]}
            />
            <UsageFooter outcome={{ text: t("usage.finishRefusal"), tone: "danger" }} />
          </div>
        </DemoCard>
      }
    />
  );
}

const CAP_ENGINES = ["Google", "Bing", "Brave", "DuckDuckGo", "Mojeek", "Marginalia"];
const CAP_LIST_EXAMPLES = [...capListExamples, ...capListControlledExamples];

export function CapListDemo() {
  const { t } = useT();
  const [expanded, setExpanded] = useState(false);
  return (
    <DemoDoc
      data={capListDocData}
      examples={CAP_LIST_EXAMPLES}
      playground={
        <DemoCard>
          <div className="space-y-4">
            <DemoRow label={t("demo.display.rowCapList")}>
              <CapList
                cap={3}
                headClassName="flex flex-col gap-1.5"
                items={CAP_ENGINES}
                renderItem={(engine, index) => (
                  <div className={cn(CHIP, "w-full justify-between")} key={engine}>
                    <span>{engine}</span>
                    <span className="font-mono text-xs text-ink-3">#{index + 1}</span>
                  </div>
                )}
                tailClassName="mt-2 flex flex-col gap-1.5"
              />
            </DemoRow>
            <DemoRow label={t("demo.display.rowCapState")}>
              <CapList
                cap={3}
                expanded={expanded}
                headClassName="flex flex-wrap items-center gap-2"
                items={CAP_ENGINES}
                onToggle={setExpanded}
                renderItem={(engine) => (
                  <span className={CHIP} key={engine}>
                    {engine}
                  </span>
                )}
                tailClassName="mt-2 flex flex-wrap items-center gap-2"
                variant="count"
              />
            </DemoRow>
            <DemoRow label={t("demo.display.rowCapUncontrolled")}>
              <CapList
                cap={2}
                headClassName="flex flex-wrap items-center gap-2"
                items={CAP_ENGINES}
                renderItem={(engine, index) => (
                  <span className={cn(CHIP, "font-mono")} key={engine}>
                    {index}: {engine}
                  </span>
                )}
                reverse
                tailClassName="mt-2 flex flex-wrap items-center gap-2"
                variant="count"
              />
            </DemoRow>
          </div>
        </DemoCard>
      }
    />
  );
}

export function DetailHeaderDemo() {
  const { t } = useT();
  return (
    <DemoDoc
      data={detailHeaderDocData}
      playground={
        <DemoCard>
          <DetailHeader
            actions={
              <ExportActions brand="ZJDesign" markdownUrl="/llms.txt" title={t("demo.display.detailExportTitle")} />
            }
            description={t("demo.display.detailDesc")}
            meta={
              <>
                <span>2026-06</span>
                <span>{t("demo.display.detailMetaRead")}</span>
              </>
            }
            tags={
              <div className="mt-5 flex flex-wrap gap-2">
                <span className={CHIP}>paper</span>
                <span className={CHIP}>motion</span>
              </div>
            }
            title={t("demo.display.detailTitle")}
          />
          <div data-print-source>
            <p className="text-sm text-ink-2">{t("demo.display.detailBody")}</p>
          </div>
        </DemoCard>
      }
    />
  );
}

export function InlineEditDemo() {
  const { t } = useT();
  const [title, setTitle] = useState<string | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const [footerNote, setFooterNote] = useState<string | null>(null);
  return (
    <DemoDoc
      data={inlineEditDocData}
      playground={
        <DemoCard>
          <div className="space-y-5">
            <div className="space-y-2">
              <InlineEdit
                className="font-serif text-xl font-semibold leading-8 text-ink"
                defaultOpen={false}
                label={t("demo.display.inlineLabel")}
                onSave={(next) => setTitle(next)}
                surface="line"
                value={title ?? t("demo.display.inlineValue")}
              />
              <p className="text-xs text-ink-3">{t("demo.display.inlineNote")}</p>
            </div>
            <DemoRow label={t("demo.display.inlineAutoGrowRowLabel")}>
              <InlineEdit
                autoGrow
                defaultOpen={false}
                label={t("demo.display.inlineAutoGrowLabel")}
                onSave={setNote}
                surface="field"
                value={note ?? t("demo.display.inlineAutoGrowValue")}
              />
            </DemoRow>
            <DemoRow label={t("demo.display.inlineFooterRowLabel")}>
              <InlineEdit
                defaultOpen={false}
                footer={(_draft, commit) => (
                  <div className="flex justify-end">
                    <Button onClick={commit} size="xs" variant="outline">
                      {t("demo.display.inlineFooterApply")}
                    </Button>
                  </div>
                )}
                label={t("demo.display.inlineFooterLabel")}
                onSave={setFooterNote}
                surface="field"
                value={footerNote ?? t("demo.display.inlineFooterValue")}
              />
            </DemoRow>
          </div>
        </DemoCard>
      }
    />
  );
}

export function GripDotsDemo() {
  const { t } = useT();
  const cardRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 16, y: 48 });
  const startDrag = useDragPosition({
    getPos: () => pos,
    getSize: () => ({
      height: pillRef.current?.offsetHeight ?? 0,
      width: pillRef.current?.offsetWidth ?? 0,
    }),
    onMove: (next, size) => {
      const card = cardRef.current;
      setPos({
        x: Math.min(Math.max(next.x, 0), (card?.offsetWidth ?? 320) - size.width),
        y: Math.min(Math.max(next.y, 0), (card?.offsetHeight ?? 160) - size.height),
      });
    },
  });
  return (
    <DemoDoc
      data={gripDotsDocData}
      playground={
        <DemoCard>
          <div className="relative h-44 overflow-hidden rounded-xl border border-line bg-surface-2/30" ref={cardRef}>
            <div
              className="absolute flex touch-none items-center gap-2 rounded-full border border-line bg-surface px-3 py-2 text-ink-3 shadow-card select-none"
              onPointerDown={startDrag}
              ref={pillRef}
              style={{ left: pos.x, top: pos.y }}
            >
              <GripDots />
              <span className="text-xs text-ink-2">{t("demo.display.gripSample")}</span>
            </div>
          </div>
          <p className="mt-3 text-xs text-ink-3">{t("demo.display.gripNote")}</p>
        </DemoCard>
      }
    />
  );
}

export function SkeletonDemo() {
  const { t } = useT();
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (!loading) {
      return;
    }
    const timer = window.setTimeout(() => {
      setLoading(false);
    }, 1800);
    return () => {
      window.clearTimeout(timer);
    };
  }, [loading]);
  return (
    <DemoDoc
      data={skeletonDocData}
      playground={
        <DemoCard>
          <div className="space-y-4">
            <DemoRow>
              {loading ? (
                <div className="space-y-2">
                  <Skeleton className="h-5 w-2/3" />
                  <Skeleton className="h-3 w-full" />
                  <Skeleton className="h-3 w-5/6" />
                  <div className="flex items-center gap-2 pt-1">
                    <Skeleton className="size-8 rounded-full" />
                    <Skeleton className="h-3 w-24" />
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <p className="font-serif text-lg font-semibold text-ink">{t("demo.display.skeletonTitle")}</p>
                  <p className="text-sm text-ink-2">{t("demo.display.skeletonBody")}</p>
                  <div className="flex items-center gap-2">
                    <span className="grid size-8 place-items-center rounded-full bg-accent-soft font-mono text-xs text-accent">
                      ZJ
                    </span>
                    <span className="text-sm text-ink-2">{t("demo.display.skeletonMeta")}</span>
                  </div>
                </div>
              )}
            </DemoRow>
            <DemoRow>
              <Button
                onClick={() => {
                  setLoading(true);
                }}
                variant="outline"
              >
                {t("demo.display.replayStream")}
              </Button>
            </DemoRow>
          </div>
        </DemoCard>
      }
    />
  );
}

export function FloatPanelDemo() {
  const { t } = useT();
  const [panel, setPanel] = useState<FloatPanelState | null>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const startDrag = useDragPosition({
    getPos: () => panel ?? { x: 0, y: 0 },
    getSize: () => ({
      height: bodyRef.current?.offsetHeight ?? 120,
      width: bodyRef.current?.offsetWidth ?? 280,
    }),
    onMove: (next, size) => {
      setPanel((prev) =>
        prev
          ? {
              w: prev.w,
              x: Math.min(Math.max(next.x, 8), window.innerWidth - size.width - 8),
              y: Math.min(Math.max(next.y, 8), window.innerHeight - size.height - 8),
            }
          : prev,
      );
    },
  });
  return (
    <DemoDoc
      data={floatPanelDocData}
      playground={
        <DemoCard>
          <Button
            onClick={() => {
              setPanel({ w: 280, x: 200, y: 140 });
            }}
            variant="outline"
          >
            {t("demo.display.floatOpen")}
          </Button>
          <FloatPanel
            ariaLabel={t("demo.display.floatAria")}
            closeSoon={() => {}}
            keep={() => {}}
            onEscape={() => {
              setPanel(null);
            }}
            panel={panel}
            role="group"
          >
            <div ref={bodyRef}>
              <div
                className="flex cursor-grab touch-none items-center gap-2 border-line/70 border-b px-3 py-2 select-none active:cursor-grabbing"
                onPointerDown={startDrag}
              >
                <GripDots />
                <span className="text-xs font-medium text-ink-2">{t("demo.display.floatTitle")}</span>
                <IconButton
                  className="ms-auto"
                  label={t("demo.display.floatClose")}
                  onClick={() => {
                    setPanel(null);
                  }}
                  size="xs"
                  variant="bare"
                >
                  <X aria-hidden="true" className="size-3.5" />
                </IconButton>
              </div>
              <div className="px-3 py-3 text-sm text-ink-2">{t("demo.display.floatBody")}</div>
            </div>
          </FloatPanel>
        </DemoCard>
      }
    />
  );
}

export function BareLinkDemo() {
  const { t } = useT();
  return (
    <DemoDoc
      data={bareLinkDocData}
      examples={bareLinkExamples}
      playground={
        <DemoCard>
          <div className="space-y-3 text-sm text-ink-2">
            <p>
              <BareLink
                className="text-accent underline decoration-line underline-offset-2 transition-colors hover:decoration-accent"
                href="#/feedback/bare-link"
              >
                {t("demo.display.bareLinkPlain")}
              </BareLink>{" "}
              {t("demo.display.bareLinkFallback")} <code className={CODE_CHIP}>LinkComponent</code>{" "}
              {t("demo.display.bareLinkSameShape")}
            </p>
            <p>
              <BareLink
                ariaCurrent="page"
                className="transition-colors hover:text-accent"
                href="#/feedback/bare-link"
                onClick={() => {
                  toast(t("demo.display.bareLinkToast"));
                }}
              >
                {t("demo.display.bareLinkCurrent")}
              </BareLink>
            </p>
          </div>
        </DemoCard>
      }
    />
  );
}
