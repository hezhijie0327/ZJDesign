import fs from "node:fs";
import { cleanup, fireEvent, render, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  AiCallRowDemo,
  AiOverviewDemo,
  AiRunFooterDemo,
  AiSourcesDemo,
  DecisionsCardDemo,
  ThinkScrollDemo,
} from "../playground/src/demos/ai.tsx";
import {
  aiCallRowDocData,
  aiOverviewDocData,
  aiRunFooterDocData,
  aiSourcesDocData,
  decisionsDocData,
  thinkScrollDocData,
} from "../playground/src/demos/docs/aiDocData.ts";
import {
  aiCallRowExamples,
  aiRunFooterExamples,
  aiSourcesExamples,
  decisionsExamples,
  thinkScrollExamples,
} from "../playground/src/demos/docs/aiExamples.tsx";
import { DEMO_COMPONENTS } from "../playground/src/lib/demoComponents.ts";
import { EN } from "../playground/src/lib/i18n/en.ts";
import { ZH } from "../playground/src/lib/i18n/zh.ts";
import { AiSearchSources } from "../src/ai/rail/AiSearchSources.tsx";
import { DecisionsCard } from "../src/ai/rail/DecisionsCard.tsx";
import { AiRunFooter } from "../src/ai/render/AiRunFooter.tsx";
import { CallRow } from "../src/matter/run/CallRow.tsx";
import { ThinkPane } from "../src/matter/run/ThinkPane.tsx";
import {
  assertColdSectionAlignment,
  assertDocShellRendered,
  assertDocsBDocDataBatch,
  assertDocsBExamplesBatch,
  assertExamplesRenderParity,
  assertNodeImportsDocData,
  assertPropsMatchInterface,
  assertPureDocDataSource,
  assertTocNavigationNoRemount,
  renderInDocProviders,
  runTscExamples,
} from "./docsBDocTestUtils.tsx";

const DOCS = [
  aiOverviewDocData,
  decisionsDocData,
  aiRunFooterDocData,
  thinkScrollDocData,
  aiCallRowDocData,
  aiSourcesDocData,
];

const EX_FILE = "playground/src/demos/docs/aiExamples.tsx";
const OWNER = "playground/src/demos/ai.tsx";
const GROUPS = [
  { examples: decisionsExamples, exportName: "decisionsExamples", sourceFile: EX_FILE, ownerDemoFile: OWNER },
  { examples: aiRunFooterExamples, exportName: "aiRunFooterExamples", sourceFile: EX_FILE, ownerDemoFile: OWNER },
  { examples: thinkScrollExamples, exportName: "thinkScrollExamples", sourceFile: EX_FILE, ownerDemoFile: OWNER },
  { examples: aiCallRowExamples, exportName: "aiCallRowExamples", sourceFile: EX_FILE, ownerDemoFile: OWNER },
  { examples: aiSourcesExamples, exportName: "aiSourcesExamples", sourceFile: EX_FILE, ownerDemoFile: OWNER },
];
const ALL_EXAMPLES = GROUPS.flatMap((g) => g.examples);

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem("zj-design-lang", "en");
  localStorage.setItem("zj-theme", "light");
  window.location.hash = "";
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
  window.location.hash = "";
});

