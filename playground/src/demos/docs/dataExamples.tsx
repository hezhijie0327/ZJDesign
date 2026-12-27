// JSX scenario examples for data.tsx component routes — imported ONLY by the
// lazy data demo chunk. Self-contained consumer modules (package imports only,
// no playground useT/DemoCard helpers, no Playground-only data hooks).

import {
  Accordion,
  AnimatedNumber,
  Avatar,
  Badge,
  Button,
  Citation,
  CodeDiff,
  ComparisonTable,
  Descriptions,
  DiffStat,
  DownloadButton,
  ElapsedTime,
  EmojiPicker,
  EmptyState,
  Favicon,
  FollowUp,
  GroupAvatar,
  HtmlPreview,
  List,
  MathFormula,
  Meta,
  ProTable,
  SortableList,
  Statistic,
  Tag,
} from "@hezhijie0327/zjdesign";
import { CodeCard } from "@hezhijie0327/zjdesign/markdown";
import { Hash, RotateCcw, Star } from "lucide-react";
import { useState } from "react";
import type { DemoDocExample } from "../../workbench/demoDocTypes.ts";

// ---------------------------------------------------------------- Accordion

function AccordionFaqSpecimen() {
  return (
    <Accordion
      defaultValue="billing"
      items={[
        {
          content: "Invoices are issued monthly with itemized search and storage usage.",
          extra: <Badge variant="soft">Auto</Badge>,
          id: "billing",
          title: "How is billing calculated?",
        },
        {
          content: "Delete all workspace data from Settings within 30 days.",
          id: "data",
          title: "Where does my data live?",
        },
        { content: "Unavailable while maintenance mode is active.", disabled: true, id: "api", title: "API tokens" },
      ]}
    />
  );
}

const ACCORDION_FAQ_CODE = `import { Accordion, Badge } from "@hezhijie0327/zjdesign";

export function AccordionFaqItems() {
  return (
    <Accordion
      defaultValue="billing"
      items={[
        {
          content: "Invoices are issued monthly with itemized search and storage usage.",
          extra: <Badge variant="soft">Auto</Badge>,
          id: "billing",
          title: "How is billing calculated?",
        },
        { content: "Delete all workspace data from Settings within 30 days.", id: "data", title: "Where does my data live?" },
        { content: "Unavailable while maintenance mode is active.", disabled: true, id: "api", title: "API tokens" },
      ]}
    />
  );
}
`;

function AccordionMultiSpecimen() {
  const [openIds, setOpenIds] = useState<string[]>(["intro"]);
  return (
    <div className="space-y-2">
      <Accordion
        multiple
        onValueChange={(next) => setOpenIds(typeof next === "string" ? (next ? [next] : []) : [...next])}
        value={openIds}
        items={[
          { content: "Overview of the indexing pipeline and queue model.", id: "intro", title: "Introduction" },
          { content: "Rate limits apply per API key with burst buckets.", id: "api", title: "API quotas" },
          { content: "Maximum document size is 25 MB per upload.", id: "limits", title: "Upload limits" },
        ]}
      />
      <p className="font-mono text-xs text-ink-3">Open ids: [{openIds.join(", ")}]</p>
    </div>
  );
}

const ACCORDION_MULTI_CODE = `import { Accordion } from "@hezhijie0327/zjdesign";
import { useState } from "react";

export function AccordionControlledMulti() {
  const [openIds, setOpenIds] = useState<string[]>(["intro"]);
  return (
    <div className="space-y-2">
      <Accordion
        multiple
        onValueChange={(next) => setOpenIds(typeof next === "string" ? (next ? [next] : []) : [...next])}
        value={openIds}
        items={[
          { content: "Overview of the indexing pipeline and queue model.", id: "intro", title: "Introduction" },
          { content: "Rate limits apply per API key with burst buckets.", id: "api", title: "API quotas" },
          { content: "Maximum document size is 25 MB per upload.", id: "limits", title: "Upload limits" },
        ]}
      />
      <p className="font-mono text-xs text-ink-3">Open ids: [{openIds.join(", ")}]</p>
    </div>
  );
}
`;

export const accordionDocExamples: readonly DemoDocExample[] = [
  {
    id: "faq-items",
    filename: "AccordionFaqItems.tsx",
    titleKey: "demo.docsA.accExFaqItemsTitle",
    rationaleKey: "demo.docsA.accExFaqItemsWhy",
    code: ACCORDION_FAQ_CODE,
    specimen: <AccordionFaqSpecimen />,
  },
  {
    id: "controlled-multi",
    filename: "AccordionControlledMulti.tsx",
    titleKey: "demo.docsA.accExControlledMultiTitle",
    rationaleKey: "demo.docsA.accExControlledMultiWhy",
    code: ACCORDION_MULTI_CODE,
    specimen: <AccordionMultiSpecimen />,
  },
];

// -------------------------------------------------------------- Statistic

function StatisticFacesSpecimen() {
  return (
    <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
      <Statistic
        delta={<span className="text-ok">+3.2%</span>}
        label="Token throughput"
        tone="accent"
        unit="tokens/s"
        value="4.2k"
      />
      <Statistic delta={<span className="text-danger">-1.4%</span>} label="Median latency" unit="ms" value="213" />
      <Statistic label="Active models" unit="models" value="18" />
    </div>
  );
}

const STATISTIC_FACES_CODE = `import { Statistic } from "@hezhijie0327/zjdesign";

export function StatisticMetricFaces() {
  return (
    <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
      <Statistic
        delta={<span className="text-ok">+3.2%</span>}
        label="Token throughput"
        tone="accent"
        unit="tokens/s"
        value="4.2k"
      />
      <Statistic delta={<span className="text-danger">-1.4%</span>} label="Median latency" unit="ms" value="213" />
      <Statistic label="Active models" unit="models" value="18" />
    </div>
  );
}
`;

function StatisticAnimatedSpecimen() {
  const [rate, setRate] = useState(82.4);
  return (
    <div className="flex flex-wrap items-center gap-6">
      <Statistic label="Cache hit rate" tone="accent" value={<AnimatedNumber decimals={1} suffix="%" value={rate} />} />
      <Button onClick={() => setRate((r) => (r > 92 ? 82.4 : 94.8))} size="sm" variant="outline">
        Next sample
      </Button>
    </div>
  );
}

const STATISTIC_ANIMATED_CODE = `import { AnimatedNumber, Button, Statistic } from "@hezhijie0327/zjdesign";
import { useState } from "react";

export function StatisticAnimatedValue() {
  const [rate, setRate] = useState(82.4);
  return (
    <div className="flex flex-wrap items-center gap-6">
      <Statistic
        label="Cache hit rate"
        tone="accent"
        value={<AnimatedNumber decimals={1} suffix="%" value={rate} />}
      />
      <Button onClick={() => setRate((r) => (r > 92 ? 82.4 : 94.8))} size="sm" variant="outline">
        Next sample
      </Button>
    </div>
  );
}
`;

export const statisticDocExamples: readonly DemoDocExample[] = [
  {
    id: "metric-faces",
    filename: "StatisticMetricFaces.tsx",
    titleKey: "demo.docsA.statExMetricFacesTitle",
    rationaleKey: "demo.docsA.statExMetricFacesWhy",
    code: STATISTIC_FACES_CODE,
    specimen: <StatisticFacesSpecimen />,
  },
  {
    id: "animated-value",
    filename: "StatisticAnimatedValue.tsx",
    titleKey: "demo.docsA.statExAnimatedValueTitle",
    rationaleKey: "demo.docsA.statExAnimatedValueWhy",
    code: STATISTIC_ANIMATED_CODE,
    specimen: <StatisticAnimatedSpecimen />,
  },
];

// -------------------------------------------------------------------- List

