import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { useEffect, useRef } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { App } from "../playground/src/App.tsx";
import { LAYOUT_IDS } from "../playground/src/deck/presets.ts";
import { deckOwnsArrowKey, runRouteArrowUnlessDeck } from "../playground/src/lib/deckArrowScope.ts";
import { I18nProvider } from "../playground/src/lib/i18n.tsx";
import { DeckViewer } from "../src/deck/DeckViewer.tsx";
import { useDeckPlayer } from "../src/deck/useDeckPlayer.ts";

const THREE_SLIDES = [
  '<section data-slide="1"><div class="deck-body"><h2>Slide One</h2></div></section>',
  '<section data-slide="2"><div class="deck-body"><h2>Slide Two</h2></div></section>',
  '<section data-slide="3"><div class="deck-body"><h2>Slide Three</h2></div></section>',
].join("\n");

function visibleDeckSlides(container: HTMLElement): string[] {
  return Array.from(container.querySelectorAll(".deck-root section[data-slide]"))
    .filter((s) => s.getAttribute("data-slide-hidden") === null)
    .map((s) => s.getAttribute("data-slide") ?? "");
}

function renderAppAt(hash: string) {
  window.history.replaceState(null, "", hash);
  return render(
    <I18nProvider>
      <App />
    </I18nProvider>,
  );
}

function MountProbe({ counter }: { counter: { mounts: number } }) {
  const ref = useRef(counter);
  useEffect(() => {
    ref.current.mounts += 1;
  }, []);
  return null;
}

function HookHost({ deepLinkFormat, total = 4 }: { deepLinkFormat?: "hash" | "query"; total?: number }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const { active, goTo } = useDeckPlayer({
    total,
    rootRef,
    stageRef,
    canvasRef,
    embedded: false,
    contentKey: "hook-test",
    deepLink: true,
    ...(deepLinkFormat ? { deepLinkFormat } : {}),
    labels: { slide: "Slide", slideN: (m, n) => `${n} / ${m}` },
  });
  const sections = Array.from({ length: total }, (_, i) => ({ key: `hook-section-${i + 1}`, slide: i + 1 }));
  return (
    <div ref={rootRef}>
      <div ref={stageRef}>
        <div ref={canvasRef}>
          {sections.map((s) => (
            <section key={s.key} data-slide={s.slide} />
          ))}
        </div>
      </div>
      <output data-testid="active">{active + 1}</output>
      <button type="button" onClick={() => goTo((p) => p + 1)}>
        Hook next
      </button>
    </div>
  );
}

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem("zj-design-lang", "en");
  localStorage.setItem("zj-theme", "light");
  document.documentElement.className = "";
  document.documentElement.removeAttribute("data-theme-mode");
  document.documentElement.lang = "en";
  window.history.replaceState(null, "", "/");
});

afterEach(() => {
  cleanup();
  document.documentElement.className = "";
  window.history.replaceState(null, "", "/");
});

describe("deckArrowScope route-arrow guards", () => {
  it("detects deck-owned focus/target/hover/full-paged contexts without suppressing plain routes", () => {
    const root = document.createElement("div");
    document.body.appendChild(root);
    root.innerHTML = `
      <div class="deck-root" data-mode="stacked" data-embedded="true"><button id="emb-btn" type="button">Emb</button></div>
      <div data-deck-stage-box="COVER"><div id="stage-inner"></div></div>
      <button data-layout-thumb="COVER" id="thumb-btn" type="button">Thumb</button>
      <button id="plain-btn" type="button">Plain</button>
    `;
    try {
      const thumb = root.querySelector("#thumb-btn") as HTMLElement;
      const plain = root.querySelector("#plain-btn") as HTMLElement;
      const embBtn = root.querySelector("#emb-btn") as HTMLElement;
      const stageInner = root.querySelector("#stage-inner") as HTMLElement;

      expect(deckOwnsArrowKey(thumb)).toBe(true);
      expect(deckOwnsArrowKey(stageInner)).toBe(true);
      expect(deckOwnsArrowKey(embBtn)).toBe(true);
      expect(deckOwnsArrowKey(window)).toBe(false);

      thumb.focus();
      expect(deckOwnsArrowKey(window)).toBe(true);
      plain.focus();
      expect(deckOwnsArrowKey(window)).toBe(false);

      const stageBox = root.querySelector("[data-deck-stage-box]") as HTMLElement;
      stageBox.setAttribute("data-deck-hover", "");
      expect(deckOwnsArrowKey(window)).toBe(true);
      stageBox.removeAttribute("data-deck-hover");

      const fullDeck = document.createElement("div");
      fullDeck.className = "deck-root";
      fullDeck.setAttribute("data-mode", "paged");
      document.body.appendChild(fullDeck);
      expect(deckOwnsArrowKey(window)).toBe(true);
      fullDeck.remove();

      const action = { count: 0 };
      const run = () => {
        action.count += 1;
      };
      runRouteArrowUnlessDeck([{ target: thumb }], run);
      expect(action.count).toBe(0);
      runRouteArrowUnlessDeck([{ target: plain }], run);
      expect(action.count).toBe(1);
    } finally {
      root.remove();
    }
  });
});

