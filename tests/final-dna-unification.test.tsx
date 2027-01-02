import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { PromptStarters } from "../src/chat/PromptStarters.tsx";
import { DownloadButton } from "../src/elements/DownloadButton/DownloadButton.tsx";
import { FollowUp } from "../src/elements/FollowUp/FollowUp.tsx";
import { Pagination } from "../src/elements/Pagination/Pagination.tsx";
import { LocaleProvider } from "../src/i18n/context.tsx";
import { BTN_OUTLINE, BTN_PRIMARY } from "../src/styles/fragments.ts";

afterEach(cleanup);

describe("Pagination shared numeric cell core", () => {
  it("keeps identical active amber disc skin and border box geometry across compact/labeled", () => {
    for (const variant of ["compact", "labeled"] as const) {
      const { container, unmount } = render(
        <LocaleProvider locale="en">
          <Pagination page={3} pageCount={10} variant={variant} onPageChange={() => {}} />
        </LocaleProvider>,
      );
      const current = screen.getByText("3");
      const idle = screen.getByText("4");
      expect(current.getAttribute("aria-current")).toBe("page");
      expect(current.className).toContain("bg-accent-strong");
      expect(current.className).toContain("text-accent-contrast");
      expect(current.className).toContain("border");
      expect(idle.className).toContain("border");
      expect(current.className.includes("size-9")).toBe(variant === "labeled");
      expect(container.querySelectorAll("nav a, nav button").length).toBeGreaterThan(5);
      unmount();
    }
  });
});

describe("DownloadButton one amber stamp DNA", () => {
  it("gives solid and primary the exact same ink lift/press tracks while outline stays BTN_OUTLINE verbatim", () => {
    const { container } = render(
      <>
        <DownloadButton href="/a.zip" variant="primary">
          Primary
        </DownloadButton>
        <DownloadButton href="/a.zip" variant="solid">
          Solid
        </DownloadButton>
        <DownloadButton href="/a.zip" variant="outline">
          Outline
        </DownloadButton>
      </>,
    );
    const [primary, solid, outline] = Array.from(container.querySelectorAll("a")) as HTMLAnchorElement[];
    expect(primary!.className).toBe(BTN_PRIMARY);
    for (const cls of [
      "ink-stamp",
      "bg-accent-strong",
      "text-accent-contrast",
      "hover:-translate-y-px",
      "hover:shadow-pop",
    ]) {
      expect(solid!.className).toContain(cls);
    }
    expect(solid!.className).not.toContain("hover:bg-accent-strong-hover");
    expect(solid!.className).toContain("press-motion");
    expect(outline!.className).toBe(BTN_OUTLINE);
  });
});

describe("FollowUp and PromptStarters one shared header core", () => {
  it("renders identical header DOM in FollowUp list and chips and in PromptStarters stack and chips", () => {
    const onPick = vi.fn();
    const headers: string[] = [];
    for (const variant of ["list", "chips"] as const) {
      const { container, unmount } = render(
        <FollowUp questions={["Q1", "Q2"]} title="Next up" variant={variant} onPick={onPick} />,
      );
      const h3 = container.querySelector("h3")!;
      expect(h3.textContent).toBe("Next up");
      expect(h3.className).toBe("text-sm font-semibold text-ink");
      const headWrap = h3.parentElement!;
      expect(headWrap.querySelector("svg")).not.toBeNull();
      headers.push(headWrap.outerHTML);
      expect(container.querySelector("section")?.getAttribute("aria-label")).toBe("Next up");
      unmount();
    }
    expect(headers[0]).toBe(headers[1]);

    for (const variant of ["stack", "chips"] as const) {
      const { container, unmount } = render(
        <LocaleProvider locale="en">
          <PromptStarters items={["One", "Two"]} title="Try asking" variant={variant} onSelect={() => {}} />
        </LocaleProvider>,
      );
      expect(screen.getByRole("heading", { name: "Try asking" }).tagName).toBe("H3");
      expect(container.querySelector("h3")!.className).toBe("text-sm font-semibold text-ink");
      unmount();
    }

    const { container } = render(
      <LocaleProvider locale="en">
        <PromptStarters items={["One", "Two"]} title="" variant="chips" onSelect={() => {}} />
      </LocaleProvider>,
    );
    expect(container.querySelector("h2, h3")).toBeNull();
    expect(screen.queryByRole("heading")).toBeNull();
  });
});
