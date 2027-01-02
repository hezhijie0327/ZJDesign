import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { useRef } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { InlineEdit } from "../src/elements/InlineEdit/InlineEdit.tsx";
import { MotionProvider } from "../src/elements/MotionProvider/MotionProvider.tsx";
import { useLiquidIndicator } from "../src/hooks/useLiquidIndicator.ts";
import { LocaleProvider } from "../src/i18n/context.tsx";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

function Strip({ selected }: { selected: string }) {
  const boxRef = useRef<HTMLDivElement | null>(null);
  const indRef = useLiquidIndicator({
    containerRef: boxRef,
    getTarget: () => boxRef.current?.querySelector<HTMLElement>(`[data-key="${selected}"]`) ?? null,
    deps: [selected],
  });
  return (
    <div ref={boxRef} data-box="" className="relative">
      <button type="button" data-key="a">
        A
      </button>
      <button type="button" data-key="b">
        B
      </button>
      <span ref={indRef} data-testid="ind" className="liquid-indicator" />
    </div>
  );
}

describe("useLiquidIndicator survives ResizeObserver initial deliveries mid-flight", () => {
  it("keeps ONE ResizeObserver, never cancels/snap a flight on unchanged geometry, retargets on real resize", () => {
    const roInstances: Array<{
      cb: ResizeObserverCallback;
      observe: ReturnType<typeof vi.fn>;
      unobserve: ReturnType<typeof vi.fn>;
    }> = [];
    class CapturingRO {
      cb: ResizeObserverCallback;
      observe = vi.fn();
      unobserve = vi.fn();
      disconnect = vi.fn();
      constructor(cb: ResizeObserverCallback) {
        this.cb = cb;
        roInstances.push(this);
      }
    }
    vi.stubGlobal("ResizeObserver", CapturingRO);

    const anims: Array<{ cancel: ReturnType<typeof vi.fn>; onfinish: (() => void) | null }> = [];
    const hadAnimate = Object.hasOwn(HTMLElement.prototype, "animate");
    const prevAnimate = Object.getOwnPropertyDescriptor(HTMLElement.prototype, "animate");
    Object.defineProperty(HTMLElement.prototype, "animate", {
      configurable: true,
      writable: true,
      value: function (this: HTMLElement) {
        const a = { cancel: vi.fn(), onfinish: null };
        anims.push(a);
        return a as unknown as Animation;
      },
    });
    const restore = () => {
      if (hadAnimate && prevAnimate) Object.defineProperty(HTMLElement.prototype, "animate", prevAnimate);
      else delete (HTMLElement.prototype as { animate?: unknown }).animate;
    };

    const rects: Record<string, [number, number, number, number]> = { a: [0, 0, 80, 36], b: [100, 0, 90, 36] };
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
      const key = this.getAttribute("data-key");
      if (key && rects[key]) return new DOMRect(...rects[key]);
      if (this.hasAttribute("data-box")) return new DOMRect(0, 0, 300, 100);
      return new DOMRect(0, 0, 0, 0);
    });

    const view = render(
      <MotionProvider enabled>
        <Strip selected="a" />
      </MotionProvider>,
    );
    view.rerender(
      <MotionProvider enabled>
        <Strip selected="b" />
      </MotionProvider>,
    );
    expect(anims).toHaveLength(1);
    expect(roInstances).toHaveLength(1);

    // Browser initial ResizeObserver delivery after observe(targetB): geometry unchanged -> flight must NOT be cancelled or replaced
    for (const ro of roInstances) ro.cb([], ro as unknown as ResizeObserver);
    expect(anims).toHaveLength(1);
    expect(anims[0]!.cancel).not.toHaveBeenCalled();

    // Real resize of target b (width 90 -> 120) -> retargets with one smooth flight (cancels old, starts new)
    rects.b = [100, 0, 120, 36];
    for (const ro of roInstances) ro.cb([], ro as unknown as ResizeObserver);
    expect(roInstances).toHaveLength(1);
    expect(anims).toHaveLength(2);
    expect(anims[0]!.cancel).toHaveBeenCalledTimes(1);
    restore();
  });
});

describe("InlineEdit field edits in place without losing style or shrinking box", () => {
  it("uses byte-identical shell class on rest Button and edit field shell and puts Check/X inside the shell", () => {
    render(
      <LocaleProvider locale="en">
        <InlineEdit defaultOpen={false} surface="field" label="Note" value="Optics note" onSave={() => {}} />
      </LocaleProvider>,
    );
    const restBtn = screen.getByRole("button", { name: "Note" });
    const restShellCls = restBtn.className;
    const restRootCls = restBtn.parentElement!.className;
    expect(restBtn.querySelector("span.flex.w-11")).not.toBeNull();

    fireEvent.click(restBtn);
    const editor = screen.getByRole("textbox", { name: "Note" });
    const shell = editor.closest(".field-optics") as HTMLElement;
    expect(shell).not.toBeNull();
    expect(shell.className).toBe(restShellCls);
    expect(shell.parentElement!.className).toBe(restRootCls);
    // Check/X live INSIDE the optical shell — never outside stealing 68px of field width
    const saveBtn = screen.getByRole("button", { name: "Save" });
    const cancelBtn = screen.getByRole("button", { name: "Cancel" });
    expect(shell.contains(saveBtn)).toBe(true);
    expect(shell.contains(cancelBtn)).toBe(true);
    expect(shell.classList.contains("leading-relaxed")).toBe(true);
  });

  it("line surface edit underline rests transparent like rest and keeps identical wrapper", () => {
    const { container } = render(
      <LocaleProvider locale="en">
        <InlineEdit
          defaultOpen={false}
          surface="line"
          label="Title"
          value="札记"
          className="font-serif text-xl"
          onSave={() => {}}
        />
      </LocaleProvider>,
    );
    const restOuter = container.firstElementChild as HTMLElement;
    fireEvent.click(screen.getByRole("button", { name: "Title" }));
    const shell = container.querySelector(".zjs-editor-line") as HTMLElement;
    expect(shell.className).toContain("border-transparent");
    expect(shell.parentElement!.className).toBe(restOuter.className);
  });
});
