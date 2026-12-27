// Pure serializable documentation data for all 18 component-role routes in
// charts2.tsx. Every chart renders from root "." with inline Tailwind/CSS-var
// surfaces and imports zero fragments.ts constants (so materials sections are
// intentionally omitted on chart docs rather than padded with empty chips).
// Depth policy: simple chart galleries get concise Overview + Playground +
// behavior + related; LineChart, BarChart, Sparkline (DataBars) and Gauge add
// compact source-verified API or examples where genuinely additive.

import type { DemoDocData } from "../../workbench/demoDocTypes.ts";

export const lineChartDocData = {
  componentName: "LineChart",
  routeKey: "charts/line-chart",
  sourcePath: "src/matter/Charts/LineChart.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsC.cLineWhen",
    variantGuide: [
      { label: "series + label", noteKey: "demo.docsC.cLineVarSeries" },
      { label: "labels", noteKey: "demo.docsC.cLineVarLabels" },
      { label: "domain", noteKey: "demo.docsC.cLineVarDomain" },
      { label: "Legend (sibling)", noteKey: "demo.docsC.cLineVarLegend" },
    ],
  },
  api: {
    props: [
      {
        name: "series",
        type: "readonly LineSeries[]",
        typeDetail: "LineSeries = { name: string; values: number[] }",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.cLinePropSeries",
      },
      {
        name: "label",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.cLinePropLabel",
      },
      {
        name: "labels",
        type: "readonly string[]",
        defaultValue: "—",
        noteKey: "demo.docsC.cLinePropLabels",
      },
      {
        name: "domain",
        type: "number[]",
        defaultValue: "—",
        noteKey: "demo.docsC.cLinePropDomain",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.cLinePropClassName",
      },
    ],
    inheritanceKeys: ["demo.docsC.cLineInherit"],
  },
  behavior: [
    "demo.docsC.cLineBehScalePool",
    "demo.docsC.cLineBehGeometry",
    "demo.docsC.cLineBehAutoLegend",
    "demo.docsC.cLineBehHoverTooltip",
    "demo.docsC.cLineBehXLabels",
    "demo.docsC.cLineBehLegendItems",
    "demo.docsC.cLineBehLegendReversed",
  ],
  related: [
    { route: "charts/bar-chart", label: "BarChart", noteKey: "demo.docsC.cRelBarChart" },
    { route: "charts/composed-chart", label: "ComposedChart", noteKey: "demo.docsC.cRelComposed" },
    { route: "charts/scatter-chart", label: "ScatterChart", noteKey: "demo.docsC.cRelScatter" },
  ],
} satisfies DemoDocData;

export const barChartDocData = {
  componentName: "BarChart",
  routeKey: "charts/bar-chart",
  sourcePath: "src/matter/Charts/BarChart.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsC.cBarWhen",
    variantGuide: [
      { label: "labels (groups)", noteKey: "demo.docsC.cBarVarLabels" },
      { label: "series (grouped)", noteKey: "demo.docsC.cBarVarSeries" },
      { label: "non-negative domain", noteKey: "demo.docsC.cBarVarDomain" },
    ],
  },
  api: {
    props: [
      {
        name: "labels",
        type: "readonly string[]",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.cBarPropLabels",
      },
      {
        name: "series",
        type: "readonly BarSeries[]",
        typeDetail: "BarSeries = { name: string; values: number[] }",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.cBarPropSeries",
      },
      {
        name: "label",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.cBarPropLabel",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.cBarPropClassName",
      },
    ],
    inheritanceKeys: ["demo.docsC.cBarInherit"],
  },
  behavior: [
    "demo.docsC.cBarBehScale",
    "demo.docsC.cBarBehNegativeClamp",
    "demo.docsC.cBarBehGeometry",
    "demo.docsC.cBarBehTitlesAndLegend",
    "demo.docsC.cBarBehXLabels",
  ],
  related: [
    { route: "charts/line-chart", label: "LineChart", noteKey: "demo.docsC.cRelLineChart" },
    { route: "charts/composed-chart", label: "ComposedChart", noteKey: "demo.docsC.cRelComposed" },
    { route: "charts/bar-list", label: "BarList", noteKey: "demo.docsC.cRelBarList" },
  ],
} satisfies DemoDocData;