const LIST_ROWS_SPEC = [
  {
    id: "research",
    title: "Deep research run finished",
    description: "18 sources verified · 42s",
    leading: <Avatar name="Research agent" size="sm" />,
    trailing: <Badge variant="soft">Ready</Badge>,
  },
  {
    id: "sync",
    title: "Index synchronization",
    description: "Incremental crawl of 312 pages",
    leading: <Avatar name="Sync agent" size="sm" />,
    trailing: <span className="font-mono text-xs text-ink-3">2m ago</span>,
  },
  {
    id: "paused",
    title: "Legacy connector",
    description: "Paused by workspace policy",
    disabled: true,
    leading: <Avatar name="Legacy agent" size="sm" />,
  },
];

function ListInteractiveSpecimen() {
  const [selected, setSelected] = useState("none");
  const items = LIST_ROWS_SPEC.map((row) => ({
    ...row,
    onClick: () => setSelected(row.id),
  }));
  return (
    <div className="space-y-2">
      <List items={items} />
      <p className="font-mono text-xs text-ink-3">Selected row: {selected}</p>
    </div>
  );
}

const LIST_INTERACTIVE_CODE = `import { Avatar, Badge, List } from "@hezhijie0327/zjdesign";
import { useState } from "react";

export function ListInteractiveRows() {
  const [selected, setSelected] = useState("none");
  const rows = [
    {
      id: "research",
      title: "Deep research run finished",
      description: "18 sources verified · 42s",
      leading: <Avatar name="Research agent" size="sm" />,
      trailing: <Badge variant="soft">Ready</Badge>,
    },
    {
      id: "sync",
      title: "Index synchronization",
      description: "Incremental crawl of 312 pages",
      leading: <Avatar name="Sync agent" size="sm" />,
      trailing: <span className="font-mono text-xs text-ink-3">2m ago</span>,
    },
    {
      id: "paused",
      title: "Legacy connector",
      description: "Paused by workspace policy",
      disabled: true,
      leading: <Avatar name="Legacy agent" size="sm" />,
    },
  ];
  const items = rows.map((row) => ({
    ...row,
    onClick: () => setSelected(row.id),
  }));
  return (
    <div className="space-y-2">
      <List items={items} />
      <p className="font-mono text-xs text-ink-3">Selected row: {selected}</p>
    </div>
  );
}
`;

function ListCardlessSpecimen() {
  return (
    <div className="rounded-card border border-line bg-surface p-2">
      <p className="px-3 pb-1 font-mono text-xs text-ink-3">Embedded queue</p>
      <List
        card={false}
        items={[
          {
            description: "Queued 4s ago",
            id: "q1",
            title: "embed-batch-104",
            trailing: <Badge variant="soft">P2</Badge>,
          },
          {
            description: "Queued 9s ago",
            id: "q2",
            title: "embed-batch-105",
            trailing: <Badge variant="soft">P3</Badge>,
          },
        ]}
      />
    </div>
  );
}

const LIST_CARDLESS_CODE = `import { Badge, List } from "@hezhijie0327/zjdesign";

export function ListCardlessPanel() {
  return (
    <div className="rounded-card border border-line bg-surface p-2">
      <p className="px-3 pb-1 font-mono text-xs text-ink-3">Embedded queue</p>
      <List
        card={false}
        items={[
          { description: "Queued 4s ago", id: "q1", title: "embed-batch-104", trailing: <Badge variant="soft">P2</Badge> },
          { description: "Queued 9s ago", id: "q2", title: "embed-batch-105", trailing: <Badge variant="soft">P3</Badge> },
        ]}
      />
    </div>
  );
}
`;

export const listDocExamples: readonly DemoDocExample[] = [
  {
    id: "interactive-rows",
    filename: "ListInteractiveRows.tsx",
    titleKey: "demo.docsA.listExInteractiveRowsTitle",
    rationaleKey: "demo.docsA.listExInteractiveRowsWhy",
    code: LIST_INTERACTIVE_CODE,
    specimen: <ListInteractiveSpecimen />,
  },
  {
    id: "cardless-panel",
    filename: "ListCardlessPanel.tsx",
    titleKey: "demo.docsA.listExCardlessPanelTitle",
    rationaleKey: "demo.docsA.listExCardlessPanelWhy",
    code: LIST_CARDLESS_CODE,
    specimen: <ListCardlessSpecimen />,
  },
];

// -------------------------------------------------------------------- Meta

function MetaFactsSpecimen() {
  return (
    <Meta
      items={[
        { label: "Published", value: "2026-12-05" },
        { label: "Read", value: "6 min" },
        { label: "Locale", value: "zh-CN" },
        { value: "#paper" },
      ]}
    />
  );
}

const META_FACTS_CODE = `import { Meta } from "@hezhijie0327/zjdesign";

export function MetaArticleFacts() {
  return (
    <Meta
      items={[
        { label: "Published", value: "2026-12-05" },
        { label: "Read", value: "6 min" },
        { label: "Locale", value: "zh-CN" },
        { value: "#paper" },
      ]}
    />
  );
}
`;

export const metaDocExamples: readonly DemoDocExample[] = [
  {
    id: "article-facts",
    filename: "MetaArticleFacts.tsx",
    titleKey: "demo.docsA.metaExArticleFactsTitle",
    rationaleKey: "demo.docsA.metaExArticleFactsWhy",
    code: META_FACTS_CODE,
    specimen: <MetaFactsSpecimen />,
  },
];

// ------------------------------------------------------------ Descriptions

function DescriptionsLedgerSpecimen() {
  return (
    <Descriptions
      bordered
      columns={2}
      items={[
        { label: "Version", value: "0.12.0" },
        { label: "License", value: "Apache-2.0 with Commons Clause family-wide licensing terms" },
        { label: "Runtime", value: "React 19" },
        { label: "Renderer", value: "Tailwind CSS v4" },
      ]}
    />
  );
}

const DESCRIPTIONS_LEDGER_CODE = `import { Descriptions } from "@hezhijie0327/zjdesign";

export function DescriptionsBorderedLedger() {
  return (
    <Descriptions
      bordered
      columns={2}
      items={[
        { label: "Version", value: "0.12.0" },
        { label: "License", value: "Apache-2.0 with Commons Clause family-wide licensing terms" },
        { label: "Runtime", value: "React 19" },
        { label: "Renderer", value: "Tailwind CSS v4" },
      ]}
    />
  );
}
`;

function DescriptionsPlainSpecimen() {
  return (
    <div className="max-w-2xl">
      <Descriptions
        bordered={false}
        columns={3}
        items={[
          { label: "Region", value: "cn-east" },
          { label: "Replicas", value: "3" },
          { label: "Cache", value: "Warm" },
          { label: "Timeout", value: "30s" },
          { label: "Retries", value: "2" },
          { label: "Backoff", value: "Linear" },
        ]}
      />
    </div>
  );
}

const DESCRIPTIONS_PLAIN_CODE = `import { Descriptions } from "@hezhijie0327/zjdesign";

export function DescriptionsPlainThreeCol() {
  return (
    <div className="max-w-2xl">
      <Descriptions
        bordered={false}
        columns={3}
        items={[
          { label: "Region", value: "cn-east" },
          { label: "Replicas", value: "3" },
          { label: "Cache", value: "Warm" },
          { label: "Timeout", value: "30s" },
          { label: "Retries", value: "2" },
          { label: "Backoff", value: "Linear" },
        ]}
      />
    </div>
  );
}
`;

export const descriptionsDocExamples: readonly DemoDocExample[] = [
  {
    id: "bordered-ledger",
    filename: "DescriptionsBorderedLedger.tsx",
    titleKey: "demo.docsA.descExBorderedLedgerTitle",
    rationaleKey: "demo.docsA.descExBorderedLedgerWhy",
    code: DESCRIPTIONS_LEDGER_CODE,
    specimen: <DescriptionsLedgerSpecimen />,
  },
  {
    id: "plain-three-col",
    filename: "DescriptionsPlainThreeCol.tsx",
    titleKey: "demo.docsA.descExPlainThreeColTitle",
    rationaleKey: "demo.docsA.descExPlainThreeColWhy",
    code: DESCRIPTIONS_PLAIN_CODE,
    specimen: <DescriptionsPlainSpecimen />,
  },
];

// -------------------------------------------------------- ComparisonTable

