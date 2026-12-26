import { afterEach, describe, expect, it } from "vitest";
import { tokenValue } from "../src/hooks/tokenValue.ts";

afterEach(() => {
  for (const el of Array.from(document.querySelectorAll("style[data-token-value-test]"))) el.remove();
});

function mountStyle(css: string): HTMLStyleElement {
  const style = document.createElement("style");
  style.dataset.tokenValueTest = "true";
  style.textContent = css;
  document.head.appendChild(style);
  return style;
}

describe("tokenValue palette rule reader", () => {
  it("falls back from .dark and .black to :root for tokens not restated on a tier", () => {
    mountStyle(":root { --zj-tv-brand: #e2a318; --zj-tv-surface: #fcfcfa; } .dark { --zj-tv-surface: #1f1d19; }");
    expect(tokenValue("--zj-tv-surface", true)).toBe("#1f1d19");
    expect(tokenValue("--zj-tv-brand", true)).toBe("#e2a318");
    expect(tokenValue("--zj-tv-brand", "black")).toBe("#e2a318");
    expect(tokenValue("--zj-tv-missing", true)).toBe("");
  });

  it("prefers .black over .dark over :root for the black tier", () => {
    mountStyle(":root { --zj-tv-tier: #111111; } .dark { --zj-tv-tier: #222222; } .black { --zj-tv-tier: #000000; }");
    expect(tokenValue("--zj-tv-tier", "black")).toBe("#000000");
    expect(tokenValue("--zj-tv-tier", true)).toBe("#222222");
    expect(tokenValue("--zj-tv-tier", false)).toBe("#111111");
  });

  it("reads custom properties declared inside @media group rules", () => {
    const style = mountStyle("");
    const sheet = style.sheet as CSSStyleSheet;
    sheet.insertRule("@media (min-width: 0px) { .dark { --zj-tv-media: #abcdef; } }", 0);
    expect(tokenValue("--zj-tv-media", true)).toBe("#abcdef");
  });
});
