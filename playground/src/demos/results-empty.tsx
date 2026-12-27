/** Results empty states, group headers, suggestions/corrections and engine
 *  attribution line variants (with the CacheUrlProvider cached chip). */

import { Button, Input, Switch } from "@hezhijie0327/zjdesign";
import type { ResultItem } from "@hezhijie0327/zjdesign/results";
import {
  CacheUrlProvider,
  Corrections,
  EnginesLine,
  GroupHeader,
  NoResults,
  ResultCard,
  SuggestionsBox,
} from "@hezhijie0327/zjdesign/results";
import { cn, META } from "@hezhijie0327/zjdesign/styles";
import { useState } from "react";
import { useT } from "../lib/i18n.tsx";
import { DemoDoc } from "../workbench/DemoDoc.tsx";
import { resultsEmptyMetaDocData } from "./docs/docsDResultsEmptyDocData.ts";
import { resultsEmptyMetaDocExamples } from "./docs/docsDResultsEmptyExamples.tsx";
import {
  DEFAULT_CORRECTIONS,
  DEFAULT_SUGGESTIONS,
  GLOBALS,
  generalResults,
  mkResult,
  mkSearchPageData,
  scienceResults,
  videoResults,
} from "./resultsFixtures.ts";
import { DemoCard, DemoRow, VariantGrid } from "./shared.tsx";

const useDemoT = () => useT().t as unknown as (key: string) => string;

const GROUP_OPTIONS = [
  { category: "general", labelKey: "demo.results.emptyMeta.groupGeneral", rows: generalResults },
  { category: "videos", labelKey: "demo.results.emptyMeta.groupVideos", rows: videoResults },
  { category: "science", labelKey: "demo.results.emptyMeta.groupScience", rows: scienceResults },
] as const;

function SwitchField({
  checked,
  label,
  onChange,
}: {
  checked: boolean;
  label: string;
  onChange: (next: boolean) => void;
}) {
  return (
    <div className="flex items-center gap-2.5">
      <Switch checked={checked} label={label} onChange={onChange} />
      <span className="text-sm text-ink-2">{label}</span>
    </div>
  );
}

