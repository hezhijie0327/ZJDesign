import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Wordmark } from "../src/brand/index.ts";
import { MotionProvider } from "../src/elements/MotionProvider/MotionProvider.tsx";
import type { KeycapBoard } from "../src/keyboard/index.ts";
import { K, Keycap, VirtualKeyboard } from "../src/keyboard/index.ts";
import { BackToTop } from "../src/layout/index.ts";
import { CHART_SERIES } from "../src/matter/Charts/series.ts";
import { DossierSheetView } from "../src/matter/DossierSheet/DossierSheetView.tsx";
import type { DossierSheet } from "../src/matter/DossierSheet/dossier.ts";
import { LockScreen } from "../src/matter/LockScreen/LockScreen.tsx";
import { Postmark } from "../src/matter/Postmark/Postmark.tsx";
import { ProjectCard } from "../src/matter/ProjectCard/ProjectCard.tsx";
import { ReceiptCard } from "../src/matter/ReceiptCard/ReceiptCard.tsx";
import { PingDot } from "../src/matter/run/PingDot.tsx";
import { FloatingTouchpad, Touchpad } from "../src/touchpad/index.ts";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("wave1 material boundaries: virtual keyboard & touchpad", () => {
  it("VirtualKeyboard wears optical glass chrome and renders no tape", () => {
    const { container } = render(<VirtualKeyboard onReport={vi.fn()} position={{ x: 16, y: 100 }} />);
    expect(container.querySelector(".paper-tape")).toBeNull();
    const shell = screen.getByRole("group");
    expect(shell.classList.contains("bg-glass-strong")).toBe(true);
    expect(shell.classList.contains("backdrop-blur-glass")).toBe(true);
    expect(shell.classList.contains("backdrop-saturate-125")).toBe(true);
    expect(shell.className).not.toContain("shadow-[");
  });

  it("Keycap carries physical lip shadows and 2px stem travel on data-pressed", () => {
    const baseBoard: KeycapBoard = {
      isMac: false,
      isMobile: false,
      pressed: new Set(),
      capsOn: false,
      upperActive: false,
      onPress: vi.fn(),
      onRelease: vi.fn(),
    };
    const { container, rerender } = render(<Keycap k={K("KeyQ", "q")} board={baseBoard} />);
    const rest = container.querySelector("button") as HTMLButtonElement;
    expect(rest.hasAttribute("data-pressed")).toBe(false);
    expect(rest.classList.contains("shadow-keycap")).toBe(true);
    expect(rest.className).toContain("h-10");
    expect(rest.classList.contains("font-sans")).toBe(true);
    expect(rest.querySelector("span")?.className).toContain("text-sm");
    expect(rest.classList.contains("data-pressed:translate-y-[2px]")).toBe(true);
    expect(rest.classList.contains("data-pressed:shadow-keycap-held")).toBe(true);

    rerender(<Keycap k={K("KeyQ", "q")} board={{ ...baseBoard, pressed: new Set(["KeyQ"]) }} />);
    const held = container.querySelector("button") as HTMLButtonElement;
    expect(held.getAttribute("data-pressed")).not.toBeNull();
    expect(held.classList.contains("translate-y-[2px]")).toBe(true);
    expect(held.classList.contains("shadow-keycap-held")).toBe(true);
    expect(held.classList.contains("dur-press")).toBe(true);
  });

  it("FloatingTouchpad has no tape, fits 320px narrow floor, and honors closing/closeOnEscape", () => {
    const onClose = vi.fn();
    const { container, rerender } = render(
      <FloatingTouchpad closeOnEscape onClose={onClose} onMouse={vi.fn()} position={{ x: 8, y: 80 }} />,
    );
    const board = container.firstElementChild as HTMLElement;
    expect(container.querySelector(".paper-tape")).toBeNull();
    expect(board.classList.contains("max-w-[calc(100vw-1rem)]")).toBe(true);
    expect(board.classList.contains("bg-glass-strong")).toBe(true);
    expect(board.classList.contains("animate-glass-in")).toBe(true);

    fireEvent.keyDown(document, { key: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(1);

    rerender(<FloatingTouchpad closing closeOnEscape onClose={onClose} onMouse={vi.fn()} position={{ x: 8, y: 80 }} />);
    const closingBoard = container.firstElementChild as HTMLElement;
    expect(closingBoard.classList.contains("animate-glass-out")).toBe(true);
    expect(closingBoard.classList.contains("pointer-events-none")).toBe(true);
    fireEvent.keyDown(document, { key: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("Touchpad wears a glass frame around a solid surface-2 pad with no tape", () => {
    const { container } = render(<Touchpad onMouse={vi.fn()} />);
    const frame = screen.getByRole("group");
    expect(container.querySelector(".paper-tape")).toBeNull();
    expect(frame.classList.contains("bg-glass")).toBe(true);
    expect(frame.classList.contains("rounded-panel")).toBe(true);
    expect(frame.querySelector(".bg-surface-2")).not.toBeNull();
  });
});

describe("wave1 ProjectCard, Wordmark & BackToTop", () => {
  it("ProjectCard is a straight paper card with a concentric aspect-phi cover and BareLink fallback", () => {
    const { container } = render(<ProjectCard index={1} link="/projects/zjblog" title="ZJBlog" />);
    const link = screen.getByRole("link") as HTMLAnchorElement;
    expect(link.tagName).toBe("A");
    expect(link.getAttribute("href")).toBe("/projects/zjblog");
    expect(container.querySelector(".paper-tape")).toBeNull();

    const card = link.querySelector("article") as HTMLElement;
    expect(card).not.toBeNull();
    expect(card.classList.contains("bg-paper")).toBe(true);
    expect(card.className).not.toContain("rotate-");

    const cover = card.querySelector(".aspect-phi") as HTMLElement;
    expect(cover).not.toBeNull();
    expect(cover.classList.contains("rounded-[calc(var(--radius-card)-0.5rem)]")).toBe(true);
  });

  it("Wordmark renders the fixed BRAND_DOT (bg-brand-period) circle", () => {
    const { container } = render(<Wordmark>ZJ</Wordmark>);
    const dot = container.querySelector("span[aria-hidden='true']") as HTMLElement;
    expect(dot).not.toBeNull();
    expect(dot.classList.contains("bg-brand-period")).toBe(true);
    expect(dot.classList.contains("size-[0.25em]")).toBe(true);
  });

  it("BackToTop is a glass disc with glass-in/glass-out useExitPresence", () => {
    vi.useFakeTimers();
    Object.defineProperty(window, "scrollY", { configurable: true, writable: true, value: 600 });
    try {
      const { container } = render(<BackToTop label="Back to top" />);
      const btn = screen.getByRole("button", { name: "Back to top" });
      expect(btn.classList.contains("bg-glass")).toBe(true);
      expect(btn.classList.contains("backdrop-blur-glass")).toBe(true);
      expect(btn.classList.contains("animate-glass-in")).toBe(true);

      act(() => {
        Object.defineProperty(window, "scrollY", { configurable: true, writable: true, value: 0 });
        window.dispatchEvent(new Event("scroll"));
      });
      const closingBtn = container.querySelector("button") as HTMLButtonElement;
      expect(closingBtn).not.toBeNull();
      expect(closingBtn.classList.contains("animate-glass-out")).toBe(true);
      expect(closingBtn.classList.contains("pointer-events-none")).toBe(true);

      act(() => {
        vi.advanceTimersByTime(200);
      });
      expect(container.querySelector("button")).toBeNull();
    } finally {
      Object.defineProperty(window, "scrollY", { configurable: true, writable: true, value: 0 });
    }
  });
});

describe("wave1 Postmark ARIA contract, dossier/lock/receipt paper & chart series", () => {
  it("Postmark is aria-hidden only when decorative", () => {
    render(
      <div>
        <Postmark label="DECOR" />
        <Postmark date="2026.06" decorative={false} label="SEALED" />
      </div>,
    );
    const stamps = document.querySelectorAll(".paper-postmark");
    expect(stamps).toHaveLength(2);
    expect(stamps[0]?.getAttribute("aria-hidden")).toBe("true");
    expect(stamps[1]?.hasAttribute("aria-hidden")).toBe(false);
    expect(stamps[1]?.textContent).toContain("2026.06");
    expect(stamps[1]?.textContent).toContain("SEALED");
  });

  it("LockScreen is straight PAPER_CARD form paper with an in-flow stamp and no tape", () => {
    const { container } = render(<LockScreen onSubmit={vi.fn()} seed="secret" />);
    expect(container.querySelector(".paper-tape")).toBeNull();
    const form = container.querySelector("form") as HTMLFormElement;
    const paper = form.closest(".bg-paper") as HTMLElement;
    expect(paper).not.toBeNull();
    expect(paper.className).not.toContain("rotate-");
    const stamp = container.querySelector(".paper-postmark") as HTMLElement;
    expect(stamp.getAttribute("aria-hidden")).toBe("true");
    expect(stamp.closest("form")).toBeNull();
    expect(stamp.classList.contains("absolute")).toBe(false);
  });

  it("DossierSheetView is straight PAPER_CARD, forwards needsKatex, and stamps real dates without aria-hidden", () => {
    const sheet: DossierSheet = {
      letterhead: { name: "Ada", facts: [], contacts: [], stats: [] },
      bands: [
        {
          kind: "compact",
          sections: [{ title: "Notes", blocks: [{ kind: "prose", html: "<p>formula</p>" }], entries: [] }],
        },
      ],
    };
    const renderProse = vi.fn((html: string, needsKatex?: boolean) => (
      <div data-katex={String(needsKatex)} data-prose={html} />
    ));
    const { container } = render(
      <DossierSheetView
        fallbackName="Ada"
        needsKatex
        postmark="2026.06"
        postmarkLabel="RESUME"
        renderProse={renderProse}
        sheet={sheet}
      />,
    );
    expect(container.querySelector(".paper-tape")).toBeNull();
    const article = container.querySelector("article") as HTMLElement;
    expect(article.classList.contains("bg-paper")).toBe(true);
    expect(renderProse).toHaveBeenCalledWith("<p>formula</p>", true);

    const stamp = container.querySelector(".paper-postmark") as HTMLElement;
    expect(stamp).not.toBeNull();
    expect(stamp.hasAttribute("aria-hidden")).toBe(false);
    expect(stamp.textContent).toContain("2026.06");
    expect(stamp.textContent).toContain("RESUME");
    expect(stamp.closest("footer")).not.toBeNull();
  });

  it("ReceiptCard pairs outer .paper-contour with inner masked .paper-receipt (no box-shadow on the mask)", () => {
    const { container } = render(
      <ReceiptCard lines={[{ label: "Tea", value: "3" }]} stamp={<Postmark label="PAID" />} title="Cafe" total="3" />,
    );
    const contour = container.firstElementChild as HTMLElement;
    expect(contour.classList.contains("paper-contour")).toBe(true);
    const face = container.querySelector(".paper-receipt") as HTMLElement;
    expect(face.parentElement).toBe(contour);
    expect(face.className).not.toContain("shadow-");
    expect(contour.className).not.toContain("shadow-");
    expect(face.querySelector(".paper-postmark")).not.toBeNull();
  });

  it("CHART_SERIES leads with chart-gold at slot 0 and accent-strong at slot 8; PingDot obeys motionAllowed", () => {
    expect(CHART_SERIES).toHaveLength(12);
    expect(CHART_SERIES[0]).toBe("var(--chart-gold)");
    expect(CHART_SERIES[8]).toBe("var(--accent-strong)");

    const { container } = render(
      <div>
        <PingDot live />
        <MotionProvider enabled={false}>
          <PingDot live />
        </MotionProvider>
      </div>,
    );
    expect(container.querySelectorAll(".animate-ping")).toHaveLength(1);
  });
});

describe("Wordmark className size override contract", () => {
  it("bare size class replaces both base and sm: default sizes, color-only keeps defaults", () => {
    const { container, rerender } = render(<Wordmark className="text-base">ZJ</Wordmark>);
    const span = container.querySelector("span") as HTMLElement;
    expect(span.className).toContain("text-base");
    expect(span.className).not.toContain("sm:text-2xl");
    expect(span.className).not.toContain("text-xl");

    rerender(<Wordmark className="text-ink">ZJ</Wordmark>);
    expect(span.className).toContain("text-xl");
    expect(span.className).toContain("sm:text-2xl");

    rerender(<Wordmark className="text-lg sm:text-xl">ZJ</Wordmark>);
    expect(span.className).toContain("text-lg");
    expect(span.className).toContain("sm:text-xl");
    expect(span.className).not.toContain("sm:text-2xl");
  });
});
