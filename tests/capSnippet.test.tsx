import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CapList } from "../src/elements/CapList/CapList.tsx";
import { Snippet } from "../src/elements/Snippet/Snippet.tsx";
import { useImgFallback } from "../src/hooks/index.ts";
import { LocaleProvider } from "../src/i18n/index.ts";

afterEach(() => {
  cleanup();
});

describe("CapList", () => {
  it("caps the head, animates the tail open, and flips the family button to Show less (zh)", () => {
    render(
      <LocaleProvider locale="zh-CN" syncDocumentLang={false}>
        <ul>
          <CapList cap={2} items={["a", "b", "c", "d"]} listRole renderItem={(item) => <li key={item}>{item}</li>} />
        </ul>
      </LocaleProvider>,
    );
    // the head shows the first 2; the family button offers Show more (DecisionsCard parity)
    expect(screen.getByText("a")).toBeTruthy();
    expect(screen.getByText("b")).toBeTruthy();
    expect(screen.queryByText("d")).toBeNull();
    const more = screen.getByRole("button", { name: "展开更多" });
    expect(more.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(more);
    expect(screen.getByText("d")).toBeTruthy();
    expect(screen.getByRole("button", { name: "收起" }).getAttribute("aria-expanded")).toBe("true");
  });

  it("keeps the +N inline chip in variant=count", () => {
    render(
      <CapList cap={2} items={["a", "b", "c"]} renderItem={(item) => <span key={item}>{item}</span>} variant="count" />,
    );
    const chip = screen.getByRole("button", { name: "+1" });
    expect(chip.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(chip);
    expect(screen.getByRole("button", { expanded: true })).toBeTruthy();
  });

  it("renders newest-first with original indices when reverse", () => {
    render(
      <CapList
        cap={2}
        items={["1", "2", "3", "4", "5"]}
        renderItem={(item, index) => (
          <span data-index={index} key={item}>
            {item}
          </span>
        )}
        reverse
      />,
    );
    // the head is the LAST 2 items, keyed by their ORIGINAL index
    const first = screen.getByText("5").dataset.index;
    const second = screen.getByText("4").dataset.index;
    expect(first).toBe("4");
    expect(second).toBe("3");
  });
});

describe("Snippet", () => {
  it("shows the toggle only for overflowing text and localizes the labels", () => {
    // jsdom never lays out text, so scrollHeight === clientHeight: the
    // overflow branch is forced through the measured state by stubbing it
    const original = Object.getOwnPropertyDescriptor(HTMLElement.prototype, "scrollHeight");
    Object.defineProperty(HTMLElement.prototype, "scrollHeight", {
      configurable: true,
      get(this: HTMLElement) {
        return (original?.get?.call(this) ?? 0) + 200;
      },
    });
    try {
      render(
        <LocaleProvider locale="zh-CN" syncDocumentLang={false}>
          <Snippet contentHtml="&lt;p&gt;long text&lt;/p&gt;" />
        </LocaleProvider>,
      );
      const toggle = screen.getByRole("button");
      expect(toggle.textContent).toContain("查看更多");
      fireEvent.click(toggle);
      // the expanded state renders its OWN button (the collapsed toggle
      // floats over the second line, the expanded one reflows below the
      // paragraph) — re-query instead of reusing the stale element
      expect(screen.getByRole("button").textContent).toContain("收起");
    } finally {
      if (original) {
        Object.defineProperty(HTMLElement.prototype, "scrollHeight", original);
      }
    }
  });

  it("resets to the collapsed preview when the content changes", () => {
    const { rerender } = render(
      <LocaleProvider locale="zh-CN" syncDocumentLang={false}>
        <Snippet contentHtml="<b>one</b>" />
      </LocaleProvider>,
    );
    const p = document.querySelector("p");
    expect(p?.innerHTML).toBe("<b>one</b>");
    rerender(
      <LocaleProvider locale="zh-CN" syncDocumentLang={false}>
        <Snippet contentHtml="<i>two</i>" />
      </LocaleProvider>,
    );
    expect(document.querySelector("p")?.innerHTML).toBe("<i>two</i>");
  });
});

function GraceHarness({ graceMs }: { graceMs?: number }) {
  const [isFailed, , ref] = useImgFallback("https://example.com/slow.jpg", { graceMs });
  harnessFailed = isFailed;
  // the hook needs a real img: the grace clock arms on loadstart (a request
  // that never started — a lazy img below the fold — never times out)
  return <img alt="" ref={ref} src="https://example.com/slow.jpg" />;
}

let harnessFailed: boolean | undefined;

describe("useImgFallback grace", () => {
  it("times a hung source out to failed within the grace window", () => {
    vi.useFakeTimers();
    const { container } = render(<GraceHarness graceMs={12000} />);
    expect(harnessFailed).toBe(false);
    const img = container.querySelector("img");
    act(() => {
      img!.dispatchEvent(new Event("loadstart"));
    });
    act(() => {
      vi.advanceTimersByTime(11999);
    });
    expect(harnessFailed).toBe(false);
    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(harnessFailed).toBe(true);
    vi.useRealTimers();
  });

  it("stays failed-free without the grace option", () => {
    vi.useFakeTimers();
    render(<GraceHarness />);
    act(() => {
      vi.advanceTimersByTime(60000);
    });
    expect(harnessFailed).toBe(false);
    vi.useRealTimers();
  });
});
