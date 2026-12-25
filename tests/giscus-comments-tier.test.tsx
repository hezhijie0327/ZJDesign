import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GiscusComments } from "../src/comments/GiscusComments.tsx";
import { resolveThemeTier, watchThemeTier } from "../src/hooks/theme.ts";

vi.mock("@giscus/react", () => ({
  default: (props: { theme: string }) => <div data-testid="giscus-widget-mock" data-theme={props.theme} />,
}));

const CONFIG = {
  repo: "hezhijie0327/ZJGiscus",
  repoId: "R_kgDOVj8x_A",
  category: "Announcements",
  categoryId: "DIC_kwDOVj8x_M4DKcp_",
} as const;

class ImmediateIntersectingObserver {
  constructor(private readonly cb: IntersectionObserverCallback) {}
  observe() {
    this.cb([{ isIntersecting: true } as IntersectionObserverEntry], this as unknown as IntersectionObserver);
  }
  unobserve() {}
  disconnect() {}
}

describe("GiscusComments three-tier theme sync", () => {
  beforeEach(() => {
    document.documentElement.className = "";
    vi.stubGlobal("IntersectionObserver", ImmediateIntersectingObserver);
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    document.documentElement.className = "";
  });

  it("swaps light / dark / black-OLED stylesheet URLs without remounting the widget", async () => {
    render(<GiscusComments {...CONFIG} routeKey="/demo" />);
    const el = screen.getByTestId("giscus-widget-mock");
    const origin = window.location.origin;
    expect(el.getAttribute("data-theme")).toBe(`${origin}/giscus-light.css`);

    await act(async () => {
      document.documentElement.classList.add("dark");
      await Promise.resolve();
    });
    expect(screen.getByTestId("giscus-widget-mock").getAttribute("data-theme")).toBe(`${origin}/giscus-dark.css`);

    await act(async () => {
      // .black layers on .dark (theme.ts applyThemeStyle contract)
      document.documentElement.classList.add("black");
      await Promise.resolve();
    });
    expect(screen.getByTestId("giscus-widget-mock").getAttribute("data-theme")).toBe(`${origin}/giscus-black.css`);
    // Same DOM node throughout -> iframe never remounts -> drafts survive
    expect(screen.getByTestId("giscus-widget-mock")).toBe(el);

    await act(async () => {
      document.documentElement.classList.remove("dark", "black");
      await Promise.resolve();
    });
    expect(screen.getByTestId("giscus-widget-mock").getAttribute("data-theme")).toBe(`${origin}/giscus-light.css`);
    expect(screen.getByTestId("giscus-widget-mock")).toBe(el);
  });

  it("keeps themeFor's boolean dark callback contract (true for dark and black)", async () => {
    const themeFor = vi.fn((dark: boolean) => `https://themes.example/${dark ? "d" : "l"}.css`);
    render(<GiscusComments {...CONFIG} routeKey="/demo" themeFor={themeFor} />);
    expect(themeFor).toHaveBeenLastCalledWith(false);

    await act(async () => {
      document.documentElement.classList.add("dark", "black");
      await Promise.resolve();
    });
    expect(themeFor).toHaveBeenLastCalledWith(true);
    expect(screen.getByTestId("giscus-widget-mock").getAttribute("data-theme")).toBe("https://themes.example/d.css");
  });

  it("resolveThemeTier and watchThemeTier report the layered black tier correctly", async () => {
    const root = document.documentElement;
    expect(resolveThemeTier()).toBe("light");
    const seen: string[] = [];
    const stop = watchThemeTier((t) => seen.push(t));
    root.classList.add("dark");
    root.classList.add("black");
    await new Promise((r) => setTimeout(r, 10));
    stop();
    expect(resolveThemeTier()).toBe("black");
    expect(seen.at(-1)).toBe("black");
  });
});
