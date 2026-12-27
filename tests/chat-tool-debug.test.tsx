import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ChatToolList } from "../src/chat/ChatToolList.tsx";
import { RunStatusStrip } from "../src/chat/RunStatusStrip/RunStatusStrip.tsx";
import { LocaleProvider, translateZj } from "../src/i18n/index.ts";
import { buildTokenUsageView, UsageFooter } from "../src/matter/UsageFooter/UsageFooter.tsx";

function renderEn(ui: React.ReactElement) {
  return render(<LocaleProvider locale="en">{ui}</LocaleProvider>);
}

afterEach(cleanup);

describe("ChatToolList ZJSearch-aligned Debug & tool UI", () => {
  it("auto-builds Arguments and Result debug panes from args/feed and enforces mutual exclusivity with body fold", () => {
    renderEn(
      <ChatToolList
        items={[
          {
            id: "t1",
            label: "Read file",
            status: "done",
            ms: 140,
            args: { city: "Hangzhou", days: 3 },
            feed: "Loaded 3 day forecast.",
            text: "Sunny in Hangzhou.",
          },
        ]}
      />,
    );

    const bugBtn = screen.getByRole("button", { name: "Debug call" });
    expect(bugBtn.getAttribute("aria-pressed")).toBe("false");
    expect(screen.queryByText("Sunny in Hangzhou.")).toBeNull();

    // Open result body first
    const rowBtn = screen.getByRole("button", { name: /Read file/ });
    fireEvent.click(rowBtn);
    expect(screen.getByRole("button", { name: /Read file/ }).getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText("Sunny in Hangzhou.")).not.toBeNull();
    expect(bugBtn.getAttribute("aria-pressed")).toBe("false");

    // Opening debug folds result body shut (mutually exclusive)
    fireEvent.click(bugBtn);
    expect(screen.getByRole("button", { name: "Debug call" }).getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByRole("button", { name: /Read file/ }).getAttribute("aria-expanded")).toBe("false");
    expect(screen.getByText("Arguments")).not.toBeNull();
    expect(screen.getByText(/"city": "Hangzhou"/).closest("[inert]")).toBeNull();
    expect(screen.getByText("Loaded 3 day forecast.").closest("[inert]")).toBeNull();
    expect(screen.getByText("Sunny in Hangzhou.").closest("[inert]")).not.toBeNull();

    // Opening result body closes debug again
    fireEvent.click(screen.getByRole("button", { name: /Read file/ }));
    expect(screen.getByRole("button", { name: "Debug call" }).getAttribute("aria-pressed")).toBe("false");
    expect(screen.getByRole("button", { name: /Read file/ }).getAttribute("aria-expanded")).toBe("true");
  });

  it("renders built-in results list when no renderBody/text is given, and renderBody slot wins over built-ins", () => {
    renderEn(
      <ChatToolList
        items={[
          {
            id: "r1",
            label: "Web search",
            open: true,
            args: { q: "paper" },
            results: [{ title: "Paper spec", url: "https://example.com/spec", domain: "example.com" }],
          },
        ]}
      />,
    );
    const link = screen.getByText("Paper spec").closest("a") as HTMLAnchorElement;
    expect(link).not.toBeNull();
    expect(link.getAttribute("href")).toBe("https://example.com/spec");
    expect(link.getAttribute("target")).toBe("_blank");

    cleanup();
    const renderBody = vi.fn(() => <div>Custom TOOL_VIEW body</div>);
    renderEn(
      <ChatToolList
        items={[{ id: "r2", label: "Search", open: true, text: "plain text body" }]}
        renderBody={renderBody}
      />,
    );
    expect(screen.getByText("Custom TOOL_VIEW body")).not.toBeNull();
    expect(screen.queryByText("plain text body")).toBeNull();
    expect(renderBody).toHaveBeenCalled();
  });

  it("respects controlled item.debugOpen and fires onToggleDebug/onDebugOpenChange", () => {
    const onToggleDebug = vi.fn();
    const onDebugOpenChange = vi.fn();
    renderEn(
      <ChatToolList
        items={[
          { id: "c1", label: "Controlled debug", debugOpen: false, onToggleDebug, onDebugOpenChange, args: { a: 1 } },
        ]}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Debug call" }));
    expect(onToggleDebug).toHaveBeenCalledTimes(1);
    expect(onDebugOpenChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Debug call" }).getAttribute("aria-pressed")).toBe("false");
  });
});

describe("Token throughput (tok/s) and price labels", () => {
  it("UsageFooter renders tokensPerSecond as mono tok/s alongside costLabel", () => {
    renderEn(
      <UsageFooter
        {...buildTokenUsageView(
          { costLabel: "$0.0234", inputTokens: 20000, outputTokens: 3000, model: "Paper Pro", tokensPerSecond: 202.5 },
          translateZj("en"),
        )}
      />,
    );
    expect(screen.getByText("202.5 tok/s")).not.toBeNull();
    expect(screen.getByText("$0.0234")).not.toBeNull();
  });

  it("RunStatusStrip renders live tok/s and costLabel in the run lens", () => {
    renderEn(
      <RunStatusStrip costLabel="$0.0120" phaseLabel="Thinking deeply" tokensPerSecond={74.6} totalTokens={2100} />,
    );
    expect(screen.getByText("74.6 tok/s")).not.toBeNull();
    expect(screen.getByText("$0.0120")).not.toBeNull();
  });
});
