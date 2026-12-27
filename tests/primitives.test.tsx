import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { useRef } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Skeleton } from "../src/atoms/Skeleton/Skeleton.tsx";
import { Pagination } from "../src/elements/Pagination/Pagination.tsx";
import { Popover } from "../src/elements/Popover/Popover.tsx";
import { SearchBox } from "../src/elements/SearchBox/SearchBox.tsx";
import { useHashDismiss, useTailFollow } from "../src/hooks/index.ts";
import { ProgressiveImage } from "../src/media/ProgressiveImage.tsx";

afterEach(() => {
  cleanup();
  window.location.hash = "";
});

function TailPane({ active }: { active: boolean }) {
  const { onScroll, ref } = useTailFollow(active);
  return (
    <div data-testid="pane" onScroll={onScroll} ref={ref}>
      stream
    </div>
  );
}

function HashHarness({ hash, onClose }: { hash: string; onClose: () => void }) {
  const dismiss = useHashDismiss(hash, onClose);
  return (
    <button onClick={() => dismiss()} type="button">
      close
    </button>
  );
}

describe("Skeleton", () => {
  it("renders the shimmer bar with the caller's geometry, aria-hidden", () => {
    const { container } = render(<Skeleton className="h-3 w-24" />);
    const el = container.firstElementChild as HTMLElement;
    expect(el.classList.contains("zjs-skeleton")).toBe(true);
    expect(el.getAttribute("aria-hidden")).toBe("true");
    expect(el.className).toContain("h-3");
  });
});

describe("Pagination", () => {
  it("renders nothing while page 1 holds everything", () => {
    render(<Pagination onPageChange={() => {}} page={1} />);
    expect(screen.queryByRole("navigation")).toBeNull();
  });

  it("unknown total renders only verified neighbours (never speculative future pages)", () => {
    render(<Pagination hasNext={true} onPageChange={() => {}} page={1} variant="labeled" />);
    const nav = screen.getByRole("navigation");
    expect(nav.textContent).toContain("1");
    expect(nav.textContent).toContain("2");
    expect(nav.textContent).not.toContain("3");
    expect(nav.textContent).not.toContain("11");
    expect(screen.queryByLabelText("Previous page")).toBeNull();
    expect(screen.getByText("1").getAttribute("aria-current")).toBe("page");
  });

  it("stops numeric pages at the current page when hasNext is false", () => {
    render(<Pagination hasNext={false} onPageChange={() => {}} page={3} variant="labeled" />);
    expect(screen.getByText("3").getAttribute("aria-current")).toBe("page");
    expect(screen.getByText("2")).toBeTruthy();
    expect(screen.queryByText("4")).toBeNull();
    expect(screen.queryByLabelText("Next page")).toBeNull();
  });

  it("clamps the window to a known total and keeps both arrows", () => {
    render(<Pagination onPageChange={() => {}} page={7} pageCount={9} variant="labeled" />);
    expect(screen.getByText("7").getAttribute("aria-current")).toBe("page");
    expect(screen.getByLabelText("Previous page")).toBeTruthy();
    expect(screen.getByLabelText("Next page")).toBeTruthy();
  });

  it("slides the verified past window on an unknown total", () => {
    render(<Pagination onPageChange={() => {}} page={20} />);
    expect(screen.getByText("16")).toBeTruthy();
    expect(screen.getByText("20").getAttribute("aria-current")).toBe("page");
    expect(screen.queryByText("15")).toBeNull();
    expect(screen.queryByText("21")).toBeNull();
    expect(screen.getByText("1")).toBeTruthy();
  });

  it("hides the next arrow once the last known page is current", () => {
    render(<Pagination onPageChange={() => {}} page={3} pageCount={3} variant="labeled" />);
    expect(screen.queryByLabelText("Next page")).toBeNull();
  });

  it("reports the clicked page", () => {
    const onPageChange = vi.fn();
    render(<Pagination hasNext={true} onPageChange={onPageChange} page={2} />);
    fireEvent.click(screen.getByText("3"));
    expect(onPageChange).toHaveBeenCalledWith(3);
  });

  it("hrefFor renders real links, intercepts plain clicks for SPA and leaves modifier clicks to browser", () => {
    const onPageChange = vi.fn();
    render(
      <Pagination
        hasNext={true}
        hrefFor={(p) => `/search?q=x&pageno=${p}`}
        onPageChange={onPageChange}
        page={2}
        variant="labeled"
      />,
    );
    const link3 = screen.getByText("3").closest("a") as HTMLAnchorElement;
    expect(link3).toBeTruthy();
    expect(link3.getAttribute("href")).toBe("/search?q=x&pageno=3");
    expect(link3.getAttribute("aria-current")).toBeNull();
    const current = screen.getByText("2").closest("a") as HTMLAnchorElement;
    expect(current.getAttribute("aria-current")).toBe("page");

    fireEvent.click(link3, { ctrlKey: true });
    expect(onPageChange).not.toHaveBeenCalled();

    fireEvent.click(link3);
    expect(onPageChange).toHaveBeenCalledWith(3);
    fireEvent.click(current);
    expect(onPageChange).toHaveBeenCalledTimes(1);
  });
});

