import { useCallback, useEffect, useMemo, useSyncExternalStore } from "react";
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

/* Shared store wiring: one MutationObserver + storage listener for all hook
 * instances. useSyncExternalStore's getServerSnapshot ("auto" / false) matches
 * SSR markup during hydration so explicit saved themes never cause #418, while
 * pure client roots (createRoot) read the live client snapshot on first paint. */
const themeListeners = new Set<() => void>();
let sharedObserver: MutationObserver | null = null;

function emitThemeChange(): void {
  for (const listener of themeListeners) listener();
}

function onStorageEvent(): void {
  emitThemeChange();
}

function subscribeTheme(listener: () => void): () => void {
  themeListeners.add(listener);
  if (themeListeners.size === 1 && typeof document !== "undefined") {
    sharedObserver = new MutationObserver(() => emitThemeChange());
    sharedObserver.observe(document.documentElement, {
      attributeFilter: ["class", "data-theme-mode"],
      attributes: true,
    });
    window.addEventListener("storage", onStorageEvent);
  }
  return () => {
    themeListeners.delete(listener);
    if (themeListeners.size === 0) {
      sharedObserver?.disconnect();
      sharedObserver = null;
      if (typeof window !== "undefined") window.removeEventListener("storage", onStorageEvent);
    }
  };
}

const getServerStyle = (): ThemeStyle => "auto";
const getServerDark = (): boolean => false;

/** React binding over the theme controller: keeps component state in sync with
 *  the html classes, persists the preference, and follows the system in auto
 *  mode. Hydration-safe via getServerSnapshot (SSR frame matches auto; client
 *  applies stored preference immediately after hydration before paint). */
export function useTheme({ storage = DEFAULT_STORAGE, order = DEFAULT_ORDER }: UseThemeOptions = {}): UseThemeResult {
  const controller = useMemo(() => createThemeController(storage), [storage]);

  const getStyleSnapshot = useCallback(() => controller.readThemeStyle(), [controller]);
  const getDarkSnapshot = useCallback(
    () => (typeof document === "undefined" ? false : document.documentElement.classList.contains("dark")),
    [],
  );

  const style = useSyncExternalStore(subscribeTheme, getStyleSnapshot, getServerStyle);
  const dark = useSyncExternalStore(subscribeTheme, getDarkSnapshot, getServerDark);

  const setStyle = useCallback(
    (next: ThemeStyle) => {
      controller.setThemeStyle(next);
      emitThemeChange();
    },
    [controller],
  );

  const cycle = useCallback(() => {
    const current = controller.readThemeStyle();
    setStyle(nextThemeStyle(current, order));
  }, [controller, order, setStyle]);

  // Follow the system while in auto mode
  useEffect(() => watchSystemTheme(storage), [storage]);

  return { style, dark, setStyle, cycle };
}
