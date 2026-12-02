import {
  AutoGrowTextarea,
  CompactPager,
  EmptyState,
  formatTokens,
  Icon,
  Meter,
  PostNav,
  ProgressBar,
  ProjectCard,
  SectionHeading,
  SectionLabel,
  SettingRow,
  SettingsCard,
  SortHeader,
  type SortState,
  Table,
  Tabs,
  Typography,
  UsageFooter,
} from "@hezhijie0327/zjdesign";
import { CARD_HOVER, CHIP, cn, DIVIDE_LIST, LIST_ROW, META, MONO_CHIP } from "@hezhijie0327/zjdesign/styles";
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
} from "lucide-react";
import { useState } from "react";
import { useT } from "../lib/i18n.tsx";
import { DemoCard, DemoRow } from "./shared.tsx";

export function TypographyDemo() {
  return (
    <DemoCard>
      <div className="space-y-3">
        <DemoRow>
          <div className="flex flex-col gap-2">
            <Typography font="serif" size="lg" tone="ink">
              18px serif accent — editorial voice
            </Typography>
            <Typography size="base" tone="ink">
              16px body — the reading size
            </Typography>
            <Typography size="xs" font="mono" tone="ink-3">
              12px meta floor — timestamps, labels
            </Typography>
          </div>
        </DemoRow>
      </div>
    </DemoCard>
  );
}

export function IconDemo() {
  return (
    <DemoCard>
      <div className="flex flex-wrap items-center gap-4">
        <Icon label="Camera" size={3}>
          <Camera aria-hidden="true" />
        </Icon>
        <Icon label="Camera" size={4}>
          <Camera aria-hidden="true" />
        </Icon>
        <Icon label="Camera" size={5}>
          <Camera aria-hidden="true" />
        </Icon>
        <Icon label="Printer" size={4.5}>
          <Printer aria-hidden="true" />
        </Icon>
      </div>
    </DemoCard>
  );
}

export function ChipsDemo() {
  return (
    <DemoCard>
      <div className="flex flex-wrap items-center gap-3">
        <span className={CHIP}>chip</span>
        <span className={MONO_CHIP}>mono-chip</span>
        <span className={META}>2026-12-01</span>
        <span className={cn(META, "rounded bg-surface-2 px-1.5 py-0.5")}>meta chip</span>
      </div>
    </DemoCard>
  );
}

export function CardListDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="space-y-4">
        <DemoRow label="card">
          <div className={cn(CARD_HOVER, "p-4")}>
            <p className="font-serif text-lg font-semibold text-ink">A paper card</p>
            <p className="mt-1 text-sm text-ink-2">{t("overlay.collapsed")}</p>
          </div>
        </DemoRow>
        <DemoRow label="divide list">
          <div className={cn(DIVIDE_LIST, CARD_HOVER)}>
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
  return (
    <DemoCard>
      <p className="text-sm text-ink-2">Top-load progress — triggers on navigation, then settles.</p>
      <div className="mt-4">
        <ProgressBar />
      </div>
    </DemoCard>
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
    <DemoCard className="overflow-x-auto">
      <Table
        caption="Demo devices"
        columns={[
          { key: "name", label: "Name" },
          { key: "kind", label: "Kind" },
        ]}
        rows={rows}
        rowKey={(row) => row.id}
      />
    </DemoCard>
  );
}

type SortKey = "name" | "kind";

export function SortHeaderDemo() {
  const [sort, setSort] = useState<SortState<SortKey>>({ key: "name", asc: true });
  const rows = [
    { id: "a", name: "MacBook Pro", kind: "device" },
    { id: "b", name: "Studio Display", kind: "display" },
    { id: "c", name: "Magic Keyboard", kind: "input" },
  ];
  const sortKey = sort.key;
  const sorted = [...rows].sort((a, b) => {
    if (!sortKey) {
      return 0;
    }
    const dir = sort.asc ? 1 : -1;
    return a[sortKey].localeCompare(b[sortKey]) * dir;
  });
  const cycle = (key: SortKey): void => {
    setSort((prev) => (prev.key === key ? { key, asc: !prev.asc } : { key, asc: true }));
  };
  return (
    <DemoCard className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-line/70">
            <th
              aria-sort={sortKey === "name" ? (sort.asc ? "ascending" : "descending") : "none"}
              className="px-4 py-2.5"
            >
              <SortHeader columnKey="name" label="Name" onCycle={cycle} sort={sort} />
            </th>
            <th
              aria-sort={sortKey === "kind" ? (sort.asc ? "ascending" : "descending") : "none"}
              className="px-4 py-2.5"
            >
              <SortHeader columnKey="kind" label="Kind" onCycle={cycle} sort={sort} />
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
  );
}

