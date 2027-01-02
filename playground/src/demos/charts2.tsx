import {
  AccuracyBarChart,
  BarChart,
  BarList,
  CandlestickChart,
  ComposedChart,
  FunnelChart,
  GaugeChart,
  HeatmapChart,
  Legend,
  LineChart,
  RadarChart,
  SankeyChart,
  ScatterChart,
  Sparkline,
  StockTicker,
  Tracker,
  TreemapChart,
} from "@hezhijie0327/zjdesign";
import { CARD, CARD_TITLE, cn } from "@hezhijie0327/zjdesign/styles";
import { useT } from "../lib/i18n.tsx";
import { DemoDoc } from "../workbench/DemoDoc.tsx";
import {
  accuracyBarChartDocData,
  barChartDocData,
  benchmarkColumnDocData,
  benchmarkRankingDocData,
  benchmarkScatterDocData,
  candlestickChartDocData,
  composedChartDocData,
  dataBarsDocData,
  funnelChartDocData,
  gaugeChartDocData,
  heatmapChartDocData,
  lineChartDocData,
  radarChartDocData,
  sankeyChartDocData,
  scatterChartDocData,
  stockTickerDocData,
  trackerChartDocData,
  treemapChartDocData,
} from "./docs/charts2DocData.ts";
import { gaugeChartExamples, lineChartExamples, sparklineExamples } from "./docs/charts2Examples.tsx";
import { DemoCard } from "./shared.tsx";

function ChartShell({
  title,
  subtitle,
  extra,
  children,
  className,
}: {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  extra?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <figure className={cn(CARD, "p-5", className)}>
      <figcaption className="mb-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className={CARD_TITLE}>{title}</h3>
          {subtitle ? <p className="mt-0.5 text-xs text-ink-3">{subtitle}</p> : null}
        </div>
        {extra}
      </figcaption>
      {children}
    </figure>
  );
}

function LineChartDemoContent() {
  const { t } = useT();
  return (
    <DemoCard>
      <ChartShell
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
      </ChartShell>
    </DemoCard>
  );
}

function BarChartDemoContent() {
  const { t } = useT();
  return (
    <DemoCard>
      <ChartShell subtitle={t("demo.charts.barSub")} title={t("demo.charts.barTitle")}>
        <BarChart
          label={t("demo.charts.barTitle")}
          labels={["Mon", "Tue", "Wed", "Thu", "Fri"]}
          series={[
            { name: t("demo.charts.searches"), values: [120, 160, 140, 210, 180] },
            { name: t("demo.charts.research"), values: [60, 82, 74, 110, 95] },
          ]}
        />
      </ChartShell>
    </DemoCard>
  );
}

function ComposedChartDemoContent() {
  const { t } = useT();
  return (
    <DemoCard>
      <ChartShell subtitle={t("demo.charts.composedSub")} title={t("demo.charts.composedTitle")}>
        <ComposedChart
          bars={[{ name: t("demo.charts.tokens"), values: [320, 410, 380, 520, 460] }]}
          label={t("demo.charts.composedTitle")}
          lines={[{ name: t("demo.charts.quality"), values: [0.72, 0.79, 0.75, 0.86, 0.83] }]}
          labels={["Jan", "Feb", "Mar", "Apr", "May"]}
        />
      </ChartShell>
    </DemoCard>
  );
}