export const composedChartDocData = {
  componentName: "ComposedChart",
  routeKey: "charts/composed-chart",
  sourcePath: "src/matter/Charts/ComposedChart.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsC.cCompWhen",
    variantGuide: [
      { label: "bars (ground)", noteKey: "demo.docsC.cCompVarBars" },
      { label: "lines (overlay)", noteKey: "demo.docsC.cCompVarLines" },
      { label: "shared y scale", noteKey: "demo.docsC.cCompVarSharedScale" },
    ],
  },
  behavior: [
    "demo.docsC.cCompBehSharedScale",
    "demo.docsC.cCompBehBarOrderAndColors",
    "demo.docsC.cCompBehLineNoTitles",
    "demo.docsC.cCompBehLegendSlots",
    "demo.docsC.cCompBehLabelsSlots",
  ],
  related: [
    { route: "charts/line-chart", label: "LineChart", noteKey: "demo.docsC.cRelLineChart" },
    { route: "charts/bar-chart", label: "BarChart", noteKey: "demo.docsC.cRelBarChart" },
    { route: "charts/scatter-chart", label: "ScatterChart", noteKey: "demo.docsC.cRelScatter" },
  ],
} satisfies DemoDocData;

export const radarChartDocData = {
  componentName: "RadarChart",
  routeKey: "charts/radar-chart",
  sourcePath: "src/matter/Charts/RadarChart.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsC.cRadarWhen",
    variantGuide: [
      { label: "axes (spokes)", noteKey: "demo.docsC.cRadarVarAxes" },
      { label: "series values (0–1)", noteKey: "demo.docsC.cRadarVarSeries" },
      { label: "built-in side Legend", noteKey: "demo.docsC.cRadarVarLegend" },
    ],
  },
  behavior: [
    "demo.docsC.cRadarBehClampAndRings",
    "demo.docsC.cRadarBehClockwiseOrder",
    "demo.docsC.cRadarBehFillAndTitle",
    "demo.docsC.cRadarBehSquareSvg",
    "demo.docsC.cRadarBehAxisFooter",
  ],
  related: [
    { route: "charts/line-chart", label: "LineChart", noteKey: "demo.docsC.cRelLineChart" },
    { route: "charts/heatmap", label: "HeatmapChart", noteKey: "demo.docsC.cRelHeatmap" },
    { route: "charts/donut-chart", label: "DonutChart", noteKey: "demo.docsC.cRelDonut" },
  ],
} satisfies DemoDocData;

export const scatterChartDocData = {
  componentName: "ScatterChart",
  routeKey: "charts/scatter-chart",
  sourcePath: "src/matter/Charts/ScatterChart.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsC.cScatWhen",
    variantGuide: [
      { label: "series points", noteKey: "demo.docsC.cScatVarPoints" },
      { label: "xLabel / yLabel", noteKey: "demo.docsC.cScatVarAxisLabels" },
      { label: "className on svg", noteKey: "demo.docsC.cScatVarClassName" },
    ],
  },
  behavior: [
    "demo.docsC.cScatBehIndependentAxes",
    "demo.docsC.cScatBehEqualValuesEdge",
    "demo.docsC.cScatBehDotsAndTitles",
    "demo.docsC.cScatBehAspectMeet",
    "demo.docsC.cScatBehClassOnSvg",
    "demo.docsC.cScatBehCaptionsLegend",
  ],
  related: [
    { route: "charts/line-chart", label: "LineChart", noteKey: "demo.docsC.cRelLineChart" },
    { route: "charts/composed-chart", label: "ComposedChart", noteKey: "demo.docsC.cRelComposed" },
    { route: "charts/radar-chart", label: "RadarChart", noteKey: "demo.docsC.cRelRadar" },
  ],
} satisfies DemoDocData;

