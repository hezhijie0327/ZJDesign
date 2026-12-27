import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { LinkComponent } from "../src/atoms/BareLink/BareLink.tsx";
import { NoteRow, PaperSheet } from "../src/paper/index.ts";

afterEach(() => {
  cleanup();
});

describe("PaperSheet", () => {
  it("renders the note body with children", () => {
    render(
      <PaperSheet list>
        <p>rows</p>
      </PaperSheet>,
    );
    const sheet = document.querySelector(".paper-note");
    expect(sheet).not.toBeNull();
    expect(sheet?.textContent).toBe("rows");
    expect(sheet?.className).toContain("divide-y");
  });

  it("applies the deterministic tilt classes", () => {
    const { rerender } = render(<PaperSheet tilt="ccw">x</PaperSheet>);
    expect(document.querySelector(".relative")?.className).toContain("-rotate-[0.35deg]");
    rerender(<PaperSheet tilt="cw">x</PaperSheet>);
    expect(document.querySelector(".relative")?.className).toContain("rotate-[0.35deg]");
    expect(document.querySelector(".relative")?.className).not.toContain("-rotate");
    rerender(<PaperSheet>x</PaperSheet>);
    expect(document.querySelector(".relative")?.className).not.toContain("rotate-");
  });

  it("renders the tape with the accent tint and the seed-driven style", () => {
    render(
      <PaperSheet tape={{ className: "w-32", corner: "center", seed: "s1" }}>
        <p>x</p>
      </PaperSheet>,
    );
    const tape = document.querySelector(".pointer-events-none");
    expect(tape).not.toBeNull();
    expect(tape?.className).toContain("bg-accent-soft/80");
    expect(tape?.className).toContain("w-32");
    expect(tape?.getAttribute("style")).not.toBe("");
  });

  it("omits the tape when not requested", () => {
    render(<PaperSheet>x</PaperSheet>);
    expect(document.querySelector(".pointer-events-none")).toBeNull();
  });
});

describe("NoteRow", () => {
  const capture = vi.fn(
    (props: { href: string; children?: React.ReactNode; className?: string }) =>
      (
        <a className={props.className} href={props.href}>
          {props.children}
        </a>
      ) as React.ReactNode,
  );

  it("renders date, title and the trailing arrow through the host link", () => {
    render(<NoteRow date="2026-01-02" href="/blogs/a/" linkComponent={capture as LinkComponent} title="Hello" />);
    expect(capture).toHaveBeenCalled();
    expect(screen.getByText("Hello")).not.toBeNull();
    const time = document.querySelector("time");
    expect(time?.getAttribute("datetime")).toBe("2026-01-02");
    expect(time?.textContent).toContain("2026");
    expect(document.querySelector("svg")).not.toBeNull();
  });

  it("renders the date range end inside the desktop-only span", () => {
    render(<NoteRow date="2026-01-02" dateEnd="2026-01-05" href="/travels/a/" title="Trip" />);
    const range = document.querySelector("time span");
    expect(range?.className).toContain("hidden sm:inline");
    expect(range?.textContent).toContain("–");
  });

  it("marks locked and deck states with screen-reader labels and icons", () => {
    render(<NoteRow date="2026-01-02" deck href="/blogs/a/" locked title="Secret" />);
    expect(screen.getByText("(Locked)")).not.toBeNull();
    expect(screen.getByText("(Slides)")).not.toBeNull();
    expect(document.querySelectorAll("svg").length).toBe(3);
  });

  it("accepts custom labels and hides the category chip on small screens", () => {
    render(
      <NoteRow
        category="Notes"
        date="2026-01-02"
        href="/blogs/a/"
        labels={{ deck: "Deck!", locked: "Sealed!" }}
        locked
        title="T"
      />,
    );
    expect(screen.getByText("(Sealed!)")).not.toBeNull();
    const chip = screen.getByText("Notes");
    expect(chip.className).toContain("hidden shrink-0 sm:inline-flex");
  });
});
