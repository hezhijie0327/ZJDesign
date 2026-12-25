import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import type { ReactElement } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LocaleProvider } from "../src/i18n/index.ts";
import { InfiniteScrollSentinel } from "../src/results/InfiniteScrollSentinel.tsx";
import { NoResults } from "../src/results/NoResults.tsx";

function renderEn(ui: ReactElement) {
  return render(
    <LocaleProvider locale="en" syncDocumentLang={false}>
      {ui}
    </LocaleProvider>,
  );
}

let intersectCallbacks: Array<(entries: Array<{ isIntersecting: boolean }>) => void> = [];

beforeEach(() => {
  intersectCallbacks = [];
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      cb: (entries: Array<{ isIntersecting: boolean }>) => void;
      constructor(cb: (entries: Array<{ isIntersecting: boolean }>) => void) {
        this.cb = cb;
        intersectCallbacks.push(cb);
      }
      observe() {
        queueMicrotask(() => this.cb([{ isIntersecting: true }]));
      }
      unobserve() {}
      disconnect() {}
    },
  );
});

afterEach(() => {
  cleanup();
});

describe("InfiniteScrollSentinel", () => {
  it("does not re-fire just because an inline onNext prop changes identity", async () => {
    const first = vi.fn();
    const second = vi.fn();
    const { rerender } = renderEn(<InfiniteScrollSentinel error={false} loading={false} onNext={first} />);
    await waitFor(() => expect(first).toHaveBeenCalledTimes(1));

    rerender(
      <LocaleProvider locale="en" syncDocumentLang={false}>
        <InfiniteScrollSentinel error={false} loading={false} onNext={second} />
      </LocaleProvider>,
    );
    await new Promise((r) => setTimeout(r, 20));
    expect(second).not.toHaveBeenCalled();
    expect(first).toHaveBeenCalledTimes(1);
  });

  it("stops auto-fetching while error is true and retries only on button click", async () => {
    const onNext = vi.fn();
    renderEn(<InfiniteScrollSentinel error={true} loading={false} onNext={onNext} />);
    await new Promise((r) => setTimeout(r, 20));
    expect(onNext).not.toHaveBeenCalled();

    const retry = screen.getByRole("button", { name: "Retry" });
    fireEvent.click(retry);
    expect(onNext).toHaveBeenCalledTimes(1);
  });

  it("renders a manual Load more pill when idle and the family end marker when hasMore is false", async () => {
    const onNext = vi.fn();
    const { rerender } = renderEn(<InfiniteScrollSentinel error={false} loading={false} onNext={onNext} />);
    await waitFor(() => expect(onNext).toHaveBeenCalledTimes(1));
    const more = screen.getByRole("button", { name: "Load more results" });
    fireEvent.click(more);
    expect(onNext).toHaveBeenCalledTimes(2);

    onNext.mockClear();
    rerender(
      <LocaleProvider locale="en" syncDocumentLang={false}>
        <InfiniteScrollSentinel error={false} hasMore={false} loading={false} onNext={onNext} />
      </LocaleProvider>,
    );
    await new Promise((r) => setTimeout(r, 20));
    expect(screen.getByRole("status").textContent).toContain("All results loaded");
    expect(screen.queryByRole("button")).toBeNull();
    expect(onNext).not.toHaveBeenCalled();
  });
});

describe("NoResults later-page recovery", () => {
  it("offers previous page and back-to-page-1 actions when pageno > 2", () => {
    const onPrev = vi.fn();
    const onFirstPage = vi.fn();
    renderEn(<NoResults hasInfobox={false} onFirstPage={onFirstPage} onPrev={onPrev} pageno={5} />);
    fireEvent.click(screen.getByRole("button", { name: "Back to page 1" }));
    expect(onFirstPage).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: "Previous page" }));
    expect(onPrev).toHaveBeenCalledTimes(1);
  });
});