export const heatmapChartDocData = {
  componentName: "HeatmapChart",
  routeKey: "charts/heatmap",
  sourcePath: "src/matter/Charts/HeatmapChart.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsC.cHeatWhen",
    variantGuide: [
      { label: "rows × columns", noteKey: "demo.docsC.cHeatVarMatrix" },
      { label: "values (caller 0–1)", noteKey: "demo.docsC.cHeatVarValues" },
      { label: "native table a11y", noteKey: "demo.docsC.cHeatVarTable" },
    ],
  },
  behavior: [
    "demo.docsC.cHeatBehContinuousMix",
    "demo.docsC.cHeatBehRawTitle",
    "demo.docsC.cHeatBehTableSemantics",
    "demo.docsC.cHeatBehOverflowX",
  ],
  related: [
    { route: "charts/tracker", label: "Tracker", noteKey: "demo.docsC.cRelTracker" },
    { route: "charts/treemap", label: "TreemapChart", noteKey: "demo.docsC.cRelTreemap" },
    { route: "charts/radar-chart", label: "RadarChart", noteKey: "demo.docsC.cRelRadar" },
  ],
} satisfies DemoDocData;

export const treemapChartDocData = {
  componentName: "TreemapChart",
  routeKey: "charts/treemap",
  sourcePath: "src/matter/Charts/TreemapChart.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsC.cTreeWhen",
    variantGuide: [
      { label: "1D weighted strip (not 2D)", noteKey: "demo.docsC.cTreeVarStrip" },
      { label: "share readout", noteKey: "demo.docsC.cTreeVarShare" },
      { label: "swatch + paper tile", noteKey: "demo.docsC.cTreeVarSwatch" },
    ],
  },
  behavior: [
    "demo.docsC.cTreeBehStripWidths",
    "demo.docsC.cTreeBehGapsAndNegatives",
    "demo.docsC.cTreeBehHeightClass",
    "demo.docsC.cTreeBehTileContrast",
  ],
  related: [
    { route: "charts/heatmap", label: "HeatmapChart", noteKey: "demo.docsC.cRelHeatmap" },
    { route: "charts/sankey", label: "SankeyChart", noteKey: "demo.docsC.cRelSankey" },
    { route: "charts/bar-list", label: "BarList", noteKey: "demo.docsC.cRelBarList" },
  ],
} satisfies DemoDocData;

export const funnelChartDocData = {
  componentName: "FunnelChart",
  routeKey: "charts/funnel",
  sourcePath: "src/matter/Charts/FunnelChart.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsC.cFunWhen",
    variantGuide: [
      { label: "share of stage 0", noteKey: "demo.docsC.cFunVarShareFirst" },
      { label: "minFill 8% floor", noteKey: "demo.docsC.cFunVarMinFill" },
      { label: "raw value readout", noteKey: "demo.docsC.cFunVarReadout" },
    ],
  },
  behavior: [
    "demo.docsC.cFunBehShareOfFirst",
    "demo.docsC.cFunBehEightPercentSliver",
    "demo.docsC.cFunBehUnclampedText",
    "demo.docsC.cFunBehBarRowRoles",
    "demo.docsC.cFunBehEmptyStages",
  ],
  related: [
    { route: "charts/accuracy", label: "AccuracyBarChart", noteKey: "demo.docsC.cRelAccuracy" },
    { route: "charts/bar-list", label: "BarList", noteKey: "demo.docsC.cRelBarList" },
    { route: "charts/gauge", label: "GaugeChart", noteKey: "demo.docsC.cRelGauge" },
  ],
} satisfies DemoDocData;

