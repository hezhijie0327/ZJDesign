import { beforeEach, describe, expect, it } from "vitest";

import {
  applyThemeStyle,
  localStorageThemeStorage,
  readThemeStyle,
  setThemeStyle,
  THEME_BOOTSTRAP,
  watchThemeDark,
} from "../src/hooks/theme.ts";

// vitest setup.ts stubs matchMedia globally; reset test state here
beforeEach(() => {
  localStorage.clear();
  document.documentElement.className = "";
  document.documentElement.removeAttribute("data-theme-mode");
});

describe("theme controller", () => {
  it("defaults to auto", () => {
    expect(readThemeStyle()).toBe("auto");
  });

  it("persists the preference via setThemeStyle (applyThemeStyle is pure)", () => {
    applyThemeStyle("dark");
    expect(localStorage.getItem("zj-theme")).toBe(null); // pure apply does not write
    setThemeStyle("dark");
    expect(readThemeStyle()).toBe("dark");
    expect(localStorage.getItem("zj-theme")).toBe("dark");
  });

  it("toggles the html.dark class and data-theme-mode", () => {
    applyThemeStyle("dark");
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(document.documentElement.getAttribute("data-theme-mode")).toBe("dark");

    applyThemeStyle("light");
    expect(document.documentElement.classList.contains("dark")).toBe(false);
    expect(document.documentElement.getAttribute("data-theme-mode")).toBe("light");
  });

  it("black implies dark, both classes applied", () => {
    applyThemeStyle("black");
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(document.documentElement.classList.contains("black")).toBe(true);
    expect(document.documentElement.getAttribute("data-theme-mode")).toBe("black");

    applyThemeStyle("dark");
    expect(document.documentElement.classList.contains("black")).toBe(false);
    expect(document.documentElement.classList.contains("dark")).toBe(true);
  });

  it("auto stays light under a light system preference", () => {
    applyThemeStyle("auto");
    expect(document.documentElement.classList.contains("dark")).toBe(false);
  });

  it("watchThemeDark fires on class flips and unsubscribes", async () => {
    const seen: boolean[] = [];
    const unsubscribe = watchThemeDark((dark) => seen.push(dark));
    applyThemeStyle("dark");
    // MutationObserver callbacks run as microtasks — flush before asserting
    await new Promise((resolve) => setTimeout(resolve, 0));
    applyThemeStyle("light");
    await new Promise((resolve) => setTimeout(resolve, 0));
    unsubscribe();
    applyThemeStyle("dark");
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(seen).toStrictEqual([true, false]);
  });

  it("custom storage adapter is honored", () => {
    const storage = localStorageThemeStorage("custom-key");
    storage.write("dark");
    expect(storage.read()).toBe("dark");
    expect(localStorage.getItem("zj-theme")).toBe(null); // default key untouched
  });

  it("bootstrap script attaches the dark class pre-paint", () => {
    localStorage.setItem("zj-theme", "dark");
    new Function(THEME_BOOTSTRAP)();
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(document.documentElement.getAttribute("data-theme-mode")).toBe("dark");
  });
});