describe("SearchBox panel variant", () => {
  it("renders the filter field without the submit circle", () => {
    render(<SearchBox label="Filter" onChange={() => {}} value="q" variant="panel" />);
    expect(screen.getByRole("searchbox", { name: "Filter" })).toBeTruthy();
    expect(screen.queryByLabelText("Submit search")).toBeNull();
  });

  it("shows the clear X only while non-empty and onClear exists", () => {
    const onClear = vi.fn();
    const onChange = vi.fn();
    const { rerender } = render(
      <SearchBox clearLabel="Wipe" onChange={onChange} onClear={onClear} value="abc" variant="panel" />,
    );
    fireEvent.click(screen.getByLabelText("Wipe"));
    expect(onClear).toHaveBeenCalledOnce();
    rerender(<SearchBox clearLabel="Wipe" onChange={onChange} onClear={onClear} value="" variant="panel" />);
    expect(screen.queryByLabelText("Wipe")).toBeNull();
  });

  it("capsule stays the default and keeps the submit circle", () => {
    render(<SearchBox onChange={() => {}} value="q" />);
    expect(screen.getByLabelText("Submit search")).toBeTruthy();
  });
});

describe("useTailFollow", () => {
  it("follows the tail while active, stays put once the reader unpins", () => {
    Object.defineProperty(HTMLElement.prototype, "scrollHeight", { configurable: true, get: () => 1000 });
    Object.defineProperty(HTMLElement.prototype, "clientHeight", { configurable: true, get: () => 50 });

    const { getByTestId, rerender, unmount } = render(<TailPane active={true} />);
    const pane = getByTestId("pane") as HTMLElement;
    // the initial follow pass: pinned → jump to the bottom
    // (scrollHeight - clientHeight; jsdom never clamps, the assignment
    // lands verbatim)
    expect(pane.scrollTop).toBe(950);
    // the reader scrolls up (distance from the bottom > 24px): unpin
    pane.scrollTop = 100;
    fireEvent.scroll(pane);
    // a new delta arrives: no follow while unpinned
    rerender(<TailPane active={true} />);
    expect(pane.scrollTop).toBe(100);
    // back to the bottom (within the 24px band): re-pin and follow again
    pane.scrollTop = 960;
    fireEvent.scroll(pane);
    rerender(<TailPane active={true} />);
    expect(pane.scrollTop).toBe(950);

    unmount();
    delete (HTMLElement.prototype as unknown as Record<string, unknown>).scrollHeight;
    delete (HTMLElement.prototype as unknown as Record<string, unknown>).clientHeight;
  });

  it("ignores its own late scroll event when content grew past the assigned caret", () => {
    let mockHeight = 1000;
    Object.defineProperty(HTMLElement.prototype, "scrollHeight", { configurable: true, get: () => mockHeight });
    Object.defineProperty(HTMLElement.prototype, "clientHeight", { configurable: true, get: () => 50 });

    const { getByTestId, rerender, unmount } = render(<TailPane active={true} />);
    const pane = getByTestId("pane") as HTMLElement;
    expect(pane.scrollTop).toBe(950); // the pass's caret, stamped
    // the content grows BEFORE the pass's own scroll event dispatches
    // (the busy-main-thread race): the event finds the caret still ON
    // the stamp and must NOT read as "the reader scrolled away"
    mockHeight = 1200;
    fireEvent.scroll(pane);
    rerender(<TailPane active={true} />);
    expect(pane.scrollTop).toBe(1150); // still pinned, following the new tail

    // a REAL user scroll moves the caret off the stamp: unpin
    pane.scrollTop = 300;
    fireEvent.scroll(pane);
    rerender(<TailPane active={true} />);
    expect(pane.scrollTop).toBe(300);

    unmount();
    delete (HTMLElement.prototype as unknown as Record<string, unknown>).scrollHeight;
    delete (HTMLElement.prototype as unknown as Record<string, unknown>).clientHeight;
  });
});

