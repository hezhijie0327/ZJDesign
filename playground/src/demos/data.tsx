import "katex/dist/katex.min.css";
import {
  Accordion,
  AgentAvatar,
  AnimatedNumber,
  Button,
  Citation,
  CodeDiff,
  ComparisonTable,
  Descriptions,
  DiffStat,
  DownloadButton,
  ElapsedTime,
  EmojiPicker,
  EmptyState,
  Favicon,
  FaviconMark,
  FileTypeIcon,
  FollowUp,
  GroupAvatar,
  HtmlPreview,
  List,
  MathFormula,
  Meta,
  ProTable,
  SortableList,
  Statistic,
  Tag,
} from "@hezhijie0327/zjdesign";
import { CodeCard } from "@hezhijie0327/zjdesign/markdown";

import { RotateCcw, Star } from "lucide-react";
import { useState } from "react";

import { useT } from "../lib/i18n.tsx";
import { DemoDoc } from "../workbench/DemoDoc.tsx";
import {
  accordionDocData,
  animatedNumberDocData,
  citationDocData,
  codeCardDocData,
  codeDiffDocData,
  comparisonTableDocData,
  descriptionsDocData,
  downloadButtonDocData,
  elapsedTimeDocData,
  emojiPickerDocData,
  emptyStateDocData,
  faviconDocData,
  followUpDocData,
  groupAvatarDocData,
  htmlPreviewDocData,
  listDocData,
  mathFormulaDocData,
  metaDocData,
  proTableDocData,
  sortableListDocData,
  statisticDocData,
  tagDocData,
} from "./docs/dataDocData.ts";
import {
  accordionDocExamples,
  animatedNumberDocExamples,
  citationDocExamples,
  codeCardDocExamples,
  codeDiffDocExamples,
  comparisonTableDocExamples,
  descriptionsDocExamples,
  downloadButtonDocExamples,
  elapsedTimeDocExamples,
  emojiPickerDocExamples,
  emptyStateDocExamples,
  faviconDocExamples,
  followUpDocExamples,
  groupAvatarDocExamples,
  htmlPreviewDocExamples,
  listDocExamples,
  mathFormulaDocExamples,
  metaDocExamples,
  proTableDocExamples,
  sortableListDocExamples,
  statisticDocExamples,
  tagDocExamples,
} from "./docs/dataExamples.tsx";
import { DemoCard } from "./shared.tsx";

export function AccordionDemo() {
  const { t } = useT();
  return (
    <DemoDoc
      data={accordionDocData}
      examples={accordionDocExamples}
      playground={
        <DemoCard>
          <Accordion
            items={[
              { content: t("demo.data.accA"), id: "a", title: t("demo.data.accATitle") },
              { content: t("demo.data.accB"), id: "b", title: t("demo.data.accBTitle") },
              { content: t("demo.data.accC"), id: "c", title: t("demo.data.accCTitle") },
            ]}
          />
        </DemoCard>
      }
    />
  );
}

export function AnimatedNumberDemo() {
  const [value, setValue] = useState(1280);
  const { t } = useT();
  return (
    <DemoDoc
      data={animatedNumberDocData}
      examples={animatedNumberDocExamples}
      playground={
        <DemoCard>
          <div className="flex flex-wrap items-center gap-8">
            <Statistic label={t("demo.data.anLabel")} value={<AnimatedNumber value={value} />} />
            <Statistic
              label={t("demo.data.anLabelPct")}
              value={<AnimatedNumber decimals={1} suffix="%" value={value / 24} />}
            />
            <Button onClick={() => setValue(Math.round(200 + Math.random() * 4000))} size="sm" variant="ghost">
              {t("demo.data.anShuffle")}
            </Button>
          </div>
        </DemoCard>
      }
    />
  );
}

