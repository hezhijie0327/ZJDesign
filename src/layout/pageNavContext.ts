import {
  createContext,
  createElement,
  type MouseEvent,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import type { TocItem } from "./TableOfContents.tsx";

const RAIL_STORAGE_KEY = "zj-toc-rail";

export interface PageNavContextValue {
  /** Desktop (`lg+`) TOC rail visibility (default true, remembered in sessionStorage). */
  railOpen: boolean;
  setRailOpen: (open: boolean) => void;
  /** Number of mounted desktop TOC rails (decides hide-rail vs popover behavior). */
  railCount: number;
  /** Register a mounted desktop TOC rail; returns its unregister cleanup. */
  registerRail: () => () => void;
  /** Explicit outline supplied by the page's rail owner (overrides DOM auto-collection in the shell dock). */
  tocItems: TocItem[] | null;
  setTocItems: (items: TocItem[] | null) => void;
  /** Custom outline item click handler registered by the rail owner (used by PageNavDock popover). */
  tocOnSelect: ((id: string, event: MouseEvent<HTMLAnchorElement>) => void) | undefined;
  setTocOnSelect: (fn: ((id: string, event: MouseEvent<HTMLAnchorElement>) => void) | undefined) => void;
  /** Mounted PageNavDock count — TableOfContents `collapse` avoids a second fixed FAB when > 0. */
  dockCount: number;
  /** Register a mounted PageNavDock; returns its unregister cleanup. */
  registerDock: () => () => void;
  popoverOpen: boolean;
  setPopoverOpen: (open: boolean) => void;
}

const pageNavContext = createContext<PageNavContextValue | null>(null);

/** Shared page-navigation state for a shell (AppShell, custom app shell, or
 *  Drawer body) so one `PageNavDock` and the page's desktop TOC rail agree on
 *  rail visibility, outline items and popover open state. */
export function PageNavProvider({ children }: { children: ReactNode }) {
  const [railOpen, setRailOpenState] = useState(true);
  const [railCount, setRailCount] = useState(0);
  const [tocItems, setTocItems] = useState<TocItem[] | null>(null);
  const [tocOnSelectState, setTocOnSelectState] = useState<
    ((id: string, event: MouseEvent<HTMLAnchorElement>) => void) | undefined
  >(undefined);
  const [dockCount, setDockCount] = useState(0);
  const [popoverOpen, setPopoverOpen] = useState(false);

  const setTocOnSelect = useCallback((fn: ((id: string, event: MouseEvent<HTMLAnchorElement>) => void) | undefined) => {
    setTocOnSelectState(() => fn);
  }, []);
  const registerDock = useCallback(() => {
    setDockCount((n) => n + 1);
    return () => setDockCount((n) => Math.max(0, n - 1));
  }, []);

  // SSR-safe: restore session preference after hydration so server and first
  // client render both render the default open rail.
  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(RAIL_STORAGE_KEY) === "0") setRailOpenState(false);
    } catch {
      // storage unavailable (private mode) -> keep in-memory state only
    }
  }, []);

  const setRailOpen = useCallback((open: boolean) => {
    setRailOpenState(open);
    try {
      window.sessionStorage.setItem(RAIL_STORAGE_KEY, open ? "1" : "0");
    } catch {
      // storage unavailable -> keep in-memory state only
    }
  }, []);

  const registerRail = useCallback(() => {
    setRailCount((n) => n + 1);
    return () => setRailCount((n) => Math.max(0, n - 1));
  }, []);

  const value = useMemo<PageNavContextValue>(
    () => ({
      railOpen,
      setRailOpen,
      railCount,
      registerRail,
      tocItems,
      setTocItems,
      tocOnSelect: tocOnSelectState,
      setTocOnSelect,
      dockCount,
      registerDock,
      popoverOpen,
      setPopoverOpen,
    }),
    [
      railOpen,
      setRailOpen,
      railCount,
      registerRail,
      tocItems,
      tocOnSelectState,
      setTocOnSelect,
      dockCount,
      registerDock,
      popoverOpen,
    ],
  );

  return createElement(pageNavContext.Provider, { value }, children);
}

/** Read the surrounding `PageNavProvider` (null when rendered outside one). */
export function usePageNav(): PageNavContextValue | null {
  return useContext(pageNavContext);
}
