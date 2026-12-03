import {
  AutoGrowTextarea,
  BareLink,
  Button,
  CapList,
  CompactPager,
  DetailHeader,
  EmptyState,
  FloatPanel,
  formatTokens,
  GripDots,
  Icon,
  InlineEdit,
  Meter,
  PostNav,
  ProgressBar,
  ProjectCard,
  SectionHeading,
  SectionLabel,
  SettingRow,
  SettingsCard,
  Skeleton,
  SortHeader,
  TabButton,
  type TabItem,
  Table,
  Tabs,
  Typewriter,
  Typography,
  toast,
  UsageFooter,
  useSortState,
} from "@hezhijie0327/zjdesign";
import { type FloatPanelState, useDragPosition } from "@hezhijie0327/zjdesign/hooks";
import { ExportActions } from "@hezhijie0327/zjdesign/print";
import { CARD_HOVER, CHIP, CODE_CHIP, cn, DIVIDE_LIST, LIST_ROW, META, MONO_CHIP } from "@hezhijie0327/zjdesign/styles";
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
  Pencil,
  Printer,
  Settings,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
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

type SortDemoKey = "name" | "kind";

export function SortHeaderDemo() {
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
    <DemoCard className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-line/70">
            <th
              aria-sort={sort.key === "name" ? (sort.asc ? "ascending" : "descending") : "none"}
              className="px-4 py-2.5"
            >
              <SortHeader columnKey="name" label="Name" onCycle={cycleSort} sort={sort} />
            </th>
            <th
              aria-sort={sort.key === "kind" ? (sort.asc ? "ascending" : "descending") : "none"}
              className="px-4 py-2.5"
            >
              <SortHeader columnKey="kind" label="Kind" onCycle={cycleSort} sort={sort} />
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
        <DemoRow label="empty state — the import progress row">
          <EmptyState
            icon={<Inbox aria-hidden="true" className="size-5" />}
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
        <DemoRow label="typewriter (reduced motion users get the line at once)">
          <Typewriter className="font-serif text-2xl font-black tracking-tight text-ink" text="Hello, world." />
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
  const tabs: TabItem<"results" | "images" | "knowledge">[] = [
    { id: "results", label: "Results" },
    { id: "images", label: "Images" },
    { id: "knowledge", icon: BookOpen, label: "Knowledge" },
  ];
  return (
    <DemoCard>
      <div className="space-y-4">
        <DemoRow label="underline (the results-tab language)">
          <Tabs ariaLabel="Demo tabs" onSelect={setTab} selected={tab} tabs={tabs} />
        </DemoRow>
        <DemoRow label="pill (the registry-strip language)">
          <Tabs ariaLabel="Demo pill tabs" onSelect={setTab} selected={tab} tabs={tabs} variant="pill" />
        </DemoRow>
        <DemoRow label="TabButton — the atom hosts compose directly">
          <div className="flex items-center gap-1 border-line/70 border-b">
            <TabButton label="Results" onClick={() => setTab("results")} selected={tab === "results"} />
            <TabButton
              icon={BookOpen}
              label="Knowledge"
              onClick={() => setTab("knowledge")}
              selected={tab === "knowledge"}
            />
            <TabButton label="Images" onClick={() => setTab("images")} selected={tab === "images"} />
          </div>
        </DemoRow>
        <p className="text-sm text-ink-2">selected: {tab}</p>
      </div>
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

const CAP_ENGINES = ["Google", "Bing", "Brave", "DuckDuckGo", "Mojeek", "Marginalia"];

export function CapListDemo() {
  const [expanded, setExpanded] = useState(false);
  return (
    <DemoCard>
      <div className="space-y-4">
        <DemoRow label="CapList — the caller owns the state (a citation click can force it open)">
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
          />
        </DemoRow>
        <DemoRow label="uncontrolled + newest-first (the tail keeps the original indices)">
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
          />
        </DemoRow>
      </div>
    </DemoCard>
  );
}

export function DetailHeaderDemo() {
  return (
    <DemoCard>
      <DetailHeader
        actions={<ExportActions brand="ZJDesign" markdownUrl="/llms.txt" title="Detail header demo" />}
        description="The shared title edge: serif display title, lede, meta row and tag row — every detail page in the family starts from this block."
        meta={
          <>
            <span>2026-06</span>
            <span>8 min read</span>
          </>
        }
        tags={
          <div className="mt-5 flex flex-wrap gap-2">
            <span className={CHIP}>paper</span>
            <span className={CHIP}>motion</span>
          </div>
        }
        title="Anatomy of a detail page"
      />
      <div data-print-source>
        <p className="text-sm text-ink-2">
          The body starts under the header's rule — the action pair rides the print-hide flex and drops out of the
          printed clone.
        </p>
      </div>
    </DemoCard>
  );
}

export function InlineEditDemo() {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState("Field notes on paper physics");
  return (
    <DemoCard>
      <div className="space-y-3">
        {editing ? (
          <InlineEdit
            label="Note title"
            onCancel={() => {
              setEditing(false);
            }}
            onSave={(next) => {
              setTitle(next);
              setEditing(false);
            }}
            value={title}
          />
        ) : (
          <button
            className="flex w-full items-center gap-2 rounded-lg px-1 py-1 text-left transition-colors hover:bg-surface-2/60"
            onClick={() => {
              setEditing(true);
            }}
            type="button"
          >
            <span className="font-serif text-xl font-semibold text-ink">{title}</span>
            <Pencil aria-hidden="true" className="size-3.5 text-ink-3" />
          </button>
        )}
        <p className="text-xs text-ink-3">
          Click the title — Enter saves, Escape cancels, and neither key leaks to the host surface.
        </p>
      </div>
    </DemoCard>
  );
}

export function GripDotsDemo() {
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
    <DemoCard>
      <div className="relative h-44 overflow-hidden rounded-xl border border-line bg-surface-2/30" ref={cardRef}>
        <div
          className="absolute flex touch-none items-center gap-2 rounded-full border border-line bg-surface px-3 py-2 text-ink-3 shadow-card select-none"
          onPointerDown={startDrag}
          ref={pillRef}
          style={{ left: pos.x, top: pos.y }}
        >
          <GripDots />
          <span className="text-xs text-ink-2">drag me by the grip</span>
        </div>
      </div>
      <p className="mt-3 text-xs text-ink-3">
        The six-dot grip rides every floating-window handle — useDragPosition snapshots the pill at pointerdown and the
        caller clamps each move.
      </p>
    </DemoCard>
  );
}

export function SkeletonDemo() {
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
              <p className="font-serif text-lg font-semibold text-ink">The shell resolves</p>
              <p className="text-sm text-ink-2">
                Geometry is the caller's — each shimmer bar takes its slot shape via className.
              </p>
              <div className="flex items-center gap-2">
                <span className="grid size-8 place-items-center rounded-full bg-accent-soft font-mono text-xs text-accent">
                  ZJ
                </span>
                <span className="text-sm text-ink-2">zjdesign · just now</span>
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
            Replay the stream
          </Button>
        </DemoRow>
      </div>
    </DemoCard>
  );
}

