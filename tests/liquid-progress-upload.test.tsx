import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Meter } from "../src/atoms/Meter/Meter.tsx";
import { ProgressBar } from "../src/atoms/ProgressBar/ProgressBar.tsx";
import { MotionProvider } from "../src/elements/MotionProvider/MotionProvider.tsx";
import { Upload } from "../src/elements/Upload/Upload.tsx";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("Liquid progress fills", () => {
  it("Meter keeps semantic fill color and scaleX geometry while using liquid spring track and capillary sheen", () => {
    const { rerender } = render(<Meter max={100} value={30} fillClassName="bg-danger" />);
    const track = screen.getByRole("progressbar");
    const fill = track.firstElementChild as HTMLElement;
    expect(fill.style.transform).toBe("scaleX(0.3)");
    expect(fill.className).toContain("bg-danger");
    expect(fill.className).not.toContain("bg-accent-strong");
    expect(fill.className).toContain("liquid-progress-fill");
    expect(fill.className).toContain("transition-transform");
    expect(fill.className).toContain("dur-base");
    expect(fill.className).toContain("ease-spring");
    expect(fill.className).not.toContain("transition-all");

    rerender(<Meter max={100} value={85} fillClassName="bg-danger" />);
    expect(fill.style.transform).toBe("scaleX(0.85)");
  });

  it("ProgressBar determinate keeps style width and aria contract with rounded meniscus nose", () => {
    render(<ProgressBar value={140} />);
    const bar = screen.getByRole("progressbar");
    expect(bar.getAttribute("aria-valuenow")).toBe("140");
    const fill = bar.firstElementChild as HTMLElement;
    expect(fill.getAttribute("style")).toContain("width: 100%");
    expect(fill.className).toContain("bg-accent-strong");
    expect(fill.className).toContain("dur-base");
    expect(fill.className).toContain("rounded-r-full");
    expect(fill.className).toContain("liquid-progress-fill");
    expect(fill.className).toContain("ease-spring");
  });
});

describe("Upload liquid drop absorb physics", () => {
  it("emits files on drop and plays meniscus line + droplet impact settle, cleaning timer on unmount", () => {
    vi.useFakeTimers();
    const onFiles = vi.fn();
    const view = render(
      <MotionProvider enabled>
        <Upload label="Drop files" onFiles={onFiles} hint="Drop here" multiple />
      </MotionProvider>,
    );
    const zone = screen.getByRole("button", { name: "Drop files" });
    const file = new File(["paper"], "paper.txt", { type: "text/plain" });
    const dataTransfer = { files: [file] } as unknown as FileList;

    fireEvent.dragOver(zone);
    const meniscus = zone.querySelector('span[aria-hidden="true"].liquid-channel-fill') as HTMLElement;
    expect(meniscus).not.toBeNull();
    expect(meniscus.className).toContain("scale-x-100");
    expect(meniscus.className).not.toContain("bg-accent-strong");

    fireEvent.drop(zone, { dataTransfer });
    expect(onFiles).toHaveBeenCalledTimes(1);
    expect(onFiles).toHaveBeenCalledWith([file]);

    const impactWrap = zone.querySelector(".liquid-drop-impact") as HTMLElement;
    expect(impactWrap).not.toBeNull();

    // Advance past DUR.slow (393ms) -> impact settles back to idle cleanly
    fireEvent.dragOver(zone);
    fireEvent.dragLeave(zone);
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(zone.querySelector(".liquid-drop-impact")).toBeNull();
    view.unmount();
  });

  it("never animates drop impact when motion is disabled", () => {
    vi.useFakeTimers();
    render(
      <MotionProvider enabled={false}>
        <Upload label="Drop still" onFiles={() => {}} hint="Drop" />
      </MotionProvider>,
    );
    const zone = screen.getByRole("button", { name: "Drop still" });
    fireEvent.drop(zone, { dataTransfer: { files: [new File(["x"], "x.txt")] } as unknown as FileList });
    expect(zone.querySelector(".liquid-drop-impact")).toBeNull();
    vi.advanceTimersByTime(1000);
    expect(zone.querySelector(".liquid-drop-impact")).toBeNull();
  });
});
