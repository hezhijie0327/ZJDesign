import {
  AccuracyBarChart,
  BarChart,
  BenchmarkColumnChart,
  BenchmarkRankingChart,
  BenchmarkScatterChart,
  CandlestickChart,
  ChartFrame,
  ComposedChart,
  DataBars,
  FunnelChart,
  GaugeChart,
  HeatmapChart,
  Legend,
  LineChart,
  RadarChart,
  SankeyChart,
  ScatterChart,
  StockTicker,
  Tracker,
  TreemapChart,
} from "@hezhijie0327/zjdesign";
import { useT } from "../lib/i18n.tsx";
import { DemoCard } from "./shared.tsx";

export function LineChartDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <ChartFrame
        extra={<Legend items={[t("demo.charts.req"), t("demo.charts.cache")]} />}
        subtitle={t("demo.charts.weekSub")}
        title={t("demo.charts.lineTitle")}
      >
        <LineChart
          label={t("demo.charts.lineTitle")}
          labels={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]}
          series={[
            { name: t("demo.charts.req"), values: [42, 58, 51, 74, 66, 31, 38] },
            { name: t("demo.charts.cache"), values: [20, 28, 25, 40, 35, 18, 22] },
          ]}
        />
      </ChartFrame>
    </DemoCard>
  );
}

export function BarChartDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <ChartFrame subtitle={t("demo.charts.barSub")} title={t("demo.charts.barTitle")}>
        <BarChart
          label={t("demo.charts.barTitle")}
          labels={["Mon", "Tue", "Wed", "Thu", "Fri"]}
          series={[
            { name: t("demo.charts.searches"), values: [120, 160, 140, 210, 180] },
            { name: t("demo.charts.research"), values: [60, 82, 74, 110, 95] },
          ]}
        />
      </ChartFrame>
    </DemoCard>
  );
}

export function ComposedChartDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <ChartFrame subtitle={t("demo.charts.composedSub")} title={t("demo.charts.composedTitle")}>
        <ComposedChart
          bars={[{ name: t("demo.charts.tokens"), values: [320, 410, 380, 520, 460] }]}
          label={t("demo.charts.composedTitle")}
          lines={[{ name: t("demo.charts.quality"), values: [0.72, 0.79, 0.75, 0.86, 0.83] }]}
          labels={["Jan", "Feb", "Mar", "Apr", "May"]}
        />
      </ChartFrame>
    </DemoCard>
  );
}

export function RadarChartDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <RadarChart
        axes={t("demo.charts.radarAxes").split(", ")}
        label={t("demo.charts.radarTitle")}
        series={[
          { name: "GLM-5", values: [0.92, 0.84, 0.78, 0.88, 0.7] },
          { name: "baseline", values: [0.75, 0.72, 0.81, 0.68, 0.74] },
        ]}
      />
    </DemoCard>
  );
}

export function ScatterChartDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <ScatterChart
        label={t("demo.charts.scatterTitle")}
        series={[
          {
            name: "cluster A",
            points: [
              { name: "doc1", x: 1.2, y: 0.8 },
              { name: "doc2", x: 1.6, y: 0.62 },
              { name: "doc3", x: 2.1, y: 0.71 },
            ],
          },
          {
            name: "cluster B",
            points: [
              { name: "doc4", x: 3.4, y: 0.34 },
              { name: "doc5", x: 3.9, y: 0.28 },
            ],
          },
        ]}
        xLabel="PCA-1"
        yLabel="PCA-2"
      />
    </DemoCard>
  );
}

export function HeatmapChartDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <HeatmapChart
        columns={["Mon", "Tue", "Wed", "Thu", "Fri"]}
        label={t("demo.charts.heatmapTitle")}
        rows={t("demo.charts.heatmapRows").split(", ")}
        values={[
          [0.9, 0.4, 0.7, 0.2, 0.6],
          [0.5, 0.8, 0.3, 0.9, 0.4],
          [0.2, 0.6, 1.0, 0.5, 0.8],
        ]}
      />
    </DemoCard>
  );
}

export function TreemapChartDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <TreemapChart
        label={t("demo.charts.treemapTitle")}
        nodes={[
          { name: t("demo.charts.tmSearch"), value: 45 },
          { name: t("demo.charts.tmResearch"), value: 30 },
          { name: t("demo.charts.tmOverview"), value: 18 },
          { name: t("demo.charts.tmOther"), value: 7 },
        ]}
      />
    </DemoCard>
  );
}

export function FunnelChartDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <FunnelChart
        label={t("demo.charts.funnelTitle")}
        stages={[
          { name: t("demo.charts.funnelAsk"), value: 1000 },
          { name: t("demo.charts.funnelPlan"), value: 640 },
          { name: t("demo.charts.funnelSearch"), value: 410 },
          { name: t("demo.charts.funnelWrite"), value: 280 },
        ]}
      />
    </DemoCard>
  );
}

