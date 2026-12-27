// JSX scenario examples for charts.tsx component routes — imported ONLY by
// the lazy charts demo chunk. Deterministic pure SVG markup (no random data).

import { BarList, DonutChart, PieChart, RangeLine, SegmentLine, Sparkline, StatCard } from "@hezhijie0327/zjdesign";
import { Clock, Database, Gauge } from "lucide-react";
import type { DemoDocExample } from "../../workbench/demoDocTypes.ts";

const TREND_SERIES = [12, 18, 9, 24, 16, 30, 22, 35];

// -------------------------------------------------------------- Sparkline

function SparklineTrioSpecimen() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <div className="space-y-1">
        <Sparkline data={TREND_SERIES} label="Line trend" variant="line" />
        <span className="font-mono text-xs text-ink-3">line</span>
      </div>
      <div className="space-y-1">
        <Sparkline data={TREND_SERIES} label="Area trend" variant="area" />
        <span className="font-mono text-xs text-ink-3">area</span>
      </div>
      <div className="space-y-1">
        <Sparkline data={TREND_SERIES} label="Bars trend" variant="bars" />
        <span className="font-mono text-xs text-ink-3">bars</span>
      </div>
    </div>
  );
}

const SPARK_TRIO_CODE = `import { Sparkline } from "@hezhijie0327/zjdesign";

export function SparklineVariantTrio() {
  const data = [12, 18, 9, 24, 16, 30, 22, 35];
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <div className="space-y-1">
        <Sparkline data={data} label="Line trend" variant="line" />
        <span className="font-mono text-xs text-ink-3">line</span>
      </div>
      <div className="space-y-1">
        <Sparkline data={data} label="Area trend" variant="area" />
        <span className="font-mono text-xs text-ink-3">area</span>
      </div>
      <div className="space-y-1">
        <Sparkline data={data} label="Bars trend" variant="bars" />
        <span className="font-mono text-xs text-ink-3">bars</span>
      </div>
    </div>
  );
}
`;

function SparklineHeightSpecimen() {
  return <Sparkline className="h-24" data={TREND_SERIES} label="Tall line trend" />;
}

const SPARK_HEIGHT_CODE = `import { Sparkline } from "@hezhijie0327/zjdesign";

export function SparklineCustomHeight() {
  const data = [12, 18, 9, 24, 16, 30, 22, 35];
  return <Sparkline className="h-24" data={data} label="Tall line trend" />;
}
`;

export const sparklineDocExamples: readonly DemoDocExample[] = [
  {
    id: "variant-trio",
    filename: "SparklineVariantTrio.tsx",
    titleKey: "demo.docsA.sparkExVariantTrioTitle",
    rationaleKey: "demo.docsA.sparkExVariantTrioWhy",
    code: SPARK_TRIO_CODE,
    specimen: <SparklineTrioSpecimen />,
  },
  {
    id: "custom-height",
    filename: "SparklineCustomHeight.tsx",
    titleKey: "demo.docsA.sparkExCustomHeightTitle",
    rationaleKey: "demo.docsA.sparkExCustomHeightWhy",
    code: SPARK_HEIGHT_CODE,
    specimen: <SparklineHeightSpecimen />,
  },
];

// ------------------------------------------- area-chart → Sparkline area

function SparklineAreaFillSpecimen() {
  return <Sparkline className="h-16" data={[10, 22, 18, 36, 31, 48]} label="Area traffic trend" variant="area" />;
}

const AREA_FILL_CODE = `import { Sparkline } from "@hezhijie0327/zjdesign";

export function SparklineAreaTrendFill() {
  return <Sparkline className="h-16" data={[10, 22, 18, 36, 31, 48]} label="Area traffic trend" variant="area" />;
}
`;

function SparklineAreaVsLineSpecimen() {
  const data = [14, 19, 12, 27, 24, 38];
  return (
    <div className="space-y-4">
      <Sparkline data={data} label="Area comparison" variant="area" />
      <Sparkline data={data} label="Line comparison" variant="line" />
    </div>
  );
}

