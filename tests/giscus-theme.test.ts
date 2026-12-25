import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { bundledThemes } from "shiki/themes";
import { describe, expect, it } from "vitest";
import { GISCUS_THEME_FILES, giscusThemeAssets } from "../src/comments/vite.ts";
import { SHIKI_DARK, SHIKI_LIGHT } from "../src/markdown/shikiThemes.ts";

const readText = (rel: string) => readFileSync(resolve(process.cwd(), rel), "utf8");

const tokensCss = readText("src/tokens/tokens.css");
function blockVars(css: string, selector: string): Record<string, string> {
  const esc = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const out: Record<string, string> = {};
  for (const m of css.matchAll(new RegExp(`^${esc} \\{([\\s\\S]*?)^\\}`, "gm"))) {
    const body = m[1]!.replace(/\/\*[\s\S]*?\*\//g, "");
    for (const kv of body.matchAll(/(--[a-zA-Z0-9-]+)\s*:\s*([^;]+);/g)) {
      out[kv[1]!] = kv[2]!.replace(/\s+/g, " ").trim();
    }
  }
  return out;
}

const lightCss = readText("src/comments/giscus-light.css");
const darkCss = readText("src/comments/giscus-dark.css");
const blackCss = readText("src/comments/giscus-black.css");
const lightVars = blockVars(lightCss, "main");
const darkVars = blockVars(darkCss, "main");
const blackVars = blockVars(blackCss, "main");
const themeBase = blockVars(tokensCss, "@theme");
const lightTokens = { ...themeBase, ...blockVars(tokensCss, ":root") };
const darkTokens = { ...lightTokens, ...blockVars(tokensCss, ".dark") };
const blackTokens = { ...darkTokens, ...blockVars(tokensCss, ".black") };

/** Every custom property consumed by giscus 1.6's live stylesheet (excluding --tw-* internals). */
const GISCUS_CONSUMED_VARS = [
  "--color-accent-emphasis",
  "--color-accent-fg",
  "--color-accent-muted",
  "--color-accent-subtle",
  "--color-attention-fg",
  "--color-attention-muted",
  "--color-attention-subtle",
  "--color-auto-gray-7",
  "--color-bg-canvas",
  "--color-bg-canvas-inset",
  "--color-bg-info",
  "--color-bg-overlay",
  "--color-bg-primary",
  "--color-bg-secondary",
  "--color-bg-tertiary",
  "--color-border-default",
  "--color-border-info",
  "--color-border-muted",
  "--color-border-primary",
  "--color-border-secondary",
  "--color-border-tertiary",
  "--color-box-border-info",
  "--color-btn-active-bg",
  "--color-btn-active-border",
  "--color-btn-bg",
  "--color-btn-border",
  "--color-btn-hover-bg",
  "--color-btn-hover-border",
  "--color-btn-inset-shadow",
  "--color-btn-primary-bg",
  "--color-btn-primary-border",
  "--color-btn-primary-disabled-bg",
  "--color-btn-primary-disabled-border",
  "--color-btn-primary-disabled-text",
  "--color-btn-primary-hover-bg",
  "--color-btn-primary-hover-border",
  "--color-btn-primary-inset-shadow",
  "--color-btn-primary-selected-bg",
  "--color-btn-primary-selected-shadow",
  "--color-btn-primary-shadow",
  "--color-btn-primary-text",
  "--color-btn-shadow",
  "--color-btn-text",
  "--color-canvas-default",
  "--color-canvas-inset",
  "--color-canvas-overlay",
  "--color-canvas-subtle",
  "--color-danger-fg",
  "--color-danger-muted",
  "--color-danger-subtle",
  "--color-diff-blob-num-hover-text",
  "--color-diff-blob-num-text",
  "--color-fg-default",
  "--color-fg-muted",
  "--color-fg-subtle",
  "--color-hidden-text-expander-bg",
  "--color-input-bg",
  "--color-input-border",
  "--color-input-contrast-bg",
  "--color-label-border",
  "--color-neutral-muted",
  "--color-prettylights-syntax-brackethighlighter-angle",
  "--color-prettylights-syntax-brackethighlighter-unmatched",
  "--color-prettylights-syntax-carriage-return-bg",
  "--color-prettylights-syntax-carriage-return-text",
  "--color-prettylights-syntax-comment",
  "--color-prettylights-syntax-constant",
  "--color-prettylights-syntax-constant-other-reference-link",
  "--color-prettylights-syntax-entity",
  "--color-prettylights-syntax-entity-tag",
  "--color-prettylights-syntax-invalid-illegal-bg",
  "--color-prettylights-syntax-invalid-illegal-text",
  "--color-prettylights-syntax-keyword",
  "--color-prettylights-syntax-markup-bold",
  "--color-prettylights-syntax-markup-changed-bg",
  "--color-prettylights-syntax-markup-changed-text",
  "--color-prettylights-syntax-markup-deleted-bg",
  "--color-prettylights-syntax-markup-deleted-text",
  "--color-prettylights-syntax-markup-heading",
  "--color-prettylights-syntax-markup-ignored-bg",
  "--color-prettylights-syntax-markup-ignored-text",
  "--color-prettylights-syntax-markup-inserted-bg",
  "--color-prettylights-syntax-markup-inserted-text",
  "--color-prettylights-syntax-markup-italic",
  "--color-prettylights-syntax-markup-list",
  "--color-prettylights-syntax-meta-diff-range",
  "--color-prettylights-syntax-storage-modifier-import",
  "--color-prettylights-syntax-string",
  "--color-prettylights-syntax-string-regexp",
  "--color-prettylights-syntax-sublimelinter-gutter-mark",
  "--color-prettylights-syntax-variable",
  "--color-social-reaction-bg-hover",
  "--color-social-reaction-bg-reacted-hover",
  "--color-success-fg",
  "--color-text-danger",
  "--color-text-link",
  "--color-text-primary",
  "--color-text-secondary",
  "--color-text-success",
  "--color-text-tertiary",
  "--font-family-default",
  "--font-family-monospace",
  "--font-family-sans",
];

const TOKEN_MIRRORS: Record<string, string> = {
  "--color-fg-default": "--ink",
  "--color-fg-muted": "--ink-2",
  "--color-fg-subtle": "--ink-3",
  "--color-text-primary": "--ink",
  "--color-text-secondary": "--ink-2",
  "--color-text-tertiary": "--ink-3",
  "--color-text-link": "--accent",
  "--color-text-success": "--ok",
  "--color-text-danger": "--danger",
  "--color-canvas-default": "--surface",
  "--color-canvas-subtle": "--surface-2",
  "--color-canvas-inset": "--bg",
  "--color-canvas-overlay": "--surface",
  "--color-bg-primary": "--surface",
  "--color-bg-secondary": "--surface-2",
  "--color-bg-tertiary": "--surface-2",
  "--color-bg-canvas": "--surface",
  "--color-bg-canvas-inset": "--bg",
  "--color-bg-overlay": "--surface",
  "--color-bg-info": "--accent-soft",
  "--color-neutral-muted": "--surface-2",
  "--color-hidden-text-expander-bg": "--surface-2",
  "--color-border-default": "--line",
  "--color-border-muted": "--line",
  "--color-border-primary": "--line",
  "--color-border-secondary": "--line",
  "--color-border-tertiary": "--line",
  "--color-label-border": "--line",
  "--color-border-info": "--accent-strong",
  "--color-box-border-info": "--accent-strong",
  "--color-btn-text": "--ink",
  "--color-btn-bg": "--surface",
  "--color-btn-border": "--line",
  "--color-btn-hover-bg": "--surface-2",
  "--color-btn-hover-border": "--line",
  "--color-btn-active-bg": "--surface-2",
  "--color-btn-active-border": "--line",
  "--color-btn-primary-text": "--accent-contrast",
  "--color-btn-primary-bg": "--accent-strong",
  "--color-btn-primary-border": "--accent-strong",
  "--color-btn-primary-hover-bg": "--accent-strong-hover",
  "--color-btn-primary-hover-border": "--accent-strong-hover",
  "--color-btn-primary-selected-bg": "--accent-strong-hover",
  "--color-btn-primary-disabled-text": "--ink-3",
  "--color-btn-primary-disabled-bg": "--accent-soft",
  "--color-btn-primary-disabled-border": "--accent-soft",
  "--color-accent-fg": "--accent",
  "--color-accent-emphasis": "--accent-strong",
  "--color-accent-subtle": "--accent-soft",
  "--color-success-fg": "--ok",
  "--color-attention-fg": "--warning",
  "--color-attention-subtle": "--warning-soft",
  "--color-danger-fg": "--danger",
  "--color-danger-subtle": "--danger-soft",
  "--color-segmented-control-bg": "--surface-2",
  "--color-segmented-control-button-bg": "--surface",
  "--color-segmented-control-button-selected-border": "--line",
  "--color-action-list-item-default-hover-bg": "--surface-2",
  "--color-social-reaction-bg-hover": "--surface-2",
  "--color-social-reaction-bg-reacted-hover": "--accent-soft",
  "--color-input-bg": "--surface",
  "--color-input-border": "--line",
  "--color-input-contrast-bg": "--surface-2",
  "--color-auto-gray-7": "--ink-2",
  "--color-diff-blob-num-text": "--ink-3",
  "--color-diff-blob-num-hover-text": "--ink",
  "--color-prettylights-syntax-markup-deleted-bg": "--danger-soft",
  "--color-prettylights-syntax-invalid-illegal-bg": "--danger-soft",
  "--color-prettylights-syntax-carriage-return-bg": "--danger-soft",
  "--color-prettylights-syntax-markup-inserted-bg": "--ok-soft",
  "--color-prettylights-syntax-markup-changed-bg": "--warning-soft",
  "--color-prettylights-syntax-markup-ignored-bg": "--surface-2",
  "--color-prettylights-syntax-markup-ignored-text": "--ink-3",
  "--color-prettylights-syntax-markup-italic": "--ink",
  "--color-prettylights-syntax-markup-bold": "--ink",
  "--color-prettylights-syntax-sublimelinter-gutter-mark": "--ink-3",
  "--color-prettylights-syntax-brackethighlighter-angle": "--ink-2",
  "--zj-accent-hover": "--accent-hover",
  "--zj-highlight-bg": "--highlight-bg",
  "--zj-radius-field": "--radius-lg",
  "--zj-radius-card": "--radius-xl",
};

function lum(hex: string): number {
  const h = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => {
    const v = Number.parseInt(h.slice(i, i + 2), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a: string, b: string): number {
  const la = lum(a);
  const lb = lum(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

describe("Giscus theme stylesheets (ZJDesign-owned token mirrors)", () => {
  it("defines every custom property consumed by giscus 1.6 across all three tiers", () => {
    for (const v of GISCUS_CONSUMED_VARS) {
      expect(lightVars[v], `light missing ${v}`).toBeTruthy();
      expect(darkVars[v], `dark missing ${v}`).toBeTruthy();
      expect(blackVars[v], `black missing ${v}`).toBeTruthy();
    }
  });

  it("mirrors tokens.css values exactly in light, dark and black (.dark + .black cascade)", () => {
    for (const [cssVar, token] of Object.entries(TOKEN_MIRRORS)) {
      expect(lightVars[cssVar], `light ${cssVar} vs ${token}`).toBe(lightTokens[token]?.toLowerCase());
      expect(darkVars[cssVar], `dark ${cssVar} vs ${token}`).toBe(darkTokens[token]?.toLowerCase());
      expect(blackVars[cssVar], `black ${cssVar} vs ${token}`).toBe(blackTokens[token]?.toLowerCase());
    }
  });

  it("keeps an identical rule body below the variable block across all three files", () => {
    const tail = (css: string) => css.slice(css.indexOf("\n}\n") + 3);
    expect(tail(darkCss)).toBe(tail(lightCss));
    expect(tail(blackCss)).toBe(tail(lightCss));
  });

  it("clears WCAG AA contrast on core text and button pairs across all three tiers", () => {
    for (const vars of [lightVars, darkVars, blackVars]) {
      const pairs: [string, string][] = [
        ["--color-fg-default", "--color-canvas-default"],
        ["--color-fg-muted", "--color-canvas-default"],
        ["--color-fg-subtle", "--color-canvas-default"],
        ["--color-text-link", "--color-canvas-default"],
        ["--color-btn-primary-text", "--color-btn-primary-bg"],
        ["--color-btn-primary-text", "--color-btn-primary-hover-bg"],
        ["--color-btn-primary-disabled-text", "--color-btn-primary-disabled-bg"],
        ["--color-btn-text", "--color-btn-bg"],
      ];
      for (const [fg, bg] of pairs) {
        expect(contrast(vars[fg]!, vars[bg]!), `${fg} on ${bg}`).toBeGreaterThanOrEqual(4.5);
      }
    }
  });

  it("uses the SHIKI_LIGHT / SHIKI_DARK code palette for comment syntax highlighting", async () => {
    const SCOPES: Record<string, string> = {
      comment: "comment",
      constant: "constant",
      entity: "entity.name.function",
      "entity-tag": "entity.name.tag",
      keyword: "keyword",
      string: "string",
      variable: "variable",
      "markup-heading": "markup.heading",
      "markup-deleted-text": "markup.deleted",
      "markup-inserted-text": "markup.inserted",
      "markup-changed-text": "markup.changed",
      "meta-diff-range": "meta.diff.range",
    };
    const loadTheme = async (name: string) => {
      const loader = bundledThemes[name as keyof typeof bundledThemes];
      expect(loader, `bundled theme ${name}`).toBeTypeOf("function");
      return (await loader!()).default;
    };
    const lt = await loadTheme(SHIKI_LIGHT);
    const dt = await loadTheme(SHIKI_DARK);
    const fgOf = (theme: typeof lt, scope: string) => {
      for (const rule of theme.tokenColors ?? []) {
        const scopes = Array.isArray(rule.scope) ? rule.scope : [rule.scope];
        if (scopes.includes(scope) && rule.settings?.foreground) return rule.settings.foreground.toLowerCase();
      }
      return "";
    };
    for (const [key, scope] of Object.entries(SCOPES)) {
      const v = `--color-prettylights-syntax-${key}`;
      expect(lightVars[v], `light ${key}`).toBe(fgOf(lt, scope));
      expect(darkVars[v], `dark ${key}`).toBe(fgOf(dt, scope));
      expect(blackVars[v], `black ${key}`).toBe(fgOf(dt, scope));
    }
  }, 20000);
});

describe("giscusThemeAssets() Vite plugin", () => {
  type HookFn<T> = (this: T, ...args: never[]) => unknown;
  const hookFn = <T>(hook: unknown): HookFn<T> =>
    typeof hook === "function" ? (hook as HookFn<T>) : (hook as { handler: HookFn<T> }).handler;

  it("emits both package CSS files at the client outDir root and skips SSR builds", () => {
    const emitted: { type: string; fileName: string; source: string }[] = [];
    const ctx = { emitFile: (a: { type: string; fileName: string; source: string }) => void emitted.push(a) };
    const plugin = giscusThemeAssets();

    hookFn(plugin.configResolved).call(ctx, { build: { ssr: false } } as never);
    hookFn(plugin.buildStart).call(ctx, {} as never);
    expect(emitted.map((e) => e.fileName)).toEqual([...GISCUS_THEME_FILES]);
    for (const e of emitted) {
      expect(e.source).toBe(readText(`src/comments/${e.fileName}`));
    }

    emitted.length = 0;
    hookFn(plugin.configResolved).call(ctx, { build: { ssr: true } } as never);
    hookFn(plugin.buildStart).call(ctx, {} as never);
    expect(emitted).toEqual([]);
  });

  it("serves both CSS files in dev with ACAO and passes unrelated requests through", () => {
    type Mw = (
      req: { url?: string; method?: string },
      res: {
        statusCode: number;
        setHeader: (k: string, v: string) => void;
        end: (body?: string) => void;
      },
      next: () => void,
    ) => void;
    let mw: Mw | undefined;
    const plugin = giscusThemeAssets();
    const serverMock = {
      middlewares: {
        use: (fn: Mw) => {
          mw = fn;
        },
      },
    };
    hookFn(plugin.configureServer).call(plugin, serverMock as never);
    expect(mw).toBeTypeOf("function");

    for (const fileName of GISCUS_THEME_FILES) {
      const headers: Record<string, string> = {};
      let body = "";
      const resObj = {
        statusCode: 0,
        setHeader: (k: string, v: string) => {
          headers[k.toLowerCase()] = v;
        },
        end: (b?: string) => {
          body = b ?? "";
        },
      };
      mw?.({ url: `/${fileName}`, method: "GET" }, resObj, () => {});
      expect(resObj.statusCode).toBe(200);
      expect(headers["content-type"]).toBe("text/css; charset=utf-8");
      expect(headers["access-control-allow-origin"]).toBe("*");
      expect(body).toBe(readText(`src/comments/${fileName}`));
    }

    let nextCalled = false;
    mw?.({ url: "/main.ts", method: "GET" }, { statusCode: 0, setHeader: () => {}, end: () => {} }, () => {
      nextCalled = true;
    });
    expect(nextCalled).toBe(true);
  });
});
