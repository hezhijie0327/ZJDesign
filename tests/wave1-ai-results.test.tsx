import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ReactElement } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { citedSourceRows, citeToLinks, sourceByNumber } from "../src/ai/citations.ts";
import { normalizeDecisionView } from "../src/ai/decisionView.ts";
import * as AiBarrel from "../src/ai/index.ts";
import { BrowserLightbox } from "../src/ai/mirror/BrowserLightbox.tsx";
import { BrowserMirrorSection } from "../src/ai/mirror/BrowserMirrorSection.tsx";
import type { MirrorView } from "../src/ai/mirror/mirrorParts.tsx";
import { ActionMark } from "../src/ai/mirror/mirrorParts.tsx";
import { DecisionsCard } from "../src/ai/rail/DecisionsCard.tsx";
import { FindingsCard } from "../src/ai/rail/ledgerCards.tsx";
import { TaskCard } from "../src/ai/rail/TaskCard.tsx";
import { AiRunFooter } from "../src/ai/render/AiRunFooter.tsx";
import type { AiSourceMeta } from "../src/ai/render/aiOverview.ts";
import { buildAiContext } from "../src/ai/render/aiOverview.ts";
import { MarkdownAnswer } from "../src/ai/render/MarkdownAnswer.tsx";
import { OverviewCard } from "../src/ai/render/OverviewCard.tsx";
import type { OverviewState } from "../src/ai/render/overviewTypes.ts";
import { ReportPaper } from "../src/ai/render/report/ReportPaper.tsx";
import type { AiDecision } from "../src/ai/types.ts";
import { SendButton } from "../src/chat/SendButton/SendButton.tsx";
import { MotionProvider } from "../src/elements/MotionProvider/MotionProvider.tsx";
import { LocaleProvider } from "../src/i18n/index.ts";
import { bodyScrollLockCount } from "../src/lib/scrollLock.ts";
import { DefaultCard } from "../src/results/cards/DefaultCard.tsx";
import { Infobox } from "../src/results/Infobox.tsx";
import { PosterGrid } from "../src/results/PosterGrid.tsx";
import type { GlobalData, ResultItem } from "../src/results/types.ts";

afterEach(() => {
  cleanup();
});

function withLocale(ui: ReactElement) {
  return (
    <LocaleProvider locale="en" syncDocumentLang={false}>
      {ui}
    </LocaleProvider>
  );
}

function renderEn(ui: ReactElement) {
  return render(withLocale(ui));
}

const globals = { results_on_new_tab: true } as GlobalData;

function resultItem(fields: Partial<ResultItem> = {}): ResultItem {
  return {
    template: "default.html",
    url: "https://example.com/article",
    title_html: "Example result",
    title_text: "Example result",
    content_html: "Snippet text",
    content_text: "Snippet text",
    engines: ["example"],
    category: "general",
    priority: "high",
    favicon: "",
    ...fields,
  } as ResultItem;
}

