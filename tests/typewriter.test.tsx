import { cleanup, render, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Typewriter } from "../src/atoms/Typewriter/Typewriter.tsx";

afterEach(() => {
  cleanup();
});

describe("Typewriter (anime.js engine driver)", () => {
  it("mounts every character immediately (invisible) and reveals by visibility flips", () => {
    const { container } = render(<Typewriter interval={40} text="纸墨" />);
    const chars = container.querySelectorAll(".zj-typewriter-char");
    expect(chars).toHaveLength(2);
    expect(chars[0]?.textContent).toBe("纸");
    expect(chars[1]?.textContent).toBe("墨");
    expect(container.querySelector(".invisible")).toBeTruthy();
  });

  it("reveals characters on anime.js ticker and retires the caret at the end", async () => {
    const { container } = render(<Typewriter interval={20} text="abc" />);
    expect(container.querySelectorAll(".zj-typewriter-char[data-next]")).toHaveLength(1);
    await waitFor(
      () => {
        expect(container.querySelectorAll(".invisible")).toHaveLength(0);
      },
      { timeout: 2000 },
    );
    await waitFor(
      () => {
        expect(container.querySelectorAll(".zj-typewriter-char[data-next]")).toHaveLength(0);
      },
      { timeout: 1000 },
    );
  });
});
