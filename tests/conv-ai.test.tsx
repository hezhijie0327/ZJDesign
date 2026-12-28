// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { type ReactElement, type ReactNode, useRef } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AiCitationMarker } from "../src/ai/AiCitationMarker.tsx";
import type { BrowserInputFrame, BrowserInputPayload } from "../src/ai/browserInput.ts";
import { TOOL_VIEWS } from "../src/ai/calls/registry.ts";
import { ToolCallRow } from "../src/ai/calls/ToolCallRow.tsx";
import type { ToolView } from "../src/ai/calls/types.ts";
import { BrowserOutline, LocationLine } from "../src/ai/calls/views/browseParts.tsx";
import { AnswerValue } from "../src/ai/cards/AnswerValue.tsx";
import { citeToLinks } from "../src/ai/citations.ts";
import { InlineCiteText } from "../src/ai/InlineCiteText.tsx";
import { BrowserKeyboardPanel } from "../src/ai/mirror/BrowserKeyboardPanel.tsx";
import {
  BrowserLightbox,
  isRemoteForwardBlockedTarget,
  resolveLightboxEscapeAction,
} from "../src/ai/mirror/BrowserLightbox.tsx";
import type { MirrorView } from "../src/ai/mirror/mirrorParts.tsx";
import { BrowserToolbar } from "../src/ai/mirror/mirrorParts.tsx";
import { AiSearchSources } from "../src/ai/rail/AiSearchSources.tsx";
import { DecisionsCard } from "../src/ai/rail/DecisionsCard.tsx";
import { ActiveStructureCard } from "../src/ai/rail/structureCards.tsx";
import type { AiSourceMeta } from "../src/ai/render/aiOverview.ts";
import { deckCompileSource } from "../src/ai/render/deck/DeckView.tsx";
import { MarkdownAnswer } from "../src/ai/render/MarkdownAnswer.tsx";
import { markdownComponents } from "../src/ai/render/markdownComponents.tsx";
import { OverviewCard } from "../src/ai/render/OverviewCard.tsx";
import type { OverviewState } from "../src/ai/render/overviewTypes.ts";
import { AnswerToc } from "../src/ai/render/report/AnswerToc.tsx";
import { DocumentView } from "../src/ai/render/report/DocumentView.tsx";
import { configureAiTransport } from "../src/ai/transport.ts";
import type { AiDecision, AiSearchCall, AiSearchOutline, AiTranslate } from "../src/ai/types.ts";
import { httpNavigationUrl } from "../src/ai/urlSafety.ts";
import { LocaleProvider } from "../src/i18n/index.ts";

const originalMatchMedia = window.matchMedia;

if (!HTMLElement.prototype.setPointerCapture) {
  HTMLElement.prototype.setPointerCapture = () => {};
}

afterEach(() => {
  cleanup();
  window.matchMedia = originalMatchMedia;
  configureAiTransport({
    fetchFavicon: async () => "",
    sendBrowserInput: async () => null,
  });
  vi.useRealTimers();
});

function renderEn(ui: ReactElement) {
  return render(
    <LocaleProvider locale="en" syncDocumentLang={false}>
      {ui}
    </LocaleProvider>,
  );
}

type TiptapDom = HTMLElement & {
  editor?: {
    commands: { insertContent: (text: string) => boolean; clearContent: () => boolean };
  };
};

const tAi: AiTranslate = (key, params) => {
  const base = key === "citation.goto_source" ? "Go to source {n}" : key === "copy" ? "Copy" : key;
  if (!params) return base;
  return Object.entries(params).reduce((acc, [k, v]) => acc.replaceAll(`{${k}}`, String(v)), base);
};

function makeCall(partial: Partial<AiSearchCall> & { tool: AiSearchCall["tool"] }): AiSearchCall {
  return {
    id: 1,
    q: "",
    category: "",
    status: "ok",
    ...partial,
  };
}

function pointerEvent(type: string, clientX: number, clientY: number) {
  const event = new MouseEvent(type, { bubbles: true, cancelable: true, button: 0, clientX, clientY });
  Object.defineProperty(event, "pointerId", { value: 1 });
  return event;
}

function DefaultGlyph() {
  return <svg data-testid="default-icon" />;
}

function OverrideGlyph() {
  return <span data-testid="override-icon">glyph</span>;
}

function renderCustomBody() {
  return <div>custom body payload</div>;
}

const CUSTOM_TEST_VIEW: ToolView = {
  Icon: DefaultGlyph,
  iconFor: OverrideGlyph,
  label: ({ call }) => `L:${call.q}`,
  metric: () => "7 hits",
  Content: renderCustomBody,
  expandable: () => true,
};

function TocScopeHost({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div>
      <div ref={ref}>{children}</div>
      <AnswerToc markdown="" minItems={1} scopeRef={ref} />
    </div>
  );
}

const LIGHTBOX_VIEW: MirrorView = {
  url: "https://club.example.org/paper",
  title: "Paper page",
  img: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1280' height='800'></svg>",
  w: 1280,
  h: 800,
  tabs: [
    { index: 0, url: "https://club.example.org/paper", title: "Paper page", active: true },
    { index: 1, url: "https://club.example.org/rules", title: "Rules page", active: false },
  ],
};

