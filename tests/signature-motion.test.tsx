import { cleanup, fireEvent, render, waitFor } from "@testing-library/react";
import { useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Checkbox } from "../src/elements/Checkbox/Checkbox.tsx";
import { ColorSwatches } from "../src/elements/ColorSwatches/ColorSwatches.tsx";
import { MotionProvider } from "../src/elements/MotionProvider/MotionProvider.tsx";
import { Radio } from "../src/elements/Radio/Radio.tsx";
import { RadioGroup } from "../src/elements/Radio/RadioGroup.tsx";
import { Rate } from "../src/elements/Rate/Rate.tsx";
import { Segmented } from "../src/elements/Segmented/Segmented.tsx";
import { ToggleGroup } from "../src/elements/ToggleGroup/ToggleGroup.tsx";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const OPTS = [
  { value: "md", label: "md" },
  { value: "sm", label: "sm" },
  { value: "xs", label: "xs" },
];

function StampHarness({ enabled = true }: { enabled?: boolean }) {
  const [value, setValue] = useState("md");
  return (
    <MotionProvider enabled={enabled}>
      <Segmented label="size" onChange={setValue} options={OPTS} value={value} />
    </MotionProvider>
  );
}

function CbHarness() {
  const [on, setOn] = useState(false);
  return (
    <Checkbox checked={on} onCheckedChange={setOn}>
      agree
    </Checkbox>
  );
}

function RGroup() {
  const [v, setV] = useState("a");
  return (
    <RadioGroup label="pick" onValueChange={setV} value={v}>
      <Radio value="a">A</Radio>
      <Radio value="b">B</Radio>
    </RadioGroup>
  );
}

function mockStampRects() {
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
    if (this.getAttribute("role") === "radiogroup") return new DOMRect(0, 0, 240, 36);
    if (this.getAttribute("role") === "radio") {
      const x = this.textContent === "md" ? 4 : this.textContent === "sm" ? 80 : 156;
      return new DOMRect(x, 4, 72, 28);
    }
    return new DOMRect(0, 0, 240, 36);
  });
}

describe("Signature motion layer (anime.js driven)", () => {
  it("Segmented flows ONE shared liquid stamp thumb on anime spring and settles to exact rest with volume conservation", async () => {
    mockStampRects();
    const { container } = render(<StampHarness />);
    const group = container.querySelector('[role="radiogroup"]') as HTMLElement;
    const thumb = group.querySelector("span[data-stamp-thumb]") as HTMLElement;
    expect(group.getAttribute("data-stamp-thumb")).toBe("true");
    expect(thumb.style.left).toBe("4px");

    fireEvent.click(container.querySelectorAll('[role="radio"]')[2]!);
    expect(thumb.style.transform).toContain("translate3d(");
    expect(thumb.style.transform).not.toBe("none");
    const scaleMatch = /scale\(([-\d.]+),\s*([-\d.]+)\)/.exec(thumb.style.transform);
    expect(scaleMatch).not.toBeNull();
    const sx = Number(scaleMatch![1]);
    const sy = Number(scaleMatch![2]);
    expect(sx).toBeGreaterThan(1.05); // droplet launch stretch
    expect(sx * sy).toBeCloseTo(1, 2); // strict volume conservation

    await waitFor(
      () => {
        expect(thumb.style.transform).toBe("none");
      },
      { timeout: 2500 },
    );
    expect(thumb.style.left).toBe("156px");
  });

  it("Segmented shared thumb snaps without animation when MotionProvider is off", () => {
    mockStampRects();
    const { container } = render(<StampHarness enabled={false} />);
    const group = container.querySelector('[role="radiogroup"]') as HTMLElement;
    const thumb = group.querySelector("span[data-stamp-thumb]") as HTMLElement;
    fireEvent.click(container.querySelectorAll('[role="radio"]')[1]!);
    expect(thumb.style.transform).toBe("none");
    expect(thumb.style.left).toBe("80px");
  });

  it("Segmented never wraps to rounded-field boxes: always flex-nowrap single capsule", () => {
    mockStampRects();
    const { container } = render(<StampHarness />);
    const group = container.querySelector('[role="radiogroup"]') as HTMLElement;
    expect(group.className).toContain("flex-nowrap");
    expect(group.className).not.toContain("flex-wrap");
    expect(group.className).toContain("rounded-full");
    expect(group.className).not.toContain("rounded-field");
    for (const r of group.querySelectorAll('[role="radio"]')) {
      expect(r.className).toContain("rounded-full");
      expect(r.className).not.toContain("rounded-md");
    }
  });

  it("Checkbox keeps single-SVG contract and ToggleGroup toggles aria-pressed while signature drivers run", () => {
    const cb = render(<Checkbox aria-label="agree" />);
    const input = cb.getByLabelText("agree") as HTMLInputElement;
    fireEvent.click(input);
    expect(input.checked).toBe(true);
    expect(cb.container.querySelectorAll("svg path")).toHaveLength(1);

    const tg = render(
      <ToggleGroup
        label="fmt"
        options={[{ value: "b", label: "Bold" }]}
        value={[]}
        multiple
        onValueChange={() => {}}
      />,
    );
    expect(tg.getByRole("button", { name: "Bold" }).getAttribute("aria-pressed")).toBe("false");
  });

  it("Checkbox imprints on check and pops on uncheck, clearing inline transform after settle", async () => {
    const { container, getByLabelText } = render(<CbHarness />);
    const box = container.querySelector("label > span") as HTMLElement;
    expect(box.style.transform).toBe("");

    fireEvent.click(getByLabelText("agree"));
    await waitFor(() => expect(box.style.transform).toContain("scale"), { timeout: 1000 });
    await waitFor(() => expect(box.style.transform).toBe(""), { timeout: 2000 });

    fireEvent.click(getByLabelText("agree"));
    await waitFor(() => expect(box.style.transform).toContain("scale"), { timeout: 1000 });
    await waitFor(() => expect(box.style.transform).toBe(""), { timeout: 2000 });
  });

  it("Radio ink-drop, Rate star wave and ColorSwatches pick run on anime springs and clean up inline styles", async () => {
    const r = render(<RGroup />);
    fireEvent.click(r.getByLabelText("B"));
    await waitFor(() => expect((r.getByLabelText("B") as HTMLInputElement).checked).toBe(true));
    await waitFor(
      () => {
        for (const sp of r.container.querySelectorAll("span")) expect((sp as HTMLElement).style.transform).toBe("");
      },
      { timeout: 2000 },
    );

    const rate = render(<Rate label="score" defaultValue={2} />);
    const stars = rate.container.querySelectorAll<HTMLElement>("[role='slider'] > span");
    fireEvent.click(stars[4]!);
    await waitFor(() => expect(stars[0]!.style.transform).toContain("scale"), { timeout: 1000 });
    await waitFor(() => expect(stars[0]!.style.transform).toBe(""), { timeout: 2000 });
    for (const s of stars) expect(s.style.transform).toBe("");

    const cs = render(
      <ColorSwatches
        label="pigments"
        colors={[
          { color: "#111111", name: "ink" },
          { color: "#c24834", name: "rust" },
        ]}
      />,
    );
    const btns = cs.container.querySelectorAll<HTMLButtonElement>("button");
    fireEvent.click(btns[1]!);
    await waitFor(() => expect(btns[1]!.style.transform).toContain("scale"), { timeout: 1000 });
    await waitFor(() => expect(btns[1]!.style.transform).toBe(""), { timeout: 2000 });
  });
});
