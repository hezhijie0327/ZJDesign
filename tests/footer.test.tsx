import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { AppShell, Footer } from "../src/layout/index.ts";

afterEach(() => {
  cleanup();
});

describe("Footer", () => {
  it("renders the single family hairline-topped centered band", () => {
    render(
      <Footer>
        <p>© 2026 Zhijie Online</p>
      </Footer>,
    );
    const footer = screen.getByRole("contentinfo");
    expect(footer.className).toContain("border-t");
    expect(footer.className).toContain("border-line/80");
    expect(footer.className).toContain("bg-bg");
    expect(footer.className).toContain("pb-[env(safe-area-inset-bottom)]");

    const inner = footer.firstElementChild;
    expect(inner?.className).toContain("max-w-7xl");
    expect(inner?.className).toContain("text-center");
    expect(inner?.className).toContain("text-xs");
    expect(inner?.className).toContain("text-ink-3");
    expect(screen.getByText("© 2026 Zhijie Online")).toBeTruthy();
  });

  it("merges caller className overrides via cn()", () => {
    render(<Footer className="mt-4">© 2026</Footer>);
    expect(screen.getByRole("contentinfo").className).toContain("mt-4");
  });

  it("renders the standard family copyright line by default", () => {
    render(<Footer />);
    expect(screen.getByRole("contentinfo").textContent).toMatch(/^© \d{4} Zhijie Online$/);
  });

  it("renders a custom copyright holder from the copyright prop", () => {
    render(<Footer copyright="Acme" />);
    expect(screen.getByRole("contentinfo").textContent).toMatch(/^© \d{4} Acme$/);
  });

  it("ships an empty band body when copyright is null", () => {
    render(<Footer copyright={null} />);
    expect(screen.getByRole("contentinfo").textContent).toBe("");
  });

  it("prefers children over the copyright line", () => {
    render(
      <Footer copyright="Zhijie Online">
        <p>custom body</p>
      </Footer>,
    );
    expect(screen.getByRole("contentinfo").textContent).toBe("custom body");
  });

  it("mounts inside AppShell when footer is provided", () => {
    render(
      <AppShell footer={<p>© 2026 ZJKVM</p>}>
        <div>Body</div>
      </AppShell>,
    );
    expect(screen.getByRole("contentinfo").textContent).toBe("© 2026 ZJKVM");
  });

  it("mounts the standard copyright band inside AppShell by default", () => {
    render(
      <AppShell>
        <div>Body</div>
      </AppShell>,
    );
    expect(screen.getByRole("contentinfo").textContent).toMatch(/^© \d{4} Zhijie Online$/);
  });

  it("omits the AppShell footer when footerCopyright is null", () => {
    render(
      <AppShell footerCopyright={null}>
        <div>Body</div>
      </AppShell>,
    );
    expect(screen.queryByRole("contentinfo")).toBeNull();
  });

  it("omits the AppShell footer in fullBleed mode", () => {
    render(
      <AppShell fullBleed>
        <div>Body</div>
      </AppShell>,
    );
    expect(screen.queryByRole("contentinfo")).toBeNull();
  });

  it("renders no header at all when header={false} (immersive chrome hosts)", () => {
    const { container } = render(
      <AppShell fullBleed header={false} skipLabel="Skip">
        <div>Body</div>
      </AppShell>,
    );
    expect(container.querySelector("header, nav")).toBeNull();
    expect(screen.getByRole("main").textContent).toBe("Body");
    expect(screen.getByRole("link", { name: "Skip" })).toBeTruthy();
  });
});
