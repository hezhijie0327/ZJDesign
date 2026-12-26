// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { cleanup, fireEvent, render } from "@testing-library/react";
import type { ReactElement } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { evaluateView } from "../src/ai/calls/views/evaluate.tsx";
import { DecisionsCard } from "../src/ai/rail/DecisionsCard.tsx";
import type { AiDecision } from "../src/ai/types.ts";
import { LocaleProvider } from "../src/i18n/index.ts";

afterEach(cleanup);

function renderEn(ui: ReactElement) {
  return render(<LocaleProvider locale="en">{ui}</LocaleProvider>);
}

const THREE_DECISIONS: AiDecision[] = [
  {
    id: "d1",
    purpose: "evaluate",
    question: "Do sources [1], [3] and [5] agree on wrapper shape?",
    answer: { q1: { type: "noul", noul: 0.99 } },
    record_questions: [{ name: "q1", instructions: "Do sources [1], [3] and [5] agree on wrapper shape?" }],
    ms: 940,
  },
  {
    id: "d2",
    purpose: "evaluate",
    question: "Does [1] and [16] support the regional claim?",
    answer: { q2: { type: "noul", noul: 0.01 } },
    record_questions: [{ name: "q2", instructions: "Does [1] and [16] support the regional claim?" }],
    ms: 940,
  },
  {
    id: "d3",
    purpose: "evaluate",
    question: "Do [16] and [1] agree on shared origin?",
    answer: { q3: { type: "noul", noul: 1 } },
    record_questions: [{ name: "q3", instructions: "Do [16] and [1] agree on shared origin?" }],
    ms: 940,
  },
];

describe("DecisionsCard per-question verdict cards and inline citation chips", () => {
  it("counts each answered question and renders clickable [n] chips without nested buttons", () => {
    const onCite = vi.fn();
    const { container } = renderEn(<DecisionsCard decisions={THREE_DECISIONS} onCite={onCite} />);

    const region = container.querySelector("section[aria-label]") as HTMLElement;
    expect(region.textContent).toContain("3");
    expect(container.querySelectorAll('[data-citation-marker="true"]').length).toBeGreaterThanOrEqual(3);
    expect(container.querySelector("button button")).toBeNull();

    // click a chip inside a title: jumps to source and does NOT toggle fold
    const chip = Array.from(
      container.querySelectorAll('a[aria-label="Go to source 1"], button[aria-label="Go to source 1"]'),
    )[0];
    if (!chip) throw new Error("missing citation chip for 1");
    fireEvent.click(chip);
    expect(onCite).toHaveBeenCalledWith(1);
    const toggles = Array.from(container.querySelectorAll<HTMLButtonElement>("button[aria-expanded]"));
    expect(toggles.every((b) => b.getAttribute("aria-expanded") === "false")).toBe(true);

    // clicking the fold header (title lives inside it) still expands
    const headerBtn = toggles[0];
    if (!headerBtn) throw new Error("missing fold toggle");
    fireEvent.click(headerBtn);
    expect(headerBtn.getAttribute("aria-expanded")).toBe("true");
  });

  it("renders yes/no probability rows (no bare single 1% track) when a card is opened", () => {
    const { container } = renderEn(<DecisionsCard decisions={THREE_DECISIONS} onCite={() => {}} />);
    // open the second card (the 1% yes / 99% no verdict)
    const toggles = Array.from(container.querySelectorAll<HTMLButtonElement>("button[aria-expanded]"));
    const second = toggles[1];
    if (!second) throw new Error("missing second fold toggle");
    fireEvent.click(second);

    expect(second.getAttribute("aria-expanded")).toBe("true");
    expect(container.textContent).toContain("Yes");
    expect(container.textContent).toContain("No");
    // both Yes 1% and No 99% rendered as labeled probability rows
    const items = container.querySelectorAll("[data-decision-item]");
    const openItem = Array.from(items).find((el) => el.textContent?.includes("regional claim"));
    expect(openItem?.textContent).toContain("1%");
    expect(openItem?.textContent).toContain("99%");
  });
});

describe("evaluateView row label/metric (fold-to-details like browse multi)", () => {
  const baseCall = {
    id: 1,
    tool: "evaluate",
    q: "long question / another question",
    category: "",
    status: "ok",
    result: "yes 99% · no 1%",
    answers: { q1: { type: "noul", noul: 0.99 } },
    args: {
      questions: [
        { name: "q1", type: "noul", instructions: "Does [1] support X?" },
        { name: "q2", type: "noul", instructions: "Is [3] newer?" },
      ],
    },
  };

  it("label is Judge (2) and metric omits the yes/no result string", () => {
    const t = (key: string, params?: Record<string, string | number>) =>
      key === "ai_dec_judge" ? "Judge" : key === "ai_search_results" ? `(${params?.n})` : key;
    expect(evaluateView.label({ call: baseCall as never, results: [], t: t as never })).toBe("Judge (2)");
    expect(evaluateView.metric({ call: baseCall as never, results: [], t: t as never })).toBeNull();
  });

  it("Content renders clickable [n] chips when onCite is provided", () => {
    const onCite = vi.fn();
    const t = (key: string) => key;
    const node = evaluateView.Content?.({
      call: baseCall as never,
      results: [],
      t: t as never,
      onCite,
    });
    const { container } = renderEn(<div>{node}</div>);
    const markers = container.querySelectorAll("[data-citation-marker]");
    expect(markers.length).toBeGreaterThanOrEqual(1);
    fireEvent.click(markers[0] as Element);
    expect(onCite).toHaveBeenCalledWith(1);
  });
});
