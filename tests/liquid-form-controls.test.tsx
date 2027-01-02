import fs from "node:fs";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { createRef, type MouseEvent as ReactMouseEvent, useRef, useState } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ChatMenu, type ChatMenuItem } from "../src/chat/ChatMenu/ChatMenu.tsx";
import type { Editor } from "../src/editor/tiptap/TipTapEditor.tsx";
import { Checkbox } from "../src/elements/Checkbox/Checkbox.tsx";
import { InlineEdit } from "../src/elements/InlineEdit/InlineEdit.tsx";
import { Modal } from "../src/elements/Modal/Modal.tsx";
import { MotionProvider } from "../src/elements/MotionProvider/MotionProvider.tsx";
import { Radio } from "../src/elements/Radio/Radio.tsx";
import { RadioGroup } from "../src/elements/Radio/RadioGroup.tsx";
import { Switch } from "../src/elements/Switch/Switch.tsx";
import { ToggleGroup } from "../src/elements/ToggleGroup/ToggleGroup.tsx";
import { LocaleProvider } from "../src/i18n/index.ts";
import { bakeImpactStrain } from "../src/lib/liquid.ts";
import { MediaTile } from "../src/media/MediaTile.tsx";

interface FakeAnimation {
  cancel: ReturnType<typeof vi.fn>;
  onfinish: (() => void) | null;
}

const animateCalls: Array<{
  target: HTMLElement;
  keyframes: Keyframe[];
  options: KeyframeAnimationOptions | undefined;
  anim: FakeAnimation;
}> = [];
let originalAnimate: unknown;
let originalGetComputedStyle: typeof window.getComputedStyle;

beforeEach(() => {
  window.localStorage.clear();
  animateCalls.length = 0;
  originalAnimate = HTMLElement.prototype.animate;
  originalGetComputedStyle = window.getComputedStyle.bind(window);
  Object.defineProperty(HTMLElement.prototype, "animate", {
    configurable: true,
    writable: true,
    value: function mockAnimate(
      this: HTMLElement,
      keyframes?: Keyframe[] | PropertyIndexedKeyframes | null,
      options?: number | KeyframeAnimationOptions,
    ) {
      let expanded: Keyframe[] = [];
      if (Array.isArray(keyframes)) {
        expanded = keyframes;
      } else if (keyframes) {
        const rec = keyframes as Record<string, unknown[]>;
        const keys = Object.keys(rec);
        const firstArr = keys.length > 0 ? rec[keys[0]!] : undefined;
        const len = Array.isArray(firstArr) ? firstArr.length : 0;
        expanded = Array.from({ length: len }, (_, i) => {
          const frame: Record<string, unknown> = { offset: len > 1 ? i / (len - 1) : 1 };
          for (const k of keys) {
            const vals = rec[k];
            frame[k] = Array.isArray(vals) ? vals[i] : vals;
          }
          return frame as Keyframe;
        });
      }
      const nativeAnim: Record<string, unknown> = {
        playState: "running",
        currentTime: 0,
        playbackRate: 1,
        onfinish: null,
        oncancel: null,
        commitStyles() {},
        cancel() {
          if (nativeAnim.playState === "idle") return;
          nativeAnim.playState = "idle";
          const fn = nativeAnim.oncancel as ((e: unknown) => void) | null;
          fn?.({ type: "cancel", target: nativeAnim });
        },
      };
      // Expose cancel spy on returned native animation so tests can assert call counts
      nativeAnim.cancel = vi.fn(() => {
        nativeAnim.playState = "idle";
      });
      animateCalls.push({
        target: this,
        keyframes: expanded,
        options: typeof options === "object" ? options : undefined,
        anim: nativeAnim as unknown as FakeAnimation,
      });
      return nativeAnim as unknown as Animation;
    },
  });
});

afterEach(() => {
  cleanup();
  window.getComputedStyle = originalGetComputedStyle;
  if (typeof originalAnimate === "function") {
    Object.defineProperty(HTMLElement.prototype, "animate", {
      configurable: true,
      writable: true,
      value: originalAnimate,
    });
  } else {
    delete (HTMLElement.prototype as { animate?: unknown }).animate;
  }
  vi.restoreAllMocks();
  vi.useRealTimers();
});

function RtlSwitchHarness() {
  const [on, setOn] = useState(false);
  return (
    <div dir="rtl" style={{ direction: "rtl" }}>
      <button type="button" aria-label="flip-rtl" onClick={() => setOn((v) => !v)}>
        flip
      </button>
      <Switch checked={on} label="s" onChange={setOn} style={{ direction: "rtl" }} />
    </div>
  );
}