export function GaugeChartDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="grid gap-8 sm:grid-cols-2">
        <GaugeChart label={t("demo.charts.gaugeQuota")} value={0.72} />
        <GaugeChart label={t("demo.charts.gaugeDisk")} value={0.94} />
      </div>
    </DemoCard>
  );
}

export function CandlestickChartDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <CandlestickChart
        candles={[
          { close: 104, high: 106, low: 100, open: 101, time: "12-01" },
          { close: 102, high: 105, low: 99, open: 104, time: "12-02" },
          { close: 108, high: 109, low: 102, open: 102, time: "12-03" },
          { close: 112, high: 114, low: 107, open: 108, time: "12-04" },
          { close: 110, high: 113, low: 108, open: 112, time: "12-05" },
          { close: 116, high: 118, low: 109, open: 110, time: "12-08" },
        ]}
        label={t("demo.charts.candleTitle")}
      />
    </DemoCard>
  );
}

export function SankeyChartDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <SankeyChart
        flows={[
          { from: t("demo.charts.skAsk"), to: t("demo.charts.skSearch"), value: 60 },
          { from: t("demo.charts.skAsk"), to: t("demo.charts.skDirect"), value: 40 },
          { from: t("demo.charts.skSearch"), to: t("demo.charts.skSources"), value: 45 },
          { from: t("demo.charts.skSearch"), to: t("demo.charts.skEmpty"), value: 15 },
        ]}
        label={t("demo.charts.sankeyTitle")}
        sources={[t("demo.charts.skAsk")]}
        targets={[
          t("demo.charts.skSearch"),
          t("demo.charts.skDirect"),
          t("demo.charts.skSources"),
          t("demo.charts.skEmpty"),
        ]}
      />
    </DemoCard>
  );
}

export function DataBarsDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="flex items-center gap-6">
        <DataBars label={t("demo.charts.databarsTitle")} values={[0.4, 0.9, 0.7, 1, 0.55, 0.8, 0.35, 0.65]} />
        <DataBars label={t("demo.charts.databarsTitle")} values={[0.9, 0.2, 0.5, 0.75, 1]} />
      </div>
    </DemoCard>
  );
}

export function AccuracyBarChartDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <AccuracyBarChart
        items={[
          { name: "QA-accuracy", score: 0.912, target: 0.9 },
          { name: "coverage", score: 0.83, target: 0.85 },
          { name: "latency-slo", score: 0.97, target: 0.95 },
        ]}
        label={t("demo.charts.accuracyTitle")}
      />
    </DemoCard>
  );
}

export function BenchmarkColumnChartDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <BenchmarkColumnChart
        columns={t("demo.charts.benchSuites").split(", ")}
        entries={[
          { name: "GLM-5", values: [88, 84, 91] },
          { name: "baseline", values: [79, 81, 74] },
        ]}
        label={t("demo.charts.benchColTitle")}
      />
    </DemoCard>
  );
}

export function BenchmarkRankingChartDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <BenchmarkRankingChart
        entries={[
          { name: "GLM-5.3-Flash", value: 88.4 },
          { name: "GLM-5", value: 86.1 },
          { name: "baseline-A", value: 79.8 },
          { name: "baseline-B", value: 74.2 },
        ]}
        label={t("demo.charts.benchRankTitle")}
        unit=" pts"
      />
    </DemoCard>
  );
}

export function BenchmarkScatterChartDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <BenchmarkScatterChart
        entries={[
          { name: "GLM-5.3-Flash", x: 0.42, y: 88 },
          { name: "GLM-5", x: 0.61, y: 90 },
          { name: "baseline-A", x: 0.35, y: 74 },
          { name: "baseline-B", x: 0.8, y: 92 },
        ]}
        label={t("demo.charts.benchScatterTitle")}
        xLabel="$ / 1M tok"
        yLabel="score"
      />
    </DemoCard>
  );
}

export function TrackerDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <Tracker
        label={t("demo.charts.trackerTitle")}
        showWeekdays
        values={[
          0, 0.4, 0.9, 0.3, 1, 0.7, 0.5, 0.8, 0.2, 0, 0.9, 1, 0.6, 0.3, 0.4, 0.9, 0.8, 0.5, 0.7, 1, 0.9, 0.6, 0.3, 0.8,
          0.9, 1, 0.7, 0.4,
        ]}
      />
    </DemoCard>
  );
}

export function StockTickerDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="space-y-4">
        <StockTicker
          label={t("demo.charts.tickerTitle")}
          rows={[
            { change: 0.0124, price: 104.5, symbol: "ZJS" },
            { change: -0.0082, price: 402.1, symbol: "ZJB" },
            { change: 0.031, price: 88.0, symbol: "ZJK" },
          ]}
        />
        <StockTicker
          label={t("demo.charts.tickerTitle")}
          rows={[
            { change: 0.0124, price: 104.5, symbol: "ZJS" },
            { change: -0.0082, price: 402.1, symbol: "ZJB" },
          ]}
          stacked
        />
      </div>
    </DemoCard>
  );
}