export function ResultsEmptyAndMetaDemo() {
  const t = useDemoT();
  const [groupIndex, setGroupIndex] = useState(0);
  const [collapsed, setCollapsed] = useState(false);

  const [lastQuery, setLastQuery] = useState("");
  const [lastSource, setLastSource] = useState<"suggestions" | "corrections" | null>(null);
  const [suggestionsOn, setSuggestionsOn] = useState(true);
  const [correctionsOn, setCorrectionsOn] = useState(true);

  const [pageno, setPageno] = useState(4);
  const [hasInfobox, setHasInfobox] = useState(false);

  const [cacheOn, setCacheOn] = useState(true);
  const [cachePrefix, setCachePrefix] = useState("https://cache.example.org/web?u=");

  const activeGroup = GROUP_OPTIONS[groupIndex] ?? GROUP_OPTIONS[0]!;
  const suggestionsData = mkSearchPageData({
    q: lastQuery || "paper craft",
    suggestions: suggestionsOn ? DEFAULT_SUGGESTIONS : [],
  });
  const correctionsData = mkSearchPageData({
    q: lastQuery || "oragami",
    corrections: correctionsOn ? DEFAULT_CORRECTIONS : [],
  });

  const fireSearch = (source: "suggestions" | "corrections") => (q: string) => {
    setLastQuery(q);
    setLastSource(source);
  };

  const singleEngine: ResultItem = mkResult({
    template: "general",
    url: "https://single.example.org/page",
    title_text: "Single engine result",
    engines: ["mojeek"],
  });
  const multiEngine: ResultItem = mkResult({
    template: "general",
    url: "https://multi.example.org/page",
    title_text: "Multi engine result",
    engines: ["duckduckgo", "brave", "startpage", "mojeek", "qwant"],
    score: 14.2,
  });
  const cachedResult: ResultItem = mkResult({
    template: "general",
    url: "https://cached.example.org/deep/page",
    title_text: "Cached result",
    engines: ["brave", "duckduckgo"],
    score: 8.6,
  });

  const playground = (
    <div className="space-y-6">
      <DemoCard>
        <DemoRow label={t("demo.results.emptyMeta.groupHeaderLabel")}>
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {GROUP_OPTIONS.map((option, index) => (
                <Button
                  className="h-8 px-3 text-control"
                  key={option.category}
                  onClick={() => {
                    setGroupIndex(index);
                    setCollapsed(false);
                  }}
                  variant={index === groupIndex ? "primary" : "outline"}
                >
                  {option.category}
                </Button>
              ))}
              <span className={cn(META, "ms-2")}>collapsed = {String(collapsed)}</span>
            </div>
            <GroupHeader
              category={activeGroup.category}
              collapsed={collapsed}
              count={activeGroup.rows.length}
              label={t(activeGroup.labelKey)}
              onToggle={() => setCollapsed((prev) => !prev)}
            />
            {!collapsed ? (
              <div className="space-y-3 pt-1">
                {activeGroup.rows.map((row) => (
                  <div key={row.url}>
                    <ResultCard globals={GLOBALS} result={row} />
                  </div>
                ))}
              </div>
            ) : null}
            <p className="text-xs text-ink-3">{t("demo.results.emptyMeta.groupHeaderNote")}</p>
          </div>
        </DemoRow>
      </DemoCard>

      <DemoCard>
        <div className="space-y-4">
          <DemoRow label={t("demo.results.emptyMeta.suggestionsLabel")}>
            <div className="space-y-3">
              <SwitchField
                checked={suggestionsOn}
                label={t("demo.results.emptyMeta.suggestionsOnLabel")}
                onChange={setSuggestionsOn}
              />
              <div className="max-w-2xl">
                <SuggestionsBox data={suggestionsData} onSearch={fireSearch("suggestions")} />
              </div>
            </div>
          </DemoRow>

          <DemoRow label={t("demo.results.emptyMeta.correctionsLabel")}>
            <div className="space-y-3">
              <SwitchField
                checked={correctionsOn}
                label={t("demo.results.emptyMeta.correctionsOnLabel")}
                onChange={setCorrectionsOn}
              />
              <Corrections data={correctionsData} onSearch={fireSearch("corrections")} />
            </div>
          </DemoRow>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 rounded-field border border-line/60 bg-surface-2/40 px-3 py-2 text-xs text-ink-2">
            <span>
              {t("demo.results.emptyMeta.lastSearchedLabel")}:{" "}
              <b className="font-medium text-ink">{lastQuery || t("demo.results.emptyMeta.noSearchYet")}</b>
            </span>
            {lastSource ? (
              <span className="text-ink-3">
                {t("demo.results.emptyMeta.sourceLabel")}:{" "}
                {lastSource === "suggestions"
                  ? t("demo.results.emptyMeta.sourceSuggestions")
                  : t("demo.results.emptyMeta.sourceCorrections")}
              </span>
            ) : null}
          </div>
        </div>
      </DemoCard>

      <DemoCard>
        <DemoRow label={t("demo.results.emptyMeta.noResultsLabel")}>
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-ink-3">pageno</span>
                {[1, 2, 4].map((n) => (
                  <Button
                    className="h-8 px-3 text-control"
                    key={n}
                    onClick={() => setPageno(n)}
                    variant={pageno === n ? "primary" : "outline"}
                  >
                    {n}
                  </Button>
                ))}
              </div>
              <SwitchField
                checked={hasInfobox}
                label={t("demo.results.emptyMeta.hasInfoboxLabel")}
                onChange={setHasInfobox}
              />
            </div>
            <NoResults
              hasInfobox={hasInfobox}
              onFirstPage={() => setPageno(1)}
              onPrev={() => setPageno((prev) => Math.max(1, prev - 1))}
              pageno={pageno}
            />
            <p className="text-xs text-ink-3">{t("demo.results.emptyMeta.noResultsNote")}</p>
          </div>
        </DemoRow>
      </DemoCard>

      <DemoCard>
        <DemoRow label={t("demo.results.emptyMeta.enginesLineLabel")}>
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <SwitchField
                checked={cacheOn}
                label={t("demo.results.emptyMeta.cacheProviderLabel")}
                onChange={setCacheOn}
              />
              <div className="w-full max-w-sm">
                <Input
                  aria-label={t("demo.results.emptyMeta.cachePrefixLabel")}
                  disabled={!cacheOn}
                  onChange={(event) => setCachePrefix(event.target.value)}
                  value={cachePrefix}
                />
              </div>
            </div>
            <p className={META}>{t("demo.results.emptyMeta.cacheFlowNote")}</p>
            <CacheUrlProvider cacheUrl={cacheOn ? cachePrefix : undefined}>
              <VariantGrid
                cols={2}
                items={[
                  {
                    caption: t("demo.results.emptyMeta.engSingleCaption"),
                    node: (
                      <div className="w-full text-left">
                        <EnginesLine result={singleEngine} />
                      </div>
                    ),
                  },
                  {
                    caption: t("demo.results.emptyMeta.engMultiCaption"),
                    node: (
                      <div className="w-full text-left">
                        <EnginesLine result={multiEngine} />
                      </div>
                    ),
                  },
                  {
                    caption: t("demo.results.emptyMeta.engCachedCaption"),
                    node: (
                      <div className="w-full text-left">
                        <EnginesLine result={cachedResult} />
                      </div>
                    ),
                  },
                  {
                    caption: t("demo.results.emptyMeta.engCachedCompactCaption"),
                    node: (
                      <div className="w-full text-left">
                        <EnginesLine compact result={cachedResult} />
                      </div>
                    ),
                  },
                ]}
              />
            </CacheUrlProvider>
          </div>
        </DemoRow>
      </DemoCard>
    </div>
  );

  return <DemoDoc data={resultsEmptyMetaDocData} examples={resultsEmptyMetaDocExamples} playground={playground} />;
}