describe("AI DemoDoc metadata, interfaces and pure data", () => {
  it("matches source interfaces and inline AiSearchSources props with zero invented props", () => {
    assertPureDocDataSource("playground/src/demos/docs/aiDocData.ts");
    assertDocsBDocDataBatch(DOCS, [
      "ai/overview",
      "ai/decisions",
      "ai/run-footer",
      "ai/think-scroll",
      "ai/call-row",
      "ai/sources",
    ]);
    assertPropsMatchInterface(aiOverviewDocData, "src/ai/render/OverviewCard.tsx", "OverviewCardProps", [
      "state",
      "sourceMeta",
      "onCite",
      "q",
      "host",
      "renderFollowup",
    ]);
    assertPropsMatchInterface(decisionsDocData, "src/ai/rail/DecisionsCard.tsx", "DecisionsCardProps", [
      "decisions",
      "threshold",
      "labels",
      "onCite",
    ]);
    assertPropsMatchInterface(aiRunFooterDocData, "src/ai/render/AiRunFooter.tsx", "AiRunFooterProps", [
      "finish",
      "model",
      "usage",
      "tokensPerSecond",
      "haltReason",
    ]);
    assertPropsMatchInterface(thinkScrollDocData, "src/matter/run/ThinkPane.tsx", "ThinkPaneProps", [
      "active",
      "text",
      "maxHeightClassName",
      "autoScroll",
      "markdown",
      "markdownComponents",
      "transformMarkdown",
      "renderText",
    ]);
    assertPropsMatchInterface(aiCallRowDocData, "src/matter/run/CallRow.tsx", "CallRowProps", [
      "status",
      "icon",
      "label",
      "metric",
      "ms",
      "open",
      "onToggle",
      "children",
      "debuggable",
      "debugOpen",
      "onToggleDebug",
      "debugContent",
      "labels",
    ]);

    const srcProps = aiSourcesDocData.api!.props;
    expect(srcProps.map((p) => p.name)).toEqual([
      "sources",
      "cited",
      "expanded",
      "onToggleExpanded",
      "locateN",
      "onFilter",
      "answers",
    ]);
    expect(srcProps.map((p) => Boolean(p.required))).toEqual([true, true, true, true, false, false, false]);
    expect(srcProps.find((p) => p.name === "locateN")!.defaultValue).toBe("null");
    const asSrc = fs.readFileSync("src/ai/rail/AiSearchSources.tsx", "utf8");
    for (const p of srcProps) expect(new RegExp(`\\b${p.name}\\??\\s*:`).test(asSrc), p.name).toBe(true);
    expect(asSrc).toContain("locateN?: number | null;");
    expect(asSrc).toContain("const { expanded, toggle, hidden } = useCapExpand(source.engines?.length ?? 0, 1);");
  });

  it("imports aiDocData in plain Node and keeps chat-kit untouched by DemoDoc", () => {
    assertNodeImportsDocData({
      "playground/src/demos/docs/aiDocData.ts": {
        aiOverviewDocData: "ai/overview",
        decisionsDocData: "ai/decisions",
        aiRunFooterDocData: "ai/run-footer",
        thinkScrollDocData: "ai/think-scroll",
        aiCallRowDocData: "ai/call-row",
        aiSourcesDocData: "ai/sources",
      },
    });
    const chatKitSrc = fs.readFileSync("playground/src/demos/chat-kit.tsx", "utf8");
    expect(chatKitSrc).not.toContain("DemoDoc");
    expect(DEMO_COMPONENTS["ai/chat-kit"]).toHaveLength(16);
  });
});

describe("AI physical behavior matches curated prose", () => {
  it("DecisionsCard renders meters outside buttons, threshold ticks only with real thresholds and cap-4", () => {
    expect(render(<DecisionsCard decisions={[]} />).container.firstChild).toBeNull();

    const withThreshold = render(
      <DecisionsCard
        decisions={[
          {
            purpose: "coverage",
            view: {
              threshold: 0.6,
              items: [
                { id: "i1", key: "t0", kind: "noul", label: "Check", score: 0.8, threshold: 0.6, status: "pass" },
              ],
            },
          },
        ]}
      />,
    );
    const meters = withThreshold.container.querySelectorAll('[role="meter"][data-decision-gauge]');
    expect(meters.length).toBeGreaterThan(0);
    expect(meters[0]!.closest("button")).toBeNull();
    expect(withThreshold.container.querySelectorAll("[data-threshold-marker]").length).toBeGreaterThan(0);
    withThreshold.unmount();

    const noThreshold = render(
      <DecisionsCard
        decisions={[
          {
            purpose: "evaluate",
            view: {
              items: [{ id: "i2", key: "t0", kind: "noul", label: "No gate", score: 0.7, status: "info" }],
            },
          },
        ]}
      />,
    );
    expect(noThreshold.container.querySelectorAll("[data-threshold-marker]")).toHaveLength(0);
    expect(noThreshold.container.querySelectorAll("[data-decision-gauge]").length).toBeGreaterThan(0);
    noThreshold.unmount();
  });

  it("AiRunFooter returns null for lone tokensPerSecond and skips 0 throughput while keeping haltReason", () => {
    expect(render(<AiRunFooter tokensPerSecond={42} />).container.firstChild).toBeNull();
    const zeroTps = render(<AiRunFooter model="m1" tokensPerSecond={0} />);
    expect(zeroTps.container.textContent).not.toContain("tok/s");
    expect(zeroTps.container.textContent).toContain("m1");
    zeroTps.unmount();

    const halt = render(<AiRunFooter finish="stop" haltReason="time_budget" />);
    expect(halt.container.textContent.length).toBeGreaterThan(0);
    halt.unmount();
  });

  it("ThinkPane trims text, omits copy chip on whitespace and CallRow expandable rule holds", () => {
    const emptyThink = render(<ThinkPane active={false} text="   " />);
    expect(emptyThink.container.querySelector("button")).toBeNull();
    emptyThink.unmount();
    const textThink = render(<ThinkPane active={false} text="  reasoning line  " />);
    expect(textThink.container.querySelector("button")).not.toBeNull();
    textThink.unmount();

    const childOnly = render(
      <CallRow status="ok" icon={<span>i</span>} label="row">
        body
      </CallRow>,
    );
    expect(childOnly.container.querySelector("button")).toBeNull();
    childOnly.unmount();

    const expandable = render(
      <CallRow status="ok" icon={<span>i</span>} label="row" onToggle={() => {}} open>
        body
      </CallRow>,
    );
    expect(expandable.container.querySelector('button[aria-expanded="true"]')).not.toBeNull();
    expandable.unmount();
  });

  it("AiSearchSources locateN forces effective all filter when target hidden by cited and onFilter fires", () => {
    const onFilter = vi.fn();
    const v = render(
      <AiSearchSources
        cited={new Set([1])}
        expanded={false}
        locateN={2}
        onFilter={onFilter}
        onToggleExpanded={() => {}}
        sources={[
          {
            n: 1,
            runNo: 1,
            round: 1,
            callId: 1,
            title: "Source one",
            url: "https://a.example/1",
            netloc: "a.example",
            favicon: "",
          },
          {
            n: 2,
            runNo: 1,
            round: 1,
            callId: 1,
            title: "Source two",
            url: "https://a.example/2",
            netloc: "a.example",
            favicon: "",
          },
        ]}
      />,
    );
    expect(v.container.querySelector('[data-ai-n="1"]')).not.toBeNull();
    expect(v.container.querySelector('[data-ai-n="2"]')).not.toBeNull();
    const pressedChips = [...v.container.querySelectorAll('button[aria-pressed="true"]')];
    expect(pressedChips).toHaveLength(1);

    const chips = [...v.container.querySelectorAll("button[aria-pressed]")];
    fireEvent.click(chips[0]!);
    expect(onFilter).toHaveBeenCalledTimes(1);
  });

  it("AiOverviewDemo keeps unique #ai-answer-card with one AI Overview h2 and OverviewTrigger pairing", () => {
    const v = renderInDocProviders(<AiOverviewDemo />);
    const cards = document.querySelectorAll("#ai-answer-card");
    expect(cards).toHaveLength(1);
    expect(cards[0]!.querySelectorAll("h2")).toHaveLength(1);
    expect(document.querySelectorAll('[aria-controls="ai-answer-card"]')).toHaveLength(1);
    expect(EN["demo.docsB.ovBehIdUnique"]).toContain('id="ai-answer-card"');
    v.unmount();
  });
});

