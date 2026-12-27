import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ReactElement } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { BrowserInputFrame, BrowserInputPayload } from "../src/ai/browserInput.ts";
import { postBrowserInput } from "../src/ai/browserInput.ts";
import { BrowserKeyboardPanel } from "../src/ai/mirror/BrowserKeyboardPanel.tsx";
import { BrowserLightbox } from "../src/ai/mirror/BrowserLightbox.tsx";
import { BrowserMirrorSection } from "../src/ai/mirror/BrowserMirrorSection.tsx";
import type { MirrorView } from "../src/ai/mirror/mirrorParts.tsx";
import { configureAiTransport } from "../src/ai/transport.ts";
import { MobileSheet } from "../src/elements/MobileSheet/MobileSheet.tsx";
import { LocaleProvider } from "../src/i18n/index.ts";
import { MonitorFrame } from "../src/media/MonitorFrame.tsx";

const originalMatchMedia = window.matchMedia;

if (!HTMLElement.prototype.setPointerCapture) {
  HTMLElement.prototype.setPointerCapture = () => {};
}

afterEach(() => {
  cleanup();
  window.matchMedia = originalMatchMedia;
  configureAiTransport({
    fetchFavicon: async () => "",
    sendBrowserInput: async () => null,
  });
  vi.useRealTimers();
});

function withLocale(ui: ReactElement, locale: "en" | "zh-CN" = "en") {
  return (
    <LocaleProvider locale={locale} syncDocumentLang={false}>
      {ui}
    </LocaleProvider>
  );
}

function renderEn(ui: ReactElement) {
  return render(withLocale(ui, "en"));
}

const FRAME_SVG = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1280' height='800'></svg>";

function makeView(patch: Partial<MirrorView> = {}): MirrorView {
  return {
    url: "https://club.example.org/paper",
    title: "Paper plane club",
    img: FRAME_SVG,
    w: 1280,
    h: 800,
    tabs: [
      { index: 0, url: "https://club.example.org/paper", title: "Paper page", active: true },
      { index: 1, url: "https://club.example.org/rules", title: "Rules page", active: false },
    ],
    ...patch,
  };
}

function installTransportSpy() {
  const sendBrowserInput = vi.fn<(payload: BrowserInputPayload) => Promise<BrowserInputFrame | null>>(async () => null);
  configureAiTransport({ fetchFavicon: async () => "", sendBrowserInput });
  return sendBrowserInput;
}

function mockMatchMedia(matcher: (query: string) => boolean) {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: matcher(query),
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
}

function pointerEvent(type: string, clientX: number, clientY: number) {
  const event = new MouseEvent(type, { bubbles: true, cancelable: true, button: 0, clientX, clientY });
  Object.defineProperty(event, "pointerId", { value: 1 });
  return event;
}

