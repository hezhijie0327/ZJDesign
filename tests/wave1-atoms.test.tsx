import { act, cleanup, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { AnimatedNumber } from "../src/atoms/AnimatedNumber/AnimatedNumber.tsx";
import { Badge } from "../src/atoms/Badge/Badge.tsx";
import { Button } from "../src/atoms/Button/Button.tsx";
import type { TextWeight } from "../src/atoms/index.ts";
import { Text } from "../src/atoms/index.ts";
import { Kbd } from "../src/atoms/Kbd/Kbd.tsx";
import { Meta } from "../src/atoms/Meta/Meta.tsx";
import { Meter } from "../src/atoms/Meter/Meter.tsx";
import { ProgressBar } from "../src/atoms/ProgressBar/ProgressBar.tsx";
import { Tag } from "../src/atoms/Tag/Tag.tsx";
import { Typewriter } from "../src/atoms/Typewriter/Typewriter.tsx";
import { MotionProvider } from "../src/elements/MotionProvider/MotionProvider.tsx";
import { Textarea } from "../src/elements/Textarea/Textarea.tsx";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("ProgressBar (spec §2/§3/§6)", () => {
  it("rides z-70 on a surface-2 track with an accent-strong determinate fill", () => {
    const { container } = render(<ProgressBar value={40} />);
    const track = container.firstElementChild as HTMLElement;
    const fill = track.firstElementChild as HTMLElement;
    expect(track.className).toContain("z-70");
    expect(track.className).not.toContain("z-100");
    expect(track.className).not.toContain("z-[");
    expect(track.className).toContain("bg-surface-2");
    expect(fill.className).toContain("bg-accent-strong");
    expect(fill.className).toContain("dur-base");
    expect(track.getAttribute("aria-valuenow")).toBe("40");
  });

  it("rides z-70 with an accent-strong sliding fill when value is omitted", () => {
    const { container } = render(<ProgressBar />);
    const bar = container.firstElementChild as HTMLElement;
    const fill = bar.firstElementChild as HTMLElement;
    expect(bar.className).toContain("z-70");
    expect(fill.className).toContain("bg-accent-strong");
    expect(fill.className).toContain("animate-progress");
  });

  it("collapses the slide to a solid full-width strip under MotionProvider enabled={false}", () => {
    const { container } = render(
      <MotionProvider enabled={false}>
        <ProgressBar />
      </MotionProvider>,
    );
    const fill = (container.firstElementChild as HTMLElement).firstElementChild as HTMLElement;
    expect(fill.className).toContain("bg-accent-strong");
    expect(fill.className).toContain("w-full");
    expect(fill.className).not.toContain("animate-progress");
  });
});

describe("Meter (spec §2)", () => {
  it("fills with bg-accent-strong on a bg-surface-2 track", () => {
    render(<Meter max={100} value={50} />);
    const track = screen.getByRole("progressbar");
    const fill = track.firstElementChild as HTMLElement;
    expect(track.className).toContain("bg-surface-2");
    expect(fill.className).toContain("bg-accent-strong");
    expect(fill.className.split(/\s+/)).not.toContain("bg-accent");
  });
});

describe("AnimatedNumber & Typewriter motion gate (spec §6)", () => {
  it("AnimatedNumber snaps to the target immediately under MotionProvider enabled={false} with no rAF loop", () => {
    vi.useFakeTimers();
    const rafSpy = vi.spyOn(globalThis, "requestAnimationFrame");
    const { container, rerender } = render(
      <MotionProvider enabled={false}>
        <AnimatedNumber decimals={1} prefix="$" suffix="k" value={12.34} />
      </MotionProvider>,
    );
    expect(container.textContent).toBe("$12.3k");
    rerender(
      <MotionProvider enabled={false}>
        <AnimatedNumber decimals={1} prefix="$" suffix="k" value={99.96} />
      </MotionProvider>,
    );
    expect(container.textContent).toBe("$100.0k");
    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(container.textContent).toBe("$100.0k");
    expect(rafSpy).not.toHaveBeenCalled();
    rafSpy.mockRestore();
  });

  it("Typewriter renders the full line immediately with no caret and no timer under MotionProvider enabled={false}", () => {
    vi.useFakeTimers();
    const { container } = render(
      <MotionProvider enabled={false}>
        <Typewriter interval={40} text="Quiet gold" />
      </MotionProvider>,
    );
    const el = container.querySelector(".zj-typewriter") as HTMLElement;
    expect(el.textContent).toBe("Quiet gold");
    expect(container.querySelectorAll(".invisible")).toHaveLength(0);
    expect(container.querySelectorAll(".zj-typewriter-char[data-next]")).toHaveLength(0);
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(el.textContent).toBe("Quiet gold");
    expect(container.querySelectorAll(".invisible")).toHaveLength(0);
    expect(vi.getTimerCount()).toBe(0);
  });

  it("Typewriter still types under default motion when enabled", async () => {
    const { container } = render(<Typewriter interval={30} text="abcd" />);
    expect(container.querySelectorAll(".invisible")).toHaveLength(4);
    await waitFor(
      () => {
        const left = container.querySelectorAll(".invisible").length;
        expect(left).toBeLessThan(4);
      },
      { timeout: 2000 },
    );
    await waitFor(
      () => {
        expect(container.querySelectorAll(".invisible")).toHaveLength(0);
        expect(container.querySelectorAll(".zj-typewriter-char[data-next]")).toHaveLength(0);
      },
      { timeout: 2000 },
    );
  });
});

describe("Text φ sizes & weight (spec §9)", () => {
  it("supports weight and the extended φ sizes including 6xl and named tiers", () => {
    const weights: TextWeight[] = ["normal", "medium", "semibold", "bold"];
    const { container, rerender } = render(<Text weight="semibold">label</Text>);
    expect((container.firstElementChild as HTMLElement).className).toContain("font-semibold");
    expect(weights).toHaveLength(4);

    for (const w of weights) {
      rerender(<Text weight={w}>label</Text>);
      const expected = w === "normal" ? "font-normal" : `font-${w}`;
      expect((container.firstElementChild as HTMLElement).className).toContain(expected);
    }

    rerender(<Text size="6xl">display</Text>);
    expect((container.firstElementChild as HTMLElement).className).toContain("text-6xl");

    rerender(<Text size="micro">m</Text>);
    expect((container.firstElementChild as HTMLElement).className).toContain("text-micro");

    rerender(<Text size="chip">c</Text>);
    expect((container.firstElementChild as HTMLElement).className).toContain("text-chip");

    // default keeps inherited weight and text-sm ink
    rerender(<Text>plain</Text>);
    const cls = (container.firstElementChild as HTMLElement).className;
    expect(cls).toContain("text-sm");
    expect(cls).toContain("text-ink");
    expect(cls).not.toContain("font-");
  });
});

describe("Atom hygiene: no retired duration-N or dark: classes (spec §2/§6/§9)", () => {
  it("Button variants ride fragments + PRESS with gold primary fill and outline default", () => {
    const { container, rerender } = render(<Button>act</Button>);
    for (const variant of ["primary", "outline", "ghost", "danger"] as const) {
      rerender(<Button variant={variant}>act</Button>);
      const cls = (container.firstElementChild as HTMLElement).className;
      expect(cls).not.toMatch(/(?:^|\s)duration-\d+/);
      expect(cls).not.toContain("dark:");
      expect(cls).toContain("active:scale-[0.975]");
      expect(cls).toContain("active:dur-press");
      if (variant === "primary") {
        expect(cls).toContain("bg-accent-strong");
        expect(cls).toContain("text-accent-contrast");
      }
    }
    rerender(<Button>act</Button>);
    expect((container.firstElementChild as HTMLElement).className).toContain("border-line");
  });

  it("Badge and Tag outputs carry no duration-N or dark: classes and no semi-transparent text", () => {
    const { container } = render(
      <div>
        <Badge>neutral</Badge>
        <Badge tone="ok" variant="solid">
          ok
        </Badge>
        <Badge tone="danger" variant="soft">
          danger
        </Badge>
        <Tag>tag</Tag>
        <Tag accent onClose={() => {}}>
          accent
        </Tag>
      </div>,
    );
    for (const el of container.querySelectorAll("*")) {
      const cls = el.getAttribute("class") ?? "";
      expect(cls).not.toMatch(/(?:^|\s)duration-\d+/);
      expect(cls).not.toContain("dark:");
      expect(cls).not.toMatch(/text-(?:ink|ok|danger|warning|accent)[^\s]*\//);
    }
  });

  it("Kbd renders a passive keycap face with token edge depth and Meta uses solid token text colors", () => {
    const { container } = render(
      <>
        <Kbd>ESC</Kbd>
        <Meta items={[{ label: "date", value: "2026-12-24" }]} />
      </>,
    );
    const kbd = container.querySelector("span") as HTMLElement;
    expect(kbd.className).toContain("rounded-field");
    expect(kbd.className.split(" ")).toContain("bg-surface");
    expect(kbd.className.split(" ")).toContain("shadow-keycap");
    expect(kbd.className).not.toContain("shadow-card");
    expect(kbd.className).not.toMatch(/(?:^|\s)(?:hover|active|press-motion):?/);
    expect(kbd.className).toContain("font-mono");
    expect(kbd.className).toContain("text-xs");
    expect(kbd.className).not.toContain("rounded-full");
    expect(container.innerHTML).not.toContain("text-ink-3/80");
  });

  it("Textarea rides the shared INPUT shell and merges cn overrides cleanly", () => {
    render(<Textarea aria-label="ask" className="rounded-lg text-control" rows={2} defaultValue="hi" />);
    const area = screen.getByRole("textbox", { name: "ask" }) as HTMLTextAreaElement;
    expect(area.className).toContain("rounded-lg");
    expect(area.className).not.toContain("rounded-field");
    expect(area.className).toContain("text-control");
    expect(area.className).not.toContain("text-sm");
    expect(area.className).toContain("bg-surface");
    expect(area.className).toContain("resize-y");
    expect(area.rows).toBe(2);
    expect(area.value).toBe("hi");
  });
});
