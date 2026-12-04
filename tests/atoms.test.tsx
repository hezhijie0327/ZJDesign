import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Avatar, Badge, Divider, Spinner } from "../src/components/index.ts";

afterEach(() => {
  cleanup();
});

describe("Avatar", () => {
  it("renders the first grapheme of the name on the accent-soft disc", () => {
    const { container } = render(<Avatar name="ZJ Studio" />);
    const disc = container.firstElementChild as HTMLElement;
    expect(disc.className).toContain("rounded-full");
    expect(disc.className).toContain("bg-accent-soft");
    expect(disc.textContent).toBe("Z");
    expect(screen.getByRole("img", { name: "ZJ Studio" })).not.toBeNull();
  });

  it("keeps the slot and shows the initial when the image fails", () => {
    const { container } = render(<Avatar name="He" src="/dead.png" />);
    const img = container.querySelector("img") as HTMLImageElement;
    expect(img).not.toBeNull();
    fireEvent.error(img);
    expect(container.querySelector("img")).toBeNull();
    expect(container.firstElementChild?.textContent).toBe("H");
    expect((container.firstElementChild as HTMLElement).className).toContain("size-8");
  });

  it("scales through the size ladder", () => {
    const { container, rerender } = render(<Avatar name="A" size="xs" />);
    expect((container.firstElementChild as HTMLElement).className).toContain("size-5");
    rerender(<Avatar name="A" size="lg" />);
    expect((container.firstElementChild as HTMLElement).className).toContain("size-10");
  });

  it("wears the accent identity face by default and the neutral group face on demand", () => {
    const { container, rerender } = render(<Avatar name="A" />);
    expect((container.firstElementChild as HTMLElement).className).toContain("bg-accent-soft");
    rerender(<Avatar name="A" tone="neutral" />);
    const cls = (container.firstElementChild as HTMLElement).className;
    expect(cls).toContain("bg-surface-2");
    expect(cls).not.toContain("bg-accent-soft");
  });
});

describe("Badge", () => {
  it("defaults to the soft neutral tone on the 12px status floor", () => {
    const { container } = render(<Badge>queued</Badge>);
    const chip = container.firstElementChild as HTMLElement;
    expect(chip.className).toContain("min-h-6");
    expect(chip.className).toContain("text-xs");
    expect(chip.className).toContain("bg-surface-2");
  });

  it("resolves the tone × variant matrix", () => {
    const { container, rerender } = render(
      <Badge tone="accent" variant="solid">
        go
      </Badge>,
    );
    expect((container.firstElementChild as HTMLElement).className).toContain("bg-accent-strong");
    rerender(
      <Badge tone="danger" variant="outline">
        fail
      </Badge>,
    );
    expect((container.firstElementChild as HTMLElement).className).toContain("border-danger/40");
    rerender(
      <Badge tone="ok" variant="soft">
        done
      </Badge>,
    );
    expect((container.firstElementChild as HTMLElement).className).toContain("bg-ok/10");
  });

  it("stays interactive-free (no hover states)", () => {
    const { container } = render(<Badge>state</Badge>);
    expect((container.firstElementChild as HTMLElement).className).not.toContain("hover:");
  });
});

describe("Spinner", () => {
  it("renders a decorative aria-hidden ring on the token-paced animation", () => {
    const { container } = render(<Spinner />);
    const ring = container.firstElementChild as HTMLElement;
    expect(ring.className).toContain("animate-spin-slow");
    expect(ring.getAttribute("aria-hidden")).toBe("true");
  });

  it("exposes the label as a status region", () => {
    render(<Spinner label="Loading" />);
    expect(screen.getByRole("status", { name: "Loading" })).not.toBeNull();
  });

  it("scales through the size ladder", () => {
    const { container } = render(<Spinner size={5} />);
    expect((container.firstElementChild as HTMLElement).className).toContain("size-5");
  });
});

describe("Divider", () => {
  it("renders the plain hairline as a separator", () => {
    const { container } = render(<Divider />);
    const el = container.firstElementChild as HTMLElement;
    expect(el.getAttribute("role")).toBe("separator");
    expect(el.className).toContain("h-px");
    expect(el.className).toContain("bg-line");
  });

  it("renders the centered META label variant", () => {
    render(<Divider label="Today" />);
    expect(screen.getByText("Today").className).toContain("font-mono");
    expect(document.querySelectorAll("[role='separator'] span").length).toBe(3);
  });

  it("renders the vertical toolbar tier", () => {
    const { container } = render(<Divider orientation="vertical" />);
    const el = container.firstElementChild as HTMLElement;
    expect(el.className).toContain("w-px");
    expect(el.getAttribute("aria-orientation")).toBe("vertical");
  });
});