describe("conv-ai: markdown streaming shell, heading ids and image atom", () => {
  it("open code fences render in canonical .code-card shell with visible code and no custom pre/code override", () => {
    const { container } = renderEn(
      <MarkdownAnswer
        markdown={"Lead\n\n```python\nfrom __future__ import annotations\nVALUE = 42\n"}
        meta={[]}
        settled={false}
        smoothing="realtime"
      />,
    );
    expect(container.querySelector(".code-card")).not.toBeNull();
    const pre = container.querySelector(".code-card pre");
    expect(pre?.textContent).toContain("from __future__ import annotations");
    expect(pre?.textContent).toContain("VALUE = 42");
    expect(container.querySelector("pre div")).toBeNull();
    const comps = markdownComponents([], undefined, false, false);
    expect(comps.code).toBeUndefined();
    expect(comps.pre).toBeUndefined();
  });

  it("closed non-mermaid code fences render canonical .code-card (Markdown family map)", () => {
    const { container } = renderEn(
      <MarkdownAnswer markdown={"```js\nconst answer = 42;\n```\n"} meta={[]} settled smoothing="realtime" />,
    );
    expect(container.querySelector(".code-card")).not.toBeNull();
    expect(container.querySelector(".code-card pre")?.textContent).toContain("const answer = 42;");
  });

  it("MdHeading stamps slug id (or forwards incoming id), strips HAST node and MdImage uses Image atom", () => {
    const { container } = renderEn(
      <MarkdownAnswer markdown={"## Hello World\n"} meta={[]} settled smoothing="realtime" />,
    );
    const h2 = container.querySelector("h2");
    expect(h2?.getAttribute("id")).toBe("hello-world");
    expect(container.querySelector("[node]")).toBeNull();

    const comps = markdownComponents([], undefined, true, false);
    const explicit = renderEn(
      <div>{comps.h2?.({ children: "Explicit", id: "explicit-id", node: { type: "element" } })}</div>,
    );
    const eh2 = explicit.container.querySelector("h2");
    expect(eh2?.getAttribute("id")).toBe("explicit-id");
    expect(eh2?.hasAttribute("node")).toBe(false);
    explicit.unmount();

    const imgRender = renderEn(<div>{comps.img?.({ src: "https://img.test/a.png", alt: "Figure A" })}</div>);
    const img = imgRender.container.querySelector("img");
    expect(img?.getAttribute("src")).toBe("https://img.test/a.png");
    expect(imgRender.container.textContent).not.toContain("image unavailable");
  });

  it("unsafe javascript:/data: markdown links never become anchors; external links get noopener noreferrer", () => {
    const comps = markdownComponents([], undefined, true, false);
    const bad = renderEn(<div>{comps.a?.({ href: "javascript:alert(1)", children: "click me" })}</div>);
    expect(bad.container.querySelector("a")).toBeNull();
    expect(bad.container.textContent).toContain("click me");
    bad.unmount();

    const upper = renderEn(<div>{comps.a?.({ href: "HTTPS://example.com/x", children: "ext" })}</div>);
    const a = upper.container.querySelector("a");
    expect(a?.getAttribute("target")).toBe("_blank");
    expect(a?.getAttribute("rel")).toContain("noopener");
    expect(a?.getAttribute("rel")).toContain("noreferrer");
  });
});

describe("conv-ai: InlineCiteText code safety & AiCitationMarker panel semantics", () => {
  it("InlineCiteText leaves [n] inside inline code and fences as plain text and renders Citation for real cites", () => {
    const onCiteN = vi.fn();
    const { container } = renderEn(
      <InlineCiteText
        onCiteN={onCiteN}
        text={"Inline `[1]` and\n\n```\n[2]\n```\n\nReal [3] plus [1, 4] and **bold [5]**"}
      />,
    );
    expect(screen.queryByRole("button", { name: "Go to source 2" })).toBeNull();
    expect(container.textContent).toContain("[1]");
    expect(container.textContent).toContain("[2]");
    const c3 = screen.getByRole("button", { name: "Go to source 3" });
    fireEvent.click(c3);
    expect(onCiteN).toHaveBeenCalledWith(3);
    expect(screen.getByRole("button", { name: "Go to source 1" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Go to source 4" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Go to source 5" })).toBeTruthy();
  });

  it("InlineCiteText without onCiteN renders non-interactive phantom Citation (no dead button/pseudo-link)", () => {
    const { container } = renderEn(<InlineCiteText text="Claim [5] here" />);
    expect(container.querySelector("button")).toBeNull();
    expect(screen.queryByRole("button")).toBeNull();
    expect(container.textContent).toContain("5");
  });

  it("AiCitationMarker trigger is canonical Citation and FloatPanel is role=group with explicit link/Button and ExternalLink icon", () => {
    const source: AiSourceMeta = {
      n: 3,
      domain: "example.com",
      favicon: "",
      t: "Source three",
      u: "https://example.com/three",
    };
    const onCite = vi.fn();
    renderEn(<AiCitationMarker n={3} onCite={onCite} source={source} />);
    const chip = screen.getByRole("button", { name: "Go to source 3" });
    expect(chip.textContent).toBe("3");
    fireEvent.mouseEnter(chip);
    const groups = Array.from(document.querySelectorAll<HTMLElement>('[role="group"]')).filter((el) =>
      el.textContent?.includes("Source three"),
    );
    expect(groups.length).toBe(1);
    const panel = groups[0] as HTMLElement;
    expect(panel.querySelector('[role="button"]')).toBeNull();
    const ext = panel.querySelector('a[target="_blank"]');
    expect(ext).not.toBeNull();
    expect(ext?.querySelector("svg.lucide-external-link")).not.toBeNull();
    expect(ext?.querySelector("svg.lucide-arrow-up-right")).toBeNull();
    // The duplicate text jump pill is retired: panel carries only the icon link, trigger chip jumps on click
    expect(screen.getAllByRole("button", { name: "Go to source 3" })).toHaveLength(1);
    fireEvent.click(chip);
    expect(onCite).toHaveBeenCalledWith(3);
  });
});