function ComparisonTiersSpecimen() {
  return (
    <ComparisonTable
      caption="Plan feature comparison"
      columns={["Starter", "Team", "Enterprise"]}
      highlightColumn={1}
      rows={[
        { feature: "Daily search runs", values: [50, 1000, true] },
        { feature: "Deep research", values: [false, true, true] },
        { feature: "Custom API quota", values: [null, "10k/day", "Custom"] },
      ]}
    />
  );
}

const COMPARISON_TIERS_CODE = `import { ComparisonTable } from "@hezhijie0327/zjdesign";

export function ComparisonTableTierMatrix() {
  return (
    <ComparisonTable
      caption="Plan feature comparison"
      columns={["Starter", "Team", "Enterprise"]}
      highlightColumn={1}
      rows={[
        { feature: "Daily search runs", values: [50, 1000, true] },
        { feature: "Deep research", values: [false, true, true] },
        { feature: "Custom API quota", values: [null, "10k/day", "Custom"] },
      ]}
    />
  );
}
`;

function ComparisonRowsSpecimen() {
  return (
    <ComparisonTable
      columns={["Basic", "Pro"]}
      rows={[
        { feature: "Recommended for production", highlight: true, values: [false, true] },
        { feature: "Included seats", values: [3, 25] },
        { feature: "Audit log retention", values: [null, "365 days"] },
      ]}
    />
  );
}

const COMPARISON_ROWS_CODE = `import { ComparisonTable } from "@hezhijie0327/zjdesign";

export function ComparisonTableRowHighlights() {
  return (
    <ComparisonTable
      columns={["Basic", "Pro"]}
      rows={[
        { feature: "Recommended for production", highlight: true, values: [false, true] },
        { feature: "Included seats", values: [3, 25] },
        { feature: "Audit log retention", values: [null, "365 days"] },
      ]}
    />
  );
}
`;

export const comparisonTableDocExamples: readonly DemoDocExample[] = [
  {
    id: "tier-matrix",
    filename: "ComparisonTableTierMatrix.tsx",
    titleKey: "demo.docsA.ctExTierMatrixTitle",
    rationaleKey: "demo.docsA.ctExTierMatrixWhy",
    code: COMPARISON_TIERS_CODE,
    specimen: <ComparisonTiersSpecimen />,
  },
  {
    id: "row-highlights",
    filename: "ComparisonTableRowHighlights.tsx",
    titleKey: "demo.docsA.ctExRowHighlightsTitle",
    rationaleKey: "demo.docsA.ctExRowHighlightsWhy",
    code: COMPARISON_ROWS_CODE,
    specimen: <ComparisonRowsSpecimen />,
  },
];

// -------------------------------------------------------------- ProTable

const ENGINE_ROWS = [
  { id: "bing", engine: "bing", latency: 302, calls: 890 },
  { id: "bocha", engine: "bocha", latency: 412, calls: 128 },
  { id: "brave", engine: "brave", latency: 355, calls: 431 },
  { id: "tavily", engine: "tavily", latency: 488, calls: 77 },
  { id: "wiki", engine: "wikipedia", latency: 190, calls: 1024 },
];

function ProTableSortSpecimen() {
  return (
    <ProTable
      caption="Engine latency metrics"
      columns={[
        { key: "engine", render: (r) => r.engine, sortable: true, sortValue: (r) => r.engine, title: "Engine" },
        {
          align: "end",
          key: "calls",
          render: (r) => r.calls,
          sortable: true,
          sortValue: (r) => r.calls,
          title: "Calls",
        },
        {
          align: "end",
          key: "latency",
          render: (r) => `${r.latency} ms`,
          sortable: true,
          sortValue: (r) => r.latency,
          title: "Latency",
        },
      ]}
      pageSize={3}
      rowKey={(r) => r.id}
      rows={ENGINE_ROWS}
    />
  );
}

const PROTABLE_SORT_CODE = `import { ProTable } from "@hezhijie0327/zjdesign";

export function ProTableSortableEngines() {
  const rows = [
    { id: "bing", engine: "bing", latency: 302, calls: 890 },
    { id: "bocha", engine: "bocha", latency: 412, calls: 128 },
    { id: "brave", engine: "brave", latency: 355, calls: 431 },
    { id: "tavily", engine: "tavily", latency: 488, calls: 77 },
    { id: "wiki", engine: "wikipedia", latency: 190, calls: 1024 },
  ];
  return (
    <ProTable
      caption="Engine latency metrics"
      columns={[
        { key: "engine", render: (r) => r.engine, sortable: true, sortValue: (r) => r.engine, title: "Engine" },
        { align: "end", key: "calls", render: (r) => r.calls, sortable: true, sortValue: (r) => r.calls, title: "Calls" },
        {
          align: "end",
          key: "latency",
          render: (r) => \`\${r.latency} ms\`,
          sortable: true,
          sortValue: (r) => r.latency,
          title: "Latency",
        },
      ]}
      pageSize={3}
      rowKey={(r) => r.id}
      rows={rows}
    />
  );
}
`;

function ProTableClickSpecimen() {
  const [picked, setPicked] = useState("none");
  return (
    <div className="space-y-2">
      <ProTable
        caption="Clickable engine rows"
        columns={[
          { key: "engine", render: (r) => r.engine, title: "Engine" },
          { align: "end", key: "calls", render: (r) => r.calls, title: "Calls" },
        ]}
        onRowClick={(r) => setPicked(r.engine)}
        rowKey={(r) => r.id}
        rows={ENGINE_ROWS}
      />
      <p className="font-mono text-xs text-ink-3">Picked: {picked}</p>
    </div>
  );
}

const PROTABLE_CLICK_CODE = `import { ProTable } from "@hezhijie0327/zjdesign";
import { useState } from "react";

export function ProTableClickableRows() {
  const [picked, setPicked] = useState("none");
  const rows = [
    { id: "bing", engine: "bing", latency: 302, calls: 890 },
    { id: "bocha", engine: "bocha", latency: 412, calls: 128 },
    { id: "brave", engine: "brave", latency: 355, calls: 431 },
    { id: "tavily", engine: "tavily", latency: 488, calls: 77 },
    { id: "wiki", engine: "wikipedia", latency: 190, calls: 1024 },
  ];
  return (
    <div className="space-y-2">
      <ProTable
        caption="Clickable engine rows"
        columns={[
          { key: "engine", render: (r) => r.engine, title: "Engine" },
          { align: "end", key: "calls", render: (r) => r.calls, title: "Calls" },
        ]}
        onRowClick={(r) => setPicked(r.engine)}
        rowKey={(r) => r.id}
        rows={rows}
      />
      <p className="font-mono text-xs text-ink-3">Picked: {picked}</p>
    </div>
  );
}
`;

export const proTableDocExamples: readonly DemoDocExample[] = [
  {
    id: "sortable-engines",
    filename: "ProTableSortableEngines.tsx",
    titleKey: "demo.docsA.ptExSortableEnginesTitle",
    rationaleKey: "demo.docsA.ptExSortableEnginesWhy",
    code: PROTABLE_SORT_CODE,
    specimen: <ProTableSortSpecimen />,
  },
  {
    id: "clickable-rows",
    filename: "ProTableClickableRows.tsx",
    titleKey: "demo.docsA.ptExClickableRowsTitle",
    rationaleKey: "demo.docsA.ptExClickableRowsWhy",
    code: PROTABLE_CLICK_CODE,
    specimen: <ProTableClickSpecimen />,
  },
];

// ------------------------------------------------------------------ Tag

function TagFilterSpecimen() {
  const [tags, setTags] = useState(["react", "paper", "ink"]);
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        {tags.map((tag) => (
          <Tag accent={tag === "paper"} key={tag} onClose={() => setTags((prev) => prev.filter((x) => x !== tag))}>
            {tag}
          </Tag>
        ))}
      </div>
      <p className="font-mono text-xs text-ink-3">{tags.length} active filters</p>
    </div>
  );
}