function ChatSwitchMenuHarness() {
  const [checked, setChecked] = useState(false);
  const anchorRef = useRef<HTMLButtonElement | null>(null);
  const items: ChatMenuItem[] = [
    { key: "sw", label: "Format tools", checked, onCheckedChange: setChecked },
    { key: "act", label: "Run", onClick: () => {} },
  ];
  return (
    <LocaleProvider locale="en">
      <button ref={anchorRef} type="button">
        Open
      </button>
      <ChatMenu anchorRef={anchorRef} ariaLabel="Tools" items={items} open onClose={() => {}} />
    </LocaleProvider>
  );
}

function parseScaleSkew(transform: string): { sx: number; sy: number; skew: number } {
  const m = /^scale\(([^,]+),\s*([^)]+)\)\s+skewX\(([^)]+)deg\)$/.exec(transform);
  expect(m, `parseable scale/skew transform: ${transform}`).toBeTruthy();
  return { sx: Number(m![1]), sy: Number(m![2]), skew: Number(m![3]) };
}

describe("Switch liquid thumb deformation", () => {
  it("keeps legacy DOM/class/props contracts and source guards", () => {
    const src = fs.readFileSync("src/elements/Switch/Switch.tsx", "utf8");
    const iface = /export interface SwitchProps[^{]*\{([\s\S]*?)\n\}/.exec(src);
    const declared = [...iface![1]!.matchAll(/^\s*(\w+)\??:/gm)].map((m) => m[1]);
    expect(declared).toEqual(["checked", "onChange", "label"]);
    for (const forbidden of ["onKeyDown", "usePointerSheen", "forwardRef", "requestAnimationFrame"]) {
      expect(src).not.toContain(forbidden);
    }
    const hookSrc = fs.readFileSync("src/elements/Switch/useLiquidSwitchThumb.ts", "utf8");
    expect(hookSrc).not.toContain("requestAnimationFrame");

    const onChange = vi.fn();
    const view = render(<Switch checked={false} label="Auto-sync" onChange={onChange} data-probe="1" />);
    const track = view.container.querySelector("button") as HTMLButtonElement;
    expect(track.getAttribute("role")).toBe("switch");
    expect(track.getAttribute("type")).toBe("button");
    expect(track.getAttribute("aria-checked")).toBe("false");
    expect(track.getAttribute("data-checked")).toBe("false");
    expect(track.getAttribute("aria-label")).toBe("Auto-sync");
    expect(track.getAttribute("title")).toBe("Auto-sync");
    expect(track.getAttribute("data-probe")).toBe("1");
    expect(track.style.getPropertyValue("--stamp-sheen")).toBe("0");
    expect(track.className).toContain("switch-track");
    expect(track.classList.contains("transition-colors")).toBe(false);
    expect(track.className).toContain("transition-[background-color,border-color,color,box-shadow]");
    expect(track.className).toContain("bg-surface-2");
    expect(track.className).toContain("shadow-keycap-held");
    expect(track.className).not.toContain("ink-stamp");
    expect(track.children).toHaveLength(1);

    const thumb = track.querySelector("[data-switch-thumb]") as HTMLElement;
    expect(thumb.getAttribute("aria-hidden")).toBe("true");
    for (const cls of [
      "switch-knob",
      "bg-switch-thumb",
      "shadow-switch-thumb",
      "transition-transform",
      "translate-x-0",
    ]) {
      expect(thumb.className).toContain(cls);
    }

    fireEvent.click(track);
    expect(onChange).toHaveBeenCalledWith(true);
    view.rerender(<Switch checked label="Auto-sync" onChange={onChange} />);
    expect(track.getAttribute("aria-checked")).toBe("true");
    expect(track.getAttribute("data-checked")).toBe("true");
    expect(track.className).toContain("ink-stamp");
    expect(track.className).toContain("bg-accent-strong");
    expect(thumb.className).toContain("translate-x-5");
    expect(thumb.className).toContain("rtl:-translate-x-5");
    expect(thumb.className).toContain("transition-transform");
    expect(thumb.style.transform).toBe("");
  });

  it("drives transform-only WAAPI droplet keyframes on change (never mount), never rAF, ends at identity", () => {
    const raf = vi.spyOn(window, "requestAnimationFrame");
    const view = render(<Switch checked={false} label="s" onChange={() => {}} />);
    const thumb = view.container.querySelector("[data-switch-thumb]") as HTMLElement;

    expect(animateCalls).toHaveLength(0);
    expect(raf).not.toHaveBeenCalled();

    view.rerender(<Switch checked label="s" onChange={() => {}} />);
    expect(animateCalls).toHaveLength(1);
    const first = animateCalls[0]!;
    expect(first.target).toBe(thumb);
    expect(first.options?.easing).toBe("linear");
    expect(first.options?.fill).toBe("both");
    expect(Number(first.options?.duration)).toBeGreaterThanOrEqual(260);
    expect(Number(first.options?.duration)).toBeLessThanOrEqual(340);

    const kf = first.keyframes;
    expect(kf.length).toBeGreaterThan(10);
    expect(kf[0]).toEqual({ offset: 0, transform: "scale(1, 1) skewX(0deg)" });
    expect(kf[kf.length - 1]).toEqual({ offset: 1, transform: "scale(1, 1) skewX(0deg)" });

    let maxStretchSx = 1;
    let minSquashSx = 1;
    let maxLandingSkewAbs = 0;
    for (const frame of kf) {
      const transform = String(frame.transform);
      expect(transform).not.toContain("translate");
      const parsed = parseScaleSkew(transform);
      expect(parsed.sy).toBeCloseTo(1 / parsed.sx, 2);
      if (Number(frame.offset) < 0.35) maxStretchSx = Math.max(maxStretchSx, parsed.sx);
      if (Number(frame.offset) >= 0.5 && Number(frame.offset) <= 0.85) {
        minSquashSx = Math.min(minSquashSx, parsed.sx);
      }
      if (Number(frame.offset) >= 0.58) maxLandingSkewAbs = Math.max(maxLandingSkewAbs, Math.abs(parsed.skew));
    }
    // Launch stretch (> 1), end-stop landing squash (< 1), skew 0 by landing, identity finish
    expect(maxStretchSx).toBeGreaterThan(1.1);
    expect(minSquashSx).toBeLessThan(0.95);
    expect(maxLandingSkewAbs).toBe(0);
    expect(raf).not.toHaveBeenCalled();

    // Unchanged checked rerender never re-triggers
    view.rerender(<Switch checked label="s" onChange={() => {}} />);
    expect(animateCalls).toHaveLength(1);
  });

  it("bakeImpactStrain produces area-conserving squash then rebound settling at exact zero", () => {
    const curve = bakeImpactStrain(700, { maxStrain: 0.14 });
    expect(curve.length).toBeGreaterThan(5);
    const last = curve[curve.length - 1]!;
    expect(last).toEqual({ timeMs: expect.any(Number), offset: 1, value: 0, velocity: 0 });

    let minStrain = Infinity;
    let reboundStrain = -Infinity;
    let seenSquash = false;
    for (const sample of curve) {
      const scaleX = 1 + sample.value;
      const scaleY = 1 / scaleX;
      expect(scaleX * scaleY).toBeCloseTo(1, 10);
      if (sample.value < 0) {
        seenSquash = true;
        minStrain = Math.min(minStrain, sample.value);
      } else if (seenSquash && sample.offset < 0.85) {
        reboundStrain = Math.max(reboundStrain, sample.value);
      }
    }
    expect(minStrain).toBeLessThan(-0.05);
    expect(minStrain).toBeGreaterThanOrEqual(-0.14);
    expect(reboundStrain).toBeGreaterThan(0);
    expect(1 + minStrain).toBeLessThan(1);
  });

  it("leans skew with physical direction and flips skew sign in RTL", () => {
    const ltr = render(<Switch checked={false} label="s" onChange={() => {}} />);
    ltr.rerender(<Switch checked label="s" onChange={() => {}} />);
    const ltrKf = animateCalls[0]!.keyframes.slice(0, -1).map((k) => parseScaleSkew(String(k.transform)).skew);
    expect(Math.max(...ltrKf)).toBeGreaterThan(0.5);
    ltr.unmount();
    animateCalls.length = 0;

    render(<RtlSwitchHarness />);
    fireEvent.click(screen.getByRole("button", { name: "flip-rtl" }));
    expect(animateCalls).toHaveLength(1);
    const rtlKf = animateCalls[0]!.keyframes.slice(0, -1).map((k) => parseScaleSkew(String(k.transform)).skew);
    expect(Math.min(...rtlKf)).toBeLessThan(-0.5);
  });

  it("blends rapid mid-flight re-toggles from current visual matrix and cancels old flight", () => {
    let matrix = "none";
    window.getComputedStyle = ((el: Element, pseudo?: string | null) => {
      const cs = originalGetComputedStyle(el, pseudo);
      return new Proxy(cs, {
        get(target, prop) {
          if (prop === "transform" && matrix !== "none") return matrix;
          const value = Reflect.get(target, prop, target);
          return typeof value === "function" ? value.bind(target) : value;
        },
      });
    }) as typeof window.getComputedStyle;

    const view = render(<Switch checked={false} label="s" onChange={() => {}} />);
    view.rerender(<Switch checked label="s" onChange={() => {}} />);
    expect(animateCalls).toHaveLength(1);
    const firstAnim = animateCalls[0]!.anim;

    // Simulate mid-flight rendered deformation from the first flight
    matrix = "matrix(1.14, 0, 0.035, 0.877, 0, 0)";
    view.rerender(<Switch checked={false} label="s" onChange={() => {}} />);

    expect(firstAnim.cancel).toHaveBeenCalled();
    expect(animateCalls).toHaveLength(2);
    const secondKf = animateCalls[1]!.keyframes;
    const start = parseScaleSkew(String(secondKf[0]!.transform));
    expect(start.sx).toBeCloseTo(1.14, 2);
    expect(start.sy).toBeCloseTo(0.877, 2);
    // Never snaps to rest identity mid-blend, and lands at exact identity
    expect(secondKf[secondKf.length - 1]).toEqual({ offset: 1, transform: "scale(1, 1) skewX(0deg)" });
    for (const frame of secondKf) expect(String(frame.transform)).not.toContain("translate");
  });

  it("chains host onClick before onChange, honors preventDefault and keeps switch semantics", () => {
    const onClick = vi.fn();
    const onChange = vi.fn();
    const view = render(
      <Switch
        checked={false}
        label="Sync"
        onClick={onClick}
        onChange={onChange}
        role="button"
        aria-checked="mixed"
        id="sw-chain"
      />,
    );
    const track = view.container.querySelector("button") as HTMLButtonElement;
    expect(track.id).toBe("sw-chain");
    expect(track.getAttribute("role")).toBe("switch");
    expect(track.getAttribute("aria-checked")).toBe("false");

    fireEvent.click(track);
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith(true);

    const preventClick = vi.fn((event: ReactMouseEvent<HTMLButtonElement>) => event.preventDefault());
    view.rerender(<Switch checked={false} label="Sync" onClick={preventClick} onChange={onChange} />);
    fireEvent.click(track);
    expect(preventClick).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it("cancels active flight on unmount and never animates when MotionProvider disables motion", () => {
    const view = render(<Switch checked={false} label="s" onChange={() => {}} />);
    view.rerender(<Switch checked label="s" onChange={() => {}} />);
    expect(animateCalls).toHaveLength(1);
    const active = animateCalls[0]!.anim;
    view.unmount();
    expect(active.cancel).toHaveBeenCalled();

    animateCalls.length = 0;
    const off = render(
      <MotionProvider enabled={false}>
        <Switch checked={false} label="off" onChange={() => {}} />
      </MotionProvider>,
    );
    const track = off.container.querySelector("button") as HTMLButtonElement;
    fireEvent.click(track);
    off.rerender(
      <MotionProvider enabled={false}>
        <Switch checked label="off" onChange={() => {}} />
      </MotionProvider>,
    );
    expect(animateCalls).toHaveLength(0);
    expect(document.documentElement.getAttribute("data-motion")).toBe("off");
  });
});

describe("ChatMenu switch rows share Switch visuals", () => {
  it("renders one menuitemcheckbox, decorative liquid switch span, zero nested buttons/role=switch", () => {
    render(<ChatSwitchMenuHarness />);
    const row = screen.getByRole("menuitemcheckbox", { name: "Format tools" });
    expect(row.tagName).toBe("BUTTON");
    expect(row.querySelectorAll("button")).toHaveLength(0);
    expect(screen.queryByRole("switch")).toBeNull();
    expect(row.getAttribute("aria-checked")).toBe("false");

    const trackSpan = row.querySelector("[data-checked]") as HTMLElement;
    expect(trackSpan).toBeTruthy();
    expect(trackSpan.getAttribute("data-checked")).toBe("false");
    expect(trackSpan.tagName).toBe("SPAN");
    expect(trackSpan.getAttribute("aria-hidden")).toBe("true");
    expect(trackSpan.className).toContain("switch-track");
    expect(trackSpan.classList.contains("transition-colors")).toBe(false);
    expect(trackSpan.className).toContain("transition-[background-color,border-color,color,box-shadow]");
    expect(trackSpan.className).toContain("bg-surface-2");
    expect(trackSpan.className).toContain("shadow-keycap-held");
    expect(trackSpan.className).not.toContain("ink-stamp");
    expect(trackSpan.style.getPropertyValue("--stamp-sheen")).toBe("0");
    const thumb = trackSpan.querySelector("[data-switch-thumb]") as HTMLElement;
    expect(thumb.className).toContain("switch-knob");
    expect(thumb.className).toContain("bg-switch-thumb");
    expect(thumb.className).toContain("translate-x-0");

    fireEvent.click(row);
    expect(row.getAttribute("aria-checked")).toBe("true");
    expect(trackSpan.getAttribute("data-checked")).toBe("true");
    expect(trackSpan.className).toContain("ink-stamp");
    expect(trackSpan.className).toContain("bg-accent-strong");
    expect(thumb.className).toContain("translate-x-5");
    // Liquid deformation also fired on the decorative menu thumb
    expect(animateCalls.some((c) => c.target === thumb)).toBe(true);
    expect(screen.getByRole("menu", { name: "Tools" })).toBeTruthy();
  });
});

describe("InlineEdit read↔edit continuity and legacy contracts", () => {
  function pasteText(surface: HTMLElement, text: string) {
    fireEvent.paste(surface, {
      clipboardData: {
        types: ["text/plain"],
        getData: (type: string) => (type === "text/plain" ? text : ""),
      },
    });
  }

  it("single-model uncontrolled closes to trigger on Enter/Escape (surface=line), IME guarded", () => {
    const onSave = vi.fn();
    const onCancel = vi.fn();
    render(
      <LocaleProvider locale="en">
        <InlineEdit
          defaultOpen={false}
          surface="line"
          label="Rename"
          value="  Draft title  "
          onSave={onSave}
          onCancel={onCancel}
        />
      </LocaleProvider>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Rename" }));
    const surface = screen.getByRole("textbox", { name: "Rename" });
    expect(surface.closest("[data-zjs-escape-local]")).not.toBeNull();
    expect(surface.getAttribute("contenteditable")).toBe("true");
    expect(surface.textContent).toBe("  Draft title  ");
    expect(document.activeElement).toBe(surface);
    expect(surface.closest(".zjs-editor-line")).not.toBeNull();

    fireEvent.keyDown(surface, { key: "Enter", keyCode: 229 });
    fireEvent.keyDown(surface, { key: "Escape", keyCode: 229 });
    expect(onSave).not.toHaveBeenCalled();
    expect(onCancel).not.toHaveBeenCalled();
    expect(screen.getByRole("textbox", { name: "Rename" })).toBeTruthy();

    fireEvent.keyDown(surface, { key: "Enter" });
    expect(onSave).toHaveBeenCalledWith("Draft title");
    expect(screen.queryByRole("textbox")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "Rename" }));
    fireEvent.keyDown(screen.getByRole("textbox", { name: "Rename" }), { key: "Escape" });
    expect(onCancel).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("textbox")).toBeNull();
  });

  it("defaultOpen={false} renders bare trigger, focuses fresh on open, resets draft on cancel/reopen", async () => {
    const onSave = vi.fn();
    const onCancel = vi.fn();
    const view = render(
      <LocaleProvider locale="en">
        <InlineEdit
          surface="line"
          defaultOpen={false}
          label="Title"
          value="Original"
          onSave={onSave}
          onCancel={onCancel}
        />
      </LocaleProvider>,
    );
    expect(screen.queryByRole("textbox")).toBeNull();
    const trigger = screen.getByRole("button", { name: "Title" });
    expect(trigger.closest("[data-zjs-escape-local]")).not.toBeNull();
    expect(trigger.tagName).toBe("BUTTON");
    expect(trigger.getAttribute("type")).toBe("button");
    expect(trigger.textContent).toContain("Original");

    fireEvent.click(trigger);
    const surface = await screen.findByRole("textbox", { name: "Title" });
    expect(surface.textContent).toBe("Original");
    expect(document.activeElement).toBe(surface);
    expect(screen.queryByRole("button", { name: "Title" })).toBeNull();

    pasteText(surface, "Dirty draft");
    await waitFor(() => expect(surface.textContent).toBe("Dirty draft"));

    fireEvent.keyDown(surface, { key: "Escape" });
    expect(onCancel).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("textbox")).toBeNull();

    // Reopen resets draft to committed value (no dirty leak)
    fireEvent.click(screen.getByRole("button", { name: "Title" }));
    const reopened = await screen.findByRole("textbox", { name: "Title" });
    expect(reopened.textContent).toBe("Original");

    // Enter saves trimmed and closes selfManaged uncontrolled session
    pasteText(reopened, "  Saved name  ");
    await waitFor(() => expect(reopened.textContent).toContain("Saved name"));
    fireEvent.keyDown(reopened, { key: "Enter" });
    await waitFor(() => expect(screen.queryByRole("textbox")).toBeNull());
    expect(onSave).toHaveBeenCalledWith("Saved name");
    view.rerender(
      <LocaleProvider locale="en">
        <InlineEdit
          surface="line"
          defaultOpen={false}
          label="Title"
          value="Saved name"
          onSave={onSave}
          onCancel={onCancel}
        />
      </LocaleProvider>,
    );
    expect(screen.getByRole("button", { name: "Title" }).textContent).toContain("Saved name");

    // External value change while closed seeds next session
    view.rerender(
      <LocaleProvider locale="en">
        <InlineEdit
          surface="line"
          defaultOpen={false}
          label="Title"
          value="External update"
          onSave={onSave}
          onCancel={onCancel}
        />
      </LocaleProvider>,
    );
    expect(screen.getByRole("button", { name: "Title" }).textContent).toContain("External update");
    fireEvent.click(screen.getByRole("button", { name: "Title" }));
    const third = await screen.findByRole("textbox", { name: "Title" });
    expect(third.textContent).toBe("External update");
  });

  it("line surface keeps zjs-editor-line wrapper and identical box spacing between rest and edit", () => {
    const typography = "font-serif text-xl font-semibold leading-8 text-ink";
    const view = render(
      <LocaleProvider locale="en">
        <InlineEdit
          surface="line"
          defaultOpen={false}
          label="Title"
          value="Heading"
          className={typography}
          onSave={() => {}}
          onCancel={() => {}}
        />
      </LocaleProvider>,
    );
    const restTrigger = screen.getByRole("button", { name: "Title" });
    const restOuter = restTrigger.parentElement as HTMLElement;
    for (const token of ["font-serif", "text-xl", "font-semibold", "leading-8", "text-ink", "leading-normal"]) {
      if (token === "leading-normal") {
        expect(restOuter.classList.contains("leading-normal")).toBe(false);
      } else {
        expect(restOuter.classList.contains(token)).toBe(true);
      }
    }
    for (const cls of ["px-0", "py-0.5", "leading-[inherit]", "border-b"]) {
      expect(restTrigger.classList.contains(cls)).toBe(true);
    }

    fireEvent.click(restTrigger);
    const fieldShell = view.container.querySelector(".zjs-editor-line") as HTMLElement;
    expect(fieldShell).toBeTruthy();
    const editor = screen.getByRole("textbox", { name: "Title" });
    expect(fieldShell.contains(editor)).toBe(true);
    for (const cls of ["px-0", "py-0.5", "leading-[inherit]", "border-b"]) {
      expect(fieldShell.classList.contains(cls)).toBe(true);
    }
    const editOuter = fieldShell.parentElement as HTMLElement;
    expect(editOuter.className).toBe(restOuter.className);

    // Invisible sizer mirrors draft width without JS measurement
    const sizer = fieldShell.querySelector('span[aria-hidden="true"]') as HTMLElement;
    expect(sizer).toBeTruthy();
    expect(sizer.className).toContain("invisible");
    expect(sizer.className).toContain("whitespace-pre");
    expect(sizer.textContent).toBe("Heading");
  });

  it("controlled open respects onOpenChange and empty drafts never save", () => {
    const onOpenChange = vi.fn();
    const onSave = vi.fn();
    const onCancel = vi.fn();
    const view = render(
      <LocaleProvider locale="en">
        <InlineEdit
          surface="line"
          open={false}
          label="Title"
          triggerLabel="Edit title"
          value="   "
          onOpenChange={onOpenChange}
          onSave={onSave}
          onCancel={onCancel}
        />
      </LocaleProvider>,
    );
    const trigger = screen.getByRole("button", { name: "Edit title" });
    fireEvent.click(trigger);
    expect(onOpenChange).toHaveBeenCalledWith(true);
    expect(screen.queryByRole("textbox")).toBeNull();

    view.rerender(
      <LocaleProvider locale="en">
        <InlineEdit
          surface="line"
          open
          label="Title"
          triggerLabel="Edit title"
          value="   "
          onOpenChange={onOpenChange}
          onSave={onSave}
          onCancel={onCancel}
        />
      </LocaleProvider>,
    );
    const surface = screen.getByRole("textbox", { name: "Title" });
    fireEvent.keyDown(surface, { key: "Enter" });
    expect(onSave).not.toHaveBeenCalled();
    expect(onOpenChange).not.toHaveBeenCalledWith(false);

    fireEvent.keyDown(surface, { key: "Escape" });
    expect(onCancel).toHaveBeenCalledTimes(1);
    expect(onOpenChange).toHaveBeenCalledWith(false);
    // Controlled: stays open until host updates prop
    expect(screen.getByRole("textbox", { name: "Title" })).toBeTruthy();
    view.rerender(
      <LocaleProvider locale="en">
        <InlineEdit
          surface="line"
          open={false}
          label="Title"
          triggerLabel="Edit title"
          value="   "
          onOpenChange={onOpenChange}
          onSave={onSave}
          onCancel={onCancel}
        />
      </LocaleProvider>,
    );
    expect(screen.queryByRole("textbox")).toBeNull();
  });

  it("maxLength slices by code point (never splits emoji surrogates) and defers during IME composition", async () => {
    const onSave = vi.fn();
    render(
      <LocaleProvider locale="en">
        <InlineEdit label="Emoji" value="seed" maxLength={3} onSave={onSave} />
      </LocaleProvider>,
    );
    const surface = screen.getByRole("textbox", { name: "Emoji" });
    pasteText(surface, "😀🚀🎉🌟");
    await waitFor(() => expect(surface.textContent).toBe("😀🚀🎉"));
    expect([...surface.textContent].length).toBe(3);
    expect(/[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/.test(surface.textContent)).toBe(
      false,
    );

    // IME composition: do not truncate mid-composition; clamp once composition ends
    cleanup();
    render(
      <LocaleProvider locale="en">
        <InlineEdit label="Ime" value="ab" maxLength={2} onSave={() => {}} />
      </LocaleProvider>,
    );
    const imeSurface = screen.getByRole("textbox", { name: "Ime" }) as HTMLDivElement & { editor?: Editor };
    fireEvent.compositionStart(imeSurface);
    imeSurface.editor?.chain().focus().selectAll().insertContent("你好吗呀").run();
    await waitFor(() => expect(imeSurface.textContent).toBe("你好吗呀"));
    // Mid-composition keeps full IME string (never truncated to 2 chars)
    expect(imeSurface.textContent).toBe("你好吗呀");

    fireEvent.compositionEnd(imeSurface);
    await waitFor(() => expect(imeSurface.textContent).toBe("你好"));
  });

  it("Escape cancels InlineEdit locally without closing an enclosing Modal overlay", async () => {
    const onClose = vi.fn();
    const onCancel = vi.fn();
    render(
      <LocaleProvider locale="en">
        <Modal open label="Host dialog" onClose={onClose}>
          <InlineEdit
            surface="line"
            defaultOpen
            label="Inner rename"
            value="Title"
            onSave={() => {}}
            onCancel={onCancel}
          />
        </Modal>
      </LocaleProvider>,
    );
    const surface = await screen.findByRole("textbox", { name: "Inner rename" });
    expect(surface.closest("[data-zjs-escape-local]")).not.toBeNull();

    fireEvent.keyDown(surface, { key: "Escape" });
    expect(onCancel).toHaveBeenCalledTimes(1);
    expect(onClose).not.toHaveBeenCalled();
    expect(screen.getByRole("dialog", { name: "Host dialog" })).toBeTruthy();
    expect(screen.queryByRole("textbox", { name: "Inner rename" })).toBeNull();
  });
});

describe("Checkbox / Radio / ToggleGroup / MediaTile polish", () => {
  it("Checkbox matches doc-pinned single-path SVG opacity crossfade and liquid box press", () => {
    const ref = createRef<HTMLInputElement>();
    const view = render(<Checkbox ref={ref} aria-label="Agree" />);
    const input = screen.getByRole("checkbox", { name: "Agree" }) as HTMLInputElement;
    expect(ref.current).toBe(input);
    expect(view.container.querySelectorAll('input[type="checkbox"]')).toHaveLength(1);

    const box = input.nextElementSibling as HTMLElement;
    expect(box.tagName).toBe("SPAN");
    expect(box.className).toContain("peer-focus-visible:ring-2");
    expect(box.className).toContain("peer-active:scale-95");

    const svg = box.querySelector("svg") as SVGSVGElement;
    expect(svg.querySelectorAll("path")).toHaveLength(1);
    const path = svg.querySelector("path") as SVGPathElement;
    expect(svg.getAttribute("class")).toContain("transition-opacity");
    expect(svg.getAttribute("class")).toContain("dur-base");
    expect(svg.getAttribute("class")).toContain("ease-spring");
    expect(svg.getAttribute("class")).toContain("opacity-0");
    expect(path.getAttribute("class") ?? "").not.toContain("transition");
    expect(path.getAttribute("d")).toBe("M3 8.5 L6.5 12 L13 4.5");
    expect(path.getAttribute("stroke-dasharray")).toBe("20");
    expect(path.getAttribute("stroke-dashoffset")).toBe("20");

    fireEvent.click(input);
    expect(path.getAttribute("stroke-dashoffset")).toBe("0");
    expect(svg.getAttribute("class")).toContain("opacity-100");

    view.rerender(<Checkbox ref={ref} aria-label="Agree" checked indeterminate readOnly />);
    expect(input.indeterminate).toBe(true);
    expect(path.getAttribute("d")).toBe("M3.5 8 L12.5 8");
    expect(path.getAttribute("stroke-dashoffset")).toBe("0");

    view.rerender(<Checkbox ref={ref} aria-label="Agree" checked={false} indeterminate={false} />);
    expect(input.indeterminate).toBe(false);
    expect(path.getAttribute("d")).toBe("M3 8.5 L6.5 12 L13 4.5");
    expect(path.getAttribute("stroke-dashoffset")).toBe("20");
  });

  it("Radio group toggles natively with press/scale transitions and ToggleGroup keeps native disabled", () => {
    const onValueChange = vi.fn();
    const { container } = render(
      <RadioGroup label="Size" defaultValue="m" onValueChange={onValueChange}>
        <Radio value="s">Small</Radio>
        <Radio value="m">Medium</Radio>
      </RadioGroup>,
    );
    expect(container.querySelectorAll('input[type="radio"]')).toHaveLength(2);
    const radios = screen.getAllByRole("radio") as HTMLInputElement[];
    expect(radios[1]!.checked).toBe(true);
    fireEvent.click(radios[0]!);
    expect(radios[0]!.checked).toBe(true);
    expect(radios[1]!.checked).toBe(false);
    expect(onValueChange).toHaveBeenCalledWith("s");
    const ring = container.querySelector('input[type="radio"] + span') as HTMLElement;
    expect(ring.className).toContain("peer-active:scale-95");
    expect(ring.className).toContain("dur-base");

    const onToggleValue = vi.fn();
    render(
      <ToggleGroup
        label="Style"
        value="bold"
        onValueChange={onToggleValue}
        options={[
          { value: "bold", label: "Bold" },
          { value: "italic", label: "Italic" },
          { value: "strike", label: "Strike", disabled: true },
        ]}
      />,
    );
    const bold = screen.getByRole("button", { name: "Bold" }) as HTMLButtonElement;
    const italic = screen.getByRole("button", { name: "Italic" }) as HTMLButtonElement;
    const strike = screen.getByRole("button", { name: "Strike" }) as HTMLButtonElement;
    expect(bold.getAttribute("aria-pressed")).toBe("true");
    expect(italic.getAttribute("aria-pressed")).toBe("false");
    expect(strike.disabled).toBe(true);
    expect(strike.className).toContain("press-motion");
    fireEvent.click(strike);
    expect(onToggleValue).not.toHaveBeenCalled();
    fireEvent.click(italic);
    expect(onToggleValue).toHaveBeenCalledWith("italic");
  });

  it("MediaTile uses press-motion and hover: ring on root (no transition-all or self group-hover)", () => {
    render(<MediaTile src="/a.jpg" alt="a" label="photo 1" />);
    const btn = screen.getByRole("button", { name: "photo 1" });
    expect(btn.className).not.toContain("transition-all");
    expect(btn.className).not.toContain("group-hover:ring");
    expect(btn.className).toContain("press-motion");
    expect(btn.className).toContain("active:scale-[0.985]");
    expect(btn.className).toContain("active:dur-press");
    expect(btn.className).toContain("hover:ring-ink-3/50");
    expect(btn.className).toContain("ring-1");
  });
});