const AREA_VS_LINE_CODE = `import { Sparkline } from "@hezhijie0327/zjdesign";

export function SparklineAreaVsLine() {
  const data = [14, 19, 12, 27, 24, 38];
  return (
    <div className="space-y-4">
      <Sparkline data={data} label="Area comparison" variant="area" />
      <Sparkline data={data} label="Line comparison" variant="line" />
    </div>
  );
}
`;

export const sparklineAreaDocExamples: readonly DemoDocExample[] = [
  {
    id: "area-trend",
    filename: "SparklineAreaTrendFill.tsx",
    titleKey: "demo.docsA.areaExAreaTrendTitle",
    rationaleKey: "demo.docsA.areaExAreaTrendWhy",
    code: AREA_FILL_CODE,
    specimen: <SparklineAreaFillSpecimen />,
  },
  {
    id: "area-vs-line",
    filename: "SparklineAreaVsLine.tsx",
    titleKey: "demo.docsA.areaExAreaVsLineTitle",
    rationaleKey: "demo.docsA.areaExAreaVsLineWhy",
    code: AREA_VS_LINE_CODE,
    specimen: <SparklineAreaVsLineSpecimen />,
  },
];

// --------------------------------------------------------------- StatCard

const SC_TREND = [42, 48, 44, 61, 58, 72];

function StatCardRowSpecimen() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <StatCard
        delta="-12.4%"
        icon={<Database aria-hidden="true" className="size-4 text-ink-3" />}
        label="Total queries"
        trend={SC_TREND}
        trendLabel="Queries trend"
        value="112,235"
      />
      <StatCard
        delta="+3.1%"
        icon={<Gauge aria-hidden="true" className="size-4 text-ink-3" />}
        label="Cache hits"
        trend={SC_TREND}
        value="94.2%"
      />
      <StatCard
        icon={<Clock aria-hidden="true" className="size-4 text-ink-3" />}
        label="Median latency"
        value="24.6 ms"
      />
    </div>
  );
}

const STATCARD_ROW_CODE = `import { StatCard } from "@hezhijie0327/zjdesign";
import { Clock, Database, Gauge } from "lucide-react";

export function StatCardDashboardRow() {
  const trend = [42, 48, 44, 61, 58, 72];
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <StatCard
        delta="-12.4%"
        icon={<Database aria-hidden="true" className="size-4 text-ink-3" />}
        label="Total queries"
        trend={trend}
        trendLabel="Queries trend"
        value="112,235"
      />
      <StatCard
        delta="+3.1%"
        icon={<Gauge aria-hidden="true" className="size-4 text-ink-3" />}
        label="Cache hits"
        trend={trend}
        value="94.2%"
      />
      <StatCard icon={<Clock aria-hidden="true" className="size-4 text-ink-3" />} label="Median latency" value="24.6 ms" />
    </div>
  );
}
`;

function StatCardDeltaSpecimen() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <StatCard delta="-2.5%" label="Churn" value="2.5%" />
      <StatCard delta="+0.4%" label="Growth" value="12.4k" />
      <StatCard delta="0.0%" label="Flat rate" value="100" />
    </div>
  );
}

const STATCARD_DELTA_CODE = `import { StatCard } from "@hezhijie0327/zjdesign";

export function StatCardDeltaSignRules() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <StatCard delta="-2.5%" label="Churn" value="2.5%" />
      <StatCard delta="+0.4%" label="Growth" value="12.4k" />
      <StatCard delta="0.0%" label="Flat rate" value="100" />
    </div>
  );
}
`;

export const statCardDocExamples: readonly DemoDocExample[] = [
  {
    id: "dashboard-row",
    filename: "StatCardDashboardRow.tsx",
    titleKey: "demo.docsA.statcExDashboardRowTitle",
    rationaleKey: "demo.docsA.statcExDashboardRowWhy",
    code: STATCARD_ROW_CODE,
    specimen: <StatCardRowSpecimen />,
  },
  {
    id: "delta-sign",
    filename: "StatCardDeltaSignRules.tsx",
    titleKey: "demo.docsA.statcExDeltaSignTitle",
    rationaleKey: "demo.docsA.statcExDeltaSignWhy",
    code: STATCARD_DELTA_CODE,
    specimen: <StatCardDeltaSpecimen />,
  },
];

