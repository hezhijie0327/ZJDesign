import { useCallback, useEffect, useMemo, useState } from "react";
import type { ThemeStorage, ThemeStyle } from "./theme.ts";
import { createThemeController, localStorageThemeStorage, nextThemeStyle, watchSystemTheme } from "./theme.ts";

const DEFAULT_STORAGE: ThemeStorage = localStorageThemeStorage();
const DEFAULT_ORDER: ThemeStyle[] = ["auto", "light", "dark", "black"];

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
  /** Advance to the next preference in `order` (wraps around); reads the
   *  live persisted preference so rapid back-to-back clicks never repeat */
  cycle: () => void;
}

/** React binding over the theme controller: keeps component state in sync with
 *  the html classes, persists the preference, and follows the system in auto
 *  mode. Mount once near the app root. */
export function useTheme({ storage = DEFAULT_STORAGE, order = DEFAULT_ORDER }: UseThemeOptions = {}): UseThemeResult {
  const controller = useMemo(() => createThemeController(storage), [storage]);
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
    const current = controller.readThemeStyle();
    setStyle(nextThemeStyle(current, order));
  }, [controller, order, setStyle]);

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