const TAG_FILTER_CODE = `import { Tag } from "@hezhijie0327/zjdesign";
import { useState } from "react";

export function TagFilterRemoval() {
  const [tags, setTags] = useState(["react", "paper", "ink"]);
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        {tags.map((tag) => (
          <Tag accent={tag === "paper"} key={tag} onClose={() => setTags((prev) => prev.filter((x) => x !== tag))}>
            {tag}
          </Tag>
        ))}
      </div>
      <p className="font-mono text-xs text-ink-3">{tags.length} active filters</p>
    </div>
  );
}
`;

function TagMonoSpecimen() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Tag mono size="xs">
        tsx
      </Tag>
      <Tag accent mono size="xs">
        #paper
      </Tag>
      <Tag icon={<Hash aria-hidden="true" className="size-3 text-ink-3" />}>static</Tag>
    </div>
  );
}

const TAG_MONO_CODE = `import { Tag } from "@hezhijie0327/zjdesign";
import { Hash } from "lucide-react";

export function TagMonoSizes() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Tag mono size="xs">
        tsx
      </Tag>
      <Tag accent mono size="xs">
        #paper
      </Tag>
      <Tag icon={<Hash aria-hidden="true" className="size-3 text-ink-3" />}>static</Tag>
    </div>
  );
}
`;

export const tagDocExamples: readonly DemoDocExample[] = [
  {
    id: "filter-removal",
    filename: "TagFilterRemoval.tsx",
    titleKey: "demo.docsA.tagExFilterRemovalTitle",
    rationaleKey: "demo.docsA.tagExFilterRemovalWhy",
    code: TAG_FILTER_CODE,
    specimen: <TagFilterSpecimen />,
  },
  {
    id: "mono-sizes",
    filename: "TagMonoSizes.tsx",
    titleKey: "demo.docsA.tagExMonoSizesTitle",
    rationaleKey: "demo.docsA.tagExMonoSizesWhy",
    code: TAG_MONO_CODE,
    specimen: <TagMonoSpecimen />,
  },
];

// ----------------------------------------------------------- GroupAvatar

function GroupAvatarOverflowSpecimen() {
  return (
    <GroupAvatar
      items={[
        { fallback: "A", alt: "Ada" },
        { fallback: "G", alt: "Grace" },
        { fallback: "L", alt: "Alan" },
        { fallback: "E", alt: "Edsger" },
        { fallback: "B", alt: "Barbara" },
        { fallback: "D", alt: "Donald" },
      ]}
      max={4}
      size={36}
    />
  );
}

const GA_OVERFLOW_CODE = `import { GroupAvatar } from "@hezhijie0327/zjdesign";

export function GroupAvatarOverflowStack() {
  return (
    <GroupAvatar
      items={[
        { fallback: "A", alt: "Ada" },
        { fallback: "G", alt: "Grace" },
        { fallback: "L", alt: "Alan" },
        { fallback: "E", alt: "Edsger" },
        { fallback: "B", alt: "Barbara" },
        { fallback: "D", alt: "Donald" },
      ]}
      max={4}
      size={36}
    />
  );
}
`;

function GroupAvatarCompactSpecimen() {
  return <GroupAvatar items={[{ fallback: "Z" }, { fallback: "J" }]} />;
}

const GA_COMPACT_CODE = `import { GroupAvatar } from "@hezhijie0327/zjdesign";

export function GroupAvatarCompactDefaults() {
  return <GroupAvatar items={[{ fallback: "Z" }, { fallback: "J" }]} />;
}
`;

export const groupAvatarDocExamples: readonly DemoDocExample[] = [
  {
    id: "overflow-stack",
    filename: "GroupAvatarOverflowStack.tsx",
    titleKey: "demo.docsA.gaExOverflowStackTitle",
    rationaleKey: "demo.docsA.gaExOverflowStackWhy",
    code: GA_OVERFLOW_CODE,
    specimen: <GroupAvatarOverflowSpecimen />,
  },
  {
    id: "compact-defaults",
    filename: "GroupAvatarCompactDefaults.tsx",
    titleKey: "demo.docsA.gaExCompactDefaultsTitle",
    rationaleKey: "demo.docsA.gaExCompactDefaultsWhy",
    code: GA_COMPACT_CODE,
    specimen: <GroupAvatarCompactSpecimen />,
  },
];

// -------------------------------------------------------------- Favicon

function FaviconModesSpecimen() {
  return (
    <div className="flex flex-wrap items-center gap-5">
      <span className="flex items-center gap-2 font-mono text-xs text-ink-2">
        <Favicon
          address="blog.example.com"
          className="size-5 rounded-sm"
          fallbackClassName="size-5 rounded-sm"
          src="/favicons/blog.svg"
        />
        local src
      </span>
      <span className="flex items-center gap-2 font-mono text-xs text-ink-2">
        <Favicon
          address="2gzyxa5ihm7nsggfxnu52rck2vv4rvmdlkiu3zzui5du4xyclen53wid.onion"
          className="size-5"
          fallbackClassName="size-5"
        />
        onion fallback
      </span>
      <span className="flex items-center gap-2 font-mono text-xs text-ink-2">
        <Favicon address="example.org" className="size-5" fallbackClassName="size-5" />
        globe fallback
      </span>
    </div>
  );
}

const FAVICON_MODES_CODE = `import { Favicon } from "@hezhijie0327/zjdesign";

export function FaviconLocalAndOnion() {
  return (
    <div className="flex flex-wrap items-center gap-5">
      <span className="flex items-center gap-2 font-mono text-xs text-ink-2">
        <Favicon
          address="blog.example.com"
          className="size-5 rounded-sm"
          fallbackClassName="size-5 rounded-sm"
          src="/favicons/blog.svg"
        />
        local src
      </span>
      <span className="flex items-center gap-2 font-mono text-xs text-ink-2">
        <Favicon
          address="2gzyxa5ihm7nsggfxnu52rck2vv4rvmdlkiu3zzui5du4xyclen53wid.onion"
          className="size-5"
          fallbackClassName="size-5"
        />
        onion fallback
      </span>
      <span className="flex items-center gap-2 font-mono text-xs text-ink-2">
        <Favicon address="example.org" className="size-5" fallbackClassName="size-5" />
        globe fallback
      </span>
    </div>
  );
}
`;

function FaviconCustomSpecimen() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Favicon
        address="custom.lane"
        fallbackClassName="size-8 rounded-full bg-accent-soft"
        fallbackIcon={<Star aria-hidden="true" className="size-3.5 text-accent" />}
      />
      <Favicon address="tor.lane" iconSize={18} />
      <Favicon
        address="search.example.com"
        className="size-8 rounded-full"
        fallbackClassName="size-8 rounded-full"
        src="/favicons/search.svg"
      />
    </div>
  );
}

const FAVICON_CUSTOM_CODE = `import { Favicon } from "@hezhijie0327/zjdesign";
import { Star } from "lucide-react";

export function FaviconCustomFallback() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Favicon
        address="custom.lane"
        fallbackClassName="size-8 rounded-full bg-accent-soft"
        fallbackIcon={<Star aria-hidden="true" className="size-3.5 text-accent" />}
      />
      <Favicon address="tor.lane" iconSize={18} />
      <Favicon
        address="search.example.com"
        className="size-8 rounded-full"
        fallbackClassName="size-8 rounded-full"
        src="/favicons/search.svg"
      />
    </div>
  );
}
`;

export const faviconDocExamples: readonly DemoDocExample[] = [
  {
    id: "local-and-onion",
    filename: "FaviconLocalAndOnion.tsx",
    titleKey: "demo.docsA.favExLocalAndOnionTitle",
    rationaleKey: "demo.docsA.favExLocalAndOnionWhy",
    code: FAVICON_MODES_CODE,
    specimen: <FaviconModesSpecimen />,
  },
  {
    id: "custom-fallback",
    filename: "FaviconCustomFallback.tsx",
    titleKey: "demo.docsA.favExCustomFallbackTitle",
    rationaleKey: "demo.docsA.favExCustomFallbackWhy",
    code: FAVICON_CUSTOM_CODE,
    specimen: <FaviconCustomSpecimen />,
  },
];

