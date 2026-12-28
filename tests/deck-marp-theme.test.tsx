import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { HOST_CSS } from "../src/deck/DeckPlayerChrome.tsx";
import { DeckViewer } from "../src/deck/DeckViewer.tsx";
import { MotionProvider } from "../src/elements/MotionProvider/MotionProvider.tsx";
import { MARP_THEME_CSS } from "../src/markdown/marp-theme.ts";
import { compileDeck } from "../src/markdown/marpCompile.ts";

afterEach(() => {
  cleanup();
  document.getElementById("zjs-deck-host-css")?.remove();
  window.location.hash = "";
});

describe("Golden Matter Marp theme & DeckViewer host print contract", () => {
  it("MARP_THEME_CSS is token-driven with zero hex literals and zero numeric font-weight literals", () => {
    expect(MARP_THEME_CSS).toContain("@theme zjblog");
    expect(MARP_THEME_CSS).toContain('content: "ZJDesign."');
    expect(MARP_THEME_CSS).toContain("var(--brand-period)");
    expect(MARP_THEME_CSS).not.toMatch(/#[0-9a-fA-F]{3,8}\b/);
    expect(MARP_THEME_CSS).not.toMatch(/font-weight:\s*\d/);
    // Ink plate shares PPT physical plate custom properties (never a flipped light plate)
    expect(MARP_THEME_CSS).toContain("var(--deck-plate)");
    expect(MARP_THEME_CSS).toContain("var(--deck-plate-ink)");
    expect(MARP_THEME_CSS).toContain("var(--code-bg)");
    expect(MARP_THEME_CSS).toContain("var(--paper)");
    expect(MARP_THEME_CSS).toContain("line-break: strict");
    expect(MARP_THEME_CSS).toContain("font-synthesis: weight");
  });

  it("implements the .cols class referenced by deck-demo and scopes cleanly for DeckViewer", () => {
    const md = "---\n_class: cols\n---\n\n# 两栏标题\n\n左栏文字\n\n右栏文字";
    const res = compileDeck(md);
    expect(res.count).toBe(1);
    expect(res.slides[0]).toContain('class="cols"');
    expect(res.slides[0]).toContain('data-slide="1"');
    expect(res.css).toContain("div.marpit > section.cols .deck-body");
    expect(res.css).toMatch(/column-count:\s*2/);
    // brandLine override still finds its anchor
    const custom = compileDeck("# T\n\nBody", { brandLine: 'ZJ "Deck".' });
    expect(custom.css).toContain(`content:${JSON.stringify('ZJ "Deck".')}`);
  });

  it("HOST_CSS forces physical white paper, light shiki vars and clean breaks without named-page splits", () => {
    expect(HOST_CSS).toContain("background-color: #ffffff !important");
    expect(HOST_CSS).toContain("break-before: auto !important");
    expect(HOST_CSS).toContain(".zjs-print-preview");
    expect(HOST_CSS).toContain("var(--shiki-light, var(--ink)) !important");
    expect(HOST_CSS).toContain("--plate-ground: #ffffff");
    expect(HOST_CSS).not.toContain("page: zj-marp-deck");
    expect(HOST_CSS).toContain("section { animation: none !important; transition: none !important; }");
    expect(HOST_CSS).not.toContain("14px");
  });

  it("DeckViewer embedded keyboard paging works (arrows/Page/Home/End, input guard, no hash writes)", () => {
    window.location.hash = "#/host-route";
    const md = "# One\n\nAlpha\n\n---\n\n# Two\n\nBeta\n\n---\n\n# Three\n\nGamma";
    const deck = compileDeck(md);
    const { container } = render(<DeckViewer embedded css={deck.css} html={deck.slides.join("\n")} />);
    const root = container.querySelector(".deck-root") as HTMLElement;
    expect(root.getAttribute("data-embedded")).toBe("true");

    const visible = () =>
      Array.from(container.querySelectorAll("section[data-slide]"))
        .filter((s) => s.getAttribute("data-slide-hidden") === null)
        .map((s) => s.getAttribute("data-slide"));

    expect(visible()).toEqual(["1"]);
    fireEvent.keyDown(root, { key: "ArrowRight" });
    expect(visible()).toEqual(["2"]);
    fireEvent.keyDown(root, { key: "PageDown" });
    expect(visible()).toEqual(["3"]);
    fireEvent.keyDown(root, { key: "Home" });
    expect(visible()).toEqual(["1"]);
    fireEvent.keyDown(root, { key: "End" });
    expect(visible()).toEqual(["3"]);
    fireEvent.keyDown(root, { key: "ArrowLeft" });
    expect(visible()).toEqual(["2"]);
    fireEvent.keyDown(root, { key: "PageUp" });
    expect(visible()).toEqual(["1"]);

    const input = document.createElement("input");
    root.appendChild(input);
    fireEvent.keyDown(input, { key: "ArrowRight" });
    expect(visible()).toEqual(["1"]);
    input.remove();

    // Embedded mode never writes #N deep links into the host hash route
    expect(window.location.hash).toBe("#/host-route");
  });

  it("reduced-motion / MotionProvider disabled sets data-motion=off on the deck player and stops slide entrance", () => {
    const deck = compileDeck("# One\n\nBody");
    const { container } = render(
      <MotionProvider enabled={false}>
        <DeckViewer embedded css={deck.css} html={deck.slides.join("\n")} />
      </MotionProvider>,
    );
    expect(container.querySelector(".deck-root")?.getAttribute("data-motion")).toBe("off");
    expect(HOST_CSS).toContain('.deck-root[data-motion="off"] .deck-canvas section');
    expect(HOST_CSS).toContain("animation: none !important; transition: none !important;");
  });
});
