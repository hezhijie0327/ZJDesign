// JSX scenario examples for data-display documentation — imported ONLY by the
// lazy display demo module (playground/src/demos/display.tsx).

import {
  formatTokens,
  Meter,
  RingProgress,
  SectionLabel,
  SettingRow,
  SettingsCard,
  SortHeader,
  Switch,
  Table,
  UsageFooter,
  useSortState,
} from "@hezhijie0327/zjdesign";
import { ArrowDown, ArrowUp, BellRing, Database, Globe2, HardDrive } from "lucide-react";
import { useState } from "react";
import type { DemoDocExample } from "../../workbench/demoDocTypes.ts";

function TableAlignSpecimen() {
  const rows = [
    { id: "svc-api", service: "api-gateway", latency: 12, status: "healthy" },
    { id: "svc-kvm", service: "kvm-relay", latency: 48, status: "healthy" },
    { id: "svc-search", service: "search-indexer", latency: 215, status: "degraded" },
  ];
  return (
    <Table
      caption="Service latency sample table"
      columns={[
        { key: "service", label: "Service" },
        {
          key: "latency",
          title: "Latency fallback",
          render: (row) => <span className="font-mono tabular-nums">{row.latency} ms</span>,
          className: "text-end tabular-nums",
        },
        {
          key: "status",
          title: "Health",
          render: (row) => <span className={row.status === "healthy" ? "text-ok" : "text-warning"}>{row.status}</span>,
        },
      ]}
      rowKey={(row) => row.id}
      rows={rows}
    />
  );
}

function TableStickySpecimen() {
  const rows = Array.from({ length: 8 }, (_, i) => ({
    id: `node-${i + 1}`,
    node: `worker-${String(i + 1).padStart(2, "0")}`,
    zone: i % 2 === 0 ? "ap-east" : "us-west",
  }));
  return (
    <Table
      caption="Worker node distribution"
      className="max-h-40"
      columns={[
        { key: "node", label: "Node" },
        { key: "zone", label: "Zone" },
      ]}
      rowKey={(row) => row.id}
      rows={rows}
      stickyHeader
    />
  );
}

function TableSortSpecimen() {
  const { cycleSort, sort } = useSortState<"device" | "load">({ key: "device", asc: true });
  const rows = [
    { id: "r1", device: "Studio Display", load: 34 },
    { id: "r2", device: "MacBook Pro", load: 68 },
    { id: "r3", device: "Mac mini", load: 19 },
  ];
  const sorted = [...rows].sort((a, b) => {
    const dir = sort.asc ? 1 : -1;
    if (sort.key === "load") return (a.load - b.load) * dir;
    return a.device.localeCompare(b.device) * dir;
  });
  return (
    <Table
      caption="Sortable device load table"
      columns={[
        {
          key: "device",
          label: <SortHeader columnKey="device" label="Device" onCycle={cycleSort} sort={sort} />,
        },
        {
          key: "load",
          className: "text-end",
          label: <SortHeader columnKey="load" label="Load" onCycle={cycleSort} sort={sort} />,
        },
      ]}
      rowKey={(row) => row.id}
      rows={sorted}
    />
  );
}

