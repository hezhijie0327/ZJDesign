import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ThinkPane } from "../src/matter/run/ThinkPane.tsx";

afterEach(() => {
  cleanup();
});

describe("ThinkPane markdown switch", () => {
  it("keeps reasoning literal by default and renders markdown syntax only when enabled", () => {
    const text = "**bold** and `code`\n\n- item";
    const { container, rerender } = render(<ThinkPane active={false} text={text} />);
    expect(container.querySelector("strong")).toBeNull();
    expect(container.textContent).toContain("**bold**");

    rerender(<ThinkPane active={false} markdown text={text} />);
    expect(container.querySelector("strong")?.textContent).toBe("bold");
    expect(container.querySelector("code")?.textContent).toBe("code");
    expect(container.querySelector("li")?.textContent).toBe("item");
  });

  it("applies the markdown transform (citation links) while keeping the raw copy text", () => {
    const { container } = render(
      <ThinkPane
        active={false}
        markdown
        text="see [1]"
        transformMarkdown={(value) => value.replace("[1]", "[1](#ref-1)")}
      />,
    );
    expect(container.querySelector('a[href="#ref-1"]')?.textContent).toBe("1");
  });
});