describe("DeckViewer and useDeckPlayer deepLinkFormat compatibility", () => {
  it("keeps legacy bare #N behavior by default (initial #2 read, #N writes)", async () => {
    window.history.replaceState(null, "", "/#2");
    const { container } = render(<DeckViewer html={THREE_SLIDES} />);
    await waitFor(() => expect(visibleDeckSlides(container)).toEqual(["2"]), { timeout: 15000 });

    fireEvent.click(screen.getByRole("button", { name: "Next slide" }));
    await waitFor(() => expect(visibleDeckSlides(container)).toEqual(["3"]), { timeout: 15000 });
    expect(window.location.hash).toBe("#3");

    fireEvent.keyDown(window, { key: "ArrowLeft" });
    await waitFor(() => expect(visibleDeckSlides(container)).toEqual(["2"]), { timeout: 15000 });
    expect(window.location.hash).toBe("#2");

    window.history.replaceState(null, "", "/#3");
    const second = render(<DeckViewer html={THREE_SLIDES} />);
    await waitFor(() => expect(visibleDeckSlides(second.container)).toEqual(["3"]), { timeout: 15000 });
  });

  it("query format writes #/<route>?slide=N, preserves route and mount state, restores on reload", async () => {
    window.history.replaceState(null, "", "/#/markdown/deck-demo");
    const counter = { mounts: 0 };
    const renderDeck = () => (
      <DeckViewer deepLinkFormat="query" html={THREE_SLIDES} toolbarExtra={<MountProbe counter={counter} />} />
    );
    const first = render(renderDeck());
    await waitFor(() => expect(visibleDeckSlides(first.container)).toEqual(["1"]), { timeout: 15000 });
    const rootNode = first.container.querySelector(".deck-root") as HTMLElement;
    expect(window.location.hash).toBe("#/markdown/deck-demo");

    fireEvent.click(screen.getByRole("button", { name: "Next slide" }));
    await waitFor(() => expect(visibleDeckSlides(first.container)).toEqual(["2"]), { timeout: 15000 });
    expect(window.location.hash).toBe("#/markdown/deck-demo?slide=2");

    fireEvent.keyDown(window, { key: "ArrowRight" });
    await waitFor(() => expect(visibleDeckSlides(first.container)).toEqual(["3"]), { timeout: 15000 });
    expect(window.location.hash).toBe("#/markdown/deck-demo?slide=3");

    fireEvent.keyDown(window, { key: "ArrowLeft" });
    await waitFor(() => expect(visibleDeckSlides(first.container)).toEqual(["2"]), { timeout: 15000 });
    expect(window.location.hash).toBe("#/markdown/deck-demo?slide=2");

    expect(counter.mounts).toBe(1);
    expect(first.container.querySelector(".deck-root")).toBe(rootNode);
    expect(rootNode.isConnected).toBe(true);

    first.unmount();
    const reloaded = render(renderDeck());
    await waitFor(() => expect(visibleDeckSlides(reloaded.container)).toEqual(["2"]), { timeout: 15000 });
    expect(window.location.hash).toBe("#/markdown/deck-demo?slide=2");
    reloaded.unmount();

    window.history.replaceState(null, "", "/#/markdown/deck-demo?slide=3");
    const cold = render(renderDeck());
    await waitFor(() => expect(visibleDeckSlides(cold.container)).toEqual(["3"]), { timeout: 15000 });

    await act(async () => {
      window.location.hash = "#/markdown/deck-demo?slide=1";
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    });
    await waitFor(() => expect(visibleDeckSlides(cold.container)).toEqual(["1"]), { timeout: 15000 });
    expect(window.location.hash).toBe("#/markdown/deck-demo?slide=1");

    await act(async () => {
      window.location.hash = "#/markdown/deck-demo";
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    });
    await waitFor(() => expect(visibleDeckSlides(cold.container)).toEqual(["1"]), { timeout: 15000 });
    expect(window.location.hash).toBe("#/markdown/deck-demo");

    await act(async () => {
      window.history.replaceState(null, "", "/#/markdown/deck-demo?view=compact");
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    });
    fireEvent.click(screen.getByRole("button", { name: "Next slide" }));
    await waitFor(() => expect(visibleDeckSlides(cold.container)).toEqual(["2"]), { timeout: 15000 });
    const hashParams = new URLSearchParams(window.location.hash.split("?")[1] ?? "");
    expect(window.location.hash.startsWith("#/markdown/deck-demo?")).toBe(true);
    expect(hashParams.get("view")).toBe("compact");
    expect(hashParams.get("slide")).toBe("2");
  });

  it("useDeckPlayer query format works for pathname hosts via location.search and restores on remount", async () => {
    window.history.replaceState(null, "", "/blog/deck?tag=matter");
    const first = render(<HookHost deepLinkFormat="query" total={4} />);
    fireEvent.click(screen.getByRole("button", { name: "Hook next" }));
    await waitFor(() => expect(screen.getByTestId("active").textContent).toBe("2"), { timeout: 15000 });
    expect(window.location.pathname).toBe("/blog/deck");
    const searchParams = new URLSearchParams(window.location.search);
    expect(searchParams.get("tag")).toBe("matter");
    expect(searchParams.get("slide")).toBe("2");
    first.unmount();

    render(<HookHost deepLinkFormat="query" total={4} />);
    await waitFor(() => expect(screen.getByTestId("active").textContent).toBe("2"), { timeout: 15000 });
  });

  it("useDeckPlayer default format on pathname hosts still writes bare #N (compatibility)", async () => {
    window.history.replaceState(null, "", "/blog/deck");
    render(<HookHost total={4} />);
    fireEvent.click(screen.getByRole("button", { name: "Hook next" }));
    await waitFor(() => expect(window.location.hash).toBe("#2"), { timeout: 15000 });
    expect(window.location.search).toBe("");
  });
});