export function StatisticDemo() {
  const { t } = useT();
  return (
    <DemoDoc
      data={statisticDocData}
      examples={statisticDocExamples}
      playground={
        <DemoCard>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            <Statistic label={t("demo.data.statRuns")} tone="accent" value="12,845" />
            <Statistic delta={<span className="text-ok">+3.2%</span>} label={t("demo.data.statTokens")} value="4.2M" />
            <Statistic label={t("demo.data.statModels")} unit="models" value="18" />
            <Statistic label={t("demo.data.statUptime")} unit="ms" value="213" />
          </div>
        </DemoCard>
      }
    />
  );
}

const LOOP_CITY_ITEMS = [
  { id: "shanghai", title: "Shanghai" },
  { id: "tokyo", title: "Tokyo" },
  { id: "seoul", title: "Seoul" },
  { id: "singapore", title: "Singapore" },
  { id: "berlin", title: "Berlin" },
  { id: "paris", title: "Paris" },
  { id: "london", title: "London" },
  { id: "new-york", title: "New York" },
  { id: "sydney", title: "Sydney" },
];

function ListLoopPlayground() {
  const { t } = useT();
  const [city, setCity] = useState("tokyo");
  const [card, setCard] = useState(true);
  const [rows, setRows] = useState(5);
  return (
    <DemoCard className="space-y-4">
      <p className="text-sm text-ink-2">{t("demo.docsA.listVarLoop")}</p>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          aria-pressed={!card}
          onClick={() => setCard((v) => !v)}
          size="sm"
          variant={card ? "outline" : "primary"}
        >
          {card ? "card=true" : "card=false"}
        </Button>
        <div aria-label="visibleRows" className="flex items-center gap-1" role="group">
          {[3, 5, 7].map((n) => (
            <Button
              aria-label={`visibleRows ${n}`}
              aria-pressed={rows === n}
              key={n}
              onClick={() => setRows(n)}
              size="sm"
              variant={rows === n ? "primary" : "outline"}
            >
              {n}
            </Button>
          ))}
        </div>
      </div>
      <div className="max-w-56">
        <List
          card={card}
          items={LOOP_CITY_ITEMS}
          label="City"
          loop
          onValueChange={(id) => setCity(id)}
          value={city}
          visibleRows={rows}
        />
      </div>
      <Meta items={[{ label: "value", value: city }]} />
    </DemoCard>
  );
}

export function ListDemo() {
  const { t } = useT();
  return (
    <DemoDoc
      data={listDocData}
      examples={listDocExamples}
      playground={
        <div className="space-y-6">
          <DemoCard>
            <List
              items={[
                {
                  description: t("demo.data.listADesc"),
                  id: "1",
                  title: t("demo.data.listA"),
                  trailing: <Meta items={[{ value: "2h ago" }]} />,
                },
                { description: t("demo.data.listBDesc"), id: "2", title: t("demo.data.listB") },
                {
                  description: t("demo.data.listCDesc"),
                  id: "3",
                  leading: <AgentAvatar size="sm" />,
                  title: t("demo.data.listC"),
                },
              ]}
            />
          </DemoCard>
          <ListLoopPlayground />
        </div>
      }
    />
  );
}

export function MetaDemo() {
  const { t } = useT();
  return (
    <DemoDoc
      data={metaDocData}
      examples={metaDocExamples}
      playground={
        <DemoCard>
          <Meta
            items={[
              { label: t("demo.data.metaDate"), value: "2026-12-05" },
              { label: t("demo.data.metaRead"), value: "6 min" },
              { label: t("demo.data.metaLang"), value: "zh-CN" },
              { value: "#paper" },
            ]}
          />
        </DemoCard>
      }
    />
  );
}

export function DescriptionsDemo() {
  const { t } = useT();
  return (
    <DemoDoc
      data={descriptionsDocData}
      examples={descriptionsDocExamples}
      playground={
        <DemoCard>
          <Descriptions
            bordered
            columns={2}
            items={[
              { label: t("demo.data.descVersion"), value: "0.4.0" },
              { label: t("demo.data.descLicense"), value: "Apache-2.0 + Commons Clause" },
              { label: t("demo.data.descRuntime"), value: "React 19" },
              { label: t("demo.data.descStyles"), value: "Tailwind v4" },
            ]}
          />
        </DemoCard>
      }
    />
  );
}

