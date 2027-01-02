import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { useState } from "react";
import { afterEach, describe, expect, it } from "vitest";
import { AnswerToc } from "../src/ai/render/report/AnswerToc.tsx";
import { StatusChip } from "../src/atoms/StatusChip/StatusChip.tsx";
import { Tag } from "../src/atoms/Tag/Tag.tsx";
import { SectionHeading } from "../src/elements/SectionHeading/SectionHeading.tsx";

afterEach(cleanup);

describe("SectionHeading shared variant DNA", () => {
  it("shares level typography, eyebrow skin, scroll-mt-20, className on root and clean heading accessible name across rule/plain", () => {
    for (const variant of ["rule", "plain"] as const) {
      const view = render(
        <SectionHeading
          id={`sec-${variant}`}
          level={2}
          variant={variant}
          eyebrow="01"
          en="SECTION"
          hint="12"
          title="Title"
          className="custom-root-marker"
        />,
      );
      const h2 = screen.getByRole("heading", { name: "Title" });
      expect(h2.id).toBe(`sec-${variant}`);
      expect(h2.className).toContain("scroll-mt-20");
      expect(h2.className).toContain("font-serif");
      expect(h2.className).toContain("tracking-tight");
      expect(h2.className).toContain("font-semibold");
      expect(h2.textContent).toBe("Title");
      expect(h2.textContent).not.toContain("12");
      const eyebrowEl = screen.getByText("01");
      expect(eyebrowEl.className).toContain("text-accent");
      expect(eyebrowEl.className).toContain("font-mono");
      expect(view.container.firstElementChild!.classList.contains("custom-root-marker")).toBe(true);
      view.unmount();
    }
  });

  it("keeps level 1 bold weight and level 2 as override contract", () => {
    render(<SectionHeading level={1} title="Page" />);
    expect(screen.getByRole("heading", { name: "Page" }).tagName).toBe("H1");
    expect(screen.getByRole("heading", { name: "Page" }).className).toContain("font-bold");
    cleanup();
    render(<SectionHeading level={2} as="h3" title="Nested" />);
    expect(screen.getByRole("heading", { name: "Nested" }).tagName).toBe("H3");
  });
});

describe("Atom label/status hygiene", () => {
  it("Tag with icon applies gap so icon never touches label", () => {
    const { container } = render(<Tag icon={<span data-testid="ic" />}>Label</Tag>);
    expect(container.firstElementChild!.className).toContain("gap-1");
  });

  it("StatusChip defaults stay passive and exact while supporting optional title/ariaLabel/className", () => {
    const { container, rerender } = render(<StatusChip tone="ok" text="Connected" />);
    const el = container.firstElementChild as HTMLElement;
    expect(el.getAttribute("aria-label")).toBe("Connected");
    expect(el.hasAttribute("title")).toBe(false);
    expect(el.className).not.toContain("hover:");

    rerender(<StatusChip tone="demo" text="LED" title="Link active" ariaLabel="LED on" className="mt-2" />);
    expect(el.getAttribute("aria-label")).toBe("LED on");
    expect(el.getAttribute("title")).toBe("Link active");
    expect(el.classList.contains("mt-2")).toBe(true);
    expect(el.firstElementChild!.tagName).toBe("SPAN");
  });
});

function AnswerTocHost() {
  const [scope, setScope] = useState<HTMLDivElement | null>(null);
  return (
    <div>
      <div ref={setScope}>
        <h2>First heading</h2>
        <h2>Second heading</h2>
        <h2>Third heading</h2>
      </div>
      {scope ? <AnswerToc markdown="" scopeRef={{ current: scope }} minItems={2} /> : null}
    </div>
  );
}

describe("AnswerToc shared TocList DNA and native modifier links", () => {
  it("renders shared left rail TocList and lets Cmd/Ctrl clicks stay native without preventDefault", async () => {
    const view = render(<AnswerTocHost />);
    await waitFor(() => expect(view.container.querySelectorAll('a[href^="#"]').length).toBeGreaterThanOrEqual(3));
    const links = view.container.querySelectorAll('a[href^="#"]');
    const first = links[0] as HTMLAnchorElement;
    expect(first.className).toContain("border-l");
    expect(first.className).not.toContain("border-s-2");
    expect(view.container.querySelector(".liquid-indicator")).not.toBeNull();

    const nativeEvent = new MouseEvent("click", { bubbles: true, cancelable: true, metaKey: true });
    first.dispatchEvent(nativeEvent);
    expect(nativeEvent.defaultPrevented).toBe(false);
  });
});
