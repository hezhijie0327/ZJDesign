import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { act } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { DetailHeader } from "../src/components/index.ts";
import { CopyButton } from "../src/elements/CopyButton/CopyButton.tsx";
import { getToasts } from "../src/elements/Toast/toast.ts";
import { ExportActions } from "../src/print/index.ts";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("DetailHeader", () => {
  it("renders the serif title in an h1", () => {
    render(<DetailHeader title="My Project" />);
    const h1 = document.querySelector("h1");
    expect(h1?.textContent).toBe("My Project");
    expect(h1?.className).toContain("font-serif");
  });

  it("wraps actions in the print-hide flex on the title row", () => {
    render(<DetailHeader actions={<button type="button">Go</button>} title="T" />);
    const wrapper = screen.getByText("Go").parentElement;
    expect(wrapper?.className).toContain("print-hide");
    expect(wrapper?.className).toContain("shrink-0");
  });

  it("renders description, meta row, tags and trailing slot in order", () => {
    render(
      <DetailHeader description="A lede" meta={<span>2026-01-02</span>} tags={<ul data-testid="tags" />} title="T">
        <div data-testid="cta">CTA</div>
      </DetailHeader>,
    );
    const header = document.querySelector("header");
    expect(header?.className).toContain("border-b");
    expect(screen.getByText("A lede").className).toContain("max-w-2xl");
    const metaRow = screen.getByText("2026-01-02").parentElement;
    expect(metaRow?.className).toContain("flex-wrap");
    const order = [...(header?.children ?? [])].map((el) => el.textContent ?? el.tagName);
    expect(order.indexOf("2026-01-02")).toBeGreaterThan(order.indexOf("A lede"));
    expect(screen.getByText("CTA")).not.toBeNull();
  });

  it("omits empty slots", () => {
    render(<DetailHeader title="T" />);
    expect(document.querySelector(".flex-wrap")).toBeNull();
    expect(document.querySelector(".print-hide")).toBeNull();
  });
});

describe("ExportActions", () => {
  it("renders the copy and print buttons in one glass TOOLBAR capsule with divider", () => {
    render(<ExportActions brand="ZJBlog" markdownUrl="/blogs/a/index.md" title="Post" />);
    const group = document.querySelector(".print-hide");
    expect(group?.className).toContain("gap-1");
    expect(group?.className).toContain("glass-sheen");
    expect(group?.className).toContain("bg-glass");
    expect(group?.className).not.toContain("bg-glass-strong");
    expect(group?.className).toContain("rounded-full");
    expect(group?.querySelectorAll("button").length).toBe(2);
    expect(group?.querySelector("span[aria-hidden='true']")).not.toBeNull();
  });

  it("fetches the markdown sibling when the copy button is clicked", async () => {
    const fetchMock = vi.fn(() => Promise.resolve({ ok: true, text: () => Promise.resolve("# md") }));
    vi.stubGlobal("fetch", fetchMock);
    // jsdom has no clipboard: stub a succeeding write so the copy succeeds
    // silently (swap mode) instead of pushing the failure toast
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: () => Promise.resolve() },
    });
    render(<ExportActions markdownUrl="/blogs/a/index.md" title="Post" />);
    const buttons = document.querySelectorAll("button");
    fireEvent.click(buttons[0] as HTMLButtonElement);
    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith("/blogs/a/index.md");
    });
  });

  it("keeps the copy getter failing on a non-2xx response", async () => {
    vi.useFakeTimers();
    const fetchMock = vi.fn(() => Promise.resolve({ ok: false, status: 404, text: () => Promise.resolve("") }));
    vi.stubGlobal("fetch", fetchMock);
    render(<ExportActions markdownUrl="/blogs/missing/index.md" title="Post" />);
    const buttons = document.querySelectorAll("button");
    fireEvent.click(buttons[0] as HTMLButtonElement);
    await vi.advanceTimersByTimeAsync(50);
    expect(fetchMock).toHaveBeenCalled();
    // The rejected value getter must not flip the copy button into its
    // success state (the check glyph stays a copy glyph)
    expect(document.querySelector("svg.lucide-check")).toBeNull();
    // the failure now pushes the danger toast — drain it before the next test
    await vi.advanceTimersByTimeAsync(7000);
    vi.useRealTimers();
  });

  it("copies the in-memory markdown without fetching when markdown is set", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
    render(<ExportActions markdown="# sealed body" title="Post" />);
    const buttons = document.querySelectorAll("button");
    fireEvent.click(buttons[0] as HTMLButtonElement);
    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith("# sealed body");
    });
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe("CopyButton failure feedback", () => {
  it("pushes a danger toast when the clipboard write rejects", async () => {
    vi.useFakeTimers();
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: () => Promise.reject(new Error("denied")) },
    });
    render(<CopyButton label="Copy" value="hello" />);
    fireEvent.click(screen.getByLabelText("Copy"));
    await vi.advanceTimersByTimeAsync(50);
    expect(getToasts().some((item) => item.tone === "danger" && item.text === "Copy failed")).toBe(true);
    await vi.advanceTimersByTimeAsync(7000);
    vi.useRealTimers();
  });

  it("still swaps the glyph on success and keeps swap mode toast-free", async () => {
    vi.useFakeTimers();
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: () => Promise.resolve() },
    });
    render(<CopyButton label="Copy" value="hello" />);
    fireEvent.click(screen.getByLabelText("Copy"));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(50);
    });
    expect(document.querySelector("svg.lucide-check")).not.toBeNull();
    expect(getToasts()).toHaveLength(0);
    await vi.advanceTimersByTimeAsync(2000);
    vi.useRealTimers();
  });

  it("keeps the composed pill classes when caller passes className", () => {
    render(
      <CopyButton variant="pill" label="Copy link" text="Copy link" value="https://example.com" className="shrink-0" />,
    );
    const btn = screen.getByRole("button", { name: "Copy link" });
    for (const cls of ["inline-flex", "rounded-full", "border", "bg-surface", "px-3", "shrink-0"]) {
      expect(btn.classList.contains(cls)).toBe(true);
    }
  });
});
