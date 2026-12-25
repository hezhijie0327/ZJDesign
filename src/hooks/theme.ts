/** Light/dark theme: class strategy (html.dark / html.black), preference kept in a
 *  pluggable storage (localStorage by default, cookie for server-rendered apps),
 *  auto follows the system. Palette transitions are handled by CSS (@property
 *  registration in tokens.css + the html transition in behaviors.css); this module
 *  only flips class names, opens the transition stand-down window, and provides the
 *  anti-flash (FOUC prevention) pre-paint inline script.
 *
 *  Family provenance: byte-compatible with the ZJBlog/ZJKVM theme.ts contract;
 *  the .black OLED tier follows ZJSearch. */

export type ThemeStyle = "auto" | "light" | "dark" | "black";

/** theme-color (browser UI / PWA title bar) takes the page background */
export const THEME_COLOR_LIGHT = "#f6f5f2";
export const THEME_COLOR_DARK = "#161512";
export const THEME_COLOR_BLACK = "#000000";

/** Read/write adapter for the persisted preference. */
export interface ThemeStorage {
  read: () => string | null;
  write: (value: string) => void;
}

/** localStorage adapter (default; key follows the family contract). */
export function localStorageThemeStorage(key = "zj-theme"): ThemeStorage {
  return {
    read: () => {
      try {
        return localStorage.getItem(key);
      } catch {
        // localStorage unavailable (private mode etc.) — treat as auto
        return null;
      }
    },
    write: (value) => {
      try {
        localStorage.setItem(key, value);
      } catch {
        // ignore write failures
      }
    },
  };
}

/** Cookie adapter (ZJSearch contract: server renders the first paint, so the
 *  preference must ride the request). Value names follow the `simple_style`
 *  cookie. */
export function cookieThemeStorage(key = "simple_style", days = 365): ThemeStorage {
  return {
    read: () => {
      const match = document.cookie.match(new RegExp(`(?:^|; )${key}=([^;]*)`));
      return match?.[1] ? decodeURIComponent(match[1]) : null;
    },
    write: (value) => {
      // biome-ignore lint/suspicious/noDocumentCookie: family contract for server-rendered themes (ZJSearch simple_style)
      document.cookie = `${key}=${encodeURIComponent(value)}; max-age=${days * 86400}; path=/; samesite=lax`;
    },
  };
}

function isThemeStyle(value: string | null): value is Exclude<ThemeStyle, "auto"> {
  return value === "light" || value === "dark" || value === "black";
}

let paletteAnimTimer: number | undefined;

function resolvedDark(style: ThemeStyle): boolean {
  return (
    style === "dark" ||
    style === "black" ||
    (style === "auto" && window.matchMedia("(prefers-color-scheme: dark)").matches)
  );
}

/** Collapse the theme-color metas in head to the resolved value: the first drops its
 *  media attribute and gets the actual background color, the rest are removed. Idempotent —
 *  both the pre-paint bootstrap and every palette flip go through here. */
function syncThemeColorMeta(dark: boolean, black: boolean): void {
  const metas = document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]');
  const primary = metas.item(0);
  if (!primary) {
    return;
  }
  primary.removeAttribute("media");
  primary.setAttribute("content", black ? THEME_COLOR_BLACK : dark ? THEME_COLOR_DARK : THEME_COLOR_LIGHT);
  metas.forEach((meta, index) => {
    if (index > 0) {
      meta.remove();
    }
  });
}

export function createThemeController(storage: ThemeStorage = localStorageThemeStorage()) {
  const readThemeStyle = (): ThemeStyle => {
    const value = storage.read();
    return isThemeStyle(value) ? value : "auto";
  };
  const applyThemeStyle = (style: ThemeStyle) => {
    const dark = resolvedDark(style);
    const root = document.documentElement;
    /* On a real class flip, open a ~350ms stand-down window (.zjs-palette-anim):
       elements with private transition-colors (chips, buttons) would otherwise
       chase the interpolating tokens and visibly lag the rest of the page.
       No-op when the classes already match; reduced-motion users get no
       transition. */
    const changing =
      root.classList.contains("dark") !== dark || root.classList.contains("black") !== (style === "black");
    if (changing && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.add("zjs-palette-anim");
      window.clearTimeout(paletteAnimTimer);
      paletteAnimTimer = window.setTimeout(() => root.classList.remove("zjs-palette-anim"), 350);
    }
    root.classList.toggle("dark", dark);
    root.classList.toggle("black", style === "black");
    // Pure presentational logic such as icon visibility keys off this attribute
    // (CSS-driven, correct from pre-paint, no JS state needed)
    root.setAttribute("data-theme-mode", style);
    // Browser UI (the PWA title bar after install) follows the live palette
    syncThemeColorMeta(dark, style === "black");
  };
  return {
    storage,
    readThemeStyle,
    applyThemeStyle,
    /** Persist the preference, then apply it (classes + meta). */
    setThemeStyle(style: ThemeStyle) {
      storage.write(style);
      applyThemeStyle(style);
    },
  };
}

