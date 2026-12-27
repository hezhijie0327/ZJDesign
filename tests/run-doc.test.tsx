import fs from "node:fs";
import { cleanup, render, waitFor } from "@testing-library/react";
import { ListTodo } from "lucide-react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { debugPaneDocData, pingDotDocData, runHeaderDocData } from "../playground/src/demos/docs/runDocData.ts";
import { debugPaneExamples, pingDotExamples, runHeaderExamples } from "../playground/src/demos/docs/runExamples.tsx";
import { DebugPaneDemo, PingDotDemo, RunHeaderDemo } from "../playground/src/demos/run.tsx";
import { EN } from "../playground/src/lib/i18n/en.ts";
import { ZH } from "../playground/src/lib/i18n/zh.ts";
import { phaseSegmentsOf } from "../src/ai/phaseSegments.ts";
import { DebugPane } from "../src/matter/run/DebugPane.tsx";
import { PhaseStrip } from "../src/matter/run/PhaseStrip.tsx";
import { PingDot } from "../src/matter/run/PingDot.tsx";
import { RunHeader } from "../src/matter/run/RunHeader.tsx";
import { RunIntentRow } from "../src/matter/run/RunIntentRow.tsx";
import { RunProcess } from "../src/matter/run/RunProcess.tsx";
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

const DOCS = [runHeaderDocData, pingDotDocData, debugPaneDocData];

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

describe("Run-surface DemoDoc metadata and physical component truth", () => {
  it("matches interfaces and pure source metadata", () => {
    assertPureDocDataSource("playground/src/demos/docs/runDocData.ts");
    assertDocsBDocDataBatch(DOCS, ["ai/run-header", "ai/ping-dot", "ai/debug-pane"]);
    assertPropsMatchInterface(runHeaderDocData, "src/matter/run/RunHeader.tsx", "RunHeaderProps", [
      "icon",
      "title",
      "count",
      "trailing",
      "headingLevel",
    ]);
    assertPropsMatchInterface(debugPaneDocData, "src/matter/run/DebugPane.tsx", "DebugPaneProps", [
      "label",
      "content",
      "dir",
      "maxH",
      "error",
      "children",
    ]);
    const pingSrc = fs.readFileSync("src/matter/run/PingDot.tsx", "utf8");
    expect(pingSrc).toContain('state = "active"');
    expect(pingSrc).toContain("live = true");
    expect(pingSrc).not.toContain("PingDotProps");
    expect(EN["demo.docsB.pdPropState"]).toBeTruthy();
    expect(ZH["demo.docsB.pdBehHaloBox"]).toContain("12px");
    assertNodeImportsDocData({
      "playground/src/demos/docs/runDocData.ts": {
        runHeaderDocData: "ai/run-header",
        pingDotDocData: "ai/ping-dot",
        debugPaneDocData: "ai/debug-pane",
      },
    });
  });

  it("verifies RunHeader trailing/ms-auto, PhaseStrip halt/null rules, phaseSegmentsOf and RunProcess settle rules", () => {
    const h = render(<RunHeader icon={ListTodo} title="Run title" count={0} trailing={<span>t</span>} />);
    expect(h.container.querySelector("h3")!.textContent).toBe("Run title");
    expect(h.container.textContent).toContain("0");
    const trailingSpan = [...h.container.querySelectorAll("span")].find((s) => s.textContent === "t")!;
    expect(trailingSpan.className).not.toContain("ms-auto");
    h.unmount();

    const psNull = render(<PhaseStrip segments={[{ key: "a", label: "A" }]} state="done" />);
    expect(psNull.container.firstChild).toBeNull();
    psNull.unmount();

    const err = render(
      <PhaseStrip
        current="b"
        segments={[
          { key: "a", label: "A" },
          { key: "b", label: "B" },
        ]}
        state="error"
      />,
    );
    expect(err.container.querySelector('[role="status"]')!.textContent).toContain("A");
    expect(err.container.textContent).toContain("B");
    expect(err.container.querySelector(".text-warning")).not.toBeNull();
    err.unmount();

    expect(phaseSegmentsOf("ideate", (k) => k)).toHaveLength(1);
    expect(phaseSegmentsOf("research", (k) => k).map((s) => s.key)).toEqual(["plan", "research", "write"]);
    expect(phaseSegmentsOf("unknown", (k) => k)).toEqual([]);
    expect(phaseSegmentsOf("plan")[0]!.label).toBe("ai_phase_plan");

    // PingDot halo DOM node existence gated by live && motionAllowed (and pending never renders halo)
    const liveDot = render(<PingDot live />).container;
    expect(liveDot.querySelectorAll(".animate-ping")).toHaveLength(1);
    const settledDot = render(<PingDot live={false} />).container;
    expect(settledDot.querySelectorAll(".animate-ping")).toHaveLength(0);
    const pendingDot = render(<PingDot live state="pending" />).container;
    expect(pendingDot.querySelectorAll(".animate-ping")).toHaveLength(0);
    cleanup();

    // Never-opened since mount: Collapse returns null until first open
    const neverOpen = render(
      <RunProcess label="Closed process" defaultOpen={false}>
        <span data-step-body="">step body</span>
      </RunProcess>,
    );
    expect(neverOpen.container.querySelector("[data-step-body]")).toBeNull();
    neverOpen.unmount();

    // Opened at least once then settled: stays mounted folded with inert + aria-hidden on fold container
    const rp = render(
      <RunProcess label="Process" streaming defaultOpen callCountLabel="2">
        <span data-step-body="">step body</span>
      </RunProcess>,
    );
    expect(rp.container.querySelector("section")!.getAttribute("aria-busy")).toBe("true");
    expect(rp.container.querySelector("[data-step-body]")).not.toBeNull();
    rp.rerender(
      <RunProcess label="Process" streaming={false} defaultOpen callCountLabel="2">
        <span data-step-body="">step body</span>
      </RunProcess>,
    );
    expect(rp.container.querySelector("[data-step-body]")).not.toBeNull();
    const fold = rp.container.querySelector("[data-collapse]") as HTMLElement;
    expect(fold.getAttribute("data-collapse")).toBe("closed");
    expect(fold.getAttribute("aria-hidden")).toBe("true");
    expect(fold.hasAttribute("inert")).toBe(true);
    rp.unmount();

    const ir = render(<RunIntentRow muted>superseded</RunIntentRow>);
    expect(ir.container.querySelector("[dir='auto']")!.className).toContain("text-ink-3");
    ir.unmount();
  });

  it("verifies DebugPane READ_PANE, scoped group/debug CopyButton and coarse-pointer visibility", () => {
    const v = render(
      <DebugPane content="raw text" error label="Feed" maxH="max-h-24">
        <span data-footer="">480ms</span>
      </DebugPane>,
    );
    const pane = v.container.querySelector("[dir='ltr']") as HTMLElement;
    expect(pane.className).toContain("bg-surface-2/50");
    expect(pane.className).toContain("max-h-24");
    expect(pane.className).toContain("text-danger");
    expect(pane.className).toContain("pe-10");
    const group = v.container.querySelector(".group\\/debug")!;
    expect(group).not.toBeNull();
    const chipBtn = group.querySelector("button")!;
    expect(chipBtn.className).toContain("group-hover/debug:opacity-100");
    expect(chipBtn.className).toContain("pointer:coarse");
    expect(v.container.querySelector("[data-footer]")).not.toBeNull();
  });
});