export const tableExamples: readonly DemoDocExample[] = [
  {
    id: "table-align-render",
    titleKey: "demo.docsB.tbExAlignTitle",
    rationaleKey: "demo.docsB.tbExAlignWhy",
    filename: "TableAlignRenderCells.tsx",
    code: `import { Table } from "@hezhijie0327/zjdesign";

export function TableAlignRenderCells() {
  const rows = [
    { id: "svc-api", service: "api-gateway", latency: 12, status: "healthy" },
    { id: "svc-kvm", service: "kvm-relay", latency: 48, status: "healthy" },
    { id: "svc-search", service: "search-indexer", latency: 215, status: "degraded" },
  ];
  return (
    <Table
      caption="Service latency sample table"
      columns={[
        { key: "service", label: "Service" },
        {
          key: "latency",
          title: "Latency fallback",
          render: (row) => <span className="font-mono tabular-nums">{row.latency} ms</span>,
          className: "text-end tabular-nums",
        },
        {
          key: "status",
          title: "Health",
          render: (row) => (
            <span className={row.status === "healthy" ? "text-ok" : "text-warning"}>{row.status}</span>
          ),
        },
      ]}
      rowKey={(row) => row.id}
      rows={rows}
    />
  );
}
`,
    specimen: <TableAlignSpecimen />,
  },
  {
    id: "table-sticky-scrollport",
    titleKey: "demo.docsB.tbExStickyTitle",
    rationaleKey: "demo.docsB.tbExStickyWhy",
    filename: "TableStickyScrollport.tsx",
    code: `import { Table } from "@hezhijie0327/zjdesign";

export function TableStickyScrollport() {
  const rows = Array.from({ length: 8 }, (_, i) => ({
    id: "node-" + (i + 1),
    node: "worker-" + String(i + 1).padStart(2, "0"),
    zone: i % 2 === 0 ? "ap-east" : "us-west",
  }));
  return (
    <Table
      caption="Worker node distribution"
      className="max-h-40"
      columns={[
        { key: "node", label: "Node" },
        { key: "zone", label: "Zone" },
      ]}
      rowKey={(row) => row.id}
      rows={rows}
      stickyHeader
    />
  );
}
`,
    specimen: <TableStickySpecimen />,
  },
  {
    id: "table-sort-state",
    titleKey: "demo.docsB.tbExSortTitle",
    rationaleKey: "demo.docsB.tbExSortWhy",
    filename: "TableSortStateExample.tsx",
    code: `import { SortHeader, Table, useSortState } from "@hezhijie0327/zjdesign";

export function TableSortStateExample() {
  const { cycleSort, sort } = useSortState<"device" | "load">({ key: "device", asc: true });
  const rows = [
    { id: "r1", device: "Studio Display", load: 34 },
    { id: "r2", device: "MacBook Pro", load: 68 },
    { id: "r3", device: "Mac mini", load: 19 },
  ];
  const sorted = [...rows].sort((a, b) => {
    const dir = sort.asc ? 1 : -1;
    if (sort.key === "load") return (a.load - b.load) * dir;
    return a.device.localeCompare(b.device) * dir;
  });
  return (
    <Table
      caption="Sortable device load table"
      columns={[
        {
          key: "device",
          label: <SortHeader columnKey="device" label="Device" onCycle={cycleSort} sort={sort} />,
        },
        {
          key: "load",
          className: "text-end",
          label: <SortHeader columnKey="load" label="Load" onCycle={cycleSort} sort={sort} />,
        },
      ]}
      rowKey={(row) => row.id}
      rows={sorted}
    />
  );
}
`,
    specimen: <TableSortSpecimen />,
  },
];