describe("wave1 AI: normalizeDecisionView", () => {
  it("handles legacy arrays, wrapper objects, and partial garbage without throwing", () => {
    const legacy: AiDecision[] = [
      { purpose: "evaluate", question: "Is it supported?", answer: { type: "noul", noul: 0.72 } },
    ];
    const fromArray = normalizeDecisionView(legacy);
    expect(fromArray.items).toHaveLength(1);
    expect(fromArray.items[0]?.score).toBeCloseTo(0.72);
    expect(fromArray.items[0]?.threshold).toBeUndefined();
    expect(fromArray.items[0]?.polarity).toBeUndefined();
    expect(fromArray.threshold).toBeUndefined();
    expect(fromArray.verdict).toBeUndefined();

    const fromWrapper = normalizeDecisionView({ decisions: legacy });
    expect(fromWrapper.items[0]?.score).toBeCloseTo(0.72);

    expect(normalizeDecisionView(null).items).toEqual([]);
    expect(normalizeDecisionView(undefined).items).toEqual([]);
    expect(normalizeDecisionView({}).items).toEqual([]);
    expect(normalizeDecisionView(42).items).toEqual([]);

    const bareNoul = normalizeDecisionView({ noul: 0.7, threshold: 0.45, polarity: "for", purpose: "evidence" });
    expect(bareNoul.items[0]?.score).toBeCloseTo(0.7);
    expect(bareNoul.items[0]?.threshold).toBe(0.45);
    expect(bareNoul.items[0]?.polarity).toBe("for");

    const bareScore = normalizeDecisionView({ score: 0.8, threshold: 0.5 });
    expect(bareScore.items[0]?.score).toBeCloseTo(0.8);
    expect(bareScore.items[0]?.threshold).toBe(0.5);
  });

  it("preserves real threshold and polarity and maps wire polarity aliases without inventing missing ones", () => {
    const decision: AiDecision = {
      purpose: "claim_check",
      target: "Claim gate",
      view: {
        version: 1,
        outcome: "warn",
        items: [
          {
            key: "f_1",
            label_text: "Contradicted?",
            kind: "noul",
            value: 0.62,
            threshold: 0.55,
            polarity: "negative",
            status: "warn",
          },
          { key: "s_2", label: "Plain item", kind: "noul", value: 0.4 },
        ],
      },
    };
    const view = normalizeDecisionView(decision, { threshold: 0.4 });
    expect(view.items).toHaveLength(2);
    expect(view.items[0]).toMatchObject({ threshold: 0.55, polarity: "against", status: "warn" });
    expect(view.items[0]?.score).toBeCloseTo(0.62);
    expect(view.items[1]?.threshold).toBe(0.4);
    expect(view.items[1]?.polarity).toBeUndefined();

    const explicitFor = normalizeDecisionView({
      items: [{ id: "a", label: "Support", score: 0.8, threshold: 0.5, polarity: "for" }],
    });
    expect(explicitFor.items[0]?.polarity).toBe("for");
    expect(explicitFor.verdict).toBe("high");
  });

  it("calibrates verdict buckets only from real score vs threshold pairs", () => {
    expect(normalizeDecisionView({ items: [{ label: "n", score: 0.9, threshold: 0.5 }] }).verdict).toBe("high");
    expect(normalizeDecisionView({ items: [{ label: "n", score: 0.51, threshold: 0.5 }] }).verdict).toBe("mixed");
    expect(normalizeDecisionView({ items: [{ label: "n", score: 0.1, threshold: 0.5 }] }).verdict).toBe("low");
    expect(normalizeDecisionView({ items: [{ label: "n", score: 0.9 }] }).verdict).toBeUndefined();
  });

  it("exposes new APIs and answer renderers through the ./ai barrel", () => {
    expect(typeof AiBarrel.normalizeDecisionView).toBe("function");
    expect(typeof AiBarrel.sourceByNumber).toBe("function");
    expect(typeof AiBarrel.ReportPaper).toBe("function");
    expect(AiBarrel.MarkdownAnswer).toBeTruthy();
    expect(AiBarrel.StreamingMarkdown).toBeTruthy();
    const sample: AiBarrel.AiDecisionView = { items: [{ id: "x", label: "X" }] };
    expect(AiBarrel.normalizeDecisionView(sample).items[0]?.id).toBe("x");
  });
});