export const gaugeChartDocData = {
  componentName: "GaugeChart",
  routeKey: "charts/gauge",
  sourcePath: "src/matter/Charts/GaugeChart.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsC.cGaugeWhen",
    variantGuide: [
      { label: "value (0–1)", noteKey: "demo.docsC.cGaugeVarValue" },
      { label: "unit caption suffix", noteKey: "demo.docsC.cGaugeVarUnit" },
      { label: "ticks (default 10)", noteKey: "demo.docsC.cGaugeVarTicks" },
    ],
  },
  behavior: [
    "demo.docsC.cGaugeBehValuePercent",
    "demo.docsC.cGaugeBehTicksPlusOne",
    "demo.docsC.cGaugeBehFigureAria",
    "demo.docsC.cGaugeBehDialStroke",
  ],
  related: [
    { route: "charts/accuracy", label: "AccuracyBarChart", noteKey: "demo.docsC.cRelAccuracy" },
    { route: "data/meter", label: "Meter", noteKey: "demo.docsC.relMeter" },
    { route: "charts/sparkline", label: "Sparkline", noteKey: "demo.docsC.cRelSparkline" },
  ],
} satisfies DemoDocData;

export const candlestickChartDocData = {
  componentName: "CandlestickChart",
  routeKey: "charts/candlestick",
  sourcePath: "src/matter/Charts/CandlestickChart.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsC.cCandleWhen",
    variantGuide: [
      { label: "up: gold body", noteKey: "demo.docsC.cCandleVarUp" },
      { label: "down: hollow paper body", noteKey: "demo.docsC.cCandleVarDown" },
      { label: "empty candles -> null", noteKey: "demo.docsC.cCandleVarEmpty" },
    ],
  },
  behavior: [
    "demo.docsC.cCandleBehDojiAndGold",
    "demo.docsC.cCandleBehDomain",
    "demo.docsC.cCandleBehBodyBounds",
    "demo.docsC.cCandleBehSvgClassAndTitles",
  ],
  related: [
    { route: "charts/stock-ticker", label: "StockTicker", noteKey: "demo.docsC.cRelStockTicker" },
    { route: "charts/line-chart", label: "LineChart", noteKey: "demo.docsC.cRelLineChart" },
    { route: "charts/range-line", label: "RangeLine", noteKey: "demo.docsC.cRelRangeLine" },
  ],
} satisfies DemoDocData;

export const sankeyChartDocData = {
  componentName: "SankeyChart",
  routeKey: "charts/sankey",
  sourcePath: "src/matter/Charts/SankeyChart.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsC.cSankeyWhen",
    variantGuide: [
      { label: "sources / targets", noteKey: "demo.docsC.cSankeyVarNodes" },
      { label: "flows {from, to, value}", noteKey: "demo.docsC.cSankeyVarFlows" },
      { label: "unknown endpoints caveat", noteKey: "demo.docsC.cSankeyVarUnknown" },
    ],
  },
  behavior: [
    "demo.docsC.cSankeyBehTotalIncludesUnknown",
    "demo.docsC.cSankeyBehFixedNodeGaps",
    "demo.docsC.cSankeyBehRibbonsAndOrder",
    "demo.docsC.cSankeyBehSvgClassAspect",
    "demo.docsC.cSankeyBehNodeLabels",
  ],
  related: [
    { route: "charts/funnel", label: "FunnelChart", noteKey: "demo.docsC.cRelFunnel" },
    { route: "charts/treemap", label: "TreemapChart", noteKey: "demo.docsC.cRelTreemap" },
    { route: "charts/bar-list", label: "BarList", noteKey: "demo.docsC.cRelBarList" },
  ],
} satisfies DemoDocData;

