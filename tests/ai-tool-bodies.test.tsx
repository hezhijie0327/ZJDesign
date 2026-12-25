// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ReactElement } from "react";
import { afterEach, describe, expect, it } from "vitest";
import { TOOL_VIEWS } from "../src/ai/calls/registry.ts";
import { ResultCellView } from "../src/ai/calls/rowBase.tsx";
import type { ToolView } from "../src/ai/calls/types.ts";
import type { AiSearchCall, AiSearchSource, AiTranslate } from "../src/ai/types.ts";
import { LocaleProvider } from "../src/i18n/index.ts";
import { ZJ_ZH_CN } from "../src/i18n/zh-CN.ts";
import { DirectAnswerCard } from "../src/results/answers/DirectAnswerCard.tsx";

afterEach(() => {
  cleanup();
});

const t: AiTranslate = (key, params) => {
  let text = (ZJ_ZH_CN as Record<string, string>)[key] ?? key;
  if (params) {
    for (const [name, value] of Object.entries(params)) {
      text = text.replaceAll(`{${name}}`, String(value));
    }
  }
  return text;
};

function renderZh(ui: ReactElement) {
  return render(
    <LocaleProvider locale="zh-CN" syncDocumentLang={false}>
      {ui}
    </LocaleProvider>,
  );
}

function renderTool(tool: keyof typeof TOOL_VIEWS, partial: Partial<AiSearchCall>) {
  const call: AiSearchCall = {
    id: 1,
    tool,
    q: "",
    category: "",
    status: "ok",
    ...partial,
  };
  const view: ToolView = TOOL_VIEWS[tool];
  const props = { call, results: [], t };
  return renderZh(<div>{view.Content?.(props) ?? null}</div>);
}