describe("conv-ai: ToolCallRow kernel and expandable descriptors", () => {
  it("expandable descriptors match body conditions for guidance-only, id-only, content-only and empty evaluate", () => {
    const base = { results: [], t: tAi };
    expect(
      TOOL_VIEWS.delegate_research.expandable?.({
        ...base,
        call: makeCall({ tool: "delegate_research", args: { tool_guidance: "use only web" } }),
      }),
    ).toBe(true);
    expect(
      TOOL_VIEWS.message_subtask.expandable?.({
        ...base,
        call: makeCall({ tool: "message_subtask", args: { id: "S2" } }),
      }),
    ).toBe(true);
    expect(
      TOOL_VIEWS.memory.expandable?.({
        ...base,
        call: makeCall({ tool: "memory", name: "update", args: { content: "fresh wording" } }),
      }),
    ).toBe(true);

    const emptyEval = makeCall({
      tool: "evaluate",
      args: { questions: [] },
      answers: { orphan: { type: "noul", noul: 0.5 } },
    });
    expect(TOOL_VIEWS.evaluate.expandable?.({ call: emptyEval, results: [], t: tAi })).toBe(false);
    expect(TOOL_VIEWS.evaluate.Content?.({ call: emptyEval, results: [], t: tAi })).toBeNull();
    expect(
      TOOL_VIEWS.search_web.Content?.({ call: makeCall({ tool: "search_web", q: "q" }), results: [], t: tAi }),
    ).toBeNull();
  });

  it("ToolCallRow renders expandable body for guidance-only delegate, content-only update, and flat non-expandable empty evaluate", () => {
    const del = renderEn(
      <ToolCallRow call={makeCall({ tool: "delegate_research", args: { tool_guidance: "use only web" } })} t={tAi} />,
    );
    const delToggle = del.container.querySelector('button[aria-expanded="false"]') as HTMLButtonElement;
    expect(delToggle).not.toBeNull();
    fireEvent.click(delToggle);
    expect(delToggle.getAttribute("aria-expanded")).toBe("true");
    expect(del.container.textContent).toContain("use only web");
    del.unmount();

    const mem = renderEn(
      <ToolCallRow call={makeCall({ tool: "memory", name: "update", args: { content: "fresh wording" } })} t={tAi} />,
    );
    expect(mem.container.querySelector('button[aria-expanded="false"]')).not.toBeNull();
    mem.unmount();

    const ev = renderEn(
      <ToolCallRow
        call={makeCall({ tool: "evaluate", args: {}, answers: { a: { type: "noul", noul: 1 } } })}
        t={tAi}
      />,
    );
    expect(ev.container.querySelector("button[aria-expanded]")).toBeNull();
    ev.unmount();

    const sw = renderEn(
      <ToolCallRow
        call={makeCall({ tool: "search_web", q: "query", n: 1 })}
        results={[
          {
            n: 1,
            callId: 1,
            round: 1,
            runNo: 1,
            title: "Fallback result",
            url: "https://r.test",
            netloc: "r.test",
            favicon: "",
          },
        ]}
        t={tAi}
      />,
    );
    const swToggle = sw.container.querySelector('button[aria-expanded="false"]') as HTMLButtonElement;
    expect(swToggle).not.toBeNull();
    fireEvent.click(swToggle);
    expect(sw.container.querySelector('a[href="https://r.test"]')).not.toBeNull();
    sw.unmount();
  });

  it("ToolCallRow uses view iconFor, label, metric and Content body once with honest expandable", () => {
    const { container } = renderEn(
      <ToolCallRow call={makeCall({ tool: "browse", q: "q1" })} t={tAi} view={CUSTOM_TEST_VIEW} />,
    );
    expect(screen.getByTestId("override-icon")).toBeTruthy();
    expect(screen.getByText("L:q1")).toBeTruthy();
    expect(screen.getByText("7 hits")).toBeTruthy();
    const toggle = container.querySelector('button[aria-expanded="false"]') as HTMLButtonElement;
    expect(toggle).not.toBeNull();
    fireEvent.click(toggle);
    expect(toggle.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText("custom body payload")).toBeTruthy();
  });

  it("ToolCallRow honors explicit view.expandable=false even with a rendered body and forwards metric", () => {
    const baseView = TOOL_VIEWS.browse!;
    const customView: ToolView = {
      ...baseView,
      label: () => "Rich label",
      metric: () => "2 items",
      expandable: () => false,
      Content: StaticNonChevronBody,
    };
    const { container } = renderEn(<ToolCallRow call={makeCall({ tool: "browse", status: "ok" })} view={customView} />);
    expect(container.querySelector("[aria-expanded]")).toBeNull();
    expect(screen.getByText("Rich label")).toBeTruthy();
    expect(screen.getByText("2 items")).toBeTruthy();
  });
});