export function ComparisonTableDemo() {
  const { t } = useT();
  return (
    <DemoDoc
      data={comparisonTableDocData}
      examples={comparisonTableDocExamples}
      playground={
        <DemoCard>
          <ComparisonTable
            columns={[t("demo.data.colFree"), t("demo.data.colPro")]}
            highlightColumn={1}
            rows={[
              { feature: t("demo.data.featRuns"), values: [true, true] },
              { feature: t("demo.data.featDeep"), values: [false, true] },
              { feature: t("demo.data.featApi"), values: [null, "∞"] },
              { feature: t("demo.data.featSeats"), values: [1, 12] },
            ]}
          />
        </DemoCard>
      }
    />
  );
}

export function ProTableDemo() {
  const { t } = useT();
  const rows = [
    { engine: "bocha", latency: 412, tier: "paid", calls: 128 },
    { engine: "bing", latency: 302, tier: "free", calls: 890 },
    { engine: "brave", latency: 355, tier: "free", calls: 431 },
    { engine: "tavily", latency: 488, tier: "paid", calls: 77 },
    { engine: "wikipedia", latency: 190, tier: "free", calls: 1024 },
  ];
  return (
    <DemoDoc
      data={proTableDocData}
      examples={proTableDocExamples}
      playground={
        <DemoCard>
          <ProTable
            columns={[
              {
                key: "engine",
                render: (r) => r.engine,
                sortValue: (r) => r.engine,
                sortable: true,
                title: t("demo.data.tblEngine"),
              },
              {
                key: "tier",
                render: (r) => r.tier,
                sortValue: (r) => r.tier,
                sortable: true,
                title: t("demo.data.tblTier"),
              },
              {
                align: "end",
                key: "calls",
                render: (r) => r.calls,
                sortValue: (r) => r.calls,
                sortable: true,
                title: t("demo.data.tblCalls"),
              },
              {
                align: "end",
                key: "latency",
                render: (r) => `${r.latency} ms`,
                sortValue: (r) => r.latency,
                sortable: true,
                title: t("demo.data.tblLatency"),
              },
            ]}
            pageSize={3}
            rows={rows}
          />
        </DemoCard>
      }
    />
  );
}

export function TagDemo() {
  const [tags, setTags] = useState(["react", "tailwind", "paper"]);
  const { t } = useT();
  return (
    <DemoDoc
      data={tagDocData}
      examples={tagDocExamples}
      playground={
        <DemoCard>
          <div className="flex flex-wrap items-center gap-2">
            {tags.map((tag) => (
              <Tag accent={tag === "paper"} key={tag} onClose={() => setTags((prev) => prev.filter((x) => x !== tag))}>
                {tag}
              </Tag>
            ))}
            {tags.length === 0 ? <span className="text-sm text-ink-3">{t("demo.data.tagsCleared")}</span> : null}
          </div>
        </DemoCard>
      }
    />
  );
}

export function GroupAvatarDemo() {
  const { t } = useT();
  return (
    <DemoDoc
      data={groupAvatarDocData}
      examples={groupAvatarDocExamples}
      playground={
        <DemoCard>
          <div className="flex flex-wrap items-center gap-8">
            <GroupAvatar
              items={[
                { fallback: "A" },
                { fallback: "B" },
                { fallback: "C" },
                { fallback: "D" },
                { fallback: "E" },
                { fallback: "F" },
              ]}
            />
            <span className="flex items-center gap-2 text-sm text-ink-2">
              <AgentAvatar /> {t("demo.data.withAgent")}
            </span>
          </div>
        </DemoCard>
      }
    />
  );
}

/** The demonstration the component tier no longer carries: the SOURCE
    belongs to the caller (a public favicon service here), the component
    only renders — and a failed load lands on FaviconMark, the Tor glyph
    for .onion addresses. */

