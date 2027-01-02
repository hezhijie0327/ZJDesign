import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { type ReactNode, useEffect, useState } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { Drawer } from "../src/elements/Drawer/Drawer.tsx";
import { LocaleProvider } from "../src/i18n/index.ts";
import {
  AppShell,
  PageNavDock,
  PageNavProvider,
  Reader,
  TableOfContents,
  type TocItem,
  usePageNav,
} from "../src/layout/index.ts";

vi.mock("../src/hooks/animateScroll.ts", async (importOriginal) => {
  const mod = await importOriginal<typeof import("../src/hooks/animateScroll.ts")>();
  return { ...mod, animateScroll: vi.fn() };
});

import { animateScroll } from "../src/hooks/animateScroll.ts";

const TOC: TocItem[] = [
  { id: "alpha", text: "Alpha", depth: 2 },
  { id: "beta", text: "Beta", depth: 3 },
];

const originalMatchMedia = window.matchMedia;

function stubDesktop(desktop: boolean) {
  vi.stubGlobal(
    "matchMedia",
    vi.fn().mockImplementation((query: string) => ({
      matches: desktop && query === "(min-width: 1024px)",
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  );
}

function withLocale(node: ReactNode) {
  return <LocaleProvider locale="en">{node}</LocaleProvider>;
}

function mockBoxMetrics(el: HTMLElement, clientH: number, scrollH: number, initialTop = 0) {
  let top = initialTop;
  Object.defineProperty(el, "clientHeight", { configurable: true, get: () => clientH });
  Object.defineProperty(el, "scrollHeight", { configurable: true, get: () => scrollH });
  Object.defineProperty(el, "scrollTop", {
    configurable: true,
    get: () => top,
    set: (v: number) => {
      top = Number(v);
    },
  });
}

function IdleFixture() {
  const [box, setBox] = useState<HTMLDivElement | null>(null);
  return (
    <>
      <div
        ref={(node) => {
          if (node) mockBoxMetrics(node, 400, 1200);
          setBox(node);
        }}
      >
        <h2 id="alpha">Alpha</h2>
      </div>
      {box ? <PageNavDock idleMs={80} scroller={box} toc={TOC} /> : null}
    </>
  );
}

function roleButton(name: string): HTMLButtonElement {
  return screen.getByRole("button", { name }) as HTMLButtonElement;
}

function ScrollerFixture() {
  const [box, setBox] = useState<HTMLDivElement | null>(null);
  return (
    <>
      <div
        ref={(node) => {
          if (node) mockBoxMetrics(node, 400, 1200);
          setBox(node);
        }}
        style={{ height: 400 }}
      >
        <h2 id="alpha">Alpha</h2>
        <h3 id="beta">Beta</h3>
      </div>
      {box ? <PageNavDock autoHide={false} scroller={box} toc={TOC} /> : null}
    </>
  );
}

const stableJumpSpy = vi.fn();

function StableRailOwner({ onJump }: { onJump: (id: string, event: unknown) => void }) {
  const nav = usePageNav();
  const setTocItems = nav?.setTocItems;
  const setTocOnSelect = nav?.setTocOnSelect;
  useEffect(() => {
    if (!setTocItems || !setTocOnSelect) return;
    setTocItems([{ id: "doc-a", text: "Doc Alpha", depth: 2, href: "#/x?section=doc-a" }]);
    setTocOnSelect(onJump);
    return () => {
      setTocItems(null);
      setTocOnSelect(undefined);
    };
  }, [setTocItems, setTocOnSelect, onJump]);
  return null;
}

beforeEach(() => {
  sessionStorage.clear();
  window.location.hash = "";
  stableJumpSpy.mockClear();
  vi.mocked(animateScroll).mockClear();
});

afterEach(() => {
  cleanup();
  vi.stubGlobal("matchMedia", originalMatchMedia);
  window.location.hash = "";
});

describe("PageNavDock unified page navigation capsule", () => {
  it("renders one glass capsule with TOC + persistent up/down, dims boundaries and jumps its scroller", async () => {
    stubDesktop(false);
    render(withLocale(<ScrollerFixture />));

    const topBtn = (await screen.findByRole("button", { name: "Back to top" })) as HTMLButtonElement;
    const bottomBtn = roleButton("Jump to bottom");
    const tocBtn = roleButton("On this page");
    const dock = document.querySelector("[data-zj-page-nav]") as HTMLElement;
    const targetBox = screen.getByText("Alpha").parentElement as HTMLElement;

    expect(dock.className).toContain("glass-optics");
    expect(dock.className).toContain("rounded-full");
    expect(dock.className).toContain("gap-0.5");
    expect(dock.querySelector('[role="separator"]')?.className).toContain("my-0");
    expect(topBtn.disabled).toBe(true);
    expect(bottomBtn.disabled).toBe(false);
    expect(tocBtn.disabled).toBe(false);

    fireEvent.click(bottomBtn);
    expect(animateScroll).toHaveBeenCalledWith(targetBox, { top: 1200 });

    await act(async () => {
      targetBox.scrollTop = 1200;
      fireEvent.scroll(targetBox);
      await new Promise((r) => requestAnimationFrame(() => r(null)));
    });
    await waitFor(() => expect(bottomBtn.disabled).toBe(true));
    expect(topBtn.disabled).toBe(false);

    fireEvent.click(topBtn);
    expect(animateScroll).toHaveBeenCalledWith(targetBox, { top: 0 });
  });

  it("desktop: dock TOC trigger hides while rail shown; rail hide collapses rail and dock button restores it", async () => {
    stubDesktop(true);
    const { container } = render(
      withLocale(
        <AppShell header={<div data-testid="hd" />} pageNav={{ autoHide: false }}>
          <Reader toc={TOC} tocLabel="Contents">
            <div className="prose">
              <h2 id="alpha">Alpha</h2>
              <h2 id="beta">Beta</h2>
            </div>
          </Reader>
        </AppShell>,
      ),
    );

    await waitFor(() => expect(container.querySelector('nav[aria-label="Contents"]')).not.toBeNull());
    await waitFor(() => expect(document.querySelectorAll("[data-zj-page-nav]")).toHaveLength(1));
    // Rail TOC already visible on desktop -> dock shows ONLY up/down (2 buttons).
    await waitFor(() => expect(document.querySelectorAll("[data-zj-page-nav] button")).toHaveLength(2));
    const bodyCol = container.querySelector(".zj-page-frame-body") as HTMLElement;
    expect(bodyCol.className).toContain("ml-auto");

    const railNav = container.querySelector('nav[aria-label="Contents"]') as HTMLElement;
    const railHideBtn = railNav.querySelector("button") as HTMLButtonElement;
    expect(railHideBtn.getAttribute("aria-label")).toBe("Hide sidebar outline");

    fireEvent.click(railHideBtn);
    await waitFor(() => expect(container.querySelector('nav[aria-label="Contents"]')).toBeNull());
    expect(bodyCol.className).toContain("mx-auto");
    await waitFor(() => expect(document.querySelectorAll("[data-zj-page-nav] button")).toHaveLength(3));

    const dock = document.querySelector("[data-zj-page-nav]") as HTMLElement;
    const restoreBtn = dock.querySelector("button") as HTMLButtonElement;
    expect(restoreBtn.getAttribute("aria-label")).toBe("Pin outline to sidebar");
    fireEvent.click(restoreBtn);

    await waitFor(() => expect(container.querySelector('nav[aria-label="Contents"]')).not.toBeNull());
    await waitFor(() => expect(document.querySelectorAll("[data-zj-page-nav] button")).toHaveLength(2));
    expect(document.querySelector("[data-zj-page-nav-popover]")).toBeNull();
  });

  it("below lg: dock TOC button opens the popover directly without changing railOpen", async () => {
    stubDesktop(false);
    const { container } = render(
      withLocale(
        <AppShell header={<div />} pageNav={{ autoHide: false }}>
          <Reader toc={TOC} tocLabel="Contents">
            <h2 id="alpha">Alpha</h2>
            <h2 id="beta">Beta</h2>
          </Reader>
        </AppShell>,
      ),
    );
    await waitFor(() => expect(document.querySelector("[data-zj-page-nav]")).not.toBeNull());
    const dock = document.querySelector("[data-zj-page-nav]") as HTMLElement;
    fireEvent.click(dock.querySelector("button") as HTMLButtonElement);

    await waitFor(() => expect(document.querySelector("[data-zj-page-nav-popover]")).not.toBeNull());
    expect(container.querySelector('nav[aria-label="Contents"]')).not.toBeNull();
    expect(dock.querySelector("button")?.getAttribute("aria-expanded")).toBe("true");
    expect(screen.queryByRole("button", { name: "Pin outline to sidebar" })).toBeNull();

    const popoverBeta = document.querySelector('[data-zj-page-nav-popover] a[href="#beta"]') as HTMLElement;
    expect(popoverBeta).not.toBeNull();
    fireEvent.click(popoverBeta);
    await waitFor(() => expect(document.querySelector("[data-zj-page-nav-popover]")).toBeNull());
    expect(container.querySelector('nav[aria-label="Contents"]')).not.toBeNull();
  });

  it("inside a Drawer: portals into the overlay panel as absolute and drives its scroller", async () => {
    stubDesktop(true);
    render(
      withLocale(
        <Drawer onClose={() => {}} open title="Knowledge">
          <div className="prose">
            <h2 id="alpha">Alpha</h2>
          </div>
          <PageNavDock autoHide={false} toc={TOC} />
        </Drawer>,
      ),
    );

    const panel = document.querySelector("[data-zjs-overlay-panel]") as HTMLElement;
    await waitFor(() => {
      const dock = panel.querySelector("[data-zj-page-nav]");
      expect(dock).not.toBeNull();
    });
    const dock = panel.querySelector("[data-zj-page-nav]") as HTMLElement;
    expect(dock.parentElement).toBe(panel);
    expect(dock.className).toContain("absolute");
    expect(dock.className).not.toContain("fixed");

    const scroller = panel.querySelector("[data-zjs-scroller]") as HTMLElement;
    mockBoxMetrics(scroller, 400, 1500);
    scroller.style.overflowY = "auto";
    fireEvent(window, new Event("resize"));
    fireEvent.scroll(scroller);
    await act(async () => {
      await new Promise((r) => requestAnimationFrame(() => r(null)));
    });
    await waitFor(() => expect(roleButton("Jump to bottom").disabled).toBe(false));
    fireEvent.click(roleButton("Jump to bottom"));
    expect(animateScroll).toHaveBeenCalledWith(scroller, { top: 1500 });
  });

  it("auto-collects prose h2/h3 only, skipping pane titles, dialogs and stamping ids", async () => {
    stubDesktop(false);
    const { container } = render(
      withLocale(
        <PageNavProvider>
          <main id="main-content">
            <div className="prose">
              <h2 id="s1">Section One</h2>
              <h3>Sub Heading</h3>
            </div>
            <h2 data-zjs-pane-title>Pane Title</h2>
            <div role="dialog">
              <h2>Dialog Heading</h2>
            </div>
            <h2>Card Title Outside Prose</h2>
          </main>
          <PageNavDock autoHide={false} />
        </PageNavProvider>,
      ),
    );
    await waitFor(() => expect(document.querySelector("[data-zj-page-nav]")).not.toBeNull());
    const sub = Array.from(container.querySelectorAll("h3")).find((h) => h.textContent === "Sub Heading");
    expect(sub?.id).toBe("sub-heading");

    const dock = document.querySelector("[data-zj-page-nav]") as HTMLElement;
    fireEvent.click(dock.querySelector("button") as HTMLButtonElement);
    await waitFor(() => expect(document.querySelector("[data-zj-page-nav-popover]")).not.toBeNull());
    expect(screen.getByRole("link", { name: "Section One" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Sub Heading" })).toBeTruthy();
    expect(screen.queryByRole("link", { name: "Pane Title" })).toBeNull();
    expect(screen.queryByRole("link", { name: "Dialog Heading" })).toBeNull();
    expect(screen.queryByRole("link", { name: "Card Title Outside Prose" })).toBeNull();
  });

  it("auto-collects drawer body headings inside its scroller without drawer header or popover title", async () => {
    stubDesktop(false);
    render(
      withLocale(
        <Drawer onClose={() => {}} open title="Knowledge">
          <div className="zjs-prose">
            <h2>Archived Section</h2>
          </div>
          <PageNavDock autoHide={false} />
        </Drawer>,
      ),
    );
    const panel = document.querySelector("[data-zjs-overlay-panel]") as HTMLElement;
    await waitFor(() => expect(panel.querySelector("[data-zj-page-nav]")).not.toBeNull());
    const dock = panel.querySelector("[data-zj-page-nav]") as HTMLElement;
    const tocTrigger = dock.querySelector("button") as HTMLButtonElement;
    expect(tocTrigger).not.toBeNull();
    fireEvent.click(tocTrigger);

    await waitFor(() => expect(screen.getByRole("link", { name: "Archived Section" })).toBeTruthy());
    expect(screen.queryByRole("link", { name: "Knowledge" })).toBeNull();
    expect(screen.queryByRole("link", { name: "On this page" })).toBeNull();
  });

  it("auto-hides after idleMs so screenshots stay clean and wakes immediately on scroll", async () => {
    stubDesktop(false);
    const { container } = render(withLocale(<IdleFixture />));
    const boxEl = container.querySelector("div") as HTMLElement;

    await waitFor(() => expect(document.querySelector("[data-zj-page-nav]")).not.toBeNull());
    const dock = document.querySelector("[data-zj-page-nav]") as HTMLElement;
    expect(dock.className).not.toContain("opacity-0");

    await waitFor(() => expect(dock.className).toContain("opacity-0"), { timeout: 1000 });
    expect(dock.className).toContain("pointer-events-none");
    expect(dock.hasAttribute("inert")).toBe(true);

    fireEvent.scroll(boxEl);
    await waitFor(() => expect(dock.className).not.toContain("opacity-0"));
    expect(dock.hasAttribute("inert")).toBe(false);
  });

  it("stays hidden on short non-scrolling pages without outline, and honors pageNav={false} / fullBleed", async () => {
    stubDesktop(false);
    const { container, rerender } = render(withLocale(<AppShell header={<div />}>plain short text</AppShell>));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 40));
    });
    expect(document.querySelector("[data-zj-page-nav]")).toBeNull();
    expect(container.querySelector("main")?.textContent).toBe("plain short text");

    rerender(
      withLocale(
        <AppShell fullBleed header={<div />}>
          fullBleed
        </AppShell>,
      ),
    );
    expect(document.querySelector("[data-zj-page-nav]")).toBeNull();
    rerender(
      withLocale(
        <AppShell header={<div />} pageNav={false}>
          <h2>Heading with outline</h2>
        </AppShell>,
      ),
    );
    await act(async () => {
      await new Promise((r) => setTimeout(r, 40));
    });
    expect(document.querySelector("[data-zj-page-nav]")).toBeNull();
  });
});

describe("PageNavDock unified actions slot and FAB_STACK.abovePageNav contract", () => {
  it("renders actions + divider inside ONE strong-glass capsule with actionsClassName on both and clicks cleanly", () => {
    stubDesktop(false);
    const onAction = vi.fn();
    render(
      withLocale(
        <PageNavDock
          actions={
            <button type="button" onClick={onAction}>
              Tree action
            </button>
          }
          actionsClassName="lg:hidden"
          autoHide={false}
          toc={[{ id: "a", text: "Alpha", depth: 2 }]}
        />,
      ),
    );
    const dock = document.querySelector("[data-zj-page-nav]") as HTMLElement;
    expect(dock.className).toContain("glass-optics");
    expect(dock.className).toContain("bg-glass-strong");
    expect(document.querySelectorAll("[data-zj-page-nav]")).toHaveLength(1);
    const actionBtn = screen.getByRole("button", { name: "Tree action" });
    expect(actionBtn.closest("[data-zj-page-nav]")).toBe(dock);
    const wrapper = actionBtn.parentElement as HTMLElement;
    expect(wrapper.className).toContain("lg:hidden");
    const sep = wrapper.nextElementSibling as HTMLElement;
    expect(sep.getAttribute("role")).toBe("separator");
    expect(sep.className).toContain("lg:hidden");
    fireEvent.click(actionBtn);
    expect(onAction).toHaveBeenCalledTimes(1);
  });

  it("TableOfContents collapse is fixed bottom-40 standalone, but inline (zero fixed FAB) when AppShell PageNavDock exists", async () => {
    stubDesktop(false);
    const { unmount } = render(
      withLocale(<TableOfContents items={[{ id: "s1", text: "One", depth: 2 }]} variant="collapse" />),
    );
    const wrap = document.querySelector("nav div.fixed.end-6") as HTMLElement;
    expect(wrap).not.toBeNull();
    expect(wrap.className).toContain("bottom-40");
    expect(wrap.className).not.toContain("bottom-20");
    unmount();

    const { container } = render(
      withLocale(
        <AppShell header={<div />} pageNav={{ autoHide: false, toc: [{ id: "s1", text: "Inline item", depth: 2 }] }}>
          <TableOfContents items={[{ id: "s1", text: "Inline item", depth: 2 }]} variant="collapse" />
          <div className="h-[200vh]" />
        </AppShell>,
      ),
    );
    await waitFor(() => expect(document.querySelector("[data-zj-page-nav]")).not.toBeNull());
    expect(document.querySelectorAll("[data-zj-page-nav]")).toHaveLength(1);
    const collapseNav = container.querySelector("nav") as HTMLElement;
    expect(collapseNav.querySelector("div.fixed")).toBeNull();
    fireEvent.click(collapseNav.querySelector("button") as HTMLButtonElement);
    expect(await screen.findByRole("link", { name: "Inline item" })).toBeTruthy();
  });

  it("rail owner registering tocItems + tocOnSelect drives ONE capsule TOC popover and handler", async () => {
    stubDesktop(false);
    render(
      withLocale(
        <AppShell header={<div />} pageNav={{ autoHide: false }}>
          <StableRailOwner onJump={stableJumpSpy} />
          <h2 id="doc-a">Doc Alpha</h2>
        </AppShell>,
      ),
    );
    await waitFor(() => expect(roleButton("On this page")).toBeTruthy());
    expect(document.querySelectorAll("[data-zj-page-nav]")).toHaveLength(1);
    fireEvent.click(roleButton("On this page"));
    const link = await screen.findByRole("link", { name: "Doc Alpha" });
    expect(link.getAttribute("href")).toBe("#/x?section=doc-a");
    fireEvent.click(link);
    expect(stableJumpSpy).toHaveBeenCalledWith("doc-a", expect.anything());
  });
});
