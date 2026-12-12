import {
  AreaChart,
  BarList,
  DonutChart,
  PieChart,
  RangeLine,
  SegmentLine,
  Sparkline,
  StatCard,
} from "@hezhijie0327/zjdesign";
import { useT } from "../lib/i18n.tsx";
import { DemoCard } from "./shared.tsx";

const SERIES = [12, 18, 9, 24, 16, 30, 22, 35, 28, 41, 33, 46];
const BARS = [
  { label: "blog.hezhijie.dev", weight: 48210 },
  { label: "kvm.hezhijie.dev", weight: 31405 },
  { label: "search.hezhijie.dev", weight: 22867 },
  { label: "studio.hezhijie.dev", weight: 9320 },
  { label: "design.hezhijie.dev", weight: 4102 },
];
const SHARES = [
  { label: "blog", value: 4210 },
  { label: "search", value: 3155 },
  { label: "kvm", value: 1980 },
  { label: "studio", value: 1122 },
  { label: "design", value: 640 },
];
const TREND = [42, 38, 51, 47, 63, 58, 72, 66, 81, 74, 90, 84];
// a price-like series crossing its reference — the two-tone reading
const SEGMENTS = [108, 112, 105, 99, 103, 110, 116, 108, 101, 97, 104, 111, 118];
void SEGMENTS;

export function StatCardDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="grid gap-[var(--card-gap)] sm:grid-cols-2 xl:grid-cols-4">
        <StatCard delta="-12.4%" label={t("charts.stat.queries")} trend={TREND} value="112,235" />
        <StatCard delta="+3.1%" label={t("charts.stat.blocked")} trend={TREND} value="18,402" />
        <StatCard delta="+0.8%" label={t("charts.stat.malware")} trend={TREND} value="1,187" />
        <StatCard label={t("charts.stat.latency")} value="24.6 ms" />
      </div>
      <p className="mt-3 font-mono text-[11px] text-ink-3">{t("charts.statNote")}</p>
    </DemoCard>
  );
}

export function SparklineDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <Sparkline data={SERIES} label={t("charts.sparkline")} />
      <p className="mt-2 font-mono text-[11px] text-ink-3">{t("charts.sparklineNote")}</p>
    </DemoCard>
  );
}

export function AreaChartDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <AreaChart data={SERIES} label={t("charts.sparkline")} />
    </DemoCard>
  );
}

export function BarListDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <BarList items={BARS} />
      <p className="mt-2 font-mono text-[11px] text-ink-3">{t("charts.barListNote")}</p>
    </DemoCard>
  );
}

export function DonutChartDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <DonutChart centerLabel={t("charts.requests")} centerValue="11.1k" data={SHARES} label={t("charts.donutLabel")} />
      <p className="mt-2 font-mono text-[11px] text-ink-3">{t("charts.donutNote")}</p>
    </DemoCard>
  );
}

export function SegmentLineDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="relative h-32">
        <SegmentLine reference={106} series={[100, 108, 104, 112, 101, 106]} />
      </div>
      <p className="mt-2 font-mono text-[11px] text-ink-3">{t("demo.charts.segmentNote")}</p>
    </DemoCard>
  );
}

export function RangeLineDemo() {
  return (
    <DemoCard>
      <div className="relative h-32">
        <RangeLine series={[42, 58, 51, 74, 66, 38]} />
      </div>
    </DemoCard>
  );
}

export function PieChartDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <PieChart
        data={[
          { label: "blog", value: 4210 },
          { label: "search", value: 3155 },
          { label: "kvm", value: 1980 },
          { label: "studio", value: 1122 },
          { label: "design", value: 640 },
        ]}
        label={t("charts.pieLabel")}
      />
      <p className="mt-2 font-mono text-[11px] text-ink-3">{t("charts.pieNote")}</p>
    </DemoCard>
  );
}
