import { useCallback, useEffect, useState } from "react";

import {
  createThemeController,
  localStorageThemeStorage,
  type ThemeStorage,
  type ThemeStyle,
  watchSystemTheme,
} from "./theme.ts";
export interface UseThemeOptions {
  /** Persisted preference storage; defaults to localStorage("zj-theme") */
  storage?: ThemeStorage;
  /** Cycle order for the `cycle()` convenience — the full four-step family
   *  loop by default (auto → light → dark → black-OLED); pass a shorter
   *  order to drop a tier. */
  order?: ThemeStyle[];
}

export interface UseThemeResult {
  /** Current preference (auto / light / dark / black) */
  style: ThemeStyle;
  /** Resolved dark state (black implies dark) */
  dark: boolean;
  setStyle: (style: ThemeStyle) => void;
  /** Advance to the next preference in `order` (wraps around) */
  cycle: () => void;
}

/** React binding over the theme controller: keeps component state in sync with
 *  the html classes, persists the preference, and follows the system in auto
 *  mode. Mount once near the app root. */
export function useTheme({
  storage = localStorageThemeStorage(),
  order = ["auto", "light", "dark", "black"],
}: UseThemeOptions = {}): UseThemeResult {
  const controller = createThemeController(storage);
  const [style, setStyleState] = useState<ThemeStyle>(controller.readThemeStyle);
  // SSR-safe: no document on the server — the client effects below sync it up
  // right after hydration (html.dark is the single source of truth).
  const [dark, setDark] = useState(() =>
    typeof document === "undefined" ? false : document.documentElement.classList.contains("dark"),
  );

  const setStyle = useCallback(
    (next: ThemeStyle) => {
      controller.setThemeStyle(next);
      setStyleState(next);
    },
    [controller],
  );

  const cycle = useCallback(() => {
    const index = order.indexOf(style);
    setStyle(order[(index + 1) % order.length] ?? order[0] ?? "auto");
  }, [order, setStyle, style]);

  // Follow the system while in auto mode
  useEffect(() => watchSystemTheme(storage), [storage]);

  // html.dark is the single source of truth (system-follow also flips it)
  useEffect(() => {
    const root = document.documentElement;
    const observer = new MutationObserver(() => setDark(root.classList.contains("dark")));
    observer.observe(root, { attributeFilter: ["class"], attributes: true });
    return () => observer.disconnect();
  }, []);

  return { style, dark, setStyle, cycle };
}