describe("per-tool result bodies", () => {
  it("record_findings renders revision badges, tags, open gaps with why and settled gaps", () => {
    renderTool("record_findings", {
      n: 1,
      args: {
        facts: [{ text: "滑翔形平均滞空 6.4 秒 [1]", tags: ["滞空"], supersedes: 3 }],
        open_gaps: [{ q: "有风时稳定性如何？", why: "门口风会影响投掷" }],
        close_gaps: [{ q: "往届冠军成绩？", close_as: "由 [2] 确认 18.6 米" }],
      },
    });
    expect(screen.getByText("修正 #3")).toBeTruthy();
    expect(screen.getByText("滞空")).toBeTruthy();
    expect(screen.getByText("有风时稳定性如何？")).toBeTruthy();
    expect(screen.getByText("门口风会影响投掷")).toBeTruthy();
    expect(screen.getByText("已解决")).toBeTruthy();
    expect(screen.getByText(/由/)).toBeTruthy();
    // a gap-only ledger call is still expandable
    expect(
      TOOL_VIEWS.record_findings.expandable?.({
        call: {
          id: 1,
          tool: "record_findings",
          q: "",
          category: "",
          status: "ok",
          args: { facts: [], open_gaps: [{ q: "x" }] },
        },
        results: [],
        t,
      }),
    ).toBe(true);
  });

  it("memory save renders the content card even without preview text, update renders a diff", () => {
    renderTool("memory", {
      name: "save",
      label: "用户是学校纸飞机社团成员",
      args: { action: "save", kind: "fact", content: "用户是学校纸飞机社团成员", tags: ["社团"] },
    });
    expect(screen.getByText("用户是学校纸飞机社团成员")).toBeTruthy();
    expect(screen.getByText("事实")).toBeTruthy();
    expect(screen.getByText("社团")).toBeTruthy();
    cleanup();

    renderTool("memory", {
      name: "update",
      label: "用户负责比赛报名",
      text: "用户只负责折纸",
      args: { action: "update", target: "用户只负责折纸", content: "用户负责比赛报名" },
    });
    expect(screen.getByText("用户只负责折纸")).toBeTruthy();
    expect(screen.getByText("用户负责比赛报名")).toBeTruthy();
  });

  it("memory search parses [procedure] and [site host] prefixes into badges instead of raw brackets", () => {
    renderTool("memory", {
      name: "search",
      label: "投稿",
      args: { action: "search", query: "投稿" },
      text: "- [procedure] [site bbs.example.org] 投稿前先登录账号",
    });
    expect(screen.getByText("投稿前先登录账号")).toBeTruthy();
    expect(screen.getByText("流程")).toBeTruthy();
    expect(screen.getByText("bbs.example.org")).toBeTruthy();
  });

  it("delegate_research renders the brief objective and the full digest from call.result", () => {
    renderTool("delegate_research", {
      label: "往届成绩核查",
      args: { title: "往届成绩核查", objective: "核对近三届冠军折法与成绩口径", output_format: "表格" },
      result: "子任务结论：滑翔形夺冠两次。\n- 2024 年 18.6 米",
      chars: 32,
    });
    expect(screen.getByText("核对近三届冠军折法与成绩口径")).toBeTruthy();
    expect(screen.getByText(/子任务结论：滑翔形夺冠两次。/)).toBeTruthy();
    expect(screen.getByText("表格")).toBeTruthy();
  });

  it("mcp invocation reads the FULL call.raw payload rather than the truncated preview", () => {
    const raw = JSON.stringify({ city: "示例市", district: "城东区", tail_marker_key: "tail-marker-value" });
    const preview = raw.slice(0, 24);
    renderTool("mcp", {
      name: "demo_maps_geo",
      args: { address: "示例市" },
      text: preview,
      raw,
    });
    expect(screen.getByText("district")).toBeTruthy();
    expect(screen.getByText("城东区")).toBeTruthy();
    expect(screen.getByText("tail_marker_key")).toBeTruthy();
    expect(screen.getByText("tail-marker-value")).toBeTruthy();
  });

  it("search_tools discovery renders parameter chips and the family Show more button beyond cap 3", () => {
    const tools = Array.from({ length: 5 }, (_, i) => ({
      name: `tool_${i}`,
      server: "demo-maps",
      description: `Tool number ${i}`,
      params: ["address"],
      required: ["address"],
      instructions: "",
    }));
    renderTool("mcp", { name: "search_tools", q: "geo", args: { query: "geo" }, tools });
    expect(screen.getByRole("button", { name: "展开更多" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "展开更多" }));
    expect(screen.getByRole("button", { name: "收起" })).toBeTruthy();
    expect(screen.getAllByText("address").length).toBeGreaterThan(0);
  });

  it("browse decode renders structured code payload cards from the feed", () => {
    renderTool("browse", {
      args: { action: "decode", ref: "e12" },
      feed: "decoded QR_CODE: https://club.example.org/join",
    });
    expect(screen.getByText("QR_CODE")).toBeTruthy();
    const link = screen.getByRole("link", { name: /https:\/\/club\.example\.org\/join/ });
    expect(link.getAttribute("href")).toBe("https://club.example.org/join");
  });
});