// ---------------------------------------------------------------- BarList

function BarListSourcesSpecimen() {
  return (
    <BarList
      items={[
        { label: "blog.hezhijie.dev", weight: 48210 },
        { label: "kvm.hezhijie.dev", weight: 31405 },
        { label: "search.hezhijie.dev", weight: 22867 },
      ]}
    />
  );
}

const BARLIST_SOURCES_CODE = `import { BarList } from "@hezhijie0327/zjdesign";

export function BarListSourceWeights() {
  return (
    <BarList
      items={[
        { label: "blog.hezhijie.dev", weight: 48210 },
        { label: "kvm.hezhijie.dev", weight: 31405 },
        { label: "search.hezhijie.dev", weight: 22867 },
      ]}
    />
  );
}
`;

function BarListCustomLabelsSpecimen() {
  return (
    <BarList
      items={[
        { label: "cached-hits", valueLabel: "84%", weight: 84 },
        { label: "zero-hits-source", valueLabel: "0%", weight: 0 },
        { label: "origin-miss", valueLabel: "12%", weight: 12 },
      ]}
    />
  );
}

const BARLIST_CUSTOM_CODE = `import { BarList } from "@hezhijie0327/zjdesign";

export function BarListCustomValueLabels() {
  return (
    <BarList
      items={[
        { label: "cached-hits", valueLabel: "84%", weight: 84 },
        { label: "zero-hits-source", valueLabel: "0%", weight: 0 },
        { label: "origin-miss", valueLabel: "12%", weight: 12 },
      ]}
    />
  );
}
`;

export const barListDocExamples: readonly DemoDocExample[] = [
  {
    id: "source-weights",
    filename: "BarListSourceWeights.tsx",
    titleKey: "demo.docsA.blExSourceWeightsTitle",
    rationaleKey: "demo.docsA.blExSourceWeightsWhy",
    code: BARLIST_SOURCES_CODE,
    specimen: <BarListSourcesSpecimen />,
  },
  {
    id: "custom-labels-zero",
    filename: "BarListCustomValueLabels.tsx",
    titleKey: "demo.docsA.blExCustomLabelsZeroTitle",
    rationaleKey: "demo.docsA.blExCustomLabelsZeroWhy",
    code: BARLIST_CUSTOM_CODE,
    specimen: <BarListCustomLabelsSpecimen />,
  },
];

// ------------------------------------------------------------- DonutChart

function DonutTrafficSpecimen() {
  return (
    <DonutChart
      className="flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:gap-6"
      centerLabel="Requests"
      centerValue="11.1k"
      data={[
        { label: "blog", value: 4210 },
        { label: "search", value: 3155 },
        { label: "kvm", value: 1980 },
        { label: "studio", value: 1122 },
      ]}
      label="Traffic share by site"
    />
  );
}

const DONUT_TRAFFIC_CODE = `import { DonutChart } from "@hezhijie0327/zjdesign";

export function DonutChartTrafficShare() {
  return (
    <DonutChart
      className="flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:gap-6"
      centerLabel="Requests"
      centerValue="11.1k"
      data={[
        { label: "blog", value: 4210 },
        { label: "search", value: 3155 },
        { label: "kvm", value: 1980 },
        { label: "studio", value: 1122 },
      ]}
      label="Traffic share by site"
    />
  );
}
`;

function DonutFilterSpecimen() {
  return (
    <DonutChart
      className="flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:gap-6"
      centerLabel="Should hide"
      data={[
        { label: "Alpha", value: 40 },
        { label: "ZeroOnly", value: 0 },
        { label: "NegativeOnly", value: -8 },
        { label: "Beta", value: 60 },
      ]}
      label="Filtered donut"
    />
  );
}

const DONUT_FILTER_CODE = `import { DonutChart } from "@hezhijie0327/zjdesign";

export function DonutChartZeroFilterCenterLabel() {
  return (
    <DonutChart
      className="flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:gap-6"
      centerLabel="Should hide"
      data={[
        { label: "Alpha", value: 40 },
        { label: "ZeroOnly", value: 0 },
        { label: "NegativeOnly", value: -8 },
        { label: "Beta", value: 60 },
      ]}
      label="Filtered donut"
    />
  );
}
`;