export function MeterDemo() {
  return (
    <DemoCard>
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <span className="w-40 font-mono text-xs text-ink-2">blog.hezhijie.dev</span>
          <Meter fillClassName="bg-accent" max={48210} trackClassName="h-1.5 flex-1" value={48210} />
        </div>
        <div className="flex items-center gap-3">
          <span className="w-40 font-mono text-xs text-ink-2">kvm.hezhijie.dev</span>
          <Meter fillClassName="bg-accent" max={48210} trackClassName="h-1.5 flex-1" value={31405} />
        </div>
        <div className="flex items-center gap-3">
          <span className="w-40 font-mono text-xs text-ink-2">search.hezhijie.dev</span>
          <Meter fillClassName="bg-accent-2" max={48210} trackClassName="h-1.5 flex-1" value={22867} />
        </div>
      </div>
    </DemoCard>
  );
}

export function SectionHeadingDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="space-y-6">
        <DemoRow label="level 1 (page title)">
          <SectionHeading en="Selected work" level={1} title={t("demo.display.sectionHeadingTitle")} />
        </DemoRow>
        <DemoRow label="level 2 (rule variant)">
          <SectionHeading eyebrow="01" title={t("demo.display.sectionHeadingSection")} />
        </DemoRow>
        <DemoRow label="empty state">
          <EmptyState
            icon={<Inbox aria-hidden="true" className="size-5" />}
            line={t("demo.display.emptyLine")}
            title={t("demo.display.emptyTitle")}
          >
            {t("demo.display.emptyBody")}
          </EmptyState>
        </DemoRow>
      </div>
    </DemoCard>
  );
}

export function ProjectCardDemo() {
  return (
    <DemoCard>
      <div className="grid gap-[var(--card-gap)] sm:grid-cols-2">
        <ProjectCard
          date="2026-06"
          description="The family blog — warm paper, ink text, deck posts and a resume dossier."
          domain="blog.hezhijie.dev"
          index={0}
          link="#"
          title="ZJBlog"
        />
        <ProjectCard
          compact
          date="2026-09"
          description="Self-hosted search: SearXNG metasearch with an AI answer thread."
          domain="search.hezhijie.dev"
          index={1}
          link="#"
          title="ZJSearch"
        />
      </div>
    </DemoCard>
  );
}

export function TabsDemo() {
  const [tab, setTab] = useState<"results" | "images" | "knowledge">("results");
  return (
    <DemoCard>
      <Tabs
        onSelect={(id) => {
          setTab(id);
        }}
        selected={tab}
        tabs={[
          { id: "results", label: "Results" },
          { id: "images", label: "Images" },
          { id: "knowledge", icon: BookOpen, label: "Knowledge" },
        ]}
      />
      <p className="mt-4 text-sm text-ink-2">selected: {tab}</p>
    </DemoCard>
  );
}

export function SettingsDemo() {
  const { t } = useT();
  const [page, setPage] = useState(2);
  return (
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
              <span className={CHIP}>on</span>
            </SettingRow>
            <SectionLabel actions={<span className={META}>3 / 12</span>} label={t("demo.display.sectionLabel")} />
          </SettingsCard>
        </DemoRow>
        <DemoRow label="CompactPager">
          <div className="flex justify-center">
            <CompactPager labels={{ next: "Next", prev: "Previous" }} onPage={setPage} page={page} pages={6} />
          </div>
        </DemoRow>
      </div>
    </DemoCard>
  );
}

export function AutoGrowDemo() {
  const [text, setText] = useState("Type — the box grows with the content, up to maxHeight.");
  return (
    <DemoCard>
      <AutoGrowTextarea
        aria-label="Auto-grow demo"
        className="w-full resize-none rounded-xl border border-line bg-surface-2/40 p-3 text-sm text-ink outline-none focus:border-accent"
        onChange={(event) => {
          setText(event.target.value);
        }}
        placeholder="Write something…"
        value={text}
      />
    </DemoCard>
  );
}

export function PostNavDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <PostNav
        hrefBase="#/display/"
        labels={{
          nav: t("demo.display.postNav"),
          prev: t("demo.display.postNavPrev"),
          next: t("demo.display.postNavNext"),
        }}
        next={{ slug: "postnav-demo-next", title: t("demo.display.postNavNextTitle") }}
        prev={{ slug: "postnav-demo-prev", title: t("demo.display.postNavPrevTitle") }}
      />
    </DemoCard>
  );
}

export function UsageFooterDemo() {
  const { t } = useT();
  return (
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
  );
}
