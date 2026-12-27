// Pure serializable DemoDoc payloads — type-only imports only; Node-importable
// with zero JSX or React runtime imports. Generated copy keys live in demo.docsA.*.

import type { DemoDocData } from "../../workbench/demoDocTypes.ts";

export const barListDocData: DemoDocData = {
  componentName: "BarList",
  routeKey: "charts/bar-list",
  sourcePath: "src/matter/Charts/BarList.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsA.blWhen",
    variantGuide: [
      {
        label: "weight",
        noteKey: "demo.docsA.blVarWeight",
      },
      {
        label: "valueLabel",
        noteKey: "demo.docsA.blVarValueLabel",
      },
    ],
  },
  api: {
    props: [
      {
        name: "items",
        type: "Array<{ label: ReactNode; weight: number; valueLabel?: ReactNode }>",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.blPropItems",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.blPropClassName",
      },
    ],
    types: [
      {
        name: "BarList item",
        definition:
          '{ label: ReactNode; weight: number; valueLabel?: ReactNode } — passed to internal BarRow with labelClassName="w-32 text-sm" and valueClassName="w-12"',
      },
    ],
    inheritanceKeys: ["demo.docsA.blInhMeter", "demo.docsA.blInhMeterAria"],
  },
  behavior: ["demo.docsA.blBehColumns", "demo.docsA.blBehValueFallback"],
  related: [
    {
      route: "data/meter",
      label: "Meter",
      noteKey: "demo.docsA.blRelMeter",
    },
    {
      route: "charts/donut-chart",
      label: "DonutChart",
      noteKey: "demo.docsA.blRelDonut",
    },
    {
      route: "charts/pie-chart",
      label: "PieChart",
      noteKey: "demo.docsA.blRelPie",
    },
  ],
};

export const donutChartDocData: DemoDocData = {
  componentName: "DonutChart",
  routeKey: "charts/donut-chart",
  sourcePath: "src/matter/Charts/DonutChart.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsA.donutWhen",
    variantGuide: [
      {
        label: "centerValue / centerLabel",
        noteKey: "demo.docsA.dcVarCenter",
      },
      {
        label: "slice filtering",
        noteKey: "demo.docsA.dcVarFilter",
      },
      {
        label: "CHART_SERIES ramp",
        noteKey: "demo.docsA.dcVarRamp",
      },
    ],
  },
  api: {
    props: [
      {
        name: "data",
        type: "Array<{ label: string; value: number }>",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.donutPropData",
      },
      {
        name: "label",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.donutPropLabel",
      },
      {
        name: "centerValue",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.donutPropCenterValue",
      },
      {
        name: "centerLabel",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.donutPropCenterLabel",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.donutPropClassName",
      },
    ],
    types: [
      {
        name: "Donut slice",
        definition:
          "{ label: string; value: number } — share computed from sum of positive values; total guarded with || 1 when sum is 0",
      },
    ],
    inheritanceKeys: ["demo.docsA.dcInhSlicePath", "demo.docsA.dcInhLegend"],
  },
  behavior: ["demo.docsA.dcBehRounding", "demo.docsA.dcBehFixedRing", "demo.docsA.donutBehNarrowStack"],
  related: [
    {
      route: "charts/pie-chart",
      label: "PieChart",
      noteKey: "demo.docsA.dcRelPie",
    },
    {
      route: "charts/bar-list",
      label: "BarList",
      noteKey: "demo.docsA.dcRelBarList",
    },
    {
      route: "charts/sparkline",
      label: "Sparkline",
      noteKey: "demo.docsA.dcRelSpark",
    },
  ],
};

export const pieChartDocData: DemoDocData = {
  componentName: "PieChart",
  routeKey: "charts/pie-chart",
  sourcePath: "src/matter/Charts/PieChart.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsA.pieWhen",
    variantGuide: [
      {
        label: "solid wedges",
        noteKey: "demo.docsA.pcVarWedge",
      },
      {
        label: "accessible svg",
        noteKey: "demo.docsA.pcVarLabel",
      },
      {
        label: "value filtering",
        noteKey: "demo.docsA.pcVarFilter",
      },
    ],
  },
  api: {
    props: [
      {
        name: "data",
        type: "Array<{ label: string; value: number }>",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.piePropData",
      },
      {
        name: "label",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.piePropLabel",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.piePropClassName",
      },
    ],
    types: [
      {
        name: "Pie slice",
        definition:
          "{ label: string; value: number } — wedges filled with CHART_SERIES[i % CHART_SERIES.length] CSS var fills",
      },
    ],
    inheritanceKeys: ["demo.docsA.pcInhDonutSiblings", "demo.docsA.pcInhSliceTitle"],
  },
  behavior: ["demo.docsA.pcBehSingleFull", "demo.docsA.pcBehLegendHint", "demo.docsA.pieBehNarrowStack"],
  related: [
    {
      route: "charts/donut-chart",
      label: "DonutChart",
      noteKey: "demo.docsA.pcRelDonut",
    },
    {
      route: "charts/bar-list",
      label: "BarList",
      noteKey: "demo.docsA.pcRelBar",
    },
    {
      route: "charts/sparkline",
      label: "Sparkline",
      noteKey: "demo.docsA.pcRelSpark",
    },
  ],
};

