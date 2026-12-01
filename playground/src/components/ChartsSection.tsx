import { BarList, Sparkline } from "@hezhijie0327/zjdesign";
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

/** Sparkline + BarList: the dashboard tiles (token stroke, no chart library). */
export function ChartsSection() {
  const { t } = useT();
  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <section className={CARD} style={{ padding: "1.25rem" }}>
        <h3 className="mb-4 text-sm font-semibold text-ink">Sparkline</h3>
        <Sparkline data={SERIES} label={t("charts.sparkline")} />
        <p className="mt-3 text-xs text-ink-3">{t("charts.sparklineNote")}</p>
      </section>

      <section className={CARD} style={{ padding: "1.25rem" }}>
        <h3 className="mb-4 text-sm font-semibold text-ink">BarList</h3>
        <BarList items={BARS} />
        <p className="mt-3 text-xs text-ink-3">{t("charts.barListNote")}</p>
      </section>
    </div>
  );
}