describe("Playground shell route arrows vs deck arrow ownership (real App + demos)", () => {
  it("deck-template under App ShortcutLayer: hover arrows and thumbnail-click arrows page deck, never route-navigate", async () => {
    const { container } = renderAppAt("#/brand/deck-template");
    await waitFor(() => expect(container.querySelector("[data-deck-stage-box]")).not.toBeNull(), { timeout: 15000 });
    const stageBox = () => container.querySelector("[data-deck-stage-box]") as HTMLElement;
    expect(stageBox().getAttribute("data-deck-stage-box")).toBe(LAYOUT_IDS[0]);

    fireEvent.mouseEnter(stageBox());
    fireEvent.mouseOver(stageBox());
    fireEvent.keyDown(document.body, { key: "ArrowRight" });
    await waitFor(() => expect(stageBox().getAttribute("data-deck-stage-box")).toBe(LAYOUT_IDS[1]));
    expect(window.location.hash).toBe("#/brand/deck-template");

    fireEvent.keyDown(document.body, { key: "ArrowLeft" });
    await waitFor(() => expect(stageBox().getAttribute("data-deck-stage-box")).toBe(LAYOUT_IDS[0]));
    expect(window.location.hash).toBe("#/brand/deck-template");

    // Thumbnail click + arrows (mouse no longer over stage, focus on thumbnail)
    const targetIndex = 7;
    const targetLayout = LAYOUT_IDS[targetIndex]!;
    const thumb = container.querySelector(`[data-layout-thumb="${targetLayout}"]`) as HTMLButtonElement;
    fireEvent.mouseLeave(stageBox());
    fireEvent.click(thumb);
    thumb.focus();
    await waitFor(() => expect(stageBox().getAttribute("data-deck-stage-box")).toBe(targetLayout));

    fireEvent.keyDown(window, { key: "ArrowRight" });
    await waitFor(() => expect(stageBox().getAttribute("data-deck-stage-box")).toBe(LAYOUT_IDS[targetIndex + 1]));
    expect(window.location.hash).toBe("#/brand/deck-template");

    fireEvent.keyDown(thumb, { key: "ArrowLeft" });
    await waitFor(() => expect(stageBox().getAttribute("data-deck-stage-box")).toBe(targetLayout));
    expect(window.location.hash).toBe("#/brand/deck-template");

    // t and l global shortcuts still work while deck stage owns arrows
    fireEvent.keyDown(document.body, { key: "t" });
    await waitFor(() => expect(localStorage.getItem("zj-theme")).not.toBe("light"), { timeout: 15000 });
    fireEvent.keyDown(document.body, { key: "l" });
    await waitFor(() => expect(localStorage.getItem("zj-design-lang")).toBe("zh"), { timeout: 15000 });
    expect(window.location.hash).toBe("#/brand/deck-template");
  });

  it("DeckDemo under App: Next/Prev and arrows write #/markdown/deck-demo?slide=N, reload restores, no unmount", async () => {
    const first = renderAppAt("#/markdown/deck-demo");
    await waitFor(() => expect(first.container.querySelector(".deck-root")).not.toBeNull(), { timeout: 15000 });
    await screen.findByRole("button", { name: "Next" }, { timeout: 15000 });
    await waitFor(() => expect(visibleDeckSlides(first.container)).toEqual(["1"]), { timeout: 15000 });

    const rootNode = first.container.querySelector(".deck-root") as HTMLElement;
    const slideNode = first.container.querySelectorAll(".deck-root section[data-slide]")[1] as HTMLElement;

    fireEvent.keyDown(window, { key: "ArrowRight" });
    await waitFor(() => expect(window.location.hash).toBe("#/markdown/deck-demo?slide=2"), { timeout: 15000 });
    expect(visibleDeckSlides(first.container)).toEqual(["2"]);
    expect(first.container.querySelector(".deck-root")).toBe(rootNode);
    expect(first.container.querySelectorAll(".deck-root section[data-slide]")[1]).toBe(slideNode);

    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    await waitFor(() => expect(window.location.hash).toBe("#/markdown/deck-demo?slide=3"), { timeout: 15000 });
    expect(visibleDeckSlides(first.container)).toEqual(["3"]);

    fireEvent.keyDown(window, { key: "ArrowLeft" });
    await waitFor(() => expect(window.location.hash).toBe("#/markdown/deck-demo?slide=2"), { timeout: 15000 });
    expect(visibleDeckSlides(first.container)).toEqual(["2"]);

    fireEvent.click(screen.getByRole("button", { name: "Previous" }));
    await waitFor(() => expect(window.location.hash).toBe("#/markdown/deck-demo?slide=1"), { timeout: 15000 });
    expect(visibleDeckSlides(first.container)).toEqual(["1"]);

    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    await waitFor(() => expect(window.location.hash).toBe("#/markdown/deck-demo?slide=2"), { timeout: 15000 });

    // Simulate full reload at current URL: App resolves markdown/deck-demo and restores slide 2
    first.unmount();
    const reloaded = renderAppAt("#/markdown/deck-demo?slide=2");
    await waitFor(() => expect(visibleDeckSlides(reloaded.container)).toEqual(["2"]), { timeout: 15000 });
    expect(window.location.hash).toBe("#/markdown/deck-demo?slide=2");
    expect(reloaded.container.querySelector(".deck-root")).not.toBeNull();

    // Cold load at ?slide=5 -> restores slide 5
    reloaded.unmount();
    const cold = renderAppAt("#/markdown/deck-demo?slide=5");
    await waitFor(() => expect(visibleDeckSlides(cold.container)).toEqual(["5"]), { timeout: 15000 });
    expect(window.location.hash).toBe("#/markdown/deck-demo?slide=5");
    expect(cold.container.querySelector("h1")).not.toBeNull();
  });

  it("Tabs and Slider arrows keep their own navigation; non-deck routes still route with arrows", async () => {
    const tabsView = renderAppAt("#/navigation/tabs");
    await waitFor(() => expect(tabsView.container.querySelector('[role="tab"]')).not.toBeNull(), { timeout: 15000 });
    const tablist = tabsView.container.querySelector('[role="tablist"]') as HTMLElement;
    const tabs = Array.from(tablist.querySelectorAll('[role="tab"]')) as HTMLElement[];
    expect(tabs.length).toBeGreaterThan(1);
    tabs[0]!.focus();
    fireEvent.keyDown(tabs[0]!, { key: "ArrowRight" });
    expect(window.location.hash).toBe("#/navigation/tabs");
    tabsView.unmount();

    const sliderView = renderAppAt("#/controls/slider");
    await waitFor(() => expect(sliderView.container.querySelector('input[type="range"]')).not.toBeNull(), {
      timeout: 15000,
    });
    const range = sliderView.container.querySelector('input[type="range"]') as HTMLInputElement;
    range.focus();
    fireEvent.keyDown(range, { key: "ArrowRight" });
    expect(window.location.hash).toBe("#/controls/slider");
    sliderView.unmount();

    renderAppAt("#/controls/input");
    await waitFor(() => expect(document.querySelector("[data-workbench], section")).not.toBeNull(), { timeout: 15000 });
    fireEvent.keyDown(window, { key: "ArrowRight" });
    await waitFor(() => expect(window.location.hash).not.toBe("#/controls/input"), { timeout: 15000 });
    expect(window.location.hash.startsWith("#/")).toBe(true);
  });
});
