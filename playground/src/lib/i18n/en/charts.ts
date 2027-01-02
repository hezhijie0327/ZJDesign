// Domain wordbook module: charts. Composed in en.ts — do not edit generated counts by hand; add keys here.
export const enCharts = {
  "demo.charts.statCard": "Mono headline value, optional signed delta, and Sparkline trend — the dashboard metric row.",
  "demo.charts.sparkline": "Mini trend line drawn with design tokens, no chart library.",
  "demo.charts.areaChart": "Sparkline variant='area': the polyline plus a soft accent-soft polygon fill.",
  "demo.charts.barList": "Weight bars with tabular-nums values for ranked lists and Top-N traffic.",
  "demo.charts.donutChart": "Share-of-total ring on the CHART_SERIES palette with center value and legend.",
  "charts.sparkline": "Requests, last 12 hours",
  "charts.sparklineNote": "Token-driven stroke with no chart library — for dashboard tiles and metric cards.",
  "charts.barListNote": "Weight bars with tabular-nums values for ranked lists and Top-N traffic.",
  "charts.requests": "requests",
  "charts.donutLabel": "Requests by product",
  "charts.donutNote": "Share-of-total ring on CHART_SERIES — category mix and storage breakdown.",
  "charts.pieLabel": "Requests by product",
  "charts.pieNote": "DonutChart's solid counterpart — filled wedges on CHART_SERIES with the same legend.",
  "charts.stat.queries": "DNS queries",
  "charts.stat.blocked": "Blocked by filters",
  "charts.stat.malware": "Malware domains",
  "charts.stat.latency": "Average latency",
  "charts.statNote":
    "Mono tabular value with optional signed delta (ok/danger tint) and Sparkline trend — one metric per card.",

  // markdown
  "demo.charts.pieChart": "DonutChart's solid counterpart — filled wedges on the same CHART_SERIES palette.",
  "demo.charts.segmentLine":
    "One line split at a reference into ok (at or above) and danger (below) runs; an aria-hidden overlay that needs a sized relative parent.",
  "demo.charts.rangeLine":
    "Single-series line and area (stroke-accent over fill-accent-soft by default); absolute overlay inside a sized relative container.",
  "demo.charts.segmentNote":
    "reference=106 — ok above, danger below; swap bullStroke and bearStroke for red-up conventions.",

  // paper
  "demo.chartsIi.lineChartDesc":
    "Multi-series polylines on CHART_SERIES over hairline grids, with hover crosshair and a value readout card.",
  "demo.chartsIi.barChartDesc":
    "Grouped vertical bars colored from CHART_SERIES, with an automatic Legend for multi-series data.",
  "demo.chartsIi.composedChartDesc": "Column bars as the base with trend lines overlaid on top.",
  "demo.chartsIi.radarChartDesc": "Axis web with one polygon per series, scaled on 0–1 values.",
  "demo.chartsIi.scatterChartDesc":
    "Point cloud per series with native SVG title tooltips showing series name, label, and coordinates.",
  "demo.chartsIi.heatmapDesc":
    "Value grid on a native table, shaded on the CHART_HEAT sequential ramp from surface-2 to accent-strong.",
  "demo.chartsIi.treemapDesc":
    "Horizontal weighted strip — slice width is share of total, topped with a CHART_SERIES color bar.",
  "demo.chartsIi.funnelDesc":
    "Horizontal stage bars sized by share of the first stage, with count and percentage beside each bar.",
  "demo.chartsIi.gaugeDesc": "Half-dial with an accent-strong sweep, tick marks, and a bold serif percentage.",
  "demo.chartsIi.candlestickDesc":
    "OHLC candles — up days solid accent-strong, down days hollow surface with ink-3 outlines.",
  "demo.chartsIi.sankeyDesc":
    "Two-column flow map with CHART_SERIES ribbons at 0.35 opacity, value-scaled thickness, and native title tooltips.",
  "demo.chartsIi.dataBarsDesc": "Inline bar sparkline via Sparkline variant='bars' — compact enough for table cells.",
  "demo.chartsIi.accuracyDesc": "Horizontal score bars with solid ink-2 target tick marks.",
  "demo.chartsIi.benchmarkColumnDesc": "One BarChart group per suite, one column per model entry.",
  "demo.chartsIi.benchmarkRankingDesc":
    "Leaderboard built from BarList — rank-prefixed label, weight bar, and mono valueLabel.",
  "demo.chartsIi.benchmarkScatterDesc": "Cost-versus-score scatter points with hover title labels.",
  "demo.chartsIi.trackerDesc":
    "Activity streak cells shaded on the CHART_HEAT ramp, with weekday labels and hover percentage titles.",
  "demo.chartsIi.stockTickerDesc":
    "Market strip with symbol, price, and up/down change tinted ok/danger; one wrapping row by default or stacked layout.",
  "demo.charts.req": "requests",
  "demo.charts.cache": "cache hits",
  "demo.charts.weekSub": "this week, per day",
  "demo.charts.lineTitle": "Requests",
  "demo.charts.barTitle": "Runs by day",
  "demo.charts.barSub": "search vs research runs",
  "demo.charts.searches": "searches",
  "demo.charts.research": "research",
  "demo.charts.composedTitle": "Token volume vs quality",
  "demo.charts.composedSub": "volume bars + the eval line",
  "demo.charts.tokens": "tokens",
  "demo.charts.quality": "eval score",
  "demo.charts.radarTitle": "Capability web",
  "demo.charts.radarAxes": "reasoning, coding, math, tools, speed",
  "demo.charts.scatterTitle": "Embedding space",
  "demo.charts.heatmapTitle": "Latency heatmap",
  "demo.charts.heatmapRows": "search, rerank, write",
  "demo.charts.treemapTitle": "Run mix",
  "demo.charts.tmSearch": "search",
  "demo.charts.tmResearch": "deep research",
  "demo.charts.tmOverview": "overview",
  "demo.charts.tmOther": "other",
  "demo.charts.funnelTitle": "Conversion funnel",
  "demo.charts.funnelAsk": "asks",
  "demo.charts.funnelPlan": "planned",
  "demo.charts.funnelSearch": "searched",
  "demo.charts.funnelWrite": "written",
  "demo.charts.gaugeQuota": "API quota",
  "demo.charts.gaugeDisk": "disk use",
  "demo.charts.candleTitle": "ZJS, one week",
  "demo.charts.sankeyTitle": "Where asks went",
  "demo.charts.skAsk": "asks",
  "demo.charts.skSearch": "search runs",
  "demo.charts.skDirect": "direct answers",
  "demo.charts.skSources": "sources cited",
  "demo.charts.skEmpty": "zero results",
  "demo.charts.databarsTitle": "per-batch calls",
  "demo.charts.accuracyTitle": "Eval vs targets",
  "demo.charts.benchSuites": "QA, coding, math",
  "demo.charts.benchColTitle": "Suite scores",
  "demo.charts.benchRankTitle": "Leaderboard",
  "demo.charts.benchScatterTitle": "Cost vs score",
  "demo.charts.trackerTitle": "Research streak",
  "demo.charts.tickerTitle": "Watchlist",

  // scenes titles
} as const;