// -------------------------------------------------------- AnimatedNumber

function AnCurrencySpecimen() {
  const [amount, setAmount] = useState(1280);
  return (
    <div className="flex flex-wrap items-center gap-4">
      <AnimatedNumber className="font-serif text-2xl text-ink" decimals={2} prefix="$" value={amount} />
      <Button onClick={() => setAmount((n) => (n > 3000 ? 1280 : n + 1450))} size="sm" variant="outline">
        Next amount
      </Button>
    </div>
  );
}

const AN_CURRENCY_CODE = `import { AnimatedNumber, Button } from "@hezhijie0327/zjdesign";
import { useState } from "react";

export function AnimatedNumberCurrencyTween() {
  const [amount, setAmount] = useState(1280);
  return (
    <div className="flex flex-wrap items-center gap-4">
      <AnimatedNumber className="font-serif text-2xl text-ink" decimals={2} prefix="$" value={amount} />
      <Button onClick={() => setAmount((n) => (n > 3000 ? 1280 : n + 1450))} size="sm" variant="outline">
        Next amount
      </Button>
    </div>
  );
}
`;

function AnPercentSpecimen() {
  const [pct, setPct] = useState(64.5);
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-8 font-mono text-lg text-ink">
        <AnimatedNumber decimals={1} duration={900} suffix="%" value={pct} />
        <AnimatedNumber decimals={1} suffix="%" value={pct} />
      </div>
      <Button onClick={() => setPct((p) => (p > 80 ? 64.5 : 93.1))} size="sm" variant="outline">
        Toggle target
      </Button>
    </div>
  );
}

const AN_PERCENT_CODE = `import { AnimatedNumber, Button } from "@hezhijie0327/zjdesign";
import { useState } from "react";

export function AnimatedNumberPercentDuration() {
  const [pct, setPct] = useState(64.5);
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-8 font-mono text-lg text-ink">
        <AnimatedNumber decimals={1} duration={900} suffix="%" value={pct} />
        <AnimatedNumber decimals={1} suffix="%" value={pct} />
      </div>
      <Button onClick={() => setPct((p) => (p > 80 ? 64.5 : 93.1))} size="sm" variant="outline">
        Toggle target
      </Button>
    </div>
  );
}
`;

export const animatedNumberDocExamples: readonly DemoDocExample[] = [
  {
    id: "currency-tween",
    filename: "AnimatedNumberCurrencyTween.tsx",
    titleKey: "demo.docsA.anExCurrencyTweenTitle",
    rationaleKey: "demo.docsA.anExCurrencyTweenWhy",
    code: AN_CURRENCY_CODE,
    specimen: <AnCurrencySpecimen />,
  },
  {
    id: "percent-duration",
    filename: "AnimatedNumberPercentDuration.tsx",
    titleKey: "demo.docsA.anExPercentDurationTitle",
    rationaleKey: "demo.docsA.anExPercentDurationWhy",
    code: AN_PERCENT_CODE,
    specimen: <AnPercentSpecimen />,
  },
];

// ------------------------------------------------------------ ElapsedTime

const EL_BASE = 1700000000000;

function ElapsedFixedSpecimen() {
  return (
    <div className="flex flex-wrap items-center gap-6 text-sm text-ink-2">
      <span className="flex items-center gap-2">
        Build span: <ElapsedTime from={EL_BASE} to={EL_BASE + 3723000} />
      </span>
      <span className="flex items-center gap-2">
        Ping: <ElapsedTime from={EL_BASE} to={EL_BASE + 50400} />
      </span>
    </div>
  );
}

const ET_FIXED_CODE = `import { ElapsedTime } from "@hezhijie0327/zjdesign";

export function ElapsedTimeFixedDurations() {
  const base = 1700000000000;
  return (
    <div className="flex flex-wrap items-center gap-6 text-sm text-ink-2">
      <span className="flex items-center gap-2">
        Build span: <ElapsedTime from={base} to={base + 3723000} />
      </span>
      <span className="flex items-center gap-2">
        Ping: <ElapsedTime from={base} to={base + 50400} />
      </span>
    </div>
  );
}
`;

function ElapsedDatesSpecimen() {
  return (
    <div className="flex flex-wrap items-center gap-6 text-sm text-ink-2">
      <span className="flex items-center gap-2">
        Session: <ElapsedTime from={new Date(EL_BASE)} to={new Date(EL_BASE + 360000)} />
      </span>
      <span className="flex items-center gap-2">
        Clamped: <ElapsedTime from={new Date(EL_BASE + 10000)} to={new Date(EL_BASE)} />
      </span>
    </div>
  );
}

const ET_DATES_CODE = `import { ElapsedTime } from "@hezhijie0327/zjdesign";

export function ElapsedTimeDateObjects() {
  const base = 1700000000000;
  return (
    <div className="flex flex-wrap items-center gap-6 text-sm text-ink-2">
      <span className="flex items-center gap-2">
        Session: <ElapsedTime from={new Date(base)} to={new Date(base + 360000)} />
      </span>
      <span className="flex items-center gap-2">
        Clamped: <ElapsedTime from={new Date(base + 10000)} to={new Date(base)} />
      </span>
    </div>
  );
}
`;

export const elapsedTimeDocExamples: readonly DemoDocExample[] = [
  {
    id: "fixed-durations",
    filename: "ElapsedTimeFixedDurations.tsx",
    titleKey: "demo.docsA.etExFixedDurationsTitle",
    rationaleKey: "demo.docsA.etExFixedDurationsWhy",
    code: ET_FIXED_CODE,
    specimen: <ElapsedFixedSpecimen />,
  },
  {
    id: "date-objects",
    filename: "ElapsedTimeDateObjects.tsx",
    titleKey: "demo.docsA.etExDateObjectsTitle",
    rationaleKey: "demo.docsA.etExDateObjectsWhy",
    code: ET_DATES_CODE,
    specimen: <ElapsedDatesSpecimen />,
  },
];

// ------------------------------------------------------------ EmojiPicker

function EmojiControlledSpecimen() {
  const [emoji, setEmoji] = useState("😀");
  return (
    <div className="flex items-center gap-4">
      <EmojiPicker label="Choose reaction emoji" onValueChange={setEmoji} value={emoji} />
      <span className="text-3xl">{emoji}</span>
    </div>
  );
}

const EMOJI_CONTROLLED_CODE = `import { EmojiPicker } from "@hezhijie0327/zjdesign";
import { useState } from "react";

export function EmojiPickerControlledValue() {
  const [emoji, setEmoji] = useState("😀");
  return (
    <div className="flex items-center gap-4">
      <EmojiPicker label="Choose reaction emoji" onValueChange={setEmoji} value={emoji} />
      <span className="text-3xl">{emoji}</span>
    </div>
  );
}
`;

function EmojiCustomSpecimen() {
  const [picked, setPicked] = useState("none");
  return (
    <div className="flex items-center gap-4">
      <EmojiPicker label="Open mood picker" onValueChange={setPicked}>
        <Star aria-hidden="true" className="size-4" />
      </EmojiPicker>
      <span className="font-mono text-xs text-ink-3">Picked: {picked}</span>
    </div>
  );
}

const EMOJI_CUSTOM_CODE = `import { EmojiPicker } from "@hezhijie0327/zjdesign";
import { Star } from "lucide-react";
import { useState } from "react";

export function EmojiPickerCustomTrigger() {
  const [picked, setPicked] = useState("none");
  return (
    <div className="flex items-center gap-4">
      <EmojiPicker label="Open mood picker" onValueChange={setPicked}>
        <Star aria-hidden="true" className="size-4" />
      </EmojiPicker>
      <span className="font-mono text-xs text-ink-3">Picked: {picked}</span>
    </div>
  );
}
`;