export function FaviconDemo() {
  const { t } = useT();
  return (
    <DemoDoc
      data={faviconDocData}
      examples={faviconDocExamples}
      playground={
        <DemoCard>
          <div className="flex flex-wrap items-center gap-4 sm:gap-5">
            {[
              "github.com",
              "developer.mozilla.org",
              "lobehub.com",
              "not-a-real-domain.invalid",
              "2gzyxa5ihm7nsggfxnu52rck2vv4rvmdlkiu3zzui5du4xyclen53wid.onion",
            ].map((site) => (
              <span className="flex min-w-0 max-w-full items-center gap-2 font-mono text-xs text-ink-2" key={site}>
                <span className="shrink-0">
                  <Favicon
                    address={site}
                    className="size-4 shrink-0 rounded"
                    src={`https://icons.duckduckgo.com/ip3/${site}.ico`}
                  />
                </span>
                <span className="min-w-0 break-all">{site}</span>
              </span>
            ))}
            <span
              className="flex items-center gap-2 rounded-field border border-line bg-surface px-2.5 py-1.5"
              title="Favicon fallback marks"
            >
              <Favicon address="github.com" className="size-4" fallbackClassName="size-4" />
              <FaviconMark address="github.com" className="size-4" />
              <Favicon
                address="2gzyxa5ihm7nsggfxnu52rck2vv4rvmdlkiu3zzui5du4xyclen53wid.onion"
                className="size-4"
                fallbackClassName="size-4"
              />
              <Favicon
                address="custom.lane"
                fallbackIcon={<Star aria-hidden="true" className="size-3.5 text-accent" />}
                fallbackClassName="size-4 rounded-full bg-accent-soft"
              />
            </span>
            <span className="flex min-w-0 max-w-full flex-wrap items-center gap-2 font-mono text-xs text-ink-2">
              <FileTypeIcon name="report.pdf" /> {t("demo.data.filePdf")}
              <FileTypeIcon name="budget.xlsx" /> {t("demo.data.fileSheet")}
              <FileTypeIcon name="scene.mp4" /> {t("demo.data.fileVideo")}
            </span>
          </div>
        </DemoCard>
      }
    />
  );
}

export function ElapsedTimeDemo() {
  const { t } = useT();
  return (
    <DemoDoc
      data={elapsedTimeDocData}
      examples={elapsedTimeDocExamples}
      playground={
        <DemoCard>
          <div className="flex flex-wrap items-center gap-8 text-sm text-ink-2">
            <span>
              {t("demo.data.elapsedLive")}: <ElapsedTime from={Date.now() - 83_000} /> ({t("demo.data.elapsedRunning")})
            </span>
            <span>
              {t("demo.data.elapsedFixed")}: <ElapsedTime from={Date.now() - 3600_000} to={Date.now()} />
            </span>
          </div>
        </DemoCard>
      }
    />
  );
}

export function EmojiPickerDemo() {
  const [emoji, setEmoji] = useState("😀");
  const { t } = useT();
  return (
    <DemoDoc
      data={emojiPickerDocData}
      examples={emojiPickerDocExamples}
      playground={
        <DemoCard>
          <div className="flex items-center gap-4">
            <span className="text-3xl">{emoji}</span>
            <EmojiPicker label={t("demoTitle.data.emojiPicker")} onValueChange={setEmoji} value={emoji} />
          </div>
        </DemoCard>
      }
    />
  );
}

export function HighlighterDemo() {
  return (
    <DemoDoc
      data={codeCardDocData}
      examples={codeCardDocExamples}
      playground={
        <DemoCard>
          <CodeCard
            code={["function greet(name: string) {", "  return 'hello ' + name;", "}"].join("\n")}
            filename="greet.ts"
            lang="typescript"
          />
        </DemoCard>
      }
    />
  );
}