export const donutChartDocExamples: readonly DemoDocExample[] = [
  {
    id: "traffic-share",
    filename: "DonutChartTrafficShare.tsx",
    titleKey: "demo.docsA.donutExTrafficShareTitle",
    rationaleKey: "demo.docsA.donutExTrafficShareWhy",
    code: DONUT_TRAFFIC_CODE,
    specimen: <DonutTrafficSpecimen />,
  },
  {
    id: "zero-filter-centerlabel",
    filename: "DonutChartZeroFilterCenterLabel.tsx",
    titleKey: "demo.docsA.donutExZeroFilterCenterlabelTitle",
    rationaleKey: "demo.docsA.donutExZeroFilterCenterlabelWhy",
    code: DONUT_FILTER_CODE,
    specimen: <DonutFilterSpecimen />,
  },
];

// -------------------------------------------------------------- PieChart

function PieWedgesSpecimen() {
  return (
    <PieChart
      className="flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:gap-6"
      data={[
        { label: "web", value: 52 },
        { label: "api", value: 28 },
        { label: "cli", value: 14 },
        { label: "other", value: 6 },
      ]}
      label="Traffic by client surface"
    />
  );
}

const PIE_WEDGES_CODE = `import { PieChart } from "@hezhijie0327/zjdesign";

export function PieChartCategoryWedges() {
  return (
    <PieChart
     className="flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:gap-6"
      data={[
        { label: "web", value: 52 },
        { label: "api", value: 28 },
        { label: "cli", value: 14 },
        { label: "other", value: 6 },
      ]}
      label="Traffic by client surface"
    />
  );
}
`;

function PieZeroSpecimen() {
  return (
    <PieChart
      className="flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:gap-6"
      data={[
        { label: "Included", value: 30 },
        { label: "ZeroSlice", value: 0 },
        { label: "AlsoIncluded", value: 70 },
      ]}
      label="Filtered pie"
    />
  );
}

const PIE_ZERO_CODE = `import { PieChart } from "@hezhijie0327/zjdesign";

export function PieChartZeroSliceDrop() {
  return (
    <PieChart
     className="flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:gap-6"
      data={[
        { label: "Included", value: 30 },
        { label: "ZeroSlice", value: 0 },
        { label: "AlsoIncluded", value: 70 },
      ]}
      label="Filtered pie"
    />
  );
}
`;

export const pieChartDocExamples: readonly DemoDocExample[] = [
  {
    id: "category-wedges",
    filename: "PieChartCategoryWedges.tsx",
    titleKey: "demo.docsA.pieExCategoryWedgesTitle",
    rationaleKey: "demo.docsA.pieExCategoryWedgesWhy",
    code: PIE_WEDGES_CODE,
    specimen: <PieWedgesSpecimen />,
  },
  {
    id: "zero-slice-drop",
    filename: "PieChartZeroSliceDrop.tsx",
    titleKey: "demo.docsA.pieExZeroSliceDropTitle",
    rationaleKey: "demo.docsA.pieExZeroSliceDropWhy",
    code: PIE_ZERO_CODE,
    specimen: <PieZeroSpecimen />,
  },
];

// ------------------------------------------------------------ SegmentLine

function SegmentCrossSpecimen() {
  return (
    <div className="relative h-32 w-full rounded-field border border-line bg-surface p-2">
      <SegmentLine reference={100} series={[100, 108, 95, 104, 112, 92]} />
    </div>
  );
}

const SEG_CROSS_CODE = `import { SegmentLine } from "@hezhijie0327/zjdesign";

export function SegmentLineThresholdCross() {
  return (
    <div className="relative h-32 w-full rounded-field border border-line bg-surface p-2">
      <SegmentLine reference={100} series={[100, 108, 95, 104, 112, 92]} />
    </div>
  );
}
`;

function SegmentRedUpSpecimen() {
  return (
    <div className="relative h-32 w-full rounded-field border border-line bg-surface p-2">
      <SegmentLine
        bearStroke="stroke-ok"
        bullStroke="stroke-danger"
        reference={100}
        series={[100, 108, 95, 104, 112, 92]}
      />
    </div>
  );
}