export const emojiPickerDocExamples: readonly DemoDocExample[] = [
  {
    id: "controlled-value",
    filename: "EmojiPickerControlledValue.tsx",
    titleKey: "demo.docsA.emojiExControlledValueTitle",
    rationaleKey: "demo.docsA.emojiExControlledValueWhy",
    code: EMOJI_CONTROLLED_CODE,
    specimen: <EmojiControlledSpecimen />,
  },
  {
    id: "custom-trigger",
    filename: "EmojiPickerCustomTrigger.tsx",
    titleKey: "demo.docsA.emojiExCustomTriggerTitle",
    rationaleKey: "demo.docsA.emojiExCustomTriggerWhy",
    code: EMOJI_CUSTOM_CODE,
    specimen: <EmojiCustomSpecimen />,
  },
];

// --------------------------------------------------------------- CodeDiff

const DIFF_BEFORE = ["line a", "line b", "line c", "line d", "line e", "line f", "line g", "line h", "line i"].join(
  "\n",
);
const DIFF_AFTER = [
  "line a",
  "LINE B changed",
  "line c",
  "line d",
  "line e",
  "line f",
  "line g",
  "LINE H changed",
  "line i",
].join("\n");

function CodeDiffHunksSpecimen() {
  return <CodeDiff after={DIFF_AFTER} before={DIFF_BEFORE} context={1} filename="notes.txt" />;
}

const CODEDIFF_HUNKS_CODE = `import { CodeDiff } from "@hezhijie0327/zjdesign";

export function CodeDiffPatchHunks() {
  const before = ["line a", "line b", "line c", "line d", "line e", "line f", "line g", "line h", "line i"].join("\\n");
  const after = ["line a", "LINE B changed", "line c", "line d", "line e", "line f", "line g", "LINE H changed", "line i"].join("\\n");
  return <CodeDiff after={after} before={before} context={1} filename="notes.txt" />;
}
`;

function CodeDiffNoHeaderSpecimen() {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2 text-xs text-ink-3">
        Patch summary <DiffStat adds={2} dels={2} />
      </div>
      <CodeDiff after={DIFF_AFTER} before={DIFF_BEFORE} context={2} />
    </div>
  );
}

const CODEDIFF_NO_HEADER_CODE = `import { CodeDiff, DiffStat } from "@hezhijie0327/zjdesign";

export function CodeDiffNoHeaderStat() {
  const before = ["line a", "line b", "line c", "line d", "line e", "line f", "line g", "line h", "line i"].join("\\n");
  const after = ["line a", "LINE B changed", "line c", "line d", "line e", "line f", "line g", "LINE H changed", "line i"].join("\\n");
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2 text-xs text-ink-3">
        Patch summary <DiffStat adds={2} dels={2} />
      </div>
      <CodeDiff after={after} before={before} context={2} />
    </div>
  );
}
`;

export const codeDiffDocExamples: readonly DemoDocExample[] = [
  {
    id: "patch-hunks",
    filename: "CodeDiffPatchHunks.tsx",
    titleKey: "demo.docsA.cdExPatchHunksTitle",
    rationaleKey: "demo.docsA.cdExPatchHunksWhy",
    code: CODEDIFF_HUNKS_CODE,
    specimen: <CodeDiffHunksSpecimen />,
  },
  {
    id: "no-header-stat",
    filename: "CodeDiffNoHeaderStat.tsx",
    titleKey: "demo.docsA.cdExNoHeaderStatTitle",
    rationaleKey: "demo.docsA.cdExNoHeaderStatWhy",
    code: CODEDIFF_NO_HEADER_CODE,
    specimen: <CodeDiffNoHeaderSpecimen />,
  },
];

// ------------------------------------------------------------ HtmlPreview

function HtmlSandboxSpecimen() {
  return (
    <HtmlPreview
      height={150}
      html="<div style='padding:14px;font-family:Georgia,serif;color:#3a352c'><h4 style='margin:0 0 6px'>Paper note</h4><p style='margin:0'>Inline-styled HTML fragment in an opaque sandbox.</p></div>"
      title="Sandboxed note preview"
    />
  );
}

const HTML_SANDBOX_CODE = `import { HtmlPreview } from "@hezhijie0327/zjdesign";

export function HtmlPreviewSandboxedFragment() {
  return (
    <HtmlPreview
      height={150}
      html="<div style='padding:14px;font-family:Georgia,serif;color:#3a352c'><h4 style='margin:0 0 6px'>Paper note</h4><p style='margin:0'>Inline-styled HTML fragment in an opaque sandbox.</p></div>"
      title="Sandboxed note preview"
    />
  );
}
`;

function HtmlCompactSpecimen() {
  return (
    <HtmlPreview
      height={120}
      html="<p style='margin:18px;font-family:sans-serif;color:#444'>Compact 120px status banner</p>"
      title="Compact banner preview"
    />
  );
}

const HTML_COMPACT_CODE = `import { HtmlPreview } from "@hezhijie0327/zjdesign";

export function HtmlPreviewCompactHeight() {
  return (
    <HtmlPreview
      height={120}
      html="<p style='margin:18px;font-family:sans-serif;color:#444'>Compact 120px status banner</p>"
      title="Compact banner preview"
    />
  );
}
`;

export const htmlPreviewDocExamples: readonly DemoDocExample[] = [
  {
    id: "sandboxed-fragment",
    filename: "HtmlPreviewSandboxedFragment.tsx",
    titleKey: "demo.docsA.htmlExSandboxedFragmentTitle",
    rationaleKey: "demo.docsA.htmlExSandboxedFragmentWhy",
    code: HTML_SANDBOX_CODE,
    specimen: <HtmlSandboxSpecimen />,
  },
  {
    id: "compact-height",
    filename: "HtmlPreviewCompactHeight.tsx",
    titleKey: "demo.docsA.htmlExCompactHeightTitle",
    rationaleKey: "demo.docsA.htmlExCompactHeightWhy",
    code: HTML_COMPACT_CODE,
    specimen: <HtmlCompactSpecimen />,
  },
];

// ------------------------------------------------------------ MathFormula

function MathBlockSpecimen() {
  return (
    <div className="max-w-full">
      <MathFormula tex={"\\int_0^\\infty e^{-x^2}\\,dx = \\frac{\\sqrt{\\pi}}{2}"} />
    </div>
  );
}

const MATH_BLOCK_CODE = `import { MathFormula } from "@hezhijie0327/zjdesign";

export function MathFormulaBlockEquation() {
  return (
    <div className="max-w-full">
      <MathFormula tex={"\\\\int_0^\\\\infty e^{-x^2}\\\\,dx = \\\\frac{\\\\sqrt{\\\\pi}}{2}"} />
    </div>
  );
}
`;

function MathInlineSpecimen() {
  return (
    <p className="text-sm leading-loose text-ink-2">
      The mass-energy equivalence <MathFormula inline tex="E = mc^2" /> holds in inertial frames, and{" "}
      <MathFormula inline tex="a^2 + b^2 = c^2" /> describes right triangles.
    </p>
  );
}

const MATH_INLINE_CODE = `import { MathFormula } from "@hezhijie0327/zjdesign";

export function MathFormulaInlineProse() {
  return (
    <p className="text-sm leading-loose text-ink-2">
      The mass-energy equivalence <MathFormula inline tex="E = mc^2" /> holds in inertial frames, and{" "}
      <MathFormula inline tex="a^2 + b^2 = c^2" /> describes right triangles.
    </p>
  );
}
`;

export const mathFormulaDocExamples: readonly DemoDocExample[] = [
  {
    id: "block-equation",
    filename: "MathFormulaBlockEquation.tsx",
    titleKey: "demo.docsA.mathExBlockEquationTitle",
    rationaleKey: "demo.docsA.mathExBlockEquationWhy",
    code: MATH_BLOCK_CODE,
    specimen: <MathBlockSpecimen />,
  },
  {
    id: "inline-prose",
    filename: "MathFormulaInlineProse.tsx",
    titleKey: "demo.docsA.mathExInlineProseTitle",
    rationaleKey: "demo.docsA.mathExInlineProseWhy",
    code: MATH_INLINE_CODE,
    specimen: <MathInlineSpecimen />,
  },
];

// ------------------------------------------------------------ SortableList