describe("Run-surface examples and DemoDoc routes", () => {
  it("tsc-checks all 6 examples and render-compares them with specimens", async () => {
    assertDocsBExamplesBatch(
      [
        {
          examples: runHeaderExamples,
          exportName: "runHeaderExamples",
          sourceFile: "playground/src/demos/docs/runExamples.tsx",
          ownerDemoFile: "playground/src/demos/run.tsx",
        },
        {
          examples: pingDotExamples,
          exportName: "pingDotExamples",
          sourceFile: "playground/src/demos/docs/runExamples.tsx",
          ownerDemoFile: "playground/src/demos/run.tsx",
        },
        {
          examples: debugPaneExamples,
          exportName: "debugPaneExamples",
          sourceFile: "playground/src/demos/docs/runExamples.tsx",
          ownerDemoFile: "playground/src/demos/run.tsx",
        },
      ],
      ["RunHeader.tsx", "PhaseStrip.tsx", "RunProcess.tsx", "PingDot.tsx", "DebugPane.tsx", "Badge.tsx", "Barcode.tsx"],
    );
    const files = Object.fromEntries(
      [...runHeaderExamples, ...pingDotExamples, ...debugPaneExamples].map((e) => [
        e.filename.replace(".tsx", ""),
        e.code,
      ]),
    );
    expect(Object.keys(files)).toHaveLength(6);
    const ok = runTscExamples(files);
    expect(ok.output).toBe("");
    expect(ok.status).toBe(0);
    await assertExamplesRenderParity([...runHeaderExamples, ...pingDotExamples, ...debugPaneExamples]);
  }, 60_000);

  it("mounts all 3 routes in EN/ZH with TOC hash links, no-remount and cold alignment", async () => {
    for (const [Comp, doc, ex] of [
      [RunHeaderDemo, runHeaderDocData, runHeaderExamples],
      [PingDotDemo, pingDotDocData, pingDotExamples],
      [DebugPaneDemo, debugPaneDocData, debugPaneExamples],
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
    assertColdSectionAlignment(<RunHeaderDemo />, "ai/run-header", "api");
    assertColdSectionAlignment(<DebugPaneDemo />, "ai/debug-pane", "materials");
  }, 60_000);
});