export const dataBarsDocData = {
  componentName: "Sparkline",
  routeKey: "charts/data-bars",
  sourcePath: "src/matter/Charts/Sparkline.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsC.cDbWhen",
    variantGuide: [
      { label: 'variant="bars" (this page)', noteKey: "demo.docsC.cDbVarBars" },
      { label: 'variant="line" (default)', noteKey: "demo.docsC.cDbVarLine" },
      { label: 'variant="area"', noteKey: "demo.docsC.cDbVarArea" },
    ],
  },
  api: {
    props: [
      {
        name: "data",
        type: "number[]",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.cDbPropData",
      },
      {
        name: "label",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.cDbPropLabel",
      },
      {
        name: "variant",
        type: "SparklineVariant",
        typeDetail: '"line" | "area" | "bars"',
        defaultValue: '"line"',
        noteKey: "demo.docsC.cDbPropVariant",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.cDbPropClassName",
      },
    ],
    inheritanceKeys: ["demo.docsC.cDbInherit"],
  },
  behavior: [
    "demo.docsC.cDbBehRetiredExports",
    "demo.docsC.cDbBehLineAreaDomain",
    "demo.docsC.cDbBehBarsDomain",
    "demo.docsC.cDbBehStrokeAndFill",
    "demo.docsC.cDbBehSvgAndEmpty",
  ],
  related: [
    { route: "charts/sparkline", label: "Sparkline", noteKey: "demo.docsC.cRelSparkline" },
    { route: "charts/bar-list", label: "BarList", noteKey: "demo.docsC.cRelBarList" },
    { route: "charts/bar-chart", label: "BarChart", noteKey: "demo.docsC.cRelBarChart" },
  ],
} satisfies DemoDocData;

export const accuracyBarChartDocData = {
  componentName: "AccuracyBarChart",
  routeKey: "charts/accuracy",
  sourcePath: "src/matter/Charts/AccuracyBarChart.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsC.cAccWhen",
    variantGuide: [
      { label: "score (0–1)", noteKey: "demo.docsC.cAccVarScore" },
      { label: "target marker", noteKey: "demo.docsC.cAccVarTarget" },
      { label: "toFixed(1) readout", noteKey: "demo.docsC.cAccVarReadout" },
    ],
  },
  behavior: [
    "demo.docsC.cAccBehMaxOneAndMinFill",
    "demo.docsC.cAccBehTargetLine",
    "demo.docsC.cAccBehReadoutFormat",
    "demo.docsC.cAccBehRolesAndSlots",
  ],
  related: [
    { route: "charts/funnel", label: "FunnelChart", noteKey: "demo.docsC.cRelFunnel" },
    { route: "charts/bar-list", label: "BarList", noteKey: "demo.docsC.cRelBarList" },
    { route: "data/meter", label: "Meter", noteKey: "demo.docsC.relMeter" },
  ],
} satisfies DemoDocData;

export const benchmarkColumnDocData = {
  componentName: "BarChart",
  routeKey: "charts/benchmark-column",
  sourcePath: "src/matter/Charts/BarChart.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsC.cBenchColWhen",
    variantGuide: [
      { label: "labels (suites)", noteKey: "demo.docsC.cBenchColVarLabels" },
      { label: "series (models)", noteKey: "demo.docsC.cBenchColVarSeries" },
    ],
  },
  behavior: [
    "demo.docsC.cBenchColBehRecipeOnly",
    "demo.docsC.cBenchColBehUsesBarChart",
    "demo.docsC.cBenchColBehLabelA11y",
  ],
  related: [
    { route: "charts/bar-chart", label: "BarChart", noteKey: "demo.docsC.cRelBarChart" },
    { route: "charts/composed-chart", label: "ComposedChart", noteKey: "demo.docsC.cRelComposed" },
    { route: "charts/line-chart", label: "LineChart", noteKey: "demo.docsC.cRelLineChart" },
  ],
} satisfies DemoDocData;

export const benchmarkRankingDocData = {
  componentName: "BarList",
  routeKey: "charts/benchmark-ranking",
  sourcePath: "src/matter/Charts/BarList.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsC.cBenchRankWhen",
    variantGuide: [
      { label: "weight (normalized to max)", noteKey: "demo.docsC.cBenchRankVarWeight" },
      { label: "valueLabel", noteKey: "demo.docsC.cBenchRankVarValueLabel" },
      { label: "BarList canonical route", noteKey: "demo.docsC.cBenchRankVarCanonical" },
    ],
  },
  behavior: [
    "demo.docsC.cBenchRankBehRecipeOnly",
    "demo.docsC.cBenchRankBehBarListScale",
    "demo.docsC.cBenchRankBehZeroAndNegative",
    "demo.docsC.cBenchRankBehListA11y",
  ],
  related: [
    { route: "charts/bar-list", label: "BarList", noteKey: "demo.docsC.cRelBarList" },
    { route: "charts/bar-chart", label: "BarChart", noteKey: "demo.docsC.cRelBarChart" },
    { route: "charts/accuracy", label: "AccuracyBarChart", noteKey: "demo.docsC.cRelAccuracy" },
  ],
} satisfies DemoDocData;