const SORT_LABELS: Record<string, string> = { draft: "Draft outline", review: "Peer review", publish: "Publish" };

function SortStageSpecimen() {
  const [ids, setIds] = useState(["draft", "review", "publish"]);
  const items = ids.map((id) => ({ content: SORT_LABELS[id] ?? id, id }));
  return (
    <div className="max-w-md space-y-2">
      <SortableList items={items} onOrderChange={(next) => setIds([...next])} />
      <p className="font-mono text-xs text-ink-3">Order: {ids.join(" → ")}</p>
    </div>
  );
}

const SORT_STAGE_CODE = `import { SortableList } from "@hezhijie0327/zjdesign";
import { useState } from "react";

export function SortableListStagePriority() {
  const labels: Record<string, string> = { draft: "Draft outline", review: "Peer review", publish: "Publish" };
  const [ids, setIds] = useState(["draft", "review", "publish"]);
  const items = ids.map((id) => ({ content: labels[id] ?? id, id }));
  return (
    <div className="max-w-md space-y-2">
      <SortableList items={items} onOrderChange={(next) => setIds([...next])} />
      <p className="font-mono text-xs text-ink-3">Order: {ids.join(" → ")}</p>
    </div>
  );
}
`;

function SortLabelsSpecimen() {
  return (
    <SortableList
      labels={{ moveDown: "Move stage later", moveUp: "Move stage earlier" }}
      items={[
        { content: "Collect sources", id: "collect" },
        { content: "Draft answer", id: "draft" },
        { content: "Verify citations", id: "verify" },
      ]}
    />
  );
}

const SORT_LABELS_CODE = `import { SortableList } from "@hezhijie0327/zjdesign";

export function SortableListLabelOverrides() {
  return (
    <SortableList
      labels={{ moveDown: "Move stage later", moveUp: "Move stage earlier" }}
      items={[
        { content: "Collect sources", id: "collect" },
        { content: "Draft answer", id: "draft" },
        { content: "Verify citations", id: "verify" },
      ]}
    />
  );
}
`;

export const sortableListDocExamples: readonly DemoDocExample[] = [
  {
    id: "stage-priority",
    filename: "SortableListStagePriority.tsx",
    titleKey: "demo.docsA.sortExStagePriorityTitle",
    rationaleKey: "demo.docsA.sortExStagePriorityWhy",
    code: SORT_STAGE_CODE,
    specimen: <SortStageSpecimen />,
  },
  {
    id: "label-overrides",
    filename: "SortableListLabelOverrides.tsx",
    titleKey: "demo.docsA.sortExLabelOverridesTitle",
    rationaleKey: "demo.docsA.sortExLabelOverridesWhy",
    code: SORT_LABELS_CODE,
    specimen: <SortLabelsSpecimen />,
  },
];

// ---------------------------------------------------------------- Citation

function CitationModesSpecimen() {
  const [jumps, setJumps] = useState(0);
  return (
    <p className="text-sm leading-loose text-ink-2">
      Primary claim <Citation n={1} onClick={() => setJumps((n) => n + 1)} /> backed externally{" "}
      <Citation href="https://example.com/paper" n={2} /> and unlanded reference <Citation n={3} />. Jumps: {jumps}
    </p>
  );
}

const CITE_MODES_CODE = `import { Citation } from "@hezhijie0327/zjdesign";
import { useState } from "react";

export function CitationTriggerModes() {
  const [jumps, setJumps] = useState(0);
  return (
    <p className="text-sm leading-loose text-ink-2">
      Primary claim <Citation n={1} onClick={() => setJumps((n) => n + 1)} /> backed externally{" "}
      <Citation href="https://example.com/paper" n={2} /> and unlanded reference <Citation n={3} />. Jumps: {jumps}
    </p>
  );
}
`;

function CitationFoldSpecimen() {
  const [folds, setFolds] = useState(0);
  const [cites, setCites] = useState(0);
  return (
    <div className="space-y-2">
      <Button onClick={() => setFolds((n) => n + 1)} variant="bare">
        <span>Sources fold (opened {folds}x)</span>
        <Citation asLink n={7} onClick={() => setCites((n) => n + 1)} />
      </Button>
      <p className="font-mono text-xs text-ink-3">Citation clicks: {cites}</p>
    </div>
  );
}

const CITE_FOLD_CODE = `import { Button, Citation } from "@hezhijie0327/zjdesign";
import { useState } from "react";

export function CitationFoldAsLink() {
  const [folds, setFolds] = useState(0);
  const [cites, setCites] = useState(0);
  return (
    <div className="space-y-2">
      <Button onClick={() => setFolds((n) => n + 1)} variant="bare">
        <span>Sources fold (opened {folds}x)</span>
        <Citation asLink n={7} onClick={() => setCites((n) => n + 1)} />
      </Button>
      <p className="font-mono text-xs text-ink-3">Citation clicks: {cites}</p>
    </div>
  );
}
`;

export const citationDocExamples: readonly DemoDocExample[] = [
  {
    id: "trigger-modes",
    filename: "CitationTriggerModes.tsx",
    titleKey: "demo.docsA.citeExTriggerModesTitle",
    rationaleKey: "demo.docsA.citeExTriggerModesWhy",
    code: CITE_MODES_CODE,
    specimen: <CitationModesSpecimen />,
  },
  {
    id: "fold-as-link",
    filename: "CitationFoldAsLink.tsx",
    titleKey: "demo.docsA.citeExFoldAsLinkTitle",
    rationaleKey: "demo.docsA.citeExFoldAsLinkWhy",
    code: CITE_FOLD_CODE,
    specimen: <CitationFoldSpecimen />,
  },
];

// --------------------------------------------------------------- FollowUp

function FollowUpChipsSpecimen() {
  const [picked, setPicked] = useState("none");
  return (
    <div className="space-y-2">
      <FollowUp
        onPick={(question) => setPicked(question)}
        questions={["What is the latency tradeoff?", "How do I enable caching?", "Show a minimal example"]}
      />
      <p className="font-mono text-xs text-ink-3">Picked: {picked}</p>
    </div>
  );
}

const FOLLOW_CHIPS_CODE = `import { FollowUp } from "@hezhijie0327/zjdesign";
import { useState } from "react";

export function FollowUpAskNextChips() {
  const [picked, setPicked] = useState("none");
  return (
    <div className="space-y-2">
      <FollowUp
        onPick={(question) => setPicked(question)}
        questions={["What is the latency tradeoff?", "How do I enable caching?", "Show a minimal example"]}
      />
      <p className="font-mono text-xs text-ink-3">Picked: {picked}</p>
    </div>
  );
}
`;

function FollowUpListSpecimen() {
  const [picked, setPicked] = useState("none");
  return (
    <div className="space-y-2">
      <FollowUp
        onPick={(question) => setPicked(question)}
        questions={["Which token controls amber ink?", "Are charts responsive?", "How is glass used on menus?"]}
        title="Related questions"
        variant="list"
      />
      <p className="font-mono text-xs text-ink-3">Picked: {picked}</p>
    </div>
  );
}

const FOLLOW_LIST_CODE = `import { FollowUp } from "@hezhijie0327/zjdesign";
import { useState } from "react";

export function FollowUpRelatedList() {
  const [picked, setPicked] = useState("none");
  return (
    <div className="space-y-2">
      <FollowUp
        onPick={(question) => setPicked(question)}
        questions={["Which token controls amber ink?", "Are charts responsive?", "How is glass used on menus?"]}
        title="Related questions"
        variant="list"
      />
      <p className="font-mono text-xs text-ink-3">Picked: {picked}</p>
    </div>
  );
}
`;

export const followUpDocExamples: readonly DemoDocExample[] = [
  {
    id: "ask-next-chips",
    filename: "FollowUpAskNextChips.tsx",
    titleKey: "demo.docsA.fuExAskNextChipsTitle",
    rationaleKey: "demo.docsA.fuExAskNextChipsWhy",
    code: FOLLOW_CHIPS_CODE,
    specimen: <FollowUpChipsSpecimen />,
  },
  {
    id: "related-list",
    filename: "FollowUpRelatedList.tsx",
    titleKey: "demo.docsA.fuExRelatedListTitle",
    rationaleKey: "demo.docsA.fuExRelatedListWhy",
    code: FOLLOW_LIST_CODE,
    specimen: <FollowUpListSpecimen />,
  },
];