const SEG_REDUP_CODE = `import { SegmentLine } from "@hezhijie0327/zjdesign";

export function SegmentLineRedUpConvention() {
  return (
    <div className="relative h-32 w-full rounded-field border border-line bg-surface p-2">
      <SegmentLine bearStroke="stroke-ok" bullStroke="stroke-danger" reference={100} series={[100, 108, 95, 104, 112, 92]} />
    </div>
  );
}
`;

export const segmentLineDocExamples: readonly DemoDocExample[] = [
  {
    id: "threshold-cross",
    filename: "SegmentLineThresholdCross.tsx",
    titleKey: "demo.docsA.seglineExThresholdCrossTitle",
    rationaleKey: "demo.docsA.seglineExThresholdCrossWhy",
    code: SEG_CROSS_CODE,
    specimen: <SegmentCrossSpecimen />,
  },
  {
    id: "red-up-locale",
    filename: "SegmentLineRedUpConvention.tsx",
    titleKey: "demo.docsA.seglineExRedUpLocaleTitle",
    rationaleKey: "demo.docsA.seglineExRedUpLocaleWhy",
    code: SEG_REDUP_CODE,
    specimen: <SegmentRedUpSpecimen />,
  },
];

// -------------------------------------------------------------- RangeLine

function RangeDefaultSpecimen() {
  return (
    <div className="relative h-32 w-full rounded-field border border-line bg-surface">
      <RangeLine series={[42, 58, 51, 74, 66, 38]} />
    </div>
  );
}

const RANGE_DEFAULT_CODE = `import { RangeLine } from "@hezhijie0327/zjdesign";

export function RangeLineDefaultArea() {
  return (
    <div className="relative h-32 w-full rounded-field border border-line bg-surface">
      <RangeLine series={[42, 58, 51, 74, 66, 38]} />
    </div>
  );
}
`;

function RangeNullSpecimen() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <div className="space-y-2">
        <div className="relative h-24 rounded-field border border-line bg-surface">
          <RangeLine series={[42]} />
        </div>
        <p className="font-mono text-xs text-ink-3">1 point → null</p>
      </div>
      <div className="space-y-2">
        <div className="relative h-24 rounded-field border border-line bg-surface">
          <RangeLine areaClass="fill-surface-2" series={[12, 28, 19]} strokeClass="stroke-accent-strong" />
        </div>
        <p className="font-mono text-xs text-ink-3">3 points + custom classes</p>
      </div>
    </div>
  );
}

const RANGE_NULL_CODE = `import { RangeLine } from "@hezhijie0327/zjdesign";

export function RangeLineSingleNullCustom() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <div className="space-y-2">
        <div className="relative h-24 rounded-field border border-line bg-surface">
          <RangeLine series={[42]} />
        </div>
        <p className="font-mono text-xs text-ink-3">1 point → null</p>
      </div>
      <div className="space-y-2">
        <div className="relative h-24 rounded-field border border-line bg-surface">
          <RangeLine areaClass="fill-surface-2" series={[12, 28, 19]} strokeClass="stroke-accent-strong" />
        </div>
        <p className="font-mono text-xs text-ink-3">3 points + custom classes</p>
      </div>
    </div>
  );
}
`;

export const rangeLineDocExamples: readonly DemoDocExample[] = [
  {
    id: "default-area",
    filename: "RangeLineDefaultArea.tsx",
    titleKey: "demo.docsA.rangelineExDefaultAreaTitle",
    rationaleKey: "demo.docsA.rangelineExDefaultAreaWhy",
    code: RANGE_DEFAULT_CODE,
    specimen: <RangeDefaultSpecimen />,
  },
  {
    id: "single-null-custom",
    filename: "RangeLineSingleNullCustom.tsx",
    titleKey: "demo.docsA.rangelineExSingleNullCustomTitle",
    rationaleKey: "demo.docsA.rangelineExSingleNullCustomWhy",
    code: RANGE_NULL_CODE,
    specimen: <RangeNullSpecimen />,
  },
];