export function CodeDiffDemo() {
  return (
    <DemoDoc
      data={codeDiffDocData}
      examples={codeDiffDocExamples}
      playground={
        <DemoCard>
          <CodeDiff
            after={"function greet(name: string) {\n  return 'hello ' + name;\n}"}
            before={"function greet(name) {\n  return 'hi ' + name;\n}"}
            filename="greet.ts"
          />
          <p className="mt-3">
            <DiffStat adds={2} dels={3} />
          </p>
        </DemoCard>
      }
    />
  );
}

export function HtmlPreviewDemo() {
  const { t } = useT();
  return (
    <DemoDoc
      data={htmlPreviewDocData}
      examples={htmlPreviewDocExamples}
      playground={
        <DemoCard>
          <HtmlPreview
            html="<h1 style='font-family:serif'>Paper HTML</h1><p style='color:#6b675c'>Sandboxed fragment — no scripts.</p>"
            title={t("demoTitle.data.htmlPreview")}
          />
        </DemoCard>
      }
    />
  );
}

export function MathFormulaDemo() {
  const { t } = useT();
  return (
    <DemoDoc
      data={mathFormulaDocData}
      examples={mathFormulaDocExamples}
      playground={
        <DemoCard>
          <MathFormula tex="E = mc^2" />
          <MathFormula tex={String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`} />
          <p className="mt-2 text-xs text-ink-3">{t("demo.data.mathNote")}</p>
        </DemoCard>
      }
    />
  );
}

export function SortableListDemo() {
  const [order, setOrder] = useState<readonly string[]>(["alpha", "beta", "gamma", "delta"]);
  return (
    <DemoDoc
      data={sortableListDocData}
      examples={sortableListDocExamples}
      playground={
        <DemoCard>
          <div className="max-w-md">
            <SortableList items={order.map((id) => ({ content: id, id }))} onOrderChange={setOrder} />
            <p className="mt-2 font-mono text-xs text-ink-3">[{order.join(" → ")}]</p>
          </div>
        </DemoCard>
      }
    />
  );
}

export function CitationDemo() {
  const { t } = useT();
  return (
    <DemoDoc
      data={citationDocData}
      examples={citationDocExamples}
      playground={
        <DemoCard>
          <p className="text-sm leading-loose text-ink-2">
            {t("demo.data.citeLead")} <Citation n={1} onClick={() => {}} /> {t("demo.data.citeMid")}{" "}
            <Citation n={7} onClick={() => {}} /> {t("demo.data.citePhantom")} <Citation n={3} />
          </p>
        </DemoCard>
      }
    />
  );
}

export function FollowUpDemo() {
  const { t } = useT();
  return (
    <DemoDoc
      data={followUpDocData}
      examples={followUpDocExamples}
      playground={
        <DemoCard>
          <FollowUp
            onPick={() => {}}
            questions={[t("demo.data.follow1"), t("demo.data.follow2"), t("demo.data.follow3")]}
          />
        </DemoCard>
      }
    />
  );
}

export function ResultDemo() {
  const { t } = useT();
  return (
    <DemoDoc
      data={emptyStateDocData}
      examples={emptyStateDocExamples}
      playground={
        <DemoCard>
          <EmptyState
            action={
              <Button size="sm" variant="primary">
                {t("demo.data.resultAction")}
              </Button>
            }
            bare
            icon={<RotateCcw />}
            line={t("demo.data.resultSub")}
            title={t("demo.data.resultTitle")}
          />
        </DemoCard>
      }
    />
  );
}

export function DownloadButtonDemo() {
  const { t } = useT();
  return (
    <DemoDoc
      data={downloadButtonDocData}
      examples={downloadButtonDocExamples}
      playground={
        <DemoCard>
          <div className="flex flex-wrap gap-3">
            <DownloadButton href="data:text/plain,hello" size="solid">
              {t("demo.data.downloadSolid")}
            </DownloadButton>
            <DownloadButton href="data:text/plain,hello">{t("demo.data.downloadOutline")}</DownloadButton>
          </div>
        </DemoCard>
      }
    />
  );
}
