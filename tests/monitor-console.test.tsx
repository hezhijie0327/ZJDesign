import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { IconButton } from "../src/atoms/IconButton/index.ts";
import { ActionDock } from "../src/elements/ActionDock/index.ts";
import { PanelHeader } from "../src/elements/PanelHeader/index.ts";
import { Popover } from "../src/elements/Popover/index.ts";
import { LocaleProvider } from "../src/i18n/index.ts";
import { MonitorFrame } from "../src/media/MonitorFrame.tsx";
import { MobileSheet } from "../src/mobile/MobileSheet.tsx";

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

  it("Popover title mounts a sticky header with close wired to onClose; omitted stays headerless", () => {
    const onClose = vi.fn();
    const anchor = document.createElement("button");
    document.body.appendChild(anchor);
    const anchorRef = { current: anchor };
    const { rerender } = renderWithLocale(
      <Popover anchorRef={anchorRef} open onClose={onClose} title="Keyboard">
        <p>body</p>
      </Popover>,
    );
    expect(screen.getByRole("heading", { name: "Keyboard" })).toBeTruthy();
    expect(screen.getByText("body")).toBeTruthy();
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

  it("MonitorFrame composes slots on one flat frame and switches visual chrome in fullscreen", () => {
    const { container, rerender } = render(
      <MonitorFrame
        status={<span>status</span>}
        statusActions={<span>status-actions</span>}
        controls={<span>controls</span>}
        controlActions={<span>control-actions</span>}
        dock={<span>dock</span>}
        overlay={<span>overlay</span>}
      >
        <span>video</span>
      </MonitorFrame>,
    );
    for (const text of ["status", "status-actions", "controls", "control-actions", "dock", "overlay", "video"]) {
      expect(screen.getByText(text)).toBeTruthy();
    }
    const root = container.firstElementChild as HTMLElement;
    expect(root.className).toContain("rounded-card");
    expect(root.className).toContain("shadow-card");
    expect(container.querySelector(".bg-black")).toBeTruthy();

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

  it("MonitorFrame aspectRatio fits an exact 16:9 card inside a tall box and bypasses fit in fullscreen", () => {
    const wSpy = vi.spyOn(Element.prototype, "clientWidth", "get").mockReturnValue(1248);
    const hSpy = vi.spyOn(Element.prototype, "clientHeight", "get").mockReturnValue(1000);
    try {
      const { container, rerender } = render(
        <MonitorFrame aspectRatio={16 / 9}>
          <span>screen</span>
        </MonitorFrame>,
      );
      const frame = container.querySelector("[data-frame-aspect]") as HTMLElement;
      expect(frame).not.toBeNull();
      // availH=1000 caps -> h = floor(min(1000, 1248/1.7778)) = 701, w = floor(701*1.7778) = 1246
      expect(Number.parseInt(frame.style.width, 10)).toBeLessThanOrEqual(1248);
      expect(Number.parseInt(frame.style.height, 10)).toBeLessThanOrEqual(1000);
      const w = Number.parseInt(frame.style.width, 10);
      const h = Number.parseInt(frame.style.height, 10);
      expect(Math.abs(w / h - 16 / 9)).toBeLessThan(0.005);
      expect(frame.className.split(" ")).toContain("flex-none");

      // Tall/narrow box (aspect stays 16:9, never stretches into a square)
      wSpy.mockReturnValue(900);
      hSpy.mockReturnValue(900);
      const { container: tallC } = render(
        <MonitorFrame aspectRatio={16 / 9}>
          <span>s</span>
        </MonitorFrame>,
      );
      const tf = tallC.querySelector("[data-frame-aspect]") as HTMLElement;
      expect(Number.parseInt(tf.style.height, 10)).toBe(506); // floor(900 / (16/9)) = 506
      expect(Number.parseInt(tf.style.width, 10)).toBe(899); // floor(506 * 16/9) = 899

      // Fullscreen ignores aspect fit and stays flush viewport card
      rerender(
        <MonitorFrame aspectRatio={16 / 9} fullscreen>
          <span>screen</span>
        </MonitorFrame>,
      );
      expect(container.querySelector("[data-frame-aspect]")).toBeNull();
      expect(container.firstElementChild?.getAttribute("data-fullscreen")).toBe("true");
    } finally {
      wSpy.mockRestore();
      hSpy.mockRestore();
    }
  });
});