export const rangeLineDocData: DemoDocData = {
  componentName: "RangeLine",
  routeKey: "charts/range-line",
  sourcePath: "src/matter/Charts/RangeLine.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsA.rangelineWhen",
    variantGuide: [
      {
        label: "strokeClass / areaClass",
        noteKey: "demo.docsA.rlVarClasses",
      },
      {
        label: "minimum length",
        noteKey: "demo.docsA.rlVarLen",
      },
    ],
  },
  api: {
    props: [
      {
        name: "series",
        type: "number[]",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.rangelinePropSeries",
      },
      {
        name: "strokeClass",
        type: "string",
        defaultValue: '"stroke-accent"',
        noteKey: "demo.docsA.rangelinePropStrokeClass",
      },
      {
        name: "areaClass",
        type: "string",
        defaultValue: '"fill-accent-soft"',
        noteKey: "demo.docsA.rangelinePropAreaClass",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.rangelinePropClassName",
      },
    ],
    inheritanceKeys: ["demo.docsA.rlInhAreaPath", "demo.docsA.rlInhAbsolute"],
  },
  behavior: ["demo.docsA.rlBehPolyStroke", "demo.docsA.rlBehFirstLast"],
  related: [
    {
      route: "charts/segment-line",
      label: "SegmentLine",
      noteKey: "demo.docsA.rlRelSegment",
    },
    {
      route: "charts/sparkline",
      label: "Sparkline",
      noteKey: "demo.docsA.rlRelSpark",
    },
    {
      route: "charts/stat-card",
      label: "StatCard",
      noteKey: "demo.docsA.rlRelStatCard",
    },
  ],
};

export const segmentLineDocData: DemoDocData = {
  componentName: "SegmentLine",
  routeKey: "charts/segment-line",
  sourcePath: "src/matter/Charts/SegmentLine.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsA.seglineWhen",
    variantGuide: [
      {
        label: "reference threshold",
        noteKey: "demo.docsA.slVarRef",
      },
      {
        label: "bullStroke / bearStroke",
        noteKey: "demo.docsA.slVarStrokes",
      },
      {
        label: "Parent frame required",
        noteKey: "demo.docsA.slVarParent",
      },
    ],
  },
  api: {
    props: [
      {
        name: "series",
        type: "number[]",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.seglinePropSeries",
      },
      {
        name: "reference",
        type: "number",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.seglinePropReference",
      },
      {
        name: "bullStroke",
        type: "string",
        defaultValue: '"stroke-ok"',
        noteKey: "demo.docsA.seglinePropBullStroke",
      },
      {
        name: "bearStroke",
        type: "string",
        defaultValue: '"stroke-danger"',
        noteKey: "demo.docsA.seglinePropBearStroke",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.seglinePropClassName",
      },
    ],
    types: [
      {
        name: "Segment run",
        definition:
          "{ above: boolean; points: string[] } — consecutive points sharing above boolean grouped into one <polyline>",
      },
    ],
    inheritanceKeys: ["demo.docsA.slInhScaleMath", "demo.docsA.slInhDecorative"],
  },
  behavior: ["demo.docsA.slBehConnectedRuns", "demo.docsA.slBehStrokeWidth"],
  related: [
    {
      route: "charts/range-line",
      label: "RangeLine",
      noteKey: "demo.docsA.slRelRange",
    },
    {
      route: "charts/sparkline",
      label: "Sparkline",
      noteKey: "demo.docsA.slRelSpark",
    },
    {
      route: "charts/stat-card",
      label: "StatCard",
      noteKey: "demo.docsA.slRelStatCard",
    },
  ],
};

