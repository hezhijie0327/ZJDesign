/** Synchronous CSS custom-property reader for imperative consumers (three.js
 *  materials, canvas painters). Reads the RULE of the requested palette
 *  (including rules nested in `@layer` / `@media` group blocks) instead of the
 *  computed value, because a token read right after a theme flip still returns
 *  the OLD value while the @property transition runs.
 *  Accepts legacy `dark` boolean (`true` → `.dark` rule with `:root` fallback)
 *  or an exact tier `"light" | "dark" | "black"` (`.black` inherits from `.dark`
 *  for tokens not restated on `.black`, then `:root`).
 *  Returns "" when the token cannot be found — callers own their fallback. */
export type TokenPaletteTier = "light" | "dark" | "black";

function readFromRules(rules: CSSRuleList, want: string, name: string): string {
  for (const rule of Array.from(rules)) {
    if (rule instanceof CSSStyleRule) {
      if (rule.selectorText === want) {
        const value = rule.style.getPropertyValue(name);
        if (value) return value.trim();
      }
    } else if ("cssRules" in rule) {
      const value = readFromRules((rule as CSSGroupingRule).cssRules, want, name);
      if (value) return value;
    }
  }
  return "";
}

export function tokenValue(name: string, darkOrTier: boolean | TokenPaletteTier = false): string {
  const selectors: string[] =
    darkOrTier === "black"
      ? [".black", ".dark", ":root"]
      : darkOrTier === true || darkOrTier === "dark"
        ? [".dark", ":root"]
        : [":root", ".theme-light"];
  for (const want of selectors) {
    for (const sheet of Array.from(document.styleSheets)) {
      let rules: CSSRuleList;
      try {
        rules = sheet.cssRules;
      } catch {
        continue;
      }
      const value = readFromRules(rules, want, name);
      if (value) return value;
    }
  }
  return "";
}