describe("browser monitor console (ZJKVM MonitorFrame grammar)", () => {
  it("postBrowserInput maps drag x1/y1 onto wire x/y for the host input route", async () => {
    const spy = installTransportSpy();
    await postBrowserInput({ type: "drag", x1: 120, y1: 80, x2: 300, y2: 200 });
    expect(spy).toHaveBeenLastCalledWith({
      type: "drag",
      x1: 120,
      y1: 80,
      y2: 200,
      x: 120,
      y: 80,
      x2: 300,
    });

    await postBrowserInput({ type: "click", x: 40, y: 50 });
    expect(spy).toHaveBeenLastCalledWith({ type: "click", x: 40, y: 50 });
  });

  it("MonitorFrame renders the tabs track, flexes controls, deducts tabs height and hides tabs in immersive", () => {
    const wSpy = vi.spyOn(Element.prototype, "clientWidth", "get").mockReturnValue(1248);
    const hSpy = vi.spyOn(Element.prototype, "clientHeight", "get").mockReturnValue(800);
    const ohSpy = vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockImplementation(function (
      this: HTMLElement,
    ) {
      if (this.classList.contains("min-h-9")) return 36;
      if (this.classList.contains("bg-surface-2/40")) return 40;
      if (this.classList.contains("min-h-12")) return 48;
      return 0;
    });
    try {
      const { container, rerender } = render(
        <MonitorFrame
          aspectRatio={16 / 9}
          status={<span>status</span>}
          tabs={<span>tabs-track</span>}
          controls={<div className="w-full">controls</div>}
        >
          <span>well</span>
        </MonitorFrame>,
      );
      const well = container.querySelector(".bg-black") as HTMLElement;
      // chromeY = 36 status + 40 tabs + 48 controls = 124 -> maxWellH = 800 - 124 = 676
      expect(Number.parseInt(well.style.height, 10)).toBe(676);
      expect(screen.getByText("controls").parentElement?.className).toContain("flex-1");

      rerender(
        <MonitorFrame immersive status={<span>status</span>} tabs={<span>tabs-track</span>}>
          <span>well</span>
        </MonitorFrame>,
      );
      expect(screen.queryByText("tabs-track")).toBeNull();
      expect(screen.queryByText("status")).toBeNull();
    } finally {
      wSpy.mockRestore();
      hSpy.mockRestore();
      ohSpy.mockRestore();
    }
  });

  it("MobileSheet container prop portals sheet and fixed scrim into the host modal node", () => {
    const host = document.createElement("div");
    document.body.appendChild(host);
    try {
      render(
        withLocale(
          <MobileSheet container={host} label="Pages" onClose={() => {}} open title="Pages">
            <button type="button">inside</button>
          </MobileSheet>,
        ),
      );
      const sheet = screen.getByRole("dialog", { name: "Pages" });
      expect(host.contains(sheet)).toBe(true);
      const scrim = host.querySelector('[aria-hidden="true"]') as HTMLElement;
      expect(scrim).not.toBeNull();
      expect(scrim.className).toContain("fixed");
      expect(scrim.className).not.toContain("absolute");
    } finally {
      cleanup();
      host.remove();
    }
  });

  it("BrowserMirrorSection renders a MonitorFrame rail card with status strip, black well and seam toolbar", () => {
    const { container } = renderEn(<BrowserMirrorSection autoOpenOnWait={false} view={makeView()} />);
    const section = container.querySelector("section") as HTMLElement;
    expect(section.querySelector('[role="img"]')?.getAttribute("aria-label")).toBe("Live");
    expect(section.textContent).toContain("1280×800");
    expect(section.querySelector(".bg-black")).not.toBeNull();
    const back = screen.getByRole("button", { name: "Go back" });
    expect(back.className).toContain("rounded-field");
    expect(container.querySelector("[data-mirror-cursor]")).toBeNull();
  });

  it("Rail card moves multi-session switching into one status-bar menu and renders only one page-tab row", () => {
    installTransportSpy();
    const lead = makeView();
    const sub = makeView({
      url: "https://sub.example.org/home",
      title: "Sub landing",
      tabs: [{ index: 0, url: "https://sub.example.org/home", title: "Sub landing", active: true }],
    });
    const { container } = renderEn(
      <BrowserMirrorSection autoOpenOnWait={false} sessions={{ lead, sub1: sub }} view={lead} />,
    );
    const section = container.querySelector("section") as HTMLElement;
    // Compact MonitorFrame density: min-h-8 status bar, min-h-10 control bar
    expect(section.querySelector(".min-h-8")).not.toBeNull();
    expect(section.querySelector(".min-h-10")).not.toBeNull();
    // NO SessionTabs row in the track; exactly the 2 page tabs use role="tab"
    expect(section.querySelectorAll("[data-session-id]")).toHaveLength(0);
    const pageToggles = [...section.querySelectorAll('button[role="tab"]')] as HTMLButtonElement[];
    expect(pageToggles.map((b) => b.textContent)).toEqual(["Paper page", "Rules page"]);
    expect(pageToggles[0]?.querySelector(".lucide-globe")).not.toBeNull();

    const trigger = section.querySelector("[data-session-menu-trigger]") as HTMLButtonElement;
    expect(trigger.textContent).toContain("Main session");
    expect(trigger.getAttribute("aria-expanded")).toBe("false");

    fireEvent.click(trigger);
    const subRow = document.querySelector('[data-session-id="sub1"]') as HTMLButtonElement;
    expect(subRow).not.toBeNull();
    expect(subRow.textContent).toContain("Subagent S1");
    expect(subRow.textContent).toContain("Sub landing");

    fireEvent.click(subRow);
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(trigger.textContent).toContain("Subagent S1");
    // Sub session holds a single page -> zero tab-strip rows, and no duplicate tab label
    expect(section.querySelectorAll('button[role="tab"]')).toHaveLength(0);
  });

  it("BrowserLightbox session menu portals inside dialog, layers Escape, and switches session via onTab", () => {
    installTransportSpy();
    const onClose = vi.fn();
    const onTab = vi.fn();
    const lead = makeView();
    const sub = makeView({
      url: "https://sub.example.org/",
      title: "Sub page",
      tabs: [{ index: 0, url: "https://sub.example.org/", title: "Sub page", active: true }],
    });
    renderEn(
      <BrowserLightbox onClose={onClose} onTab={onTab} open sessions={{ lead, sub1: sub }} tab="lead" view={lead} />,
    );
    const dialog = screen.getByRole("dialog", { name: "Browser" });
    // Only the active session's 2 page tabs exist in the tab track
    expect(dialog.querySelectorAll('button[role="tab"]')).toHaveLength(2);

    const trigger = dialog.querySelector("[data-session-menu-trigger]") as HTMLButtonElement;
    fireEvent.click(trigger);
    const leadRow = dialog.querySelector('[data-session-id="lead"]') as HTMLElement;
    expect(leadRow).not.toBeNull(); // portaled INSIDE dialogNode, not document.body

    fireEvent.keyDown(document, { key: "Escape" });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(onClose).not.toHaveBeenCalled();

    fireEvent.click(trigger);
    fireEvent.click(dialog.querySelector('[data-session-id="sub1"]') as HTMLElement);
    expect(onTab).toHaveBeenCalledWith("sub1");
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
  });

  it("BrowserLightbox window mode mounts MonitorFrame, keeps Popover inside dialog and layers Escape/Escape scrim clicks", () => {
    installTransportSpy();
    const onClose = vi.fn();
    renderEn(
      <BrowserLightbox
        onClose={onClose}
        onTab={() => {}}
        open
        sessions={{ lead: makeView(), sub1: makeView({ title: "Sub page" }) }}
        tab="lead"
        view={makeView()}
      />,
    );
    const dialog = screen.getByRole("dialog", { name: "Browser" });
    expect(dialog.querySelector("[data-frame-aspect]")).not.toBeNull();
    expect(dialog.querySelector(".bg-black")).not.toBeNull();
    expect(dialog.querySelector('[role="textbox"][aria-label="Address"]')).not.toBeNull();

    // Open the keyboard Popover from the control bar
    const keyboardTrigger = [...dialog.querySelectorAll("button[aria-expanded]")].find((b) =>
      b.querySelector(".lucide-keyboard"),
    ) as HTMLButtonElement;
    fireEvent.click(keyboardTrigger);
    const input = screen.getByPlaceholderText("Type here -- Enter sends to the page");
    expect(input).toBeTruthy();
    const popover = input.closest(".fixed") as HTMLElement;
    expect(dialog.contains(popover)).toBe(true);

    // Escape closes ONLY the panel, never both layers
    fireEvent.keyDown(document, { key: "Escape" });
    expect(onClose).not.toHaveBeenCalled();
    // Second Escape (after panel state cleared) closes the takeover
    fireEvent.keyDown(document, { key: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("BrowserLightbox desktop merges status/session/actions into one tab strip (2 chrome rows before picture)", () => {
    installTransportSpy();
    const view = makeView({
      tabs: [
        { active: true, index: 0, title: "Paper page", url: "https://club.example.org/paper" },
        { active: false, index: 1, title: "Rules page", url: "https://club.example.org/rules" },
      ],
    });
    renderEn(
      <BrowserLightbox
        onClose={() => {}}
        onTab={() => {}}
        open
        sessions={{ lead: view, sub1: makeView() }}
        tab="lead"
        view={view}
      />,
    );
    const dialog = screen.getByRole("dialog", { name: "Browser" });
    const card = dialog.querySelector("[data-frame-aspect]") as HTMLElement;
    const kids = Array.from(card.children) as HTMLElement[];
    const wellIdx = kids.findIndex((el) => el.classList.contains("bg-black"));
    expect(wellIdx).toBe(2);
    const strip = kids[0] as HTMLElement;
    expect(strip.querySelectorAll('button[role="tab"]').length).toBe(2);
    expect(strip.querySelector("[data-session-menu-trigger]")).not.toBeNull();
    expect(strip.querySelector("[data-dialog-close]")).not.toBeNull();
    expect(kids[1]?.querySelector('[role="textbox"][aria-label="Address"]')).not.toBeNull();
  });

  it("BrowserLightbox outside click on scrim dismisses an open panel before touching the takeover", () => {
    installTransportSpy();
    const onClose = vi.fn();
    renderEn(<BrowserLightbox onClose={onClose} onTab={() => {}} open tab="lead" view={makeView()} />);
    const dialog = screen.getByRole("dialog", { name: "Browser" });
    fireEvent.click(
      [...dialog.querySelectorAll("button[aria-expanded]")].find((b) =>
        b.querySelector(".lucide-keyboard"),
      ) as HTMLButtonElement,
    );
    expect(screen.getByPlaceholderText("Type here -- Enter sends to the page")).toBeTruthy();

    const scrim = dialog.parentElement as HTMLElement;
    fireEvent.mouseDown(scrim, { target: scrim });
    expect(onClose).not.toHaveBeenCalled();
    fireEvent.mouseDown(scrim);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("BrowserLightbox maps pointer click/drag in picture space and sends wire drag start x/y", () => {
    const spy = installTransportSpy();
    renderEn(<BrowserLightbox onClose={() => {}} onTab={() => {}} open tab="lead" view={makeView()} />);
    const img = document.querySelector("[data-mirror-frame-box] img") as HTMLImageElement;
    img.getBoundingClientRect = () =>
      ({ left: 100, top: 50, width: 640, height: 400, right: 740, bottom: 450, x: 100, y: 50 }) as DOMRect;

    fireEvent.click(img, { clientX: 420, clientY: 250 });
    expect(spy).toHaveBeenLastCalledWith(expect.objectContaining({ type: "click", x: 640, y: 400, session: "lead" }));

    fireEvent(img, pointerEvent("pointerdown", 200, 150));
    fireEvent(img, pointerEvent("pointermove", 500, 300));
    fireEvent(img, pointerEvent("pointerup", 500, 300));
    expect(spy).toHaveBeenLastCalledWith(
      expect.objectContaining({
        type: "drag",
        x1: 200,
        y1: 200,
        x2: 800,
        y2: 500,
        x: 200,
        y: 200,
        session: "lead",
      }),
    );
    // The trailing click of a drag is swallowed, not forwarded as a tap
    const count = spy.mock.calls.length;
    fireEvent.click(img, { clientX: 500, clientY: 300 });
    expect(spy.mock.calls.length).toBe(count);
  });

  it("BrowserKeyboardPanel sends typed text and special keys through the session-bound sender", () => {
    const send = vi.fn(async () => true);
    renderEn(<BrowserKeyboardPanel send={send} />);
    const input = screen.getByPlaceholderText("Type here -- Enter sends to the page");
    type EditorDom = HTMLElement & { editor?: { commands: { insertContent: (s: string) => boolean } } };
    act(() => {
      (input as EditorDom).editor?.commands.insertContent("fold 5");
    });
    fireEvent.submit(input.closest("form") as HTMLFormElement);
    expect(send).toHaveBeenCalledWith({ type: "type", text: "fold 5" });

    fireEvent.click(screen.getByRole("button", { name: "Enter" }));
    expect(send).toHaveBeenCalledWith({ type: "key", key: "Enter" });
    fireEvent.click(screen.getByRole("button", { name: "Space" }));
    expect(send).toHaveBeenCalledWith({ type: "key", key: "Space" });
  });

  it("Picture fullscreen falls back to visual immersive when native fullscreen is rejected and auto-hides chrome on idle", () => {
    vi.useFakeTimers();
    installTransportSpy();
    const onClose = vi.fn();
    const reqFs = vi.fn().mockRejectedValue(new Error("unsupported"));
    Object.defineProperty(document.documentElement, "requestFullscreen", { value: reqFs, configurable: true });
    try {
      renderEn(<BrowserLightbox onClose={onClose} onTab={() => {}} open tab="lead" view={makeView()} />);
      fireEvent.click(screen.getByRole("button", { name: "Picture fullscreen" }));
      expect(reqFs).toHaveBeenCalledTimes(1);
      const dialog = screen.getByRole("dialog", { name: "Browser" });
      expect(dialog.querySelector('[data-fullscreen="true"]')).not.toBeNull();
      expect(dialog.querySelector('[role="textbox"][aria-label="Address"]')).toBeNull();
      const toolbar = dialog.querySelector('[role="toolbar"]') as HTMLElement;
      expect(toolbar).not.toBeNull();

      // Open keyboard panel from the pill: chrome never auto-hides while a panel is open
      const pillKeyboard = toolbar.querySelector('button[aria-label="Keyboard"]') as HTMLButtonElement;
      fireEvent.click(pillKeyboard);
      act(() => {
        vi.advanceTimersByTime(3000);
      });
      expect(toolbar.className).not.toContain("opacity-0");

      // Close panel via its header close button, wake then idle 2.5s -> hides
      const closeBtns = screen.getAllByRole("button", { name: "Close" });
      fireEvent.click(closeBtns[closeBtns.length - 1] as HTMLElement);
      fireEvent(window, pointerEvent("pointerdown", 10, 10));
      act(() => {
        vi.advanceTimersByTime(2600);
      });
      expect(toolbar.className).toContain("opacity-0");
      expect(toolbar.hasAttribute("inert")).toBe(true);

      // Escape in visual-only immersive exits immersive first, not the takeover
      fireEvent.keyDown(document, { key: "Escape" });
      expect(dialog.querySelector('[data-fullscreen="true"]')).toBeNull();
      expect(onClose).not.toHaveBeenCalled();
    } finally {
      Reflect.deleteProperty(document.documentElement, "requestFullscreen");
    }
  });

  it("Phone portrait window uses black cinema well + ActionDock and MobileSheet page rows without hover-only close", () => {
    const spy = installTransportSpy();
    mockMatchMedia((query) => query === "(pointer: coarse)" || query === "(max-width: 767px)");
    const onClose = vi.fn();
    renderEn(<BrowserLightbox onClose={onClose} onTab={() => {}} open tab="lead" view={makeView()} />);

    const outerDialog = screen.getByRole("dialog", { name: "Browser" });
    expect(outerDialog.querySelector('[role="textbox"][aria-label="Address"]')).toBeNull();
    expect(outerDialog.querySelector(".bg-black")).not.toBeNull();
    const dock = outerDialog.querySelector('[role="group"][aria-label="Browser"]') as HTMLElement;
    expect(dock).not.toBeNull();

    // Direct dock action: back goes straight through, no sheet opens
    fireEvent.click(screen.getByRole("button", { name: "Back" }));
    expect(spy).toHaveBeenLastCalledWith(expect.objectContaining({ type: "back", session: "lead" }));
    expect(document.querySelectorAll('[role="dialog"]').length).toBe(1);

    // Tabs dock item opens a MobileSheet nested INSIDE the outer dialog DOM
    fireEvent.click(screen.getByRole("button", { name: "Tabs" }));
    const sheet = screen.getByRole("dialog", { name: "Tabs" });
    expect(sheet).not.toBe(outerDialog);
    expect(outerDialog.contains(sheet)).toBe(true);
    const closeTabBtns = screen.getAllByRole("button", { name: "Close tab" });
    expect(closeTabBtns).toHaveLength(2); // inactive tab close is always visible on touch

    // Switch page from sheet closes the sheet
    fireEvent.click(screen.getByRole("button", { name: /Rules page/ }));
    expect(spy).toHaveBeenLastCalledWith(expect.objectContaining({ type: "switch_tab", index: 1, session: "lead" }));

    // Escape while the sheet is open leaves the takeover open
    fireEvent.click(screen.getByRole("button", { name: "Tabs" }));
    expect(screen.getByRole("dialog", { name: "Tabs" })).toBeTruthy();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(onClose).not.toHaveBeenCalled();
  });

  it("Compact landscape phone auto-immerses into MonitorFrame fullscreen with the floating TOOLBAR pill", () => {
    installTransportSpy();
    mockMatchMedia(
      (query) =>
        query === "(pointer: coarse)" ||
        query === "(max-height: 767px)" ||
        query === "(pointer: coarse) and (max-height: 500px) and (orientation: landscape)",
    );
    renderEn(<BrowserLightbox onClose={() => {}} onTab={() => {}} open tab="lead" view={makeView()} />);
    const dialog = screen.getByRole("dialog", { name: "Browser" });
    expect(dialog.querySelector('[data-fullscreen="true"]')).not.toBeNull();
    const toolbar = dialog.querySelector('[role="toolbar"]') as HTMLElement;
    expect(toolbar).not.toBeNull();

    fireEvent.click(toolbar.querySelector('button[aria-label="Tabs"]') as HTMLButtonElement);
    const sheet = screen.getByRole("dialog", { name: "Tabs" });
    expect(dialog.contains(sheet)).toBe(true);
  });
});
