/** Synchronous CSS custom-property reader for imperative consumers (three.js
 *  materials, canvas painters). Reads the RULE of the requested palette
 *  instead of the computed value, because a token read right after a theme
 *  flip still returns the OLD value while the @property transition runs.
 *  `dark` selects the `.dark` rule; the light tier is `:root`.
 *  Returns "" when the token cannot be found — callers own their fallback. */
export function tokenValue(name: string, dark = false): string {
  const want = dark ? ".dark" : ":root";
  for (const sheet of Array.from(document.styleSheets)) {
    let rules: CSSRuleList;
    try {
      rules = sheet.cssRules;
    } catch {
      continue;
    }
    for (const rule of Array.from(rules)) {
      if (!(rule instanceof CSSStyleRule) || rule.selectorText !== want) {
        continue;
      }
      const value = rule.style.getPropertyValue(name);
      if (value) {
        return value.trim();
      }
    }
  }
  return "";
}