// --------------------------------------------------------------- CodeCard

const SNIPPET_TS = ["export function greet(name: string) {", "  return 'hello ' + name;", "}"].join("\n");

function CodeCardStreamSpecimen() {
  return <CodeCard code={SNIPPET_TS} filename="greet.ts" highlight={false} lang="typescript" />;
}

const CODECARD_STREAM_CODE = `import { CodeCard } from "@hezhijie0327/zjdesign/markdown";

export function CodeCardStreamOpenFence() {
  const code = ["export function greet(name: string) {", "  return 'hello ' + name;", "}"].join("\\n");
  return <CodeCard code={code} filename="greet.ts" highlight={false} lang="typescript" />;
}
`;

function CodeCardPlainSpecimen() {
  return <CodeCard code={SNIPPET_TS} lang="text" noCopy wrap />;
}

const CODECARD_PLAIN_CODE = `import { CodeCard } from "@hezhijie0327/zjdesign/markdown";

export function CodeCardPlainNoCopy() {
  const code = ["export function greet(name: string) {", "  return 'hello ' + name;", "}"].join("\\n");
  return <CodeCard code={code} lang="text" noCopy wrap />;
}
`;

export const codeCardDocExamples: readonly DemoDocExample[] = [
  {
    id: "stream-open-fence",
    filename: "CodeCardStreamOpenFence.tsx",
    titleKey: "demo.docsA.ccExStreamOpenFenceTitle",
    rationaleKey: "demo.docsA.ccExStreamOpenFenceWhy",
    code: CODECARD_STREAM_CODE,
    specimen: <CodeCardStreamSpecimen />,
  },
  {
    id: "plain-no-copy",
    filename: "CodeCardPlainNoCopy.tsx",
    titleKey: "demo.docsA.ccExPlainNoCopyTitle",
    rationaleKey: "demo.docsA.ccExPlainNoCopyWhy",
    code: CODECARD_PLAIN_CODE,
    specimen: <CodeCardPlainSpecimen />,
  },
];

// -------------------------------------------------------------- EmptyState

function EmptyRecoverySpecimen() {
  const [tries, setTries] = useState(0);
  return (
    <div className="space-y-2">
      <EmptyState
        action={
          <Button onClick={() => setTries((n) => n + 1)} size="sm" variant="primary">
            Retry import
          </Button>
        }
        icon={<RotateCcw />}
        line="Sources timed out — try reconnecting the search service."
        title="No documents indexed"
      />
      <p className="text-center font-mono text-xs text-ink-3">Retry attempts: {tries}</p>
    </div>
  );
}

const EMPTY_RECOVERY_CODE = `import { Button, EmptyState } from "@hezhijie0327/zjdesign";
import { RotateCcw } from "lucide-react";
import { useState } from "react";

export function EmptyStateRecoveryAction() {
  const [tries, setTries] = useState(0);
  return (
    <div className="space-y-2">
      <EmptyState
        action={
          <Button onClick={() => setTries((n) => n + 1)} size="sm" variant="primary">
            Retry import
          </Button>
        }
        icon={<RotateCcw />}
        line="Sources timed out — try reconnecting the search service."
        title="No documents indexed"
      />
      <p className="text-center font-mono text-xs text-ink-3">Retry attempts: {tries}</p>
    </div>
  );
}
`;

function EmptyProgressSpecimen() {
  const [done, setDone] = useState(64);
  return (
    <div className="rounded-card border border-line bg-bg p-4">
      <EmptyState
        bare
        line="Parsing markdown and building the local search index."
        progress={{
          cancelLabel: "Cancel import",
          done,
          label: "Importing pages",
          onCancel: () => setDone(0),
          total: 100,
        }}
        title="Preparing local index"
      />
    </div>
  );
}

const EMPTY_PROGRESS_CODE = `import { EmptyState } from "@hezhijie0327/zjdesign";
import { useState } from "react";

export function EmptyStateBareProgress() {
  const [done, setDone] = useState(64);
  return (
    <div className="rounded-card border border-line bg-bg p-4">
      <EmptyState
        bare
        line="Parsing markdown and building the local search index."
        progress={{
          cancelLabel: "Cancel import",
          done,
          label: "Importing pages",
          onCancel: () => setDone(0),
          total: 100,
        }}
        title="Preparing local index"
      />
    </div>
  );
}
`;

export const emptyStateDocExamples: readonly DemoDocExample[] = [
  {
    id: "recovery-action",
    filename: "EmptyStateRecoveryAction.tsx",
    titleKey: "demo.docsA.esExRecoveryActionTitle",
    rationaleKey: "demo.docsA.esExRecoveryActionWhy",
    code: EMPTY_RECOVERY_CODE,
    specimen: <EmptyRecoverySpecimen />,
  },
  {
    id: "bare-progress",
    filename: "EmptyStateBareProgress.tsx",
    titleKey: "demo.docsA.esExBareProgressTitle",
    rationaleKey: "demo.docsA.esExBareProgressWhy",
    code: EMPTY_PROGRESS_CODE,
    specimen: <EmptyProgressSpecimen />,
  },
];

// ---------------------------------------------------------- DownloadButton

function DownloadFacesSpecimen() {
  const href = "data:text/csv;charset=utf-8,name,score%0Apaper,98";
  return (
    <div className="flex flex-wrap items-center gap-3">
      <DownloadButton download="report.csv" href={href} variant="primary">
        Primary export
      </DownloadButton>
      <DownloadButton download="report.csv" href={href} variant="outline">
        Outline export
      </DownloadButton>
      <DownloadButton download="report.csv" href={href} variant="solid">
        Solid export
      </DownloadButton>
    </div>
  );
}

const DOWNLOAD_FACES_CODE = `import { DownloadButton } from "@hezhijie0327/zjdesign";

export function DownloadButtonExportFaces() {
  const href = "data:text/csv;charset=utf-8,name,score%0Apaper,98";
  return (
    <div className="flex flex-wrap items-center gap-3">
      <DownloadButton download="report.csv" href={href} variant="primary">
        Primary export
      </DownloadButton>
      <DownloadButton download="report.csv" href={href} variant="outline">
        Outline export
      </DownloadButton>
      <DownloadButton download="report.csv" href={href} variant="solid">
        Solid export
      </DownloadButton>
    </div>
  );
}
`;

function DownloadPrecedenceSpecimen() {
  const href = "data:text/plain,hello";
  return (
    <DownloadButton download="note.txt" href={href} size="solid" variant="outline">
      variant=&quot;outline&quot; beats size=&quot;solid&quot;
    </DownloadButton>
  );
}

const DOWNLOAD_PRECEDENCE_CODE = `import { DownloadButton } from "@hezhijie0327/zjdesign";

export function DownloadButtonVariantPrecedence() {
  const href = "data:text/plain,hello";
  return (
    <DownloadButton download="note.txt" href={href} size="solid" variant="outline">
      variant="outline" beats size="solid"
    </DownloadButton>
  );
}
`;

export const downloadButtonDocExamples: readonly DemoDocExample[] = [
  {
    id: "export-faces",
    filename: "DownloadButtonExportFaces.tsx",
    titleKey: "demo.docsA.dlExExportFacesTitle",
    rationaleKey: "demo.docsA.dlExExportFacesWhy",
    code: DOWNLOAD_FACES_CODE,
    specimen: <DownloadFacesSpecimen />,
  },
  {
    id: "variant-precedence",
    filename: "DownloadButtonVariantPrecedence.tsx",
    titleKey: "demo.docsA.dlExVariantPrecedenceTitle",
    rationaleKey: "demo.docsA.dlExVariantPrecedenceWhy",
    code: DOWNLOAD_PRECEDENCE_CODE,
    specimen: <DownloadPrecedenceSpecimen />,
  },
];
