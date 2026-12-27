import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { IconButton } from "../src/atoms/IconButton/IconButton.tsx";
import { ActionDock } from "../src/elements/ActionDock/ActionDock.tsx";
import { MobileSheet } from "../src/elements/MobileSheet/MobileSheet.tsx";
import { PanelHeader } from "../src/elements/PanelHeader/PanelHeader.tsx";
import { Popover } from "../src/elements/Popover/Popover.tsx";
import { LocaleProvider } from "../src/i18n/index.ts";
import { MonitorFrame } from "../src/media/MonitorFrame.tsx";
import { MONITOR_WELL } from "../src/styles/fragments.ts";

afterEach(() => {
  cleanup();
});

function renderWithLocale(ui: React.ReactElement) {
  return render(<LocaleProvider locale="en">{ui}</LocaleProvider>);
}

describe("monitor & console chrome bricks", () => {
  it("IconButton shape=square swaps rounded-full for rounded-field and keeps PRESS", () => {
    const { rerender } = render(<IconButton label="Record" />);
    const round = screen.getByRole("button", { name: "Record" });
    expect(round.className.split(" ")).toContain("rounded-full");

    rerender(<IconButton label="Record" shape="square" />);
    const square = screen.getByRole("button", { name: "Record" });
    expect(square.className.split(" ")).toContain("rounded-field");
    expect(square.className.split(" ")).not.toContain("rounded-full");
    expect(square.className).toContain("active:dur-press");
  });

  it("PanelHeader renders serif title and a data-dialog-close button with package label", () => {
    const onClose = vi.fn();
    renderWithLocale(<PanelHeader title="Devices" onClose={onClose} />);
    expect(screen.getByRole("heading", { name: "Devices" })).toBeTruthy();
    const close = screen.getByRole("button", { name: "Close" });
    expect(close.getAttribute("data-dialog-close")).toBe("");
    fireEvent.click(close);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("Popover title mounts a fixed header outside the scroller with overflow-hidden shell; omitted stays headerless", () => {
    const onClose = vi.fn();
    const anchor = document.createElement("button");
    document.body.appendChild(anchor);
    const anchorRef = { current: anchor };
    const { rerender } = renderWithLocale(
      <Popover anchorRef={anchorRef} open onClose={onClose} title="Keyboard">
        <p>body</p>
      </Popover>,
    );
    const heading = screen.getByRole("heading", { name: "Keyboard" });
    const bodyText = screen.getByText("body");
    expect(heading).toBeTruthy();
    expect(bodyText).toBeTruthy();
    const scroller = bodyText.closest(".overflow-y-auto") as HTMLElement;
    expect(scroller).not.toBeNull();
    expect(scroller.contains(heading)).toBe(false);
    const shell = scroller.parentElement as HTMLElement;
    expect(shell.className).toContain("overflow-hidden");
    expect(shell.className).not.toContain("overflow-y-auto");
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(onClose).toHaveBeenCalledTimes(1);

    rerender(
      <Popover anchorRef={anchorRef} open onClose={onClose}>
        <p>body</p>
      </Popover>,
    );
    expect(screen.queryByRole("heading")).toBeNull();
    anchor.remove();
  });

  it("MobileSheet title replaces the standalone close row, focuses close first and handles Escape", () => {
    const onClose = vi.fn();
    renderWithLocale(
      <MobileSheet open onClose={onClose} label="Mouse settings" title="Mouse" showClose>
        <button type="button">inside</button>
      </MobileSheet>,
    );
    const dialog = screen.getByRole("dialog", { name: "Mouse settings" });
    expect(dialog.contains(document.activeElement)).toBe(true);
    expect((document.activeElement as HTMLElement).getAttribute("data-dialog-close")).toBe("");
    expect(screen.getAllByRole("button", { name: "Close" })).toHaveLength(1);
    expect(screen.getByRole("heading", { name: "Mouse" })).toBeTruthy();

    fireEvent.keyDown(document, { key: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("MonitorFrame composes slots on one matte paper-optics housing over transparent seams and switches visual chrome in fullscreen", () => {
    const { container, rerender } = render(
      <MonitorFrame
        status={<span>status</span>}
        statusActions={<span>status-actions</span>}
        controls={<span>controls</span>}
        controlActions={<span>control-actions</span>}
        tabs={<span>tabs</span>}
        dock={<span>dock</span>}
        overlay={<span>overlay</span>}
      >
        <span>video</span>
      </MonitorFrame>,
    );
    for (const text of [
      "status",
      "status-actions",
      "controls",
      "control-actions",
      "tabs",
      "dock",
      "overlay",
      "video",
    ]) {
      expect(screen.getByText(text)).toBeTruthy();
    }
    const root = container.firstElementChild as HTMLElement;
    expect(root.className).toContain("rounded-card");
    expect(root.className).toContain("shadow-card");
    expect(root.classList.contains("paper-optics")).toBe(true);
    expect(root.classList.contains("bg-surface")).toBe(true);
    expect(root.className).not.toContain("backdrop-blur");
    expect(root.className).not.toContain("card-sheen");
    expect(root.className).not.toContain("card-lift");

    // Seam strips never paint their own gradients: they let the one frame field through
    for (const bar of root.querySelectorAll<HTMLElement>(".bg-transparent")) {
      expect(bar.classList.contains("paper-optics")).toBe(false);
    }
    expect(screen.getByText("controls").closest(".min-h-12")?.classList.contains("bg-transparent")).toBe(true);
    expect(screen.getByText("status").closest(".min-h-9")?.classList.contains("bg-transparent")).toBe(true);
    const tabsWrap = root.querySelector("[data-monitor-tabs]") as HTMLElement;
    expect(tabsWrap.classList.contains("paper-optics")).toBe(false);
    expect(tabsWrap.classList.contains("bg-surface-2/40")).toBe(false);
    expect(screen.getByText("dock").parentElement?.classList.contains("bg-surface")).toBe(false);

    const well = container.querySelector(".bg-black") as HTMLElement;
    expect(well).toBeTruthy();
    expect(MONITOR_WELL).toBe("relative min-h-0 flex-1 bg-black");
    expect(well.className).toBe(MONITOR_WELL);
    expect(well.querySelector("[class*='paper-optics'], [class*='card-sheen'], [class*='glass-optics']")).toBeNull();

    rerender(
      <MonitorFrame fullscreen>
        <span>video</span>
      </MonitorFrame>,
    );
    const fsRoot = container.firstElementChild as HTMLElement;
    expect(fsRoot.getAttribute("data-fullscreen")).toBe("true");
    expect(fsRoot.className).toContain("data-[fullscreen]:rounded-none");
    expect(fsRoot.className).toContain("data-[fullscreen]:border-0");
    expect(fsRoot.className).toContain("data-[fullscreen]:shadow-none");
  });

  it("ActionDock separates disclosure (aria-expanded) from toggle (aria-pressed) items", () => {
    const onSelect = vi.fn();
    render(
      <ActionDock
        label="Console tools"
        activeKey="keyboard"
        onSelect={onSelect}
        items={[
          { key: "devices", label: "Devices", icon: <svg />, expanded: false },
          { key: "keyboard", label: "Keyboard", icon: <svg />, expanded: true },
          { key: "pin", label: "Pin", icon: <svg /> },
        ]}
      />,
    );
    const devices = screen.getByRole("button", { name: "Devices" });
    expect(devices.getAttribute("aria-expanded")).toBe("false");
    expect(devices.getAttribute("aria-pressed")).toBeNull();

    const keyboard = screen.getByRole("button", { name: "Keyboard" });
    expect(keyboard.getAttribute("aria-expanded")).toBe("true");
    expect(keyboard.getAttribute("aria-pressed")).toBeNull();
    expect(keyboard.className).toContain("bg-accent-soft");

    const pin = screen.getByRole("button", { name: "Pin" });
    expect(pin.getAttribute("aria-expanded")).toBeNull();
    expect(pin.getAttribute("aria-pressed")).toBe("false");
    expect(pin.className).toContain("text-control");

    fireEvent.click(devices);
    expect(onSelect).toHaveBeenCalledWith("devices");
  });

  it("MonitorFrame aspectRatio fits the MEDIA WELL to 16:9 above natural-height chrome and bypasses fit in fullscreen", () => {
    const wSpy = vi.spyOn(Element.prototype, "clientWidth", "get").mockReturnValue(1248);
    const hSpy = vi.spyOn(Element.prototype, "clientHeight", "get").mockReturnValue(800);
    const ohSpy = vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockImplementation(function (
      this: HTMLElement,
    ) {
      return this.classList?.contains("min-h-12") ? 48 : 0;
    });
    try {
      const { container, rerender } = render(
        <MonitorFrame aspectRatio={16 / 9} controls={<span>bar</span>}>
          <span>screen</span>
        </MonitorFrame>,
      );
      const frame = container.querySelector("[data-frame-aspect]") as HTMLElement;
      const well = frame.querySelector(".bg-black") as HTMLElement;
      expect(frame).not.toBeNull();
      // box 1248x800 minus 48px chrome strip -> maxWellH=752, maxWellW=1248 -> wellH = floor(min(752, 702)) = 702, wellW = 1248
      expect(Number.parseInt(well.style.height, 10)).toBe(702);
      expect(Number.parseInt(frame.style.width, 10)).toBe(1248);
      expect(frame.className.split(" ")).toContain("flex-none");

      // Tall/narrow box: media well stays 16:9, never stretches into a square
      wSpy.mockReturnValue(600);
      hSpy.mockReturnValue(800);
      const { container: tallC } = render(
        <MonitorFrame aspectRatio={16 / 9} controls={<span>bar</span>}>
          <span>s</span>
        </MonitorFrame>,
      );
      const tFrame = tallC.querySelector("[data-frame-aspect]") as HTMLElement;
      const tWell = tFrame.querySelector(".bg-black") as HTMLElement;
      // maxWellW=600 -> wellH = floor(min(752, 337.5)) = 337, wellW = floor(337*16/9) = 599
      expect(Number.parseInt(tWell.style.height, 10)).toBe(337);
      expect(Number.parseInt(tFrame.style.width, 10)).toBe(599);
      expect(Math.abs(599 / 337 - 16 / 9)).toBeLessThan(0.005);

      // Fullscreen ignores aspect fit and stays flush viewport card
      rerender(
        <MonitorFrame aspectRatio={16 / 9} fullscreen>
          <span>screen</span>
        </MonitorFrame>,
      );
      expect(container.querySelector("[data-frame-aspect]")).toBeNull();
      expect(container.firstElementChild?.getAttribute("data-fullscreen")).toBe("true");

      // Immersive mode drops all chrome bars, keeping media well + overlay
      const { container: im } = render(
        <MonitorFrame
          fullscreen
          immersive
          status={<span>st</span>}
          controls={<span>ct</span>}
          dock={<span>dk</span>}
          overlay={<span>ov</span>}
        >
          <span>pic</span>
        </MonitorFrame>,
      );
      expect(screen.queryByText("st")).toBeNull();
      expect(screen.queryByText("ct")).toBeNull();
      expect(screen.queryByText("dk")).toBeNull();
      expect(screen.getByText("pic")).toBeTruthy();
      expect(screen.getByText("ov")).toBeTruthy();
      expect(im.firstElementChild?.getAttribute("data-fullscreen")).toBe("true");
    } finally {
      wSpy.mockRestore();
      hSpy.mockRestore();
      ohSpy.mockRestore();
    }
  });
});
