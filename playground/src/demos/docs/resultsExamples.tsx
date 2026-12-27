// Curated JSX examples for results.tsx component routes — imported ONLY by the
// lazy results.tsx demo module. No ResultsLightbox trigger lives in examples so
// probing never touches #image-viewer history entries.

import { CalculatorAnswer, ImageResultsGrid, InfiniteScrollSentinel } from "@hezhijie0327/zjdesign/results";
import type { DemoDocExample } from "../../workbench/demoDocTypes.ts";

export const infiniteSentinelExamples: readonly DemoDocExample[] = [
  {
    id: "infinite-sentinel-manual-states",
    titleKey: "demo.docsC.sentinelExStatesTitle",
    rationaleKey: "demo.docsC.sentinelExStatesWhy",
    filename: "InfiniteScrollSentinelEndAndError.tsx",
    code: [
      'import { InfiniteScrollSentinel } from "@hezhijie0327/zjdesign/results";',
      "",
      "export function InfiniteScrollSentinelEndAndError() {",
      "  return (",
      '    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">',
      '      <div className="rounded-card border border-line bg-bg p-3">',
      '        <p className="px-2 text-xs font-medium text-ink-3">error — retry button only, never auto-fires</p>',
      "        <InfiniteScrollSentinel error loading={false} onNext={() => {}} />",
      "      </div>",
      '      <div className="rounded-card border border-line bg-bg p-3">',
      '        <p className="px-2 text-xs font-medium text-ink-3">hasMore=false — end divider wins precedence</p>',
      "        <InfiniteScrollSentinel error={false} hasMore={false} loading={false} onNext={() => {}} />",
      "      </div>",
      "    </div>",
      "  );",
      "}",
      "",
    ].join("\n"),
    specimen: (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-card border border-line bg-bg p-3">
          <p className="px-2 text-xs font-medium text-ink-3">error — retry button only, never auto-fires</p>
          <InfiniteScrollSentinel error loading={false} onNext={() => {}} />
        </div>
        <div className="rounded-card border border-line bg-bg p-3">
          <p className="px-2 text-xs font-medium text-ink-3">hasMore=false — end divider wins precedence</p>
          <InfiniteScrollSentinel error={false} hasMore={false} loading={false} onNext={() => {}} />
        </div>
      </div>
    ),
  },
];

export const calculatorAnswerExamples: readonly DemoDocExample[] = [
  {
    id: "calculator-unframed-inside-host-card",
    titleKey: "demo.docsC.calcExFramedTitle",
    rationaleKey: "demo.docsC.calcExFramedWhy",
    filename: "CalculatorAnswerFramedFalse.tsx",
    code: [
      'import { CalculatorAnswer } from "@hezhijie0327/zjdesign/results";',
      "",
      "export function CalculatorAnswerFramedFalse() {",
      "  return (",
      '    <div className="rounded-card border border-accent-strong/35 bg-surface p-4 text-ink">',
      '      <p className="mb-3 text-xs font-medium text-ink-3">Host-owned outer frame (framed=false)</p>',
      '      <CalculatorAnswer calc={{ expr: "48 / (6 + 2)", value: 6 }} framed={false} />',
      "    </div>",
      "  );",
      "}",
      "",
    ].join("\n"),
    specimen: (
      <div className="rounded-card border border-accent-strong/35 bg-surface p-4 text-ink">
        <p className="mb-3 text-xs font-medium text-ink-3">Host-owned outer frame (framed=false)</p>
        <CalculatorAnswer calc={{ expr: "48 / (6 + 2)", value: 6 }} framed={false} />
      </div>
    ),
  },
];

export const imageResultsGridExamples: readonly DemoDocExample[] = [
  {
    id: "image-results-grid-strip-layout",
    titleKey: "demo.docsC.imgGridExStripTitle",
    rationaleKey: "demo.docsC.imgGridExStripWhy",
    filename: "ImageResultsGridStripLayout.tsx",
    code: [
      'import { ImageResultsGrid } from "@hezhijie0327/zjdesign/results";',
      "",
      "export function ImageResultsGridStripLayout() {",
      "  return (",
      "    <ImageResultsGrid",
      '      layout="strip"',
      "      results={[",
      '        { template: "images", url: "https://commons.example.org/aurora", title_html: "Aurora", title_text: "Aurora study", content_html: "", content_text: "", engines: ["openverse"], category: "images", priority: "0", thumbnail_src: "/media/paper-photo.webp", img_src: "/media/paper-photo.webp" },',
      '        { template: "images", url: "https://commons.example.org/weave", title_html: "Weave", title_text: "Weave texture", content_html: "", content_text: "", engines: ["openverse"], category: "images", priority: "0", thumbnail_src: "/icons/icon-512.png", img_src: "/icons/icon-512.png" },',
      '        { template: "images", url: "https://commons.example.org/paper", title_html: "Paper", title_text: "Paper sheet", content_html: "", content_text: "", engines: ["openverse"], category: "images", priority: "0", thumbnail_src: "/media/paper-photo.webp", img_src: "/media/paper-photo.webp" },',
      "      ]}",
      "    />",
      "  );",
      "}",
      "",
    ].join("\n"),
    specimen: (
      <ImageResultsGrid
        layout="strip"
        results={[
          {
            template: "images",
            url: "https://commons.example.org/aurora",
            title_html: "Aurora",
            title_text: "Aurora study",
            content_html: "",
            content_text: "",
            engines: ["openverse"],
            category: "images",
            priority: "0",
            thumbnail_src: "/media/paper-photo.webp",
            img_src: "/media/paper-photo.webp",
          },
          {
            template: "images",
            url: "https://commons.example.org/weave",
            title_html: "Weave",
            title_text: "Weave texture",
            content_html: "",
            content_text: "",
            engines: ["openverse"],
            category: "images",
            priority: "0",
            thumbnail_src: "/icons/icon-512.png",
            img_src: "/icons/icon-512.png",
          },
          {
            template: "images",
            url: "https://commons.example.org/paper",
            title_html: "Paper",
            title_text: "Paper sheet",
            content_html: "",
            content_text: "",
            engines: ["openverse"],
            category: "images",
            priority: "0",
            thumbnail_src: "/media/paper-photo.webp",
            img_src: "/media/paper-photo.webp",
          },
        ]}
      />
    ),
  },
];