function RadarChartDemoContent() {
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

function ScatterChartDemoContent() {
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

function HeatmapChartDemoContent() {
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

function TreemapChartDemoContent() {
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

function FunnelChartDemoContent() {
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

function GaugeChartDemoContent() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        <GaugeChart label={t("demo.charts.gaugeQuota")} value={0.72} />
        <GaugeChart label={t("demo.charts.gaugeDisk")} value={0.94} />
      </div>
    </DemoCard>
  );
}

function CandlestickChartDemoContent() {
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

function SankeyChartDemoContent() {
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

function DataBarsDemoContent() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="flex items-center gap-6">
        <Sparkline
          className="h-8 w-24"
          data={[0.4, 0.9, 0.7, 1, 0.55, 0.8, 0.35, 0.65]}
          label={t("demo.charts.databarsTitle")}
          variant="bars"
        />
        <Sparkline
          className="h-8 w-24"
          data={[0.9, 0.2, 0.5, 0.75, 1]}
          label={t("demo.charts.databarsTitle")}
          variant="bars"
        />
      </div>
    </DemoCard>
  );
}

function AccuracyBarChartDemoContent() {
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

function BenchmarkColumnChartDemoContent() {
  const { t } = useT();
  return (
    <DemoCard>
      <BarChart
        label={t("demo.charts.benchColTitle")}
        labels={t("demo.charts.benchSuites").split(", ")}
        series={[
          { name: "GLM-5", values: [88, 84, 91] },
          { name: "baseline", values: [79, 81, 74] },
        ]}
      />
    </DemoCard>
  );
}

function BenchmarkRankingChartDemoContent() {
  return (
    <DemoCard>
      <BarList
        items={[
          { label: "1 · GLM-5.3-Flash", weight: 88.4, valueLabel: "88.4 pts" },
          { label: "2 · GLM-5", weight: 86.1, valueLabel: "86.1 pts" },
          { label: "3 · baseline-A", weight: 79.8, valueLabel: "79.8 pts" },
          { label: "4 · baseline-B", weight: 74.2, valueLabel: "74.2 pts" },
        ]}
      />
    </DemoCard>
  );
}

function BenchmarkScatterChartDemoContent() {
  const { t } = useT();
  return (
    <DemoCard>
      <ScatterChart
        label={t("demo.charts.benchScatterTitle")}
        series={[
          {
            name: t("demo.charts.benchScatterTitle"),
            points: [
              { name: "GLM-5.3-Flash", x: 0.42, y: 88 },
              { name: "GLM-5", x: 0.61, y: 90 },
              { name: "baseline-A", x: 0.35, y: 74 },
              { name: "baseline-B", x: 0.8, y: 92 },
            ],
          },
        ]}
        xLabel="$ / 1M tok"
        yLabel="score"
      />
    </DemoCard>
  );
}

function TrackerDemoContent() {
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

function StockTickerDemoContent() {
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

export function LineChartDemo() {
  return <DemoDoc data={lineChartDocData} examples={lineChartExamples} playground={<LineChartDemoContent />} />;
}

export function BarChartDemo() {
  return <DemoDoc data={barChartDocData} playground={<BarChartDemoContent />} />;
}

export function ComposedChartDemo() {
  return <DemoDoc data={composedChartDocData} playground={<ComposedChartDemoContent />} />;
}

export function RadarChartDemo() {
  return <DemoDoc data={radarChartDocData} playground={<RadarChartDemoContent />} />;
}

export function ScatterChartDemo() {
  return <DemoDoc data={scatterChartDocData} playground={<ScatterChartDemoContent />} />;
}

export function HeatmapChartDemo() {
  return <DemoDoc data={heatmapChartDocData} playground={<HeatmapChartDemoContent />} />;
}

export function TreemapChartDemo() {
  return <DemoDoc data={treemapChartDocData} playground={<TreemapChartDemoContent />} />;
}

export function FunnelChartDemo() {
  return <DemoDoc data={funnelChartDocData} playground={<FunnelChartDemoContent />} />;
}

export function GaugeChartDemo() {
  return <DemoDoc data={gaugeChartDocData} examples={gaugeChartExamples} playground={<GaugeChartDemoContent />} />;
}

export function CandlestickChartDemo() {
  return <DemoDoc data={candlestickChartDocData} playground={<CandlestickChartDemoContent />} />;
}

export function SankeyChartDemo() {
  return <DemoDoc data={sankeyChartDocData} playground={<SankeyChartDemoContent />} />;
}

export function DataBarsDemo() {
  return <DemoDoc data={dataBarsDocData} examples={sparklineExamples} playground={<DataBarsDemoContent />} />;
}

export function AccuracyBarChartDemo() {
  return <DemoDoc data={accuracyBarChartDocData} playground={<AccuracyBarChartDemoContent />} />;
}

export function BenchmarkColumnChartDemo() {
  return <DemoDoc data={benchmarkColumnDocData} playground={<BenchmarkColumnChartDemoContent />} />;
}

export function BenchmarkRankingChartDemo() {
  return <DemoDoc data={benchmarkRankingDocData} playground={<BenchmarkRankingChartDemoContent />} />;
}

export function BenchmarkScatterChartDemo() {
  return <DemoDoc data={benchmarkScatterDocData} playground={<BenchmarkScatterChartDemoContent />} />;
}

export function TrackerDemo() {
  return <DemoDoc data={trackerChartDocData} playground={<TrackerDemoContent />} />;
}

export function StockTickerDemo() {
  return <DemoDoc data={stockTickerDocData} playground={<StockTickerDemoContent />} />;
}