describe("conv-ai: DeckView openTailView compile view, url safety, Overview convergence", () => {
  it("deckCompileSource uses openTailView and keeps open code fence body visible (no holdBackTail line-cutting)", () => {
    const raw = "Intro prose\n\n```python\ndef alpha():\n    return 12345\n";
    const compiled = deckCompileSource(raw, false);
    expect(compiled).toContain("Intro prose");
    expect(compiled).toContain("def alpha():\n    return 12345");
    expect(compiled.trim().endsWith("```")).toBe(true);
    expect(deckCompileSource(raw, true)).toBe(raw);

    const linkTail = deckCompileSource("See [Evidence label](https://exa", false);
    expect(linkTail).toContain("Evidence label");
    expect(linkTail).not.toContain("https://exa");
  });

  it("httpNavigationUrl rejects non-http schemes and accepts host/path and localhost:port", () => {
    expect(httpNavigationUrl("javascript:alert(1)")).toBeNull();
    expect(httpNavigationUrl("data:text/html,x")).toBeNull();
    expect(httpNavigationUrl("ftp://example.com/a")).toBeNull();
    expect(httpNavigationUrl("example.com/path")).toBe("https://example.com/path");
    expect(httpNavigationUrl("localhost:8080/admin")).toBe("https://localhost:8080/admin");
  });

  it("OverviewCard runs flat RunProcess + view-aware tool rows and submits TipTap follow-up on Enter without double submit", async () => {
    const followupThread = vi.fn();
    const state: OverviewState = {
      phase: "done",
      query: "paper test",
      text: "A concise paper answer [3]",
      open: true,
      error: null,
      threadId: "thread-1",
      steps: [{ id: 1, tool: "search_web", label: "search_web", status: "done" }],
      start: vi.fn(),
      toggle: vi.fn(),
      regenerate: vi.fn(),
      reset: vi.fn(),
    };
    const { container } = renderEn(
      <OverviewCard
        host={{ followupThread }}
        q="paper test"
        sourceMeta={[{ n: 3, domain: "three.example", favicon: "", t: "Third", u: "https://three.example" }]}
        state={state}
      />,
    );
    const card = document.getElementById("ai-answer-card") as HTMLElement;
    const chip = await screen.findByRole("button", { name: "Go to source 3" });
    expect(chip.tagName).toBe("BUTTON");

    const processToggle = screen.getByRole("button", { name: /Research process/ });
    expect(processToggle.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(processToggle);
    expect(processToggle.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText("search_web")).toBeTruthy();
    expect(card.innerHTML).not.toContain("bg-surface-2/40");

    const surface = container.querySelector('[contenteditable="true"][role="textbox"]') as TiptapDom | null;
    expect(surface).not.toBeNull();
    expect(container.querySelector("textarea")).toBeNull();
    const ed = surface as TiptapDom;
    act(() => {
      ed.editor?.commands.insertContent("Follow-up *question*");
    });
    fireEvent.keyDown(ed, { key: "Enter" });
    expect(followupThread).toHaveBeenCalledTimes(1);
    expect(followupThread).toHaveBeenCalledWith("thread-1", expect.objectContaining({ q: "Follow-up *question*" }));
    expect(followupThread.mock.calls[0]?.[1]?.q).not.toContain("\\*");
  });

  it("OverviewCard never previews reasoning text on a folded 已思考 row, only while live-folded", () => {
    const reasoning = "Word count Chinese: check roughly 250-300 characters which corresponds to ~200 words. Good.";
    const base: OverviewState = {
      phase: "done",
      query: "searxng",
      text: `<think>${reasoning}</think>SearXNG is open source.`,
      open: true,
      error: null,
      threadId: "thread-think",
      steps: [],
      start: vi.fn(),
      toggle: vi.fn(),
      regenerate: vi.fn(),
      reset: vi.fn(),
    };
    const { rerender } = renderEn(<OverviewCard state={base} />);
    const settledToggle = screen.getByRole("button", { expanded: false, name: "Thought" });
    expect(settledToggle.textContent).not.toContain("Word count Chinese");

    rerender(
      <OverviewCard
        state={{
          ...base,
          phase: "streaming",
          text: `<think>${reasoning}</think>SearXNG is open`,
        }}
      />,
    );
    const answerStreamingToggle = screen.getByRole("button", { expanded: false, name: "Thought" });
    expect(answerStreamingToggle.textContent).not.toContain("Word count Chinese");

    rerender(
      <OverviewCard
        state={{
          ...base,
          phase: "streaming",
          text: `<think>${reasoning}`,
        }}
      />,
    );
    const liveToggle = screen.getByRole("button", { expanded: true });
    expect(liveToggle.textContent).not.toContain("Word count Chinese");
    fireEvent.click(liveToggle);
    const liveFoldedToggle = screen.getByRole("button", { expanded: false });
    expect(liveFoldedToggle.textContent).toContain("Word count Chinese");
  });

  it("BrowserKeyboardPanel TipTap plain text round-trips unescaped, Enter submits once with IME guard, special keys localized", () => {
    const send = vi.fn(async () => true);
    renderEn(<BrowserKeyboardPanel send={send} />);
    const input = screen.getByPlaceholderText("Type here -- Enter sends to the page") as TiptapDom;
    expect(input.getAttribute("contenteditable")).toBe("true");
    act(() => {
      input.editor?.commands.insertContent("fold *5* _bold_");
    });
    fireEvent.keyDown(input, { key: "Enter", keyCode: 229 });
    expect(send).not.toHaveBeenCalled();
    fireEvent.keyDown(input, { key: "Enter" });
    expect(send).toHaveBeenCalledTimes(1);
    expect(send).toHaveBeenCalledWith({ type: "type", text: "fold *5* _bold_" });

    fireEvent.click(screen.getByRole("button", { name: "Enter" }));
    expect(send).toHaveBeenCalledWith({ type: "key", key: "Enter" });
    fireEvent.click(screen.getByRole("button", { name: "Space" }));
    expect(send).toHaveBeenCalledWith({ type: "key", key: "Space" });
    expect(document.querySelector("input")).toBeNull();
  });

  it("BrowserKeyboardPanel form submit path also sends unescaped TipTap text (verified replacement for form driver)", () => {
    const send = vi.fn(async () => true);
    renderEn(<BrowserKeyboardPanel send={send} />);
    const input = screen.getByPlaceholderText("Type here -- Enter sends to the page") as TiptapDom;
    act(() => {
      input.editor?.commands.insertContent("fold 5");
    });
    const form = input.closest("form");
    expect(form).not.toBeNull();
    if (form) fireEvent.submit(form);
    expect(send).toHaveBeenCalledWith({ type: "type", text: "fold 5" });
  });
});

describe("conv-ai: BrowserLightbox remote key guard, Escape stack, client-px drag threshold and address bar", () => {
  it("isRemoteForwardBlockedTarget blocks inputs, buttons, anchors, contenteditable and menus", () => {
    const host = document.createElement("div");
    host.innerHTML = `
      <div contenteditable="true"><span id="ce-child">x</span></div>
      <input id="inp" />
      <button id="btn">b</button>
      <a id="a" href="#">a</a>
      <div role="menu"><span id="menu-item">m</span></div>
      <div id="plain"><span id="plain-child">ok</span></div>
    `;
    document.body.appendChild(host);
    try {
      for (const sel of ["#ce-child", "#inp", "#btn", "#a", "#menu-item"]) {
        expect(isRemoteForwardBlockedTarget(host.querySelector(sel))).toBe(true);
      }
      expect(isRemoteForwardBlockedTarget(host.querySelector("#plain-child"))).toBe(false);
      expect(isRemoteForwardBlockedTarget(null)).toBe(false);
    } finally {
      host.remove();
    }
  });

  it("resolveLightboxEscapeAction policy: panel first, native fs alone, pictureFull exit, compact-landscape close", () => {
    expect(resolveLightboxEscapeAction({ activePanel: "tabs", nativeFullscreen: true, pictureFull: true })).toBe(
      "close-panel",
    );
    expect(resolveLightboxEscapeAction({ activePanel: null, nativeFullscreen: true, pictureFull: true })).toBe(
      "exit-fullscreen-native",
    );
    expect(resolveLightboxEscapeAction({ activePanel: null, nativeFullscreen: false, pictureFull: true })).toBe(
      "exit-picture-full",
    );
    expect(resolveLightboxEscapeAction({ activePanel: null, nativeFullscreen: false, pictureFull: false })).toBe(
      "close-takeover",
    );
  });

  it("BrowserLightbox blocks remote key forwarding from TipTap contenteditable but forwards keys on dialog root", () => {
    const spy = vi.fn<(payload: BrowserInputPayload) => Promise<BrowserInputFrame | null>>(async () => null);
    configureAiTransport({ fetchFavicon: async () => "", sendBrowserInput: spy });
    renderEn(<BrowserLightbox onClose={() => {}} onTab={() => {}} open tab="lead" view={LIGHTBOX_VIEW} />);
    const editor = document.querySelector('[role="dialog"] [contenteditable="true"]') as HTMLElement;
    expect(editor).not.toBeNull();
    fireEvent.keyDown(editor, { key: "a" });
    expect(spy).not.toHaveBeenCalled();

    const dialog = screen.getByRole("dialog", { name: "Browser" });
    fireEvent.keyDown(dialog, { key: "b" });
    expect(spy).toHaveBeenCalledWith(expect.objectContaining({ type: "type", text: "b", session: "lead" }));
  });

  it("BrowserLightbox compact landscape Escape closes takeover instead of no-op", () => {
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query === "(pointer: coarse) and (max-height: 500px) and (orientation: landscape)",
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));
    const onClose = vi.fn();
    renderEn(<BrowserLightbox onClose={onClose} onTab={() => {}} open tab="lead" view={LIGHTBOX_VIEW} />);
    expect(screen.getByRole("dialog", { name: "Browser" }).querySelector('[data-fullscreen="true"]')).not.toBeNull();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("BrowserLightbox drag threshold uses client CSS px and sends exact wire drag start x/y", () => {
    const spy = vi.fn<(payload: BrowserInputPayload) => Promise<BrowserInputFrame | null>>(async () => null);
    configureAiTransport({ fetchFavicon: async () => "", sendBrowserInput: spy });
    renderEn(<BrowserLightbox onClose={() => {}} onTab={() => {}} open tab="lead" view={LIGHTBOX_VIEW} />);
    const img = document.querySelector("[data-mirror-frame-box] img") as HTMLImageElement;
    expect(img).not.toBeNull();
    expect(img.getAttribute("role")).toBeNull();
    expect(img.getAttribute("aria-hidden")).toBe("true");

    img.getBoundingClientRect = () =>
      ({ left: 100, top: 50, width: 320, height: 200, right: 420, bottom: 250, x: 100, y: 50 }) as DOMRect;
    fireEvent(img, pointerEvent("pointerdown", 200, 150));
    fireEvent(img, pointerEvent("pointermove", 203, 153));
    fireEvent(img, pointerEvent("pointerup", 203, 153));
    expect(spy.mock.calls.some((c) => (c[0] as { type: string }).type === "drag")).toBe(false);
    fireEvent.click(img, { clientX: 203, clientY: 153 });
    expect(spy).toHaveBeenLastCalledWith(expect.objectContaining({ type: "click" }));

    spy.mockClear();
    img.getBoundingClientRect = () =>
      ({ left: 100, top: 50, width: 640, height: 400, right: 740, bottom: 450, x: 100, y: 50 }) as DOMRect;
    fireEvent.click(img, { clientX: 420, clientY: 250 });
    expect(spy).toHaveBeenLastCalledWith(expect.objectContaining({ type: "click", x: 640, y: 400 }));
    fireEvent(img, pointerEvent("pointerdown", 200, 150));
    fireEvent(img, pointerEvent("pointermove", 500, 300));
    fireEvent(img, pointerEvent("pointerup", 500, 300));
    expect(spy).toHaveBeenLastCalledWith(
      expect.objectContaining({ type: "drag", x1: 200, y1: 200, x2: 800, y2: 500, x: 200, y: 200, session: "lead" }),
    );
    const count = spy.mock.calls.length;
    fireEvent.click(img, { clientX: 500, clientY: 300 });
    expect(spy.mock.calls.length).toBe(count);
  });

  it("PageTabs use tablist/tab ARIA and aria-selected", () => {
    renderEn(<BrowserLightbox onClose={() => {}} onTab={() => {}} open tab="lead" view={LIGHTBOX_VIEW} />);
    const tablist = document.querySelector('[role="tablist"]');
    expect(tablist).not.toBeNull();
    const tabs = tablist?.querySelectorAll('button[role="tab"]') ?? [];
    expect(tabs.length).toBe(2);
    expect(tabs[0]?.getAttribute("aria-selected")).toBe("true");
    expect(tabs[1]?.getAttribute("aria-selected")).toBe("false");
    expect(tabs[1]?.getAttribute("tabindex")).toBe("-1");
  });

  it("BrowserToolbar address navigation validates http(s), keeps draft on failure and clears on success", async () => {
    const send = vi.fn().mockResolvedValueOnce(false).mockResolvedValueOnce(true);
    const { container } = renderEn(<BrowserToolbar editable send={send} view={LIGHTBOX_VIEW} />);
    const surface = container.querySelector('[contenteditable="true"][aria-label="Address"]') as TiptapDom | null;
    expect(surface).not.toBeNull();
    const ed = surface as TiptapDom;

    act(() => {
      ed.editor?.commands.clearContent();
      ed.editor?.commands.insertContent("javascript:alert(1)");
    });
    fireEvent.keyDown(ed, { key: "Enter" });
    expect(send).not.toHaveBeenCalled();

    act(() => {
      ed.editor?.commands.clearContent();
      ed.editor?.commands.insertContent("https://new.example/page?a=1&b=2");
    });
    fireEvent.keyDown(ed, { key: "Enter" });
    await waitFor(() => expect(send).toHaveBeenCalledTimes(1));
    await waitFor(() => expect(ed.getAttribute("aria-invalid")).toBe("true"));
    expect(send).toHaveBeenLastCalledWith({ type: "navigate", url: "https://new.example/page?a=1&b=2" });
    expect(ed.textContent).toContain("https://new.example/page?a=1&b=2");

    fireEvent.keyDown(ed, { key: "Enter" });
    await waitFor(() => expect(send).toHaveBeenCalledTimes(2));
    await waitFor(() => expect(ed.textContent).not.toContain("https://new.example/page?a=1&b=2"));
  });
});

describe("conv-ai: DecisionsCard meter placement & Badge matrix, settled loop gates, TOC ids & icon map", () => {
  it("AnswerValue re-export bridge identity holds and evaluate imports physical cards path, not DecisionsCard", () => {
    const evalSrc = readFileSync(path.join(process.cwd(), "src/ai/calls/views/evaluate.tsx"), "utf8");
    expect(evalSrc).toContain("../cards/AnswerValue.tsx");
    expect(evalSrc).not.toContain("DecisionsCard");
  });

  it("DecisionRow meter is NOT inside a button; verdict/polarity chips use Badge; AnswerValue choice uses Meter bars", () => {
    const decision: AiDecision = {
      purpose: "evidence",
      target: "Source evidence reliability",
      view: {
        version: 1,
        outcome: "pass",
        items: [
          {
            key: "s_1",
            label: "Source 1",
            kind: "noul",
            value: 0.9,
            threshold: 0.45,
            polarity: "positive",
            status: "pass",
          },
        ],
      },
    };
    const { container } = renderEn(<DecisionsCard decisions={[decision]} />);
    const meters = container.querySelectorAll('[role="meter"]');
    expect(meters.length).toBeGreaterThan(0);
    for (const m of meters) {
      expect(m.closest("button")).toBeNull();
    }
    expect(screen.getByText("For").className).toContain("bg-ok-soft");
    expect(container.querySelectorAll("li")).toHaveLength(0);

    const av = renderEn(
      <AnswerValue answer={{ type: "choice", choice: "covered", probabilities: { covered: 0.8, uncovered: 0.2 } }} />,
    );
    expect(av.container.querySelectorAll('[role="meter"]').length).toBe(2);
    expect(av.container.querySelector("svg.lucide-check")).not.toBeNull();
  });

  it("DocumentView settled with stale section writing never shows spinner, shimmer, live caret or skeleton; thought label used", () => {
    const { container } = renderEn(
      <DocumentView
        meta={[]}
        onCite={() => {}}
        run={{
          runNo: 1,
          outline: { title: "Report", sections: [{ id: "s1", title: "Section one", status: "writing" }] },
          sections: { s1: "" },
          sectionThink: { s1: "thinking notes already finished" },
          galleries: [],
        }}
        settled
      />,
    );
    expect(container.querySelector(".animate-spin")).toBeNull();
    expect(container.querySelector(".zjs-shimmer-text")).toBeNull();
    expect(container.querySelector(".zjs-think-live-mask")).toBeNull();
    expect(container.querySelector(".zj-think-caret")).toBeNull();
    expect(container.querySelector(".h-3.w-full")).toBeNull();
    expect(screen.getByText("Thought")).toBeTruthy();
    expect(screen.queryByText("Thinking")).toBeNull();
  });

  it("ActiveStructureCard gates ping/spin on live (default false never loops on settled page)", () => {
    const outline: AiSearchOutline = {
      title: "Outline",
      sections: [{ id: "s1", title: "Sec", status: "writing" }],
    };
    const settled = renderEn(<ActiveStructureCard deck={false} outline={outline} />);
    expect(settled.container.querySelector(".animate-ping")).toBeNull();
    expect(settled.container.querySelector(".animate-spin")).toBeNull();
    settled.unmount();

    const live = renderEn(<ActiveStructureCard deck={false} live outline={outline} />);
    expect(live.container.querySelector(".animate-ping")).not.toBeNull();
  });

  it("AnswerToc stamps unique ids on duplicate heading text, uses real links and keys active by id", () => {
    renderEn(
      <TocScopeHost>
        <h2>Overview</h2>
        <h2>Overview</h2>
        <h3>Detail</h3>
      </TocScopeHost>,
    );
    const links = screen.getAllByRole("link");
    expect(links.length).toBe(3);
    const h2s = document.querySelectorAll("h2");
    expect(h2s[0]?.id).toBeTruthy();
    expect(h2s[1]?.id).toBeTruthy();
    expect(h2s[0]?.id).not.toBe(h2s[1]?.id);
    expect(links[0]?.getAttribute("href")).toBe(`#${h2s[0]?.id}`);
    expect(links[1]?.getAttribute("href")).toBe(`#${h2s[1]?.id}`);

    fireEvent.click(links[1] as HTMLAnchorElement);
    expect(links[1]?.getAttribute("aria-current")).toBe("location");
    expect(links[0]?.getAttribute("aria-current")).toBeNull();
  });

  it("AiSearchSources delegates favicons to Favicon atom and external links carry ExternalLink not ArrowUpRight", () => {
    const { container } = renderEn(
      <AiSearchSources
        cited={new Set([1])}
        expanded
        onToggleExpanded={() => {}}
        sources={[
          {
            n: 1,
            callId: 1,
            round: 1,
            runNo: 1,
            title: "Icon source",
            url: "https://icon.test/a",
            netloc: "icon.test",
            favicon: "https://icon.test/f.ico",
          },
          {
            n: 2,
            callId: 1,
            round: 1,
            runNo: 1,
            title: "No icon source",
            url: "https://noicon.test/b",
            netloc: "noicon.test",
            favicon: "",
          },
        ]}
      />,
    );
    const favImg = container.querySelector('img[src="https://icon.test/f.ico"]');
    expect(favImg).not.toBeNull();
    expect(container.querySelectorAll('a[target="_blank"] svg.lucide-arrow-up-right').length).toBe(0);
    expect(container.querySelectorAll('a[target="_blank"] svg.lucide-external-link').length).toBeGreaterThan(0);

    const loc = renderEn(<LocationLine page={{ title: "Out", url: "https://out.test/p" }} />);
    expect(loc.container.querySelector('a[target="_blank"] svg.lucide-external-link')).not.toBeNull();
    expect(loc.container.querySelector("svg.lucide-arrow-up-right")).toBeNull();

    const outline = renderEn(<BrowserOutline snapshot={"e1\tbutton\tSubmit"} t={tAi} />);
    const pane = outline.container.querySelector(".overflow-y-auto");
    expect(pane?.className).toContain("pe-10");
    const copyBtn = screen.getByRole("button", { name: "Copy" });
    expect(copyBtn.className).not.toContain("opacity-0");
  });

  it("markdown citation flow citeToLinks global anchors resolve via MarkdownAnswer without identity map boilerplate", () => {
    const cited: number[] = [];
    const { container } = renderEn(
      <MarkdownAnswer
        markdown={citeToLinks("Global [7] claim and `code [2]`")}
        meta={[{ n: 7, domain: "seven.example", favicon: "", t: "Seven", u: "https://seven.example" }]}
        onCite={(n) => cited.push(n)}
        settled
        smoothing="realtime"
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Go to source 7" }));
    expect(cited).toEqual([7]);
    expect(container.querySelector("code")?.textContent).toContain("[2]");
    expect(screen.queryByRole("button", { name: "Go to source 2" })).toBeNull();
  });
});

it("BrowserLightbox session menu portals inside dialog, layers Escape and switches session via onTab (verified tail of test)", () => {
  configureAiTransport({ fetchFavicon: async () => "", sendBrowserInput: async () => null });
  const onClose = vi.fn();
  const onTab = vi.fn();
  const lead = LIGHTBOX_VIEW;
  const sub = {
    ...LIGHTBOX_VIEW,
    url: "https://sub.example.org/",
    title: "Sub page",
    tabs: [{ index: 0, url: "https://sub.example.org/", title: "Sub page", active: true }],
  };
  renderEn(
    <BrowserLightbox onClose={onClose} onTab={onTab} open sessions={{ lead, sub1: sub }} tab="lead" view={lead} />,
  );
  const dialog = screen.getByRole("dialog", { name: "Browser" });
  expect(dialog.querySelectorAll('button[role="tab"]')).toHaveLength(2);
  const trigger = dialog.querySelector("[data-session-menu-trigger]") as HTMLButtonElement;
  fireEvent.click(trigger);
  const leadRow = dialog.querySelector('[data-session-id="lead"]') as HTMLElement;
  expect(leadRow).not.toBeNull();
  fireEvent.keyDown(document, { key: "Escape" });
  expect(trigger.getAttribute("aria-expanded")).toBe("false");
  expect(onClose).not.toHaveBeenCalled();
  fireEvent.click(trigger);
  fireEvent.click(dialog.querySelector('[data-session-id="sub1"]') as HTMLElement);
  expect(onTab).toHaveBeenCalledWith("sub1");
  expect(trigger.getAttribute("aria-expanded")).toBe("false");
});

it("BrowserLightbox keyboard Popover portals inside dialog and layers Escape before takeover (verified tail of test)", () => {
  configureAiTransport({ fetchFavicon: async () => "", sendBrowserInput: async () => null });
  const onClose = vi.fn();
  renderEn(
    <BrowserLightbox
      onClose={onClose}
      onTab={() => {}}
      open
      sessions={{ lead: LIGHTBOX_VIEW }}
      tab="lead"
      view={LIGHTBOX_VIEW}
    />,
  );
  const dialog = screen.getByRole("dialog", { name: "Browser" });
  expect(dialog.querySelector('[role="textbox"][aria-label="Address"]')).not.toBeNull();
  const keyboardTrigger = [...dialog.querySelectorAll("button[aria-expanded]")].find((b) =>
    b.querySelector(".lucide-keyboard"),
  ) as HTMLButtonElement;
  fireEvent.click(keyboardTrigger);
  const input = screen.getByPlaceholderText("Type here -- Enter sends to the page");
  expect(input).toBeTruthy();
  const popover = input.closest(".fixed") as HTMLElement;
  expect(dialog.contains(popover)).toBe(true);
  fireEvent.keyDown(document, { key: "Escape" });
  expect(onClose).not.toHaveBeenCalled();
  fireEvent.keyDown(document, { key: "Escape" });
  expect(onClose).toHaveBeenCalledTimes(1);
});

describe("conv-ai: durable static boundary guards for src/ai", () => {
  it("src/ai contains zero raw JSX buttons, zero domain/tier barrel imports, zero holdBackTail calls or as-unknown-as casts", () => {
    const walk = (dir: string): string[] =>
      readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
        e.isDirectory() ? walk(path.join(dir, e.name)) : /\.tsx?$/.test(e.name) ? [path.join(dir, e.name)] : [],
      );
    const violations: string[] = [];
    for (const file of walk(path.join(process.cwd(), "src/ai"))) {
      const s = readFileSync(file, "utf8");
      const rel = path.relative(process.cwd(), file);
      if (rel.endsWith("src/ai/index.ts")) continue;
      if (/<button[\s>]/.test(s)) violations.push(`${rel}: raw <button>`);
      if (/<input[\s>]|<textarea[\s>]/.test(s)) violations.push(`${rel}: raw input/textarea`);
      if (
        /from\s+["'][^"']*(?:matter\/run|markdown|media)\/index\.ts["']/.test(s) ||
        /from\s+["'][^"']*matter\/run["']/.test(s)
      ) {
        violations.push(`${rel}: barrel import`);
      }
      if (/from\s+["'][^"']*(?:atoms|elements|components)\/index\.ts["']/.test(s)) {
        violations.push(`${rel}: tier barrel import`);
      }
      if (s.includes("as unknown as")) violations.push(`${rel}: as unknown as cast`);
      if (/holdBackTail\s*\(/.test(s)) violations.push(`${rel}: holdBackTail call`);
      if (/className=\{`[^`]*\$\{[A-Z_]+/.test(s)) violations.push(`${rel}: template fragment className`);
    }
    expect(violations).toEqual([]);
  });
});

function StaticNonChevronBody() {
  return <div>should not create chevron</div>;
}