export const benchmarkScatterDocData = {
  componentName: "ScatterChart",
  routeKey: "charts/benchmark-scatter",
  sourcePath: "src/matter/Charts/ScatterChart.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsC.cBenchScatWhen",
    variantGuide: [
      { label: "x = cost, y = score", noteKey: "demo.docsC.cBenchScatVarAxes" },
      { label: "point.name identity", noteKey: "demo.docsC.cBenchScatVarName" },
    ],
  },
  behavior: [
    "demo.docsC.cBenchScatBehRecipeOnly",
    "demo.docsC.cBenchScatBehUsesScatter",
    "demo.docsC.cBenchScatBehTooltipIdentity",
  ],
  related: [
    { route: "charts/scatter-chart", label: "ScatterChart", noteKey: "demo.docsC.cRelScatter" },
    { route: "charts/line-chart", label: "LineChart", noteKey: "demo.docsC.cRelLineChart" },
    { route: "charts/composed-chart", label: "ComposedChart", noteKey: "demo.docsC.cRelComposed" },
  ],
} satisfies DemoDocData;

export const trackerChartDocData = {
  componentName: "Tracker",
  routeKey: "charts/tracker",
  sourcePath: "src/matter/Charts/Tracker.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsC.cTrackWhen",
    variantGuide: [
      { label: "values (oldest first)", noteKey: "demo.docsC.cTrackVarValues" },
      { label: "head padding to % 7", noteKey: "demo.docsC.cTrackVarHeadPad" },
      { label: "showWeekdays", noteKey: "demo.docsC.cTrackVarWeekdays" },
    ],
  },
  behavior: [
    "demo.docsC.cTrackBehContinuousHeat",
    "demo.docsC.cTrackBehGridFlowCol",
    "demo.docsC.cTrackBehHardcodedWeekdayLetters",
    "demo.docsC.cTrackBehSingleImgRole",
  ],
  related: [
    { route: "charts/heatmap", label: "HeatmapChart", noteKey: "demo.docsC.cRelHeatmap" },
    { route: "charts/sparkline", label: "Sparkline", noteKey: "demo.docsC.cRelSparkline" },
    { route: "charts/stock-ticker", label: "StockTicker", noteKey: "demo.docsC.cRelStockTicker" },
  ],
} satisfies DemoDocData;

export const stockTickerDocData = {
  componentName: "StockTicker",
  routeKey: "charts/stock-ticker",
  sourcePath: "src/matter/Charts/StockTicker.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsC.cStockWhen",
    variantGuide: [
      { label: "change (fractional ratio)", noteKey: "demo.docsC.cStockVarChange" },
      { label: "price (raw number)", noteKey: "demo.docsC.cStockVarPrice" },
      { label: "stacked", noteKey: "demo.docsC.cStockVarStacked" },
    ],
  },
  behavior: [
    "demo.docsC.cStockBehFractionalChange",
    "demo.docsC.cStockBehPriceUnformatted",
    "demo.docsC.cStockBehIconsTrending",
    "demo.docsC.cStockBehColorsFixed",
    "demo.docsC.cStockBehTableRoleOnly",
    "demo.docsC.cStockBehUniqueSymbols",
  ],
  related: [
    { route: "charts/candlestick", label: "CandlestickChart", noteKey: "demo.docsC.cRelCandlestick" },
    { route: "charts/sparkline", label: "Sparkline", noteKey: "demo.docsC.cRelSparkline" },
    { route: "results/answers", label: "Answers", noteKey: "demo.docsC.cRelResultsAnswers" },
  ],
} satisfies DemoDocData;