describe("AI examples tsc/render parity and live DemoDoc routes", () => {
  it("tsc-checks all 7 examples and render-compares with specimens", async () => {
    assertDocsBExamplesBatch(GROUPS, [
      "OverviewCard.tsx",
      "DecisionsCard.tsx",
      "AiRunFooter.tsx",
      "ThinkPane.tsx",
      "CallRow.tsx",
      "AiSearchSources.tsx",
    ]);
    expect(ALL_EXAMPLES).toHaveLength(7);
    const files = Object.fromEntries(ALL_EXAMPLES.map((e) => [e.filename.replace(".tsx", ""), e.code]));
    const ok = runTscExamples(files);
    expect(ok.output).toBe("");
    expect(ok.status).toBe(0);

    const broken = aiCallRowExamples[0]!.code.replace('import { CallRow } from "@hezhijie0327/zjdesign";', "");
    const bad = runTscExamples({ "ai-missing-callrow": broken });
    expect(bad.status).not.toBe(0);
    expect(bad.output).toContain("Cannot find name 'CallRow'");

    await assertExamplesRenderParity(ALL_EXAMPLES);
  }, 60_000);

  it("mounts all 6 AI routes in EN and ZH with TOC hash navigation and cold deep-link alignment", async () => {
    for (const [Comp, doc, ex] of [
      [AiOverviewDemo, aiOverviewDocData, undefined],
      [DecisionsCardDemo, decisionsDocData, decisionsExamples],
      [AiRunFooterDemo, aiRunFooterDocData, aiRunFooterExamples],
      [ThinkScrollDemo, thinkScrollDocData, thinkScrollExamples],
      [AiCallRowDemo, aiCallRowDocData, aiCallRowExamples],
      [AiSourcesDemo, aiSourcesDocData, aiSourcesExamples],
    ] as const) {
      const v = renderInDocProviders(<Comp />);
      const nav = assertDocShellRendered(doc, ex);
      assertTocNavigationNoRemount(nav, doc.routeKey);
      v.unmount();

      localStorage.setItem("zj-design-lang", "zh");
      const zh = renderInDocProviders(<Comp />);
      await waitFor(() => expect(zh.container.textContent).toContain(ZH[doc.overview!.whenToUseKey]));
      zh.unmount();
      localStorage.setItem("zj-design-lang", "en");
    }
    assertColdSectionAlignment(<DecisionsCardDemo />, "ai/decisions", "api");
    assertColdSectionAlignment(<AiCallRowDemo />, "ai/call-row", "api");
    assertColdSectionAlignment(<AiOverviewDemo />, "ai/overview", "behavior");
  }, 60_000);
});