describe("useHashDismiss", () => {
  it("sets the hash, closes on an external unwind, and closes directly after it", () => {
    const onClose = vi.fn();
    render(<HashHarness hash="image-viewer" onClose={onClose} />);
    expect(window.location.hash).toBe("#image-viewer");
    // a gesture back clears the hash — the (manually dispatched, as jsdom
    // queues the real one) hashchange closes the overlay
    window.location.hash = "";
    window.dispatchEvent(new Event("hashchange"));
    expect(onClose).toHaveBeenCalled();
    // a user-initiated close when the hash is already gone: direct close
    fireEvent.click(screen.getByText("close"));
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  it("unwinds history when the hash still points at the overlay", () => {
    const onClose = vi.fn();
    const back = vi.spyOn(window.history, "back").mockImplementation(() => {});
    render(<HashHarness hash="viewer" onClose={onClose} />);
    fireEvent.click(screen.getByText("close"));
    expect(back).toHaveBeenCalledOnce();
    expect(onClose).not.toHaveBeenCalled();
    back.mockRestore();
  });
});

describe("ProgressiveImage", () => {
  it("paints the thumbnail instantly", () => {
    const { container } = render(<ProgressiveImage alt="pic" full="/full.png" thumbnail="/thumb.png" />);
    expect(container.querySelector("img")?.getAttribute("src")).toBe("/thumb.png");
  });

  it("renders the failed tile when the visible source errors", () => {
    const { container } = render(<ProgressiveImage alt="pic" thumbnail="/thumb.png" />);
    fireEvent.error(container.querySelector("img") as HTMLElement);
    expect(container.querySelector("img")).toBeNull();
    expect(container.querySelector("span")).toBeTruthy();
  });

  it("renders the failed tile right away without a thumbnail", () => {
    const { container } = render(<ProgressiveImage alt="pic" full="/full.png" />);
    expect(container.querySelector("img")).toBeNull();
    expect(container.querySelector("span")).toBeTruthy();
  });
});

function PopoverHarness({ open }: { open: boolean }) {
  const anchorRef = useRef<HTMLButtonElement>(null);
  return (
    <>
      <button ref={anchorRef} type="button">
        anchor
      </button>
      <Popover open={open} anchorRef={anchorRef} onClose={() => {}}>
        panel content
      </Popover>
    </>
  );
}

describe("Popover", () => {
  it("stays mounted through the exit fade, then unmounts", () => {
    vi.useFakeTimers();
    const { rerender } = render(<PopoverHarness open />);
    expect(screen.getByText("panel content")).toBeTruthy();
    rerender(<PopoverHarness open={false} />);
    expect(screen.getByText("panel content")).toBeTruthy(); // the exit window
    act(() => {
      vi.advanceTimersByTime(200);
    });
    expect(screen.queryByText("panel content")).toBeNull();
  });
});