function SortCycleTableSpecimen() {
  const { cycleSort, sort } = useSortState<"region" | "latency">({ key: null, asc: true });
  const rows = [
    { id: "p1", region: "eu-central", latency: 42 },
    { id: "p2", region: "ap-east", latency: 28 },
    { id: "p3", region: "us-west", latency: 35 },
  ];
  const sorted = sort.key
    ? [...rows].sort((a, b) => {
        const dir = sort.asc ? 1 : -1;
        return sort.key === "latency" ? (a.latency - b.latency) * dir : a.region.localeCompare(b.region) * dir;
      })
    : rows;
  return (
    <div className="max-w-full overflow-x-auto">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="border-b border-line">
            <th
              aria-sort={sort.key === "region" ? (sort.asc ? "ascending" : "descending") : "none"}
              className="px-3 py-2 text-left"
            >
              <SortHeader columnKey="region" label="Region" onCycle={cycleSort} sort={sort} />
            </th>
            <th
              aria-sort={sort.key === "latency" ? (sort.asc ? "ascending" : "descending") : "none"}
              className="px-3 py-2 text-left"
            >
              <SortHeader columnKey="latency" label="Latency" onCycle={cycleSort} sort={sort} />
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line/70">
          {sorted.map((row) => (
            <tr key={row.id}>
              <td className="px-3 py-2 text-ink">{row.region}</td>
              <td className="px-3 py-2 font-mono tabular-nums text-ink-2">{row.latency} ms</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export const sortHeaderExamples: readonly DemoDocExample[] = [
  {
    id: "sort-header-cycle-table",
    titleKey: "demo.docsB.shExCycleTitle",
    rationaleKey: "demo.docsB.shExCycleWhy",
    filename: "SortHeaderAriaCycle.tsx",
    code: `import { SortHeader, useSortState } from "@hezhijie0327/zjdesign";

export function SortHeaderAriaCycle() {
  const { cycleSort, sort } = useSortState<"region" | "latency">({ key: null, asc: true });
  const rows = [
    { id: "p1", region: "eu-central", latency: 42 },
    { id: "p2", region: "ap-east", latency: 28 },
    { id: "p3", region: "us-west", latency: 35 },
  ];
  const sorted = sort.key
    ? [...rows].sort((a, b) => {
        const dir = sort.asc ? 1 : -1;
        return sort.key === "latency" ? (a.latency - b.latency) * dir : a.region.localeCompare(b.region) * dir;
      })
    : rows;
  return (
    <div className="max-w-full overflow-x-auto">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="border-b border-line">
            <th
              aria-sort={sort.key === "region" ? (sort.asc ? "ascending" : "descending") : "none"}
              className="px-3 py-2 text-left"
            >
              <SortHeader columnKey="region" label="Region" onCycle={cycleSort} sort={sort} />
            </th>
            <th
              aria-sort={sort.key === "latency" ? (sort.asc ? "ascending" : "descending") : "none"}
              className="px-3 py-2 text-left"
            >
              <SortHeader columnKey="latency" label="Latency" onCycle={cycleSort} sort={sort} />
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line/70">
          {sorted.map((row) => (
            <tr key={row.id}>
              <td className="px-3 py-2 text-ink">{row.region}</td>
              <td className="px-3 py-2 font-mono tabular-nums text-ink-2">{row.latency} ms</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
`,
    specimen: <SortCycleTableSpecimen />,
  },
  {
    id: "sort-header-switch-key",
    titleKey: "demo.docsB.shExTwoColTitle",
    rationaleKey: "demo.docsB.shExTwoColWhy",
    filename: "SortHeaderActiveColumn.tsx",
    code: `import { SortHeader } from "@hezhijie0327/zjdesign";

export function SortHeaderActiveColumn() {
  return (
    <div className="flex flex-wrap items-center gap-4 rounded-field border border-line bg-surface px-4 py-2.5 text-sm">
      <SortHeader columnKey="plan" label="Plan tier" sort={{ key: "usage", asc: false }} onCycle={() => {}} />
      <SortHeader columnKey="usage" label="Bandwidth used" sort={{ key: "usage", asc: false }} onCycle={() => {}} />
    </div>
  );
}
`,
    specimen: (
      <div className="flex flex-wrap items-center gap-4 rounded-field border border-line bg-surface px-4 py-2.5 text-sm">
        <SortHeader columnKey="plan" label="Plan tier" sort={{ key: "usage", asc: false }} onCycle={() => {}} />
        <SortHeader columnKey="usage" label="Bandwidth used" sort={{ key: "usage", asc: false }} onCycle={() => {}} />
      </div>
    ),
  },
];

export const meterExamples: readonly DemoDocExample[] = [
  {
    id: "meter-role-comparison",
    titleKey: "demo.docsB.mtExRolesTitle",
    rationaleKey: "demo.docsB.mtExRolesWhy",
    filename: "MeterRoleComparison.tsx",
    code: `import { Meter } from "@hezhijie0327/zjdesign";

export function MeterRoleComparison() {
  return (
    <div className="w-full max-w-full space-y-3">
      <div className="flex items-center gap-3">
        <span className="w-24 shrink-0 text-xs text-ink-2">Storage</span>
        <Meter ariaLabel="Example storage quota" max={500} role="meter" trackClassName="h-2 w-full" value={340} />
      </div>
      <div className="flex items-center gap-3">
        <span className="w-24 shrink-0 text-xs text-ink-2">Sync job</span>
        <Meter ariaLabel="Example sync progress" fillClassName="bg-ok" max={100} trackClassName="h-2 w-full" value={72} />
      </div>
      <div className="flex items-center gap-3">
        <span className="w-24 shrink-0 text-xs text-ink-2">Zero value</span>
        <Meter ariaLabel="Example zero progress" max={100} trackClassName="h-2 w-full" value={0} />
      </div>
    </div>
  );
}
`,
    specimen: (
      <div className="w-full max-w-full space-y-3">
        <div className="flex items-center gap-3">
          <span className="w-24 shrink-0 text-xs text-ink-2">Storage</span>
          <Meter ariaLabel="Example storage quota" max={500} role="meter" trackClassName="h-2 w-full" value={340} />
        </div>
        <div className="flex items-center gap-3">
          <span className="w-24 shrink-0 text-xs text-ink-2">Sync job</span>
          <Meter
            ariaLabel="Example sync progress"
            fillClassName="bg-ok"
            max={100}
            trackClassName="h-2 w-full"
            value={72}
          />
        </div>
        <div className="flex items-center gap-3">
          <span className="w-24 shrink-0 text-xs text-ink-2">Zero value</span>
          <Meter ariaLabel="Example zero progress" max={100} trackClassName="h-2 w-full" value={0} />
        </div>
      </div>
    ),
  },
  {
    id: "meter-ring-palette",
    titleKey: "demo.docsB.mtExRingTitle",
    rationaleKey: "demo.docsB.mtExRingWhy",
    filename: "MeterRingPalette.tsx",
    code: `import { RingProgress } from "@hezhijie0327/zjdesign";

export function MeterRingPalette() {
  return (
    <div className="flex flex-wrap items-center gap-5">
      <RingProgress ariaLabel="Context window used" size={32} strokeWidth={3} value={38} />
      <RingProgress ariaLabel="Tasks completed" fillClassName="stroke-ok" size={32} strokeWidth={3} value={100} />
      <RingProgress ariaLabel="Budget warning" fillClassName="stroke-warning" size={32} value={64} />
      <RingProgress size={20} strokeWidth={2.5} value={0} />
    </div>
  );
}
`,
    specimen: (
      <div className="flex flex-wrap items-center gap-5">
        <RingProgress ariaLabel="Context window used" size={32} strokeWidth={3} value={38} />
        <RingProgress ariaLabel="Tasks completed" fillClassName="stroke-ok" size={32} strokeWidth={3} value={100} />
        <RingProgress ariaLabel="Budget warning" fillClassName="stroke-warning" size={32} value={64} />
        <RingProgress size={20} strokeWidth={2.5} value={0} />
      </div>
    ),
  },
];

export const settingsExamples: readonly DemoDocExample[] = [
  {
    id: "settings-mixed-rows",
    titleKey: "demo.docsB.setExMixedTitle",
    rationaleKey: "demo.docsB.setExMixedWhy",
    filename: "SettingRowMixedLayouts.tsx",
    code: `import { SectionLabel, SettingRow, SettingsCard } from "@hezhijie0327/zjdesign";
import { Database, Globe2, HardDrive } from "lucide-react";

export function SettingRowMixedLayouts() {
  return (
    <div className="w-full max-w-full">
      <SettingsCard>
        <SectionLabel label="Example storage" />
        <SettingRow
          description="Primary NVMe volume health"
          icon={<HardDrive aria-hidden="true" className="size-4" />}
          title="Disk capacity"
        >
          <span className="font-mono text-xs text-ink-2">340 / 500 GB</span>
        </SettingRow>
        <SettingRow
          description="Pinned across edge nodes"
          icon={<Globe2 aria-hidden="true" className="size-4" />}
          title="CDN regions"
        >
          <span className="rounded-full border border-line px-2.5 py-0.5 text-xs text-ink-2">6 active</span>
        </SettingRow>
        <SettingRow
          description="Full backup snapshots retained weekly for cold archives and compliance review"
          icon={<Database aria-hidden="true" className="size-4" />}
          stacked
          title="Backup policy"
        >
          <span className="font-mono text-xs text-ink-3">retention: 12 weeks</span>
        </SettingRow>
      </SettingsCard>
    </div>
  );
}
`,
    specimen: (
      <div className="w-full max-w-full">
        <SettingsCard>
          <SectionLabel label="Example storage" />
          <SettingRow
            description="Primary NVMe volume health"
            icon={<HardDrive aria-hidden="true" className="size-4" />}
            title="Disk capacity"
          >
            <span className="font-mono text-xs text-ink-2">340 / 500 GB</span>
          </SettingRow>
          <SettingRow
            description="Pinned across edge nodes"
            icon={<Globe2 aria-hidden="true" className="size-4" />}
            title="CDN regions"
          >
            <span className="rounded-full border border-line px-2.5 py-0.5 text-xs text-ink-2">6 active</span>
          </SettingRow>
          <SettingRow
            description="Full backup snapshots retained weekly for cold archives and compliance review"
            icon={<Database aria-hidden="true" className="size-4" />}
            stacked
            title="Backup policy"
          >
            <span className="font-mono text-xs text-ink-3">retention: 12 weeks</span>
          </SettingRow>
        </SettingsCard>
      </div>
    ),
  },
  {
    id: "settings-live-switch",
    titleKey: "demo.docsB.setExSwitchTitle",
    rationaleKey: "demo.docsB.setExSwitchWhy",
    filename: "SettingRowSwitchControl.tsx",
    code: `import { SettingRow, SettingsCard, Switch } from "@hezhijie0327/zjdesign";
import { BellRing } from "lucide-react";
import { useState } from "react";

export function SettingRowSwitchControl() {
  const [enabled, setEnabled] = useState(true);
  return (
    <div className="w-full max-w-full">
      <SettingsCard>
        <SettingRow
          description="Notify when a build fails on main"
          icon={<BellRing aria-hidden="true" className="size-4" />}
          title="Build failure alerts"
        >
          <Switch checked={enabled} label="Example build failure alerts" onChange={setEnabled} />
        </SettingRow>
      </SettingsCard>
    </div>
  );
}
`,
    specimen: <SettingSwitchSpecimen />,
  },
];

function SettingSwitchSpecimen() {
  const [enabled, setEnabled] = useState(true);
  return (
    <div className="w-full max-w-full">
      <SettingsCard>
        <SettingRow
          description="Notify when a build fails on main"
          icon={<BellRing aria-hidden="true" className="size-4" />}
          title="Build failure alerts"
        >
          <Switch checked={enabled} label="Example build failure alerts" onChange={setEnabled} />
        </SettingRow>
      </SettingsCard>
    </div>
  );
}

export const usageFooterExamples: readonly DemoDocExample[] = [
  {
    id: "usage-footer-settled",
    titleKey: "demo.docsB.ufExTokensTitle",
    rationaleKey: "demo.docsB.ufExTokensWhy",
    filename: "UsageFooterSettledTokens.tsx",
    code: `import { UsageFooter, formatTokens } from "@hezhijie0327/zjdesign";
import { ArrowDown, ArrowUp, Database } from "lucide-react";

export function UsageFooterSettledTokens() {
  return (
    <UsageFooter
      model={{ name: "paper-pro-2026", title: "Model reported by API" }}
      outcome={{ text: "Complete", tone: "ok" }}
      segments={[
        { key: "in", icon: <ArrowUp aria-hidden="true" className="size-3" />, title: "Input tokens", value: formatTokens(128400) },
        { key: "out", icon: <ArrowDown aria-hidden="true" className="size-3" />, title: "Output tokens", value: formatTokens(4211) },
        { key: "hit", icon: <Database aria-hidden="true" className="size-3" />, title: "Cached tokens", value: formatTokens(96300) },
      ]}
    />
  );
}
`,
    specimen: (
      <UsageFooter
        model={{ name: "paper-pro-2026", title: "Model reported by API" }}
        outcome={{ text: "Complete", tone: "ok" }}
        segments={[
          {
            key: "in",
            icon: <ArrowUp aria-hidden="true" className="size-3" />,
            title: "Input tokens",
            value: formatTokens(128400),
          },
          {
            key: "out",
            icon: <ArrowDown aria-hidden="true" className="size-3" />,
            title: "Output tokens",
            value: formatTokens(4211),
          },
          {
            key: "hit",
            icon: <Database aria-hidden="true" className="size-3" />,
            title: "Cached tokens",
            value: formatTokens(96300),
          },
        ]}
      />
    ),
  },
  {
    id: "usage-footer-halt-warn",
    titleKey: "demo.docsB.ufExHaltTitle",
    rationaleKey: "demo.docsB.ufExHaltWhy",
    filename: "UsageFooterGuardHalt.tsx",
    code: `import { UsageFooter, formatTokens } from "@hezhijie0327/zjdesign";
import { ArrowUp } from "lucide-react";

export function UsageFooterGuardHalt() {
  return (
    <UsageFooter
      halt={{ label: "Time budget", detail: "Research stopped after reaching the 120s time budget guard." }}
      model={{ name: "paper-air" }}
      outcome={{ text: "Truncated by guard", tone: "warn" }}
      segments={[
        { key: "in", icon: <ArrowUp aria-hidden="true" className="size-3" />, title: "Input tokens", value: formatTokens(900000) },
      ]}
    />
  );
}
`,
    specimen: (
      <UsageFooter
        halt={{ label: "Time budget", detail: "Research stopped after reaching the 120s time budget guard." }}
        model={{ name: "paper-air" }}
        outcome={{ text: "Truncated by guard", tone: "warn" }}
        segments={[
          {
            key: "in",
            icon: <ArrowUp aria-hidden="true" className="size-3" />,
            title: "Input tokens",
            value: formatTokens(900000),
          },
        ]}
      />
    ),
  },
];