describe("ResultCellView full summary & DirectAnswerCard", () => {
  it("ResultCellView never nests buttons inside anchors and expands overflowing summaries", () => {
    const original = Object.getOwnPropertyDescriptor(HTMLElement.prototype, "scrollHeight");
    Object.defineProperty(HTMLElement.prototype, "scrollHeight", {
      configurable: true,
      get(this: HTMLElement) {
        return (original?.get?.call(this) ?? 0) + 200;
      },
    });
    try {
      const { container } = renderZh(
        <ResultCellView
          host="example.com"
          summary="这是一段很长的搜索结果摘要，需要被截断并提供查看完整摘要的入口。"
          title="结果标题"
          url="https://example.com/a"
        />,
      );
      expect(container.querySelector("a a")).toBeNull();
      const toggle = screen.getByRole("button", { name: /查看更多/ });
      expect(toggle.closest("a")).toBeNull();
      fireEvent.click(toggle);
      expect(screen.getByRole("button", { name: /收起/ }).getAttribute("aria-expanded")).toBe("true");
      expect(container.querySelector('a[href="https://example.com/a"]')?.textContent).toContain("结果标题");
    } finally {
      if (original) {
        Object.defineProperty(HTMLElement.prototype, "scrollHeight", original);
      }
    }
  });

  it("BrowserMirrorSection surfaces a wait_user callout strip, countdown badge and corner takeover chip", async () => {
    const { BrowserMirrorSection } = await import("../src/ai/mirror/BrowserMirrorSection.tsx");
    renderZh(
      <BrowserMirrorSection
        autoOpenOnWait={false}
        view={{
          url: "https://club.example.org/member",
          title: "Club member portal",
          img: "",
          w: 1280,
          h: 760,
          waitLeft: 36,
        }}
      />,
    );
    // header countdown badge (36s) + Done action + callout banner + corner takeover chip
    expect(screen.getByText("36 秒")).toBeTruthy();
    expect(screen.getAllByText("浏览器正在等待你操作").length).toBeGreaterThan(0);
    expect(screen.getAllByText("接管操作").length).toBeGreaterThan(0);
  });

  it("rail Direct Answer wrapper carries rounded-card so the cited outline never goes square", async () => {
    const { AiSearchSources } = await import("../src/ai/rail/AiSearchSources.tsx");
    const { container } = renderZh(
      <AiSearchSources
        answers={
          new Map([
            [
              3,
              {
                kind: "time",
                text: "time",
                engine: "plugin: time_zone",
                data: { zone: "UTC", time: "12:00:00", abbr: "UTC" },
              },
            ],
          ])
        }
        cited={new Set([3])}
        expanded
        onToggleExpanded={() => {}}
        sources={[
          {
            n: 3,
            callId: 1,
            round: 1,
            runNo: 1,
            kind: "answer",
            slot: 0,
            title: "The current time",
            url: "",
            netloc: "",
            favicon: "",
            content: "The current time",
          },
        ]}
      />,
    );
    const cited = container.querySelector("[data-ai-cited]");
    expect(cited).not.toBeNull();
    expect(cited?.classList.contains("rounded-card")).toBe(true);
  });

  it("DirectAnswerCard frames the compact surface with stripped engine chip and trailing slot", () => {
    const { container } = renderZh(
      <DirectAnswerCard
        answer={{
          kind: "self",
          engine: "plugin: self_info",
          text: "Your IP is 203.0.113.7",
          data: { label: "Your IP is: ", value: "203.0.113.7" },
        }}
        compact
        trailing={<span>#7</span>}
      />,
    );
    expect(container.querySelector("[data-direct-answer]")).toBeTruthy();
    expect(screen.getByText("直接回答")).toBeTruthy();
    expect(screen.getByText("self_info")).toBeTruthy();
    expect(screen.queryByText("plugin: self_info")).toBeNull();
    expect(screen.getByText("203.0.113.7")).toBeTruthy();
    expect(screen.getByText("#7")).toBeTruthy();
  });
});

describe("direct_answer row", () => {
  const props = (partial: Partial<AiSearchCall>) => ({
    call: { id: 1, tool: "direct_answer", q: "", category: "", status: "ok", ...partial } as AiSearchCall,
    results: [],
    t,
  });

  it("is one line: the label and the answer's length, never a fold", () => {
    const view = TOOL_VIEWS.direct_answer;
    expect(view.label(props({ chars: 286 }))).toBe("直接回答");
    expect(view.metric(props({ chars: 286 }))).toBe("286 字");
    expect(view.expandable?.(props({ chars: 286 }))).toBe(false);
  });

  it("reads answering while pending and shows no metric without a length", () => {
    const view = TOOL_VIEWS.direct_answer;
    expect(view.metric(props({ status: "pending" }))).toBe("作答中…");
    expect(view.metric(props({}))).toBeNull();
  });
});

describe("evaluate row", () => {
  it("shows the sources it judged as the standard result strip", () => {
    const view = TOOL_VIEWS.evaluate;
    const call = {
      id: 1,
      tool: "evaluate",
      q: "",
      category: "",
      status: "ok",
      args: { questions: [{ name: "best", instructions: "哪种折法最稳?" }] },
      answers: { best: { type: "choice", choice: "滑翔形", probabilities: { 滑翔形: 0.8, 镖形: 0.2 } } },
    } as AiSearchCall;
    const judged = {
      n: 2,
      runNo: 1,
      round: 1,
      callId: 1,
      title: "三种经典折法的步骤图解",
      url: "https://lab.example.org/folds",
      netloc: "lab.example.org",
      favicon: "",
    } as AiSearchSource;
    renderZh(<div>{view.Content?.({ call, results: [judged], t })}</div>);
    expect(screen.getByText("三种经典折法的步骤图解")).toBeTruthy();
  });
});