export function FloatPanelDemo() {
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
    <DemoCard>
      <Button
        onClick={() => {
          setPanel({ w: 280, x: 200, y: 140 });
        }}
        variant="outline"
      >
        Open floating panel
      </Button>
      <FloatPanel
        ariaLabel="Demo floating panel"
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
            <span className="text-xs font-medium text-ink-2">Floating panel</span>
            <button
              aria-label="Close panel"
              className="ms-auto grid size-6 place-items-center rounded-full text-ink-3 transition-colors hover:bg-surface-2 hover:text-ink"
              onClick={() => {
                setPanel(null);
              }}
              type="button"
            >
              <X aria-hidden="true" className="size-3.5" />
            </button>
          </div>
          <div className="px-3 py-3 text-sm text-ink-2">
            Portalled to body so no ancestor can clip it. Drag the header to move; the X or Escape closes.
          </div>
        </div>
      </FloatPanel>
    </DemoCard>
  );
}

export function BareLinkDemo() {
  return (
    <DemoCard>
      <div className="space-y-3 text-sm text-ink-2">
        <p>
          <BareLink
            className="text-accent underline decoration-line underline-offset-2 transition-colors hover:decoration-accent"
            href="#/display/"
          >
            a plain-anchor link
          </BareLink>{" "}
          — the fallback for hosts without an SPA router; family components accept any{" "}
          <code className={CODE_CHIP}>LinkComponent</code> of the same shape.
        </p>
        <p>
          <BareLink
            ariaCurrent="page"
            className="transition-colors hover:text-accent"
            href="#/display/"
            onClick={() => {
              toast("BareLink onClick ran before navigation");
            }}
          >
            current-page marker (aria-current)
          </BareLink>
        </p>
      </div>
    </DemoCard>
  );
}
