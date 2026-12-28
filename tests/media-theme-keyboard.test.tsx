import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { K, VirtualKeyboard } from "../src/keyboard/index.ts";
import type { KeycapBoard } from "../src/keyboard/Keycap.tsx";
import { Keycap } from "../src/keyboard/Keycap.tsx";
import { AudioPlayer } from "../src/media/AudioPlayer.tsx";
import { VideoPlayer } from "../src/media/VideoPlayer.tsx";

afterEach(cleanup);

describe("Theme-following media chrome", () => {
  it("AudioPlayer uses a theme surface bar and ink text (no fixed bg-black/85 bar)", () => {
    const { container } = render(<AudioPlayer src="/track.opus" title="Demo track" />);
    const bar = container.firstElementChild as HTMLElement;
    expect(bar.className).toContain("bg-surface");
    expect(bar.className).toContain("text-ink");
    expect(bar.className).not.toContain("bg-black/85");
    expect(screen.getByText("Demo track").className).toContain("text-ink");
  });

  it("VideoPlayer wraps the black picture well in a surface frame with a surface-2 transport bar", () => {
    const { container } = render(<VideoPlayer label="Demo video" src="/clip.mp4" />);
    const frame = container.firstElementChild as HTMLElement;
    expect(frame.className).toContain("bg-surface");
    expect(frame.className).toContain("border-line");
    expect(frame.className).not.toContain("bg-black/85");
    const video = container.querySelector("video")!;
    expect(video.className).toContain("bg-black");
  });
});

describe("Refined physical keycaps", () => {
  it("desktop modifier caps print one platform legend with a matching accessible name", () => {
    render(<VirtualKeyboard isMac onReport={() => {}} />);
    // The MX mac remap puts ⌥ on the outer two positions and ⌘ on the Alt pair.
    const opts = screen.getAllByRole("button", { name: "⌥ Opt" });
    expect(opts).toHaveLength(2);
    expect(opts[0]!.textContent).toContain("opt");
    expect(opts[0]!.querySelector("svg")).not.toBeNull();
    expect(opts[0]!.className).toContain("h-10");
    expect(opts[0]!.className).toContain("rounded-md");
    expect(screen.getAllByRole("button", { name: "⌘ Cmd" })).toHaveLength(2);

    const space = screen.getByRole("button", { name: "Space" });
    expect(space.textContent).toBe("");
  });

  it("desktop Mac modifiers use MX Keys dual cmd/opt legends and ctrl text (mobile stays icon-only)", () => {
    render(<VirtualKeyboard isMac onReport={() => {}} />);
    for (const btn of screen.getAllByRole("button", { name: "⌘ Cmd" })) {
      expect(btn.querySelector("svg")).not.toBeNull();
      expect(btn.textContent).toContain("cmd");
    }
    for (const btn of screen.getAllByRole("button", { name: "⌥ Opt" })) {
      expect(btn.textContent).toContain("opt");
    }
    const ctrl = screen.getByRole("button", { name: "Ctrl" });
    expect(ctrl.textContent).toBe("ctrl");
    expect(ctrl.querySelector("svg")).toBeNull();
  });

  it("mobile compact modifier caps compose the shared physical shell", () => {
    const board: KeycapBoard = {
      isMac: true,
      isMobile: true,
      pressed: new Set(),
      capsOn: false,
      upperActive: false,
      onPress: vi.fn(),
      onRelease: vi.fn(),
    };
    const { container } = render(<Keycap board={board} k={K("MetaLeft", "Win", 1.2)} />);
    const btn = container.querySelector("button")!;
    expect(btn.getAttribute("aria-label")).toBe("⌥");
    expect(btn.textContent).toBe("");
    expect(btn.querySelector("svg")).not.toBeNull();
    expect(btn.className).toContain("shadow-keycap");
  });
});
