// Curated JSX examples for the charts2 demo family — imported ONLY by the lazy
// charts2.tsx demo module (never by pure DocData files or the app shell).

import { GaugeChart, LineChart, Sparkline } from "@hezhijie0327/zjdesign";
import type { DemoDocExample } from "../../workbench/demoDocTypes.ts";

export const lineChartExamples: readonly DemoDocExample[] = [
  {
    id: "line-domain-headroom",
    titleKey: "demo.docsC.lineExDomainTitle",
    rationaleKey: "demo.docsC.lineExDomainWhy",
    filename: "LineChartDomainHeadroom.tsx",
    code: [
      'import { LineChart } from "@hezhijie0327/zjdesign";',
      "",
      "export function LineChartDomainHeadroom() {",
      "  return (",
      '    <div className="space-y-2">',
      "      <LineChart",
      '        label="Weekly latency with domain headroom"',
      '        labels={["Mon", "Tue", "Wed", "Thu", "Fri"]}',
      "        domain={[120]}",
      "        series={[",
      '          { name: "p50 latency", values: [34, 41, 38, 52, 44] },',
      '          { name: "p95 latency", values: [68, 74, 71, 82, 76] },',
      "        ]}",
      "      />",
      '      <p className="text-xs text-ink-3">domain=[120] widens the scale pool (auto Legend renders above for 2 series)</p>',
      "    </div>",
      "  );",
      "}",
      "",
    ].join("\n"),
    specimen: (
      <div className="space-y-2">
        <LineChart
          label="Weekly latency with domain headroom"
          labels={["Mon", "Tue", "Wed", "Thu", "Fri"]}
          domain={[120]}
          series={[
            { name: "p50 latency", values: [34, 41, 38, 52, 44] },
            { name: "p95 latency", values: [68, 74, 71, 82, 76] },
          ]}
        />
        <p className="text-xs text-ink-3">
          domain=[120] widens the scale pool (auto Legend renders above for 2 series)
        </p>
      </div>
    ),
  },
];

export const gaugeChartExamples: readonly DemoDocExample[] = [
  {
    id: "gauge-unit-ticks",
    titleKey: "demo.docsC.gaugeExUnitTitle",
    rationaleKey: "demo.docsC.gaugeExUnitWhy",
    filename: "GaugeChartUnitTicks.tsx",
    code: [
      'import { GaugeChart } from "@hezhijie0327/zjdesign";',
      "",
      "export function GaugeChartUnitTicks() {",
      "  return (",
      '    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">',
      '      <GaugeChart label="Storage quota" ticks={8} unit="2 TB pool" value={0.64} />',
      '      <GaugeChart label="Memory pressure" ticks={5} unit="working set" value={0.91} />',
      "    </div>",
      "  );",
      "}",
      "",
    ].join("\n"),
    specimen: (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <GaugeChart label="Storage quota" ticks={8} unit="2 TB pool" value={0.64} />
        <GaugeChart label="Memory pressure" ticks={5} unit="working set" value={0.91} />
      </div>
    ),
  },
];

export const sparklineExamples: readonly DemoDocExample[] = [
  {
    id: "sparkline-three-variants",
    titleKey: "demo.docsC.dataBarsExVariantsTitle",
    rationaleKey: "demo.docsC.dataBarsExVariantsWhy",
    filename: "SparklineThreeVariants.tsx",
    code: [
      'import { Sparkline } from "@hezhijie0327/zjdesign";',
      "",
      "export function SparklineThreeVariants() {",
      "  const data = [0.32, 0.48, 0.41, 0.72, 0.65, 0.88, 0.79];",
      "  return (",
      '    <div className="flex flex-wrap items-center gap-6">',
      '      <div className="space-y-1.5">',
      '        <Sparkline className="h-8 w-24" data={data} label="Requests trend line" variant="line" />',
      '        <p className="font-mono text-xs text-ink-3">line</p>',
      "      </div>",
      '      <div className="space-y-1.5">',
      '        <Sparkline className="h-8 w-24" data={data} label="Requests trend area" variant="area" />',
      '        <p className="font-mono text-xs text-ink-3">area</p>',
      "      </div>",
      '      <div className="space-y-1.5">',
      '        <Sparkline className="h-8 w-24" data={data} label="Requests micro bars" variant="bars" />',
      '        <p className="font-mono text-xs text-ink-3">bars (DataBars)</p>',
      "      </div>",
      "    </div>",
      "  );",
      "}",
      "",
    ].join("\n"),
    specimen: (
      <div className="flex flex-wrap items-center gap-6">
        <div className="space-y-1.5">
          <Sparkline
            className="h-8 w-24"
            data={[0.32, 0.48, 0.41, 0.72, 0.65, 0.88, 0.79]}
            label="Requests trend line"
            variant="line"
          />
          <p className="font-mono text-xs text-ink-3">line</p>
        </div>
        <div className="space-y-1.5">
          <Sparkline
            className="h-8 w-24"
            data={[0.32, 0.48, 0.41, 0.72, 0.65, 0.88, 0.79]}
            label="Requests trend area"
            variant="area"
          />
          <p className="font-mono text-xs text-ink-3">area</p>
        </div>
        <div className="space-y-1.5">
          <Sparkline
            className="h-8 w-24"
            data={[0.32, 0.48, 0.41, 0.72, 0.65, 0.88, 0.79]}
            label="Requests micro bars"
            variant="bars"
          />
          <p className="font-mono text-xs text-ink-3">bars (DataBars)</p>
        </div>
      </div>
    ),
  },
];
