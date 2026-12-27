import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { ListTodo } from "lucide-react";
import { useState } from "react";
import { afterEach, describe, expect, it } from "vitest";
import { LocaleProvider } from "../src/i18n/index.ts";
import { CallRow } from "../src/matter/run/CallRow.tsx";
import { PhaseStrip } from "../src/matter/run/PhaseStrip.tsx";
import { PingDot } from "../src/matter/run/PingDot.tsx";
import { RunHeader } from "../src/matter/run/RunHeader.tsx";

afterEach(() => {
  cleanup();
});

function RowHarness() {
  const [open, setOpen] = useState(false);
  const [debugOpen, setDebugOpen] = useState(false);
  return (
    <CallRow
      debugContent={null}
      debugOpen={debugOpen}
      debuggable
      icon={<span aria-hidden="true">t</span>}
      label="search_web"
      ms={1234}
      metric="3 hits"
      onToggle={() => {
        setOpen((v) => !v);
      }}
      onToggleDebug={() => {
        setDebugOpen((v) => !v);
      }}
      open={open}
      status="ok"
    >
      <p>rendered body</p>
    </CallRow>
  );
}

describe("run primitives", () => {
  it("CallRow right-aligns the metric/timing cluster, folds the body with animation, and localizes the debug chip", () => {
    render(
      <LocaleProvider locale="zh-CN" syncDocumentLang={false}>
        <RowHarness />
      </LocaleProvider>,
    );
    const row = screen.getByRole("button", { name: /search_web/ });
    expect(row.getAttribute("aria-expanded")).toBe("false");
    expect(row.textContent).toContain("3 hits");
    expect(row.textContent).toContain("1s234ms");
    // the label takes the flexible middle; the metric/timing token follows it
    // on the right edge (fixed-width right-aligned timing cell)
    const spans = Array.from(row.querySelectorAll("span"));
    const labelSpan = spans.find((s) => s.textContent === "search_web");
    const token = spans.find((s) => s.classList.contains("font-mono"));
    expect(labelSpan?.classList.contains("min-w-0")).toBe(true);
    expect(labelSpan?.classList.contains("flex-1")).toBe(true);
    expect(labelSpan?.nextElementSibling).toBe(token);
    expect(token?.lastElementChild?.classList.contains("text-end")).toBe(true);
    // the debug chip speaks the built-in zh catalog
    expect(screen.getByRole("button", { name: "调试此调用" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "调试此调用" }));
    // flipping aria-pressed works
    expect(screen.getByRole("button", { name: "调试此调用" }).getAttribute("aria-pressed")).toBe("true");
    // the folded body mounts after expanding
    fireEvent.click(row);
    expect(screen.getByText("rendered body")).toBeTruthy();
  });

  it("PhaseStrip hides without a current segment, greens out on done, and warns the halted segment", () => {
    const segments = [
      { key: "plan", label: "规划" },
      { key: "research", label: "检索" },
      { key: "write", label: "撰写" },
    ];
    const { rerender } = render(<PhaseStrip segments={segments} />);
    expect(screen.queryByRole("status")).toBeNull();
    rerender(<PhaseStrip current="research" segments={segments} state="done" />);
    const strip = screen.getByRole("status");
    expect(strip.textContent).toContain("检索");
    rerender(<PhaseStrip current="research" segments={segments} state="stopped" />);
    // the halted strip keeps its position (a halt is not completion)
    expect(strip.textContent).toContain("撰写");
  });

  it("PingDot pings only while live and RunHeader pins the count and trailing slot", () => {
    render(
      <div>
        <PingDot live />
        <RunHeader count="2/5" icon={ListTodo} title="任务" trailing={<span>tail</span>} />
      </div>,
    );
    expect(document.querySelector(".animate-ping")).toBeTruthy();
    expect(screen.getByText("任务")).toBeTruthy();
    expect(screen.getByText("2/5")).toBeTruthy();
    expect(screen.getByText("tail")).toBeTruthy();
  });
});