export const sparklineAreaDocData: DemoDocData = {
  componentName: "Sparkline",
  routeKey: "charts/area-chart",
  sourcePath: "src/matter/Charts/Sparkline.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsA.areaWhen",
    variantGuide: [
      {
        label: 'variant="area"',
        noteKey: "demo.docsA.areaVarArea",
      },
      {
        label: 'variant="line"',
        noteKey: "demo.docsA.areaVarLine",
      },
      {
        label: "zero-floor scale",
        noteKey: "demo.docsA.areaVarScale",
      },
    ],
  },
  api: {
    props: [
      {
        name: "data",
        type: "number[]",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.areaPropData",
      },
      {
        name: "label",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.areaPropLabel",
      },
      {
        name: "variant",
        type: "SparklineVariant",
        typeDetail: '"line" | "area" | "bars"',
        defaultValue: '"line"',
        noteKey: "demo.docsA.areaPropVariant",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.areaPropClassName",
      },
    ],
    types: [
      {
        name: "SparklineVariant",
        definition: '"line" | "area" | "bars"',
      },
    ],
    inheritanceKeys: ["demo.docsA.areaInhRetiredName", "demo.docsA.areaInhPreserve"],
  },
  behavior: ["demo.docsA.areaBehStrokeWidth", "demo.docsA.areaBehPaintOrder"],
  related: [
    {
      route: "charts/sparkline",
      label: "Sparkline",
      noteKey: "demo.docsA.areaRelSparkline",
    },
    {
      route: "charts/range-line",
      label: "RangeLine",
      noteKey: "demo.docsA.areaRelRangeLine",
    },
    {
      route: "charts/stat-card",
      label: "StatCard",
      noteKey: "demo.docsA.areaRelStatCard",
    },
  ],
};

export const sparklineDocData: DemoDocData = {
  componentName: "Sparkline",
  routeKey: "charts/sparkline",
  sourcePath: "src/matter/Charts/Sparkline.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsA.sparkWhen",
    variantGuide: [
      {
        label: 'variant="line"',
        noteKey: "demo.docsA.sparkVarLine",
      },
      {
        label: 'variant="area"',
        noteKey: "demo.docsA.sparkVarArea",
      },
      {
        label: 'variant="bars"',
        noteKey: "demo.docsA.sparkVarBars",
      },
      {
        label: "className",
        noteKey: "demo.docsA.sparkVarClass",
      },
    ],
  },
  api: {
    props: [
      {
        name: "data",
        type: "number[]",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.sparkPropData",
      },
      {
        name: "label",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.sparkPropLabel",
      },
      {
        name: "variant",
        type: "SparklineVariant",
        typeDetail: '"line" | "area" | "bars"',
        defaultValue: '"line"',
        noteKey: "demo.docsA.sparkPropVariant",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.sparkPropClassName",
      },
    ],
    types: [
      {
        name: "SparklineVariant",
        definition: '"line" | "area" | "bars"',
      },
    ],
    inheritanceKeys: ["demo.docsA.sparkInhScaleBox", "demo.docsA.sparkInhSpanGuard"],
  },
  behavior: ["demo.docsA.sparkBehStrokeVars", "demo.docsA.sparkBehBarsGeom", "demo.docsA.sparkBehVectorStroke"],
  related: [
    {
      route: "charts/stat-card",
      label: "StatCard",
      noteKey: "demo.docsA.sparkRelStatCard",
    },
    {
      route: "charts/range-line",
      label: "RangeLine",
      noteKey: "demo.docsA.sparkRelRange",
    },
    {
      route: "charts/bar-list",
      label: "BarList",
      noteKey: "demo.docsA.sparkRelBarList",
    },
    {
      route: "charts/donut-chart",
      label: "DonutChart",
      noteKey: "demo.docsA.sparkRelDonut",
    },
  ],
};

export const statCardDocData: DemoDocData = {
  componentName: "StatCard",
  routeKey: "charts/stat-card",
  sourcePath: "src/matter/Charts/StatCard.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsA.statcWhen",
    variantGuide: [
      {
        label: "delta sign rule",
        noteKey: "demo.docsA.scVarDelta",
      },
      {
        label: "trend",
        noteKey: "demo.docsA.scVarTrend",
      },
      {
        label: "value (string)",
        noteKey: "demo.docsA.scVarValue",
      },
    ],
  },
  api: {
    props: [
      {
        name: "value",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.statcPropValue",
      },
      {
        name: "label",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.statcPropLabel",
      },
      {
        name: "icon",
        type: "ReactNode",
        defaultValue: "undefined",
        noteKey: "demo.docsA.statcPropIcon",
      },
      {
        name: "delta",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.statcPropDelta",
      },
      {
        name: "trend",
        type: "number[]",
        defaultValue: "undefined",
        noteKey: "demo.docsA.statcPropTrend",
      },
      {
        name: "trendLabel",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.statcPropTrendLabel",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.statcPropClassName",
      },
    ],
    inheritanceKeys: ["demo.docsA.scInhNoFrame", "demo.docsA.scInhInnerSpark"],
  },
  behavior: ["demo.docsA.scBehDeltaOrder", "demo.docsA.scBehTrendA11y"],
  related: [
    {
      route: "charts/sparkline",
      label: "Sparkline",
      noteKey: "demo.docsA.scRelSpark",
    },
    {
      route: "data/statistic",
      label: "Statistic",
      noteKey: "demo.docsA.scRelStat",
    },
    {
      route: "data/dashboard-parts",
      label: "Dashboard primitives",
      noteKey: "demo.docsA.scRelDash",
    },
  ],
};