const defaultController = /* @__PURE__ */ createThemeController();

export const readThemeStyle = defaultController.readThemeStyle;
export const applyThemeStyle = defaultController.applyThemeStyle;
export const setThemeStyle = defaultController.setThemeStyle;

/** Advance a preference along a cycle order (default: the four-state loop
 *  including the OLED tier; pass a three-step order for black-less UIs). */
export function nextThemeStyle(
  style: ThemeStyle,
  order: ThemeStyle[] = ["auto", "light", "dark", "black"],
): ThemeStyle {
  const index = order.indexOf(style);
  return order[(index + 1) % order.length] ?? "auto";
}

/** In auto mode, follow the system light/dark switch in real time.
 *  Returns an unsubscribe function (call it on teardown). */
export function watchSystemTheme(storage: ThemeStorage = localStorageThemeStorage()): () => void {
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  const onChange = () => {
    const controller = createThemeController(storage);
    if (controller.readThemeStyle() === "auto") {
      controller.applyThemeStyle("auto");
    }
  };
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/** Subscribe to the dark state (html.dark is the single source of truth; both in-site
 *  toggles and system-follow flip it). Returns an unsubscribe function. Heavy theme
 *  dependencies (giscus iframe / mermaid re-render) hook in here — do not attach your own
 *  MutationObserver. */
export function watchThemeDark(onChange: (dark: boolean) => void): () => void {
  const root = document.documentElement;
  const observer = new MutationObserver(() => onChange(root.classList.contains("dark")));
  observer.observe(root, { attributeFilter: ["class"], attributes: true });
  return () => {
    observer.disconnect();
  };
}

/** Resolved palette tier (auto resolves via html.dark / html.black classes). */
export type ThemeTier = "light" | "dark" | "black";

/** Read the active tier from html classes (`.black` layers on `.dark`). */
export function resolveThemeTier(root: Element = document.documentElement): ThemeTier {
  if (root.classList.contains("black")) return "black";
  return root.classList.contains("dark") ? "dark" : "light";
}

/** Subscribe to the three-tier palette (light / dark / black-OLED), e.g. giscus
 *  theme stylesheet swap. Fires on html class changes; initial read via
 *  `resolveThemeTier()` (same semantics as `watchThemeDark`). */
export function watchThemeTier(onChange: (tier: ThemeTier) => void): () => void {
  const root = document.documentElement;
  const observer = new MutationObserver(() => onChange(resolveThemeTier(root)));
  observer.observe(root, { attributeFilter: ["class"], attributes: true });
  return () => {
    observer.disconnect();
  };
}

/** Inline script for the prerendered HTML <head>: attaches .dark / .black and
 *  data-theme-mode before the first frame to prevent light/dark and icon flashes;
 *  under an explicit theme it also collapses the theme-color meta (auto keeps the
 *  media pair and follows the system natively). localStorage contract. */
export const THEME_BOOTSTRAP = `(function(){try{var s=localStorage.getItem("zj-theme");if(s!=="light"&&s!=="dark"&&s!=="black")s="auto";var d=s==="dark"||s==="black"||(s==="auto"&&window.matchMedia("(prefers-color-scheme: dark)").matches);var r=document.documentElement;if(d)r.classList.add("dark");if(s==="black")r.classList.add("black");r.setAttribute("data-theme-mode",s);if(s!=="auto"){var m=document.querySelectorAll('meta[name="theme-color"]');if(m.length>0){m[0].removeAttribute("media");m[0].setAttribute("content",s==="black"?"${THEME_COLOR_BLACK}":d?"${THEME_COLOR_DARK}":"${THEME_COLOR_LIGHT}");for(var i=1;i<m.length;i++)m[i].remove();}}}catch(e){}})();`;