describe("wave1 AI: DecisionsCard threshold gauge and overflow", () => {
  it("renders a 4px track, fill and hairline threshold marker when numeric score/threshold exist", () => {
    const decision: AiDecision = {
      purpose: "evidence",
      target: "Source evidence reliability",
      ms: 90,
      view: {
        version: 1,
        outcome: "pass",
        items: [
          {
            key: "s_3",
            label: "Source 3",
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
    const gauges = container.querySelectorAll("[data-decision-gauge]");
    expect(gauges.length).toBeGreaterThan(0);
    expect(gauges[0]?.classList.contains("bg-surface-2")).toBe(true);
    expect(gauges[0]?.classList.contains("h-1")).toBe(true);

    const markers = container.querySelectorAll("[data-threshold-marker]");
    expect(markers.length).toBe(1);
    expect((markers[0] as HTMLElement).style.left).toBe("45%");
    expect(markers[0]?.classList.contains("bg-ink")).toBe(true);

    const fill = gauges[0]?.querySelector("span");
    expect(fill?.classList.contains("bg-ok")).toBe(true);

    expect(screen.getByText("1/1 passed").className).toContain("bg-ok-soft");
    expect(screen.getByText("For").className).toContain("bg-ok-soft");
  });

  it("never tints a passing against-polarity check red, never fabricates a pass count on evaluate, and wires onCite", () => {
    const onCite = vi.fn();
    renderEn(
      <DecisionsCard
        onCite={onCite}
        decisions={[
          {
            purpose: "claim_check",
            target: "Claim contradiction gate",
            view: {
              version: 1,
              items: [
                {
                  key: "f_1",
                  kind: "noul",
                  label: "Claim one",
                  value: 0.1,
                  threshold: 0.55,
                  polarity: "against",
                  status: "pass",
                  sources: [4],
                },
              ],
            },
          },
          {
            purpose: "evaluate",
            target: "Open ended judgement",
            view: {
              version: 1,
              items: [
                { key: "e_1", kind: "noul", label: "Pick one", value: 0.7 },
                { key: "e_2", kind: "noul", label: "Pick two", value: 0.2 },
              ],
            },
          },
        ]}
      />,
    );
    // claim_check passed: its "against" polarity badge is neutral, and overall summary is 1/1 passed (not Low)
    expect(screen.getByText("1/1 passed").className).toContain("bg-ok-soft");
    const againstBadges = screen.getAllByText("Against");
    expect(againstBadges.length).toBeGreaterThan(0);
    for (const badge of againstBadges) {
      expect(badge.className).not.toContain("bg-danger-soft");
    }
    // no fabricated "Passed a/b" from evaluate's 0.5 cut
    expect(screen.queryByText("1/2 passed")).toBeNull();
    // #4 source chip calls onCite(4)
    fireEvent.click(screen.getByText("Claim contradiction gate"));
    const chip = screen.getByRole("button", { name: "Go to source 4" });
    fireEvent.click(chip);
    expect(onCite).toHaveBeenCalledWith(4);
  });

  it("uses gold accent-strong neutral fill without a marker when score exists alone, and no gauge without score", () => {
    const { container: noulContainer } = renderEn(
      <DecisionsCard
        decisions={[{ purpose: "evaluate", target: "Score only", answer: { type: "noul", noul: 0.8 } }]}
      />,
    );
    const gauge = noulContainer.querySelector("[data-decision-gauge]");
    expect(gauge).toBeTruthy();
    expect(noulContainer.querySelector("[data-threshold-marker]")).toBeNull();
    expect(gauge?.querySelector("span")?.classList.contains("bg-accent-strong")).toBe(true);
    expect(noulContainer.querySelector('[role="meter"]')).toBeTruthy();
    expect(screen.queryByText("Strong signal")).toBeNull();

    cleanup();

    const { container: choiceContainer } = renderEn(
      <DecisionsCard
        decisions={[
          {
            purpose: "evaluate",
            target: "Choice without score",
            answer: { type: "choice", choice: "covered", probabilities: { covered: 0.9, uncovered: 0.1 } },
          },
        ]}
      />,
    );
    expect(choiceContainer.querySelector("[data-decision-gauge]")).toBeNull();
    expect(choiceContainer.querySelector("[data-threshold-marker]")).toBeNull();
    expect(choiceContainer.querySelector('[role="meter"]')).toBeNull();
    expect(
      choiceContainer.querySelector(
        ".rounded-full.bg-surface-2.overflow-hidden, .overflow-hidden.rounded-full.bg-surface-2",
      ),
    ).toBeNull();
  });

  it("keeps decision pills beside latency and toggles Show more / Show less below the list", () => {
    const decisions: AiDecision[] = Array.from({ length: 6 }, (_, i) => ({
      purpose: "evaluate",
      target: `Decision target ${i + 1}`,
      ms: 100 + i,
      answer: { type: "choice", choice: "covered", probabilities: { covered: 0.8, uncovered: 0.2 } },
    }));
    renderEn(<DecisionsCard decisions={decisions} />);
    const more = screen.getByRole("button", { name: "Show more" });
    expect(more.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(more);
    const less = screen.getByRole("button", { name: "Show less" });
    expect(less.getAttribute("aria-expanded")).toBe("true");
  });
});

describe("wave1 AI: sourceByNumber explicit citation lookup", () => {
  const shuffled: AiSourceMeta[] = [
    { n: 7, domain: "seven.example", favicon: "", t: "Seven source", u: "https://seven.example/7" },
    { n: 2, domain: "two.example", favicon: "", t: "Two source", u: "https://two.example/2" },
  ];

  it("resolves by explicit n on shuffled/sparse numbered meta and falls back positionally only for n-less legacy arrays", () => {
    expect(sourceByNumber(shuffled, 7)?.t).toBe("Seven source");
    expect(sourceByNumber(shuffled, 2)?.t).toBe("Two source");
    expect(sourceByNumber(shuffled, 1)).toBeUndefined();
    expect(sourceByNumber(shuffled, 5)).toBeUndefined();
    expect(sourceByNumber(shuffled, 0)).toBeUndefined();

    const legacyPositional: AiSourceMeta[] = [
      { domain: "a.example", favicon: "", t: "First", u: "https://a.example" },
      { domain: "b.example", favicon: "", t: "Second", u: "https://b.example" },
    ];
    expect(sourceByNumber(legacyPositional, 2)?.t).toBe("Second");

    const rows = citedSourceRows(new Map([[7, 1]]), shuffled);
    expect(rows[0]?.t).toBe("Seven source");
    expect(rows[0]?.n).toBe(7);
  });

  it("MarkdownAnswer resolves [n] chips by explicit n and renders phantom numbers on CITE_CHIP_PHANTOM", async () => {
    const onCite = vi.fn();
    renderEn(
      <MarkdownAnswer markdown={citeToLinks("Alpha [7] beta [2] ghost [5]")} meta={shuffled} onCite={onCite} settled />,
    );
    const chip7 = await screen.findByRole("button", { name: "Go to source 7" });
    expect(chip7.tagName).toBe("BUTTON");
    fireEvent.click(chip7);
    expect(onCite).toHaveBeenCalledWith(7);
    expect(screen.getByRole("button", { name: "Go to source 2" }).tagName).toBe("BUTTON");

    const phantom = screen.getByText("[5]");
    expect(phantom.tagName).toBe("SPAN");
    expect(phantom.className).toContain("bg-surface-2");
    expect(phantom.className).toContain("text-ink-2");
  });
});

describe("wave1 AI: AiOverview paper face and footer telemetry", () => {
  function overviewState(fields: Partial<OverviewState> = {}): OverviewState {
    return {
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
      ...fields,
    };
  }

  it("renders on a PAPER_CARD ground without bg-ink scrims and submits the TipTap plain field + ink Button followup on Enter", async () => {
    const followupThread = vi.fn();
    const { container } = renderEn(
      <OverviewCard
        host={{ followupThread }}
        q="paper test"
        sourceMeta={[{ n: 3, domain: "three.example", favicon: "", t: "Third", u: "https://three.example" }]}
        state={overviewState()}
      />,
    );
    const card = document.getElementById("ai-answer-card");
    expect(card).toBeTruthy();
    const sheet = card?.querySelector("div.rounded-card.bg-paper");
    expect(sheet).toBeTruthy();
    expect(card?.innerHTML).not.toContain("bg-ink/");

    await screen.findByRole("button", { name: "Go to source 3" });

    const processToggle = screen.getByRole("button", { name: /Research process/ });
    expect(processToggle.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(processToggle);
    expect(screen.getByText("search_web")).toBeTruthy();
    expect(card?.innerHTML).not.toContain("bg-surface-2/40");

    const surface = container.querySelector('[contenteditable="true"][role="textbox"]') as
      | (HTMLElement & {
          editor?: { commands: { insertContent: (s: string) => boolean } };
        })
      | null;
    expect(surface).not.toBeNull();
    expect(surface?.getAttribute("aria-label")).toBe("Ask a follow-up…");
    const submit = container.querySelector('button[type="submit"]');
    expect(submit?.className).toContain("bg-accent-strong");
    expect(submit?.className).toContain("text-accent-contrast");
    act(() => {
      surface?.editor?.commands.insertContent("Follow-up question");
    });
    if (surface) fireEvent.keyDown(surface, { key: "Enter" });
    expect(followupThread).toHaveBeenCalledWith("thread-1", expect.objectContaining({ q: "Follow-up question" }));
  });

  it("renders failures on a solid ALERT_DANGER ground with opaque danger text", () => {
    renderEn(<OverviewCard state={overviewState({ phase: "error", text: "", error: "Upstream HTTP 502" })} />);
    const alert = screen.getByRole("alert");
    expect(alert.className).toContain("bg-danger-soft");
    expect(alert.className).toContain("text-danger");
    const detail = screen.getByText("Upstream HTTP 502");
    expect(detail.classList.contains("text-danger")).toBe(true);
    expect(detail.className).not.toContain("text-danger/");
  });

  it("offers no deep-report action on a settled overview", () => {
    renderEn(
      <OverviewCard
        host={{ followupThread: vi.fn() }}
        q="paper test"
        sourceMeta={[{ n: 3, domain: "three.example", favicon: "", t: "Third", u: "https://three.example" }]}
        state={overviewState()}
      />,
    );
    expect(screen.queryByRole("button", { name: /deep report/i })).toBeNull();
  });

  it("buildAiContext seeds every numbered lane with matching [n] and snippet bodies", () => {
    const { context, sources } = buildAiContext(
      [
        resultItem({
          url: "https://www.one.example/a",
          title_text: "One",
          content_text: "First snippet",
          favicon: "https://www.one.example/f.ico",
          netloc: "www.one.example",
        }),
        resultItem({ url: "https://two.example/b", title_text: "Two", content_text: "Second snippet" }),
      ],
      [
        {
          title: "Box",
          content_html: "<p>Infobox text</p>",
          img_src: "",
          urls: [{ title: "Site", url: "https://box.example" }],
        },
      ],
      [{ url: "https://past.example", title: "Past page", text: "Remembered text" }],
      [{ answer: "42 is the answer", engine: "calc", slot: 0 }],
    );
    expect(sources.map((s) => s.n)).toEqual([1, 2, 3, 4, 5]);
    for (const seed of sources) {
      expect(context).toContain(`[${seed.n}]`);
      expect(seed.content).toBeTruthy();
    }
    expect(sources[0]).toMatchObject({ content: "First snippet", favicon: "https://www.one.example/f.ico" });
    expect(sources[2]).toMatchObject({ kind: "infobox", url: "https://box.example", content: "Infobox text" });
    expect(sources[3]).toMatchObject({ kind: "answer", url: "", engines: ["calc"], content: "42 is the answer" });
    expect(sources[4]).toMatchObject({ history: true, url: "https://past.example" });
  });

  it("AiRunFooter renders the classic direct UsageFooter row (model chip + icon-value clusters, no collapse)", () => {
    const { container } = renderEn(
      <AiRunFooter
        finish="stop"
        model="model-x"
        usage={{ input: 1000, output: 200, thoughts: 30, cached: 400, cache_write: 0 }}
      />,
    );
    expect(screen.queryByRole("button", { name: /Usage details/ })).toBeNull();
    expect(container.querySelector("[data-collapse]")).toBeNull();
    expect(container.textContent).toContain("model-x");
    expect(container.textContent).toContain("(40%)");
    expect(container.textContent).toContain("completed");
  });

  it("AiRunFooter renders tokensPerSecond as a tok/s speed segment when positive", () => {
    const { container, unmount } = renderEn(
      <AiRunFooter
        finish="stop"
        model="model-x"
        tokensPerSecond={72.46}
        usage={{ input: 1000, output: 200, thoughts: 0, cached: 0, cache_write: 0 }}
      />,
    );
    expect(container.textContent).toContain("72.5 tok/s");
    unmount();
    const off = renderEn(
      <AiRunFooter
        finish="stop"
        model="model-x"
        tokensPerSecond={0}
        usage={{ input: 1000, output: 200, thoughts: 0, cached: 0, cache_write: 0 }}
      />,
    );
    expect(off.container.textContent).not.toContain("tok/s");
  });
});

describe("wave1 AI: ReportPaper and mirror physics", () => {
  it("ReportPaper renders one paper prose root and an in-flow non-hidden size-28 text-micro Postmark", () => {
    const { container } = renderEn(
      <ReportPaper settled stampDate="2026-12-24" title="Report cover">
        <section>
          <h2>Section one</h2>
        </section>
      </ReportPaper>,
    );
    const article = container.querySelector("article");
    expect(article?.className).toContain("bg-paper");
    expect(article?.querySelectorAll(".zjs-prose")).toHaveLength(0);
    expect(article?.querySelector("h1")?.className).toContain("text-[length:var(--prose-h1-size)]");

    const stamp = container.querySelector(".paper-postmark");
    expect(stamp).toBeTruthy();
    expect(stamp?.getAttribute("aria-hidden")).toBeNull();
    expect(stamp?.classList.contains("size-28")).toBe(true);
    expect(stamp?.closest("footer")).toBeTruthy();
    expect(stamp?.querySelector(".text-micro")).toBeTruthy();
  });

  it("BrowserLightbox uses bg-scrim z-100, scroll lock, and smooth closing with inert + pointer-events-none", () => {
    const view: MirrorView = { url: "https://example.com", title: "Example", img: "", w: 1280, h: 800 };
    const beforeLocks = bodyScrollLockCount();
    const utils = renderEn(<BrowserLightbox onClose={() => {}} onTab={() => {}} open tab="lead" view={view} />);
    const dialog = document.querySelector('[role="dialog"]');
    expect(dialog).toBeTruthy();
    const scrim = dialog?.parentElement;
    expect(scrim?.className).toContain("z-100");
    expect(scrim?.className).toContain("bg-scrim");
    expect(scrim?.className).not.toContain("bg-ink/");
    expect(document.body.style.overflow).toBe("hidden");
    expect(bodyScrollLockCount()).toBe(beforeLocks + 1);

    utils.rerender(
      withLocale(<BrowserLightbox onClose={() => {}} onTab={() => {}} open={false} tab="lead" view={view} />),
    );
    const closingDialog = document.querySelector('[role="dialog"]');
    expect(closingDialog).toBeTruthy();
    expect(closingDialog?.hasAttribute("inert")).toBe(true);
    expect(closingDialog?.className).toContain("pointer-events-none");
    expect(scrim?.className).toContain("animate-fade-out");
    expect(scrim?.className).toContain("pointer-events-none");

    utils.unmount();
    expect(document.body.style.overflow).toBe("");
    expect(bodyScrollLockCount()).toBe(beforeLocks);
  });

  it("ActionMark glides the cursor via translate3d + token transition (and disables transition without motion)", () => {
    const view: MirrorView = {
      url: "https://example.com",
      title: "Example",
      img: "data:image/jpeg;base64,AA==",
      w: 1280,
      h: 800,
      px: 100,
      py: 50,
      pk: "hover",
    };
    const { container, rerender } = renderEn(<ActionMark view={view} />);
    const cursor = container.querySelector("[data-mirror-cursor]") as HTMLElement;
    expect(cursor).toBeTruthy();
    expect(cursor.style.transform).toMatch(/^translate3d\(100px, 50px, 0(?:px)?\)$/);
    expect(cursor.className).toContain("left-0");
    expect(cursor.className).toContain("top-0");
    expect(cursor.style.left).not.toContain("%");
    expect(cursor.style.transition).toContain("var(--dur-base)");
    expect(cursor.style.transition).toContain("var(--ease-enter)");
    expect(cursor.className).toContain("z-30");
    const ring = cursor.querySelector("span");
    expect(ring?.className).toContain("border-accent-strong");
    expect(ring?.className).toContain("bg-transparent");
    expect(ring?.className).not.toContain("bg-accent-strong/");

    rerender(
      withLocale(
        <MotionProvider enabled={false}>
          <ActionMark view={view} />
        </MotionProvider>,
      ),
    );
    expect((container.querySelector("[data-mirror-cursor]") as HTMLElement).style.transition).toBe("none");
  });
});

describe("wave1 results: SERP cards, tiles, and knowledge panels", () => {
  it("result cards ride RESULT_CARD hairline surface, sans title, and ExternalLink icon", () => {
    const { container } = renderEn(<DefaultCard globals={globals} result={resultItem()} />);
    const article = container.querySelector("article");
    expect(article?.classList.contains("rounded-card")).toBe(true);
    expect(article?.classList.contains("border-line")).toBe(true);
    expect(article?.classList.contains("bg-surface")).toBe(true);

    const h2 = container.querySelector("h2");
    expect(h2?.classList.contains("font-sans")).toBe(true);
    expect(h2?.classList.contains("text-base")).toBe(true);
    const externalIcon = h2?.querySelector("svg.lucide-external-link");
    expect(externalIcon).toBeTruthy();
    expect(externalIcon?.getAttribute("class")).toContain("lucide");
    expect(article?.querySelector(".lucide-arrow-up-right")).toBeNull();
  });

  it("text result cards hug content (no min-h floor, 2-line snippet, toggle slot only on overflow)", () => {
    const { container, rerender } = renderEn(
      <DefaultCard
        globals={globals}
        result={resultItem({ content_html: "Short snippet.", engines: ["google cse"], score: 11.4 })}
      />,
    );
    const article = container.querySelector("article") as HTMLElement;
    expect(article.className).not.toContain("min-h-");
    const p = article.querySelector("p") as HTMLElement;
    expect(p.className).toContain("line-clamp-2");
    expect(p.className).not.toContain("line-clamp-4");
    expect(p.style.minHeight).toBe("");
    // reserveSpace={false}: short snippets render neither the button nor a reserved min-h-6 slot
    expect(screen.queryByRole("button", { name: "Show more" })).toBeNull();
    expect(article.querySelector(".min-h-6")).toBeNull();

    const originalScroll = Object.getOwnPropertyDescriptor(HTMLElement.prototype, "scrollHeight");
    Object.defineProperty(HTMLElement.prototype, "scrollHeight", {
      configurable: true,
      get() {
        return 200;
      },
    });
    try {
      rerender(
        withLocale(
          <DefaultCard
            globals={globals}
            result={resultItem({ content_html: "Longer snippet that overflows.", engines: ["google cse"] })}
          />,
        ),
      );
      expect(screen.getByRole("button", { name: "Show more" })).toBeTruthy();
    } finally {
      if (originalScroll) {
        Object.defineProperty(HTMLElement.prototype, "scrollHeight", originalScroll);
      }
    }
  });

  it("poster grids ride aspect-phi-portrait and knowledge panels use serif tracking-editorial without tape", () => {
    const { container: posterContainer } = renderEn(
      <PosterGrid globals={globals} results={[resultItem({ thumbnail: "/thumb.jpg" })]} />,
    );
    expect(posterContainer.querySelector(".aspect-phi-portrait")).toBeTruthy();
    expect(posterContainer.innerHTML).not.toContain("aspect-[2/3]");

    cleanup();

    const { container: infoContainer } = renderEn(
      <Infobox
        globals={globals}
        infobox={{ title: "Entity title", content_html: "<p>Summary</p>", img_src: "" }}
        onSearch={() => {}}
      />,
    );
    const heading = infoContainer.querySelector("h2");
    expect(heading?.classList.contains("font-serif")).toBe(true);
    expect(heading?.classList.contains("font-semibold")).toBe(true);
    expect(heading?.classList.contains("tracking-editorial")).toBe(true);
    expect(infoContainer.querySelector('[class*="paper-tape"]')).toBeNull();
    expect(infoContainer.querySelector(".bg-paper")).toBeTruthy();
  });
});

describe("functional rebrand: task progress meter and unified browser mirror", () => {
  it("TaskCard renders a real Meter progressbar and highlights the active subtask", () => {
    renderEn(
      <TaskCard
        live={true}
        plan={[
          { title: "First", status: "done", sources: [1], steps: [] },
          { title: "Second active", status: "active", steps: [] },
          { title: "Third", status: "pending", steps: [] },
        ]}
      />,
    );
    const meter = screen.getByRole("progressbar");
    expect(meter.getAttribute("aria-valuenow")).toBe("1");
    expect(meter.getAttribute("aria-valuemax")).toBe("3");
    expect(meter.className).toContain("block");
    expect(screen.getByText("Second active").className).toContain("font-medium");
  });

  it("BrowserMirrorSection keeps one flat card surface, dense cursor mark, and opens the fitted lightbox", () => {
    const view: MirrorView = {
      url: "https://example.org/path",
      title: "Example page",
      img: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1280' height='800'/>",
      w: 1280,
      h: 800,
      px: 120,
      py: 90,
      pk: "click",
    };
    const { container } = renderEn(<BrowserMirrorSection view={view} />);
    const section = container.querySelector('section[aria-label="Browser"], section') as HTMLElement;
    expect(section).toBeTruthy();
    expect(section.querySelector("[data-mirror-cursor]")).toBeTruthy();
    // dense cursor ring is size-4 in the rail preview
    const ring = container.querySelector("[data-mirror-cursor] span") as HTMLElement;
    expect(ring.className).toContain("size-4");
    // open the lightbox via the toolbar maximize button
    const maxBtn = container.querySelector("button[aria-label]") as HTMLButtonElement;
    void maxBtn;
    const openBtn = [...container.querySelectorAll("button")].find((b) =>
      b.querySelector("svg.lucide-maximize-2"),
    ) as HTMLButtonElement;
    fireEvent.click(openBtn);
    const dialog = document.querySelector('[role="dialog"]') as HTMLElement;
    expect(dialog).toBeTruthy();
    // fitted picture box inside the MonitorFrame black well uses explicit px w/h
    const frameBox = dialog.querySelector("[data-mirror-frame-box]") as HTMLElement;
    expect(frameBox).toBeTruthy();
    expect(frameBox.style.width.endsWith("px")).toBe(true);
    expect(frameBox.style.height.endsWith("px")).toBe(true);
  });
});

describe("polish pass: transparent rail modules and single-piece SendButton", () => {
  it("FindingsCard renders on a transparent borderless module with compact lines and small tags", () => {
    const onCiteN = vi.fn();
    const { container } = renderEn(
      <FindingsCard
        expanded={false}
        findings={[
          { id: 1, text: "Fold ratio reaches 15.8m [2]", refs: [2], status: "active", tags: ["paper"] },
          { id: 2, text: "Old figure retracted [1]", refs: [1], status: "superseded", tags: ["paper"] },
        ]}
        onCiteN={onCiteN}
        onToggleExpanded={() => {}}
      />,
    );
    const section = container.querySelector("section") as HTMLElement;
    expect(section.className).not.toContain("bg-surface");
    expect(section.className).not.toContain("border-line");
    expect(section.className).not.toContain("shadow-card");
    expect(container.querySelectorAll("li")).toHaveLength(2);
    const firstLi = container.querySelector("li") as HTMLElement;
    expect(firstLi.className).toContain("py-1.5");
    expect(firstLi.innerHTML).toContain("leading-5");
    // inline citation chip works via delegation
    const citeBtn = screen.getByRole("button", { name: "Go to source 2" });
    fireEvent.click(citeBtn);
    expect(onCiteN).toHaveBeenCalledWith(2);
  });

  it("SendButton uses one continuous gold ground with transparent non-scaling segments", () => {
    const { container } = renderEn(<SendButton />);
    const sendBtn = screen.getByRole("button", { name: "Send" });
    const capsule = sendBtn.parentElement as HTMLElement;
    expect(capsule.className).toContain("bg-accent-strong");
    expect(capsule.className).toContain("rounded-full");
    expect(sendBtn.className).toContain("bg-transparent");
    expect(sendBtn.className).not.toContain("active:scale");
    const allButtons = container.querySelectorAll("button");
    for (const b of allButtons) {
      expect(b.className).not.toContain("rounded-l-full");
      expect(b.className).not.toContain("rounded-r-full");
    }
  });
});
