import { AreaChart, BarList, DonutChart, PieChart, Sparkline, StatCard } from "@hezhijie0327/zjdesign";
import { CARD } from "@hezhijie0327/zjdesign/styles";

import { useT } from "../lib/i18n.tsx";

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

/** The chart set: stat cards (dashboard first row), sparkline / area
 *  (trends), bar list (rankings), donut / pie (share of total) — token
 *  stroke, gold ladder, no chart library. */
export function ChartsSection() {
  const { t } = useT();
  return (
    <div className="grid gap-[var(--card-gap)]">
      <section className={CARD} style={{ padding: "1.25rem" }}>
        <h3 className="mb-4 text-sm font-semibold text-ink">StatCard</h3>
        <div className="grid gap-[var(--card-gap)] sm:grid-cols-2 xl:grid-cols-4">
          <StatCard delta="-12.4%" label={t("charts.stat.queries")} trend={TREND} value="112,235" />
          <StatCard delta="+3.1%" label={t("charts.stat.blocked")} trend={TREND} value="18,402" />
          <StatCard delta="+0.8%" label={t("charts.stat.malware")} trend={TREND} value="1,187" />
          <StatCard label={t("charts.stat.latency")} value="24.6 ms" />
        </div>
        <p className="mt-3 text-xs text-ink-3">{t("charts.statNote")}</p>
      </section>

      <div className="grid gap-[var(--card-gap)] xl:grid-cols-2">
        <section className={CARD} style={{ padding: "1.25rem" }}>
          <h3 className="mb-4 text-sm font-semibold text-ink">Sparkline / Area</h3>
          <div className="space-y-4">
            <Sparkline data={SERIES} label={t("charts.sparkline")} />
            <AreaChart data={SERIES} label={t("charts.sparkline")} />
          </div>
          <p className="mt-3 text-xs text-ink-3">{t("charts.sparklineNote")}</p>
        </section>

        <section className={CARD} style={{ padding: "1.25rem" }}>
          <h3 className="mb-4 text-sm font-semibold text-ink">BarList</h3>
          <BarList items={BARS} />
          <p className="mt-3 text-xs text-ink-3">{t("charts.barListNote")}</p>
        </section>

        <section className={CARD} style={{ padding: "1.25rem" }}>
          <h3 className="mb-4 text-sm font-semibold text-ink">DonutChart</h3>
          <DonutChart
            centerLabel={t("charts.requests")}
            centerValue="11.1k"
            data={SHARES}
            label={t("charts.donutLabel")}
          />
          <p className="mt-3 text-xs text-ink-3">{t("charts.donutNote")}</p>
        </section>

        <section className={CARD} style={{ padding: "1.25rem" }}>
          <h3 className="mb-4 text-sm font-semibold text-ink">PieChart</h3>
          <PieChart data={SHARES} label={t("charts.pieLabel")} />
          <p className="mt-3 text-xs text-ink-3">{t("charts.pieNote")}</p>
        </section>
      </div>
    </div>
  );
}
