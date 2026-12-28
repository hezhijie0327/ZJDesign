import { cleanup, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useIsMac } from "../src/hooks/useIsMac.ts";

function Probe() {
  const isMac = useIsMac();
  return <span>{isMac ? "⌘" : "Ctrl"}</span>;
}

function stubPlatform(platform: string, userAgent?: string): void {
  vi.spyOn(navigator, "platform", "get").mockReturnValue(platform);
  if (userAgent !== undefined) vi.spyOn(navigator, "userAgent", "get").mockReturnValue(userAgent);
}

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("useIsMac", () => {
  it("reads false on non-Apple platforms (jsdom default)", () => {
    render(<Probe />);
    expect(screen.getByText("Ctrl")).toBeTruthy();
  });

  it("reads navigator.platform on Apple hardware", () => {
    stubPlatform("MacIntel");
    render(<Probe />);
    expect(screen.getByText("⌘")).toBeTruthy();
  });

  it("falls back to the user agent when platform is hidden", () => {
    stubPlatform(
      "",
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15",
    );
    render(<Probe />);
    expect(screen.getByText("⌘")).toBeTruthy();
  });

  it("keeps SSR output on the server snapshot (Ctrl) even for Apple clients", () => {
    stubPlatform("MacIntel");
    const html = renderToString(<Probe />);
    expect(html).toContain("Ctrl");
    expect(html).not.toContain("⌘");
  });
});
