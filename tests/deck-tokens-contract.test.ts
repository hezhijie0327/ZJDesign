import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { DECK_HEX } from "../playground/src/deck/tokens.ts";

const css = readFileSync(join(__dirname, "..", "src", "tokens", "tokens.css"), "utf8");
const lightStart = css.indexOf(".theme-light {");
const lightBlock = css.slice(lightStart, css.indexOf("\n}", lightStart));

function lightHex(varName: string): string {
  const re = new RegExp(varName + "\\s*:\\s*(#[0-9a-fA-F]{6})");
  const m = lightBlock.match(re);
  if (!m?.[1]) throw new Error("missing " + varName + " in .theme-light");
  return m[1].slice(1).toUpperCase();
}

describe("deck-template palette stays byte-identical to family tokens.css", () => {
  it("token-backed DECK_HEX entries match tokens.css light values verbatim", () => {
    const map: Array<[string, string]> = [
      ["bg", "--bg"],
      ["surface", "--surface"],
      ["surface-2", "--surface-2"],
      ["line", "--line"],
      ["ink", "--ink"],
      ["ink-2", "--ink-2"],
      ["ink-3", "--ink-3"],
      ["accent", "--accent"],
      ["gold", "--accent-strong"],
      ["gold-hover", "--accent-strong-hover"],
      ["soft", "--accent-soft"],
      ["highlight", "--highlight-bg"],
      ["contrast", "--accent-contrast"],
      ["danger", "--danger"],
      ["ok", "--ok"],
      ["slate", "--chart-slate"],
      ["rust", "--chart-rust"],
      ["code-bg", "--code-bg"],
    ];
    for (const [key, token] of map) {
      expect(DECK_HEX[key as keyof typeof DECK_HEX], `${key} <- ${token}`).toBe(lightHex(token));
    }
  });
});
