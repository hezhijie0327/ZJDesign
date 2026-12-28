import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MotionProvider } from "../src/elements/MotionProvider/MotionProvider.tsx";
import { LocaleProvider } from "../src/i18n/index.ts";
import { LightboxViewer } from "../src/media/LightboxViewer.tsx";
import { ImageLightbox } from "../src/results/image/ImageLightbox.tsx";
import type { ResultItem } from "../src/results/types.ts";

const originalCreateObjectURL = URL.createObjectURL;
const originalRevokeObjectURL = URL.revokeObjectURL;

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  URL.createObjectURL = originalCreateObjectURL;
  URL.revokeObjectURL = originalRevokeObjectURL;
  window.history.replaceState(null, "", window.location.pathname);
});

function renderViewer(ui: React.ReactElement) {
  return render(
    <LocaleProvider locale="en">
      <MotionProvider enabled={false}>{ui}</MotionProvider>
    </LocaleProvider>,
  );
}

function setBox(el: Element, width: number, height: number) {
  Object.defineProperty(el, "clientWidth", { value: width, configurable: true });
  Object.defineProperty(el, "clientHeight", { value: height, configurable: true });
}

function openDialog(): HTMLDialogElement {
  const dialog = document.querySelector("dialog[open]") as HTMLDialogElement | null;
  expect(dialog).not.toBeNull();
  return dialog as HTMLDialogElement;
}

function transformedContent(dialog: HTMLDialogElement = openDialog()): HTMLElement {
  const el = dialog.querySelector<HTMLElement>('div[style*="scale("]');
  expect(el).not.toBeNull();
  return el as HTMLElement;
}

function expectView(content: HTMLElement, x: number, y: number, z: number) {
  const m = /^translate\(([-\d.]+)px(?:, ([-\d.]+)px)?\) scale\(([-\d.]+)\)$/.exec(content.style.transform);
  expect(m, `unexpected transform: ${content.style.transform}`).not.toBeNull();
  expect(Number(m?.[1])).toBeCloseTo(x, 6);
  expect(Number(m?.[2] ?? 0)).toBeCloseTo(y, 6);
  expect(Number(m?.[3])).toBeCloseTo(z, 6);
}

function zoomTo201Steps() {
  const zoomIn = screen.getByRole("button", { name: "Zoom in" });
  // 1 -> 1.15 -> 1.32 -> 1.52 -> 1.75 -> 2.01 under MotionProvider enabled={false}
  for (let i = 0; i < 5; i++) fireEvent.click(zoomIn);
}

describe("LightboxViewer pan after zoom", () => {
  it("does not pan at 1x or below, pans 1:1 when zoomed and keeps grab cursor feedback", () => {
    renderViewer(
      <LightboxViewer
        initialIndex={0}
        items={[{ alt: "Photo", kind: "img", src: "/media/paper-photo.webp" }]}
        onClose={() => {}}
      />,
    );
    const content = transformedContent();
    setBox(content.parentElement as HTMLElement, 400, 300);
    setBox(content, 400, 300);

    // At 1x drag is ignored
    fireEvent.pointerDown(content, { clientX: 100, clientY: 100, pointerId: 1 });
    fireEvent.pointerMove(content, { clientX: 160, clientY: 130, pointerId: 1 });
    fireEvent.pointerUp(content, { pointerId: 1 });
    expectView(content, 0, 0, 1);

    // Zoomed out below 1x (0.5) still ignores drag
    const zoomOut = screen.getByRole("button", { name: "Zoom out" });
    for (let i = 0; i < 10; i++) fireEvent.click(zoomOut);
    expect(screen.getByText("50%")).toBeTruthy();
    fireEvent.pointerDown(content, { clientX: 100, clientY: 100, pointerId: 1 });
    fireEvent.pointerMove(content, { clientX: 160, clientY: 130, pointerId: 1 });
    fireEvent.pointerUp(content, { pointerId: 1 });
    expectView(content, 0, 0, 0.5);

    // Zoom past 1x: pan tracks pointer 1:1
    fireEvent.click(screen.getByText("50%")); // reset to 1x
    fireEvent.click(screen.getByRole("button", { name: "Zoom in" })); // 1.15
    // At 1.15x maxX = (400*1.15 - 400)/2 = 30 and maxY = (300*1.15 - 300)/2 = 22.5
    expect(content.style.cursor).toBe("grab");
    fireEvent.pointerDown(content, { clientX: 100, clientY: 100, pointerId: 2 });
    expect(content.style.cursor).toBe("grabbing");
    fireEvent.pointerMove(content, { clientX: 115, clientY: 110, pointerId: 2 });
    fireEvent.pointerUp(content, { pointerId: 2 });
    expect(content.style.cursor).toBe("grab");
    expectView(content, 15, 10, 1.15);
    expect(content.className).toContain("touch-none");
  });

  it("rubber-bands past bounds while dragging and settles inside clamp on release, then resets on 0 / double-click / paging", () => {
    const items = [
      { alt: "First", kind: "img" as const, src: "/media/first.png" },
      { alt: "Second", kind: "img" as const, src: "/media/second.png" },
    ];
    renderViewer(<LightboxViewer initialIndex={0} items={items} onClose={() => {}} />);
    const dialog = openDialog();
    const content = transformedContent(dialog);
    setBox(content.parentElement as HTMLElement, 400, 300);
    setBox(content, 400, 300);
    zoomTo201Steps();
    expect(screen.getByText("201%")).toBeTruthy();

    // maxX = 202; raw drag target = 1060 - 100 = 960 -> rubber-banded beyond 202 but well below 960
    fireEvent.pointerDown(content, { clientX: 100, clientY: 100, pointerId: 3 });
    fireEvent.pointerMove(content, { clientX: 1060, clientY: 130, pointerId: 3 });
    const stretched = /translate\(([-\d.]+)px, ([-\d.]+)px\)/.exec(content.style.transform);
    expect(stretched).not.toBeNull();
    expect(Number(stretched?.[1])).toBeGreaterThan(202);
    expect(Number(stretched?.[1])).toBeLessThan(960);

    // Motion disabled -> release snaps straight into clamp bounds without coast frames
    fireEvent.pointerUp(content, { pointerId: 3 });
    expectView(content, 202, 30, 2.01);

    // 0 key resets zoom + pan
    fireEvent.keyDown(dialog, { key: "0" });
    expectView(content, 0, 0, 1);
    expect(screen.getByText("100%")).toBeTruthy();

    // Pan again, then double-click resets
    fireEvent.click(screen.getByRole("button", { name: "Zoom in" }));
    fireEvent.pointerDown(content, { clientX: 100, clientY: 100, pointerId: 4 });
    fireEvent.pointerMove(content, { clientX: 130, clientY: 110, pointerId: 4 });
    fireEvent.pointerUp(content, { pointerId: 4 });
    expectView(content, 30, 10, 1.15);
    fireEvent.doubleClick(content);
    expectView(content, 0, 0, 1);

    // Pan again, then ArrowRight pages to item 2 and resets zoom/pan
    fireEvent.click(screen.getByRole("button", { name: "Zoom in" }));
    fireEvent.pointerDown(content, { clientX: 100, clientY: 100, pointerId: 5 });
    fireEvent.pointerMove(content, { clientX: 150, clientY: 120, pointerId: 5 });
    fireEvent.pointerUp(content, { pointerId: 5 });
    fireEvent.keyDown(dialog, { key: "ArrowRight" });
    expect(screen.getByText("2 / 2")).toBeTruthy();
    expectView(content, 0, 0, 1);
  });

  it("blocks native HTML5 image dragstart so real-browser mouse drags never cancel pointer panning", () => {
    renderViewer(
      <LightboxViewer
        initialIndex={0}
        items={[{ alt: "Photo", kind: "img", src: "/media/paper-photo.webp" }]}
        onClose={() => {}}
      />,
    );
    const img = openDialog().querySelector("img") as HTMLImageElement;
    expect(img.getAttribute("draggable")).toBe("false");
    cleanup();

    render(
      <LocaleProvider locale="en">
        <MotionProvider enabled={false}>
          <ImageLightbox
            index={0}
            results={[
              { img_src: "/img/a.jpg", title_text: "A", url: "https://example.com/a" } as unknown as ResultItem,
            ]}
            onClose={() => {}}
            onNavigate={() => {}}
          />
        </MotionProvider>
      </LocaleProvider>,
    );
    const deskImg = openDialog().querySelector("img") as HTMLImageElement;
    // fireEvent returns false when a listener called preventDefault
    expect(fireEvent.dragStart(deskImg)).toBe(false);
  });

  it("pans inline svg items when zoomed", () => {
    renderViewer(
      <LightboxViewer
        initialIndex={0}
        items={[{ alt: "Diagram", kind: "svg", html: "<svg viewBox='0 0 10 10'><rect width='10' height='10'/></svg>" }]}
        onClose={() => {}}
      />,
    );
    const content = transformedContent();
    setBox(content.parentElement as HTMLElement, 400, 300);
    setBox(content, 400, 300);
    expectView(content, 0, 0, 1);

    fireEvent.click(screen.getByRole("button", { name: "Zoom in" }));
    fireEvent.pointerDown(content, { clientX: 100, clientY: 100, pointerId: 6 });
    fireEvent.pointerMove(content, { clientX: 115, clientY: 90, pointerId: 6 });
    fireEvent.pointerUp(content, { pointerId: 6 });
    expectView(content, 15, -10, 1.15);
  });
});

describe("LightboxViewer download", () => {
  function captureAnchorClick() {
    const calls: Array<{ href: string; download: string; rel: string; connected: boolean }> = [];
    vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(function (this: HTMLAnchorElement) {
      calls.push({
        href: this.getAttribute("href") ?? "",
        download: this.download,
        rel: this.rel,
        connected: document.contains(this),
      });
    });
    return calls;
  }

  it("downloads an img item from its src with URL-derived filename", () => {
    const calls = captureAnchorClick();
    renderViewer(
      <LightboxViewer
        initialIndex={0}
        items={[{ alt: "Paper desk", kind: "img", src: "/media/paper-photo.webp?size=full" }]}
        onClose={() => {}}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Download" }));
    expect(calls).toEqual([
      { href: "/media/paper-photo.webp?size=full", download: "paper-photo.webp", rel: "noreferrer", connected: true },
    ]);
    // Temporary anchor is cleaned up from the DOM
    expect(document.querySelector("a[download]")).toBeNull();
  });

  it("falls back to alt-derived filename (and default extension) when URL has no basename", () => {
    const calls = captureAnchorClick();
    renderViewer(
      <LightboxViewer
        initialIndex={0}
        items={[{ alt: "Infobox photo", kind: "img", src: "https://example.com/" }]}
        onClose={() => {}}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Download" }));
    expect(calls[0]?.download).toBe("Infobox photo.jpg");
    expect(calls[0]?.href).toBe("https://example.com/");
  });

  it("downloads svg items as an image/svg+xml Blob with xmlns and .svg extension, then revokes the URL", async () => {
    const calls = captureAnchorClick();
    const blobs: Blob[] = [];
    URL.createObjectURL = vi.fn((obj: Blob | MediaSource) => {
      if (obj instanceof Blob) blobs.push(obj);
      return "blob:mock-svg";
    });
    URL.revokeObjectURL = vi.fn();

    renderViewer(
      <LightboxViewer
        initialIndex={0}
        items={[{ alt: "Architecture", kind: "svg", html: "<svg viewBox='0 0 24 24'><path d='M0 0h24'/></svg>" }]}
        onClose={() => {}}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Download" }));

    expect(blobs).toHaveLength(1);
    expect(blobs[0]?.type).toBe("image/svg+xml;charset=utf-8");
    expect(await blobs[0]?.text()).toContain('xmlns="http://www.w3.org/2000/svg"');
    expect(calls).toEqual([{ href: "blob:mock-svg", download: "Architecture.svg", rel: "", connected: true }]);
    await waitFor(() => expect(URL.revokeObjectURL).toHaveBeenCalledWith("blob:mock-svg"));
    expect(document.querySelector("a[download]")).toBeNull();
  });

  it("downloads Mermaid figure svg items as standalone .svg files (sanitized alt name, xmlns injected)", async () => {
    const calls = captureAnchorClick();
    const blobs: Blob[] = [];
    URL.createObjectURL = vi.fn((obj: Blob | MediaSource) => {
      if (obj instanceof Blob) blobs.push(obj);
      return "blob:mock-mermaid";
    });
    URL.revokeObjectURL = vi.fn();
    const mermaidSvg =
      '<svg class="mermaid flowchart" viewBox="0 0 200 100"><g class="node"><rect width="40" height="20"/></g></svg>';

    renderViewer(
      <LightboxViewer
        initialIndex={0}
        items={[{ alt: "Mermaid 图示 / 流程", kind: "svg", html: mermaidSvg }]}
        onClose={() => {}}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Download" }));

    expect(blobs).toHaveLength(1);
    const text = await blobs[0]?.text();
    expect(text).toContain('xmlns="http://www.w3.org/2000/svg"');
    expect(text).toContain('class="mermaid flowchart"');
    expect(calls[0]?.download).toBe("Mermaid 图示 _ 流程.svg");
    expect(calls[0]?.href).toBe("blob:mock-mermaid");
    await waitFor(() => expect(URL.revokeObjectURL).toHaveBeenCalledWith("blob:mock-mermaid"));
  });

  it("downloads decrypted blob: images (sealed image unlock) with alt-derived stem and MIME extension without revoking the shared blob URL", async () => {
    const calls = captureAnchorClick();
    const blobUrl = "blob:https://local.test/550e8400-e29b-41d4-a716-446655440000";
    URL.createObjectURL = vi.fn(() => "blob:should-not-be-called");
    URL.revokeObjectURL = vi.fn();
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValue({
      blob: async () => new Blob(["decrypted-plaintext-bytes"], { type: "image/webp" }),
    } as unknown as Response);

    renderViewer(
      <LightboxViewer
        initialIndex={0}
        items={[{ alt: "加密相册.webp", kind: "img", src: blobUrl }]}
        onClose={() => {}}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Download" }));

    await waitFor(() => expect(calls).toHaveLength(1));
    expect(fetchSpy).toHaveBeenCalledWith(blobUrl);
    expect(calls[0]).toEqual({ href: blobUrl, download: "加密相册.webp", rel: "", connected: true });
    expect(URL.createObjectURL).not.toHaveBeenCalled();
    expect(URL.revokeObjectURL).not.toHaveBeenCalled();
  });

  it("downloads data: image URLs (e.g. inline decrypted images) with extension from the data URI MIME", async () => {
    const calls = captureAnchorClick();
    URL.revokeObjectURL = vi.fn();
    const dataUri = "data:image/png;base64,iVBORw0KGgo=";
    const fetchSpy = vi.spyOn(globalThis, "fetch");

    renderViewer(
      <LightboxViewer
        initialIndex={0}
        items={[{ alt: "Sealed snapshot", kind: "img", src: dataUri }]}
        onClose={() => {}}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Download" }));

    await waitFor(() => expect(calls).toHaveLength(1));
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(calls[0]).toEqual({ href: dataUri, download: "Sealed snapshot.png", rel: "", connected: true });
    expect(URL.revokeObjectURL).not.toHaveBeenCalled();
  });

  it("supports labels.download override and locale catalog default, and hides download on model items", () => {
    renderViewer(
      <LightboxViewer
        initialIndex={0}
        items={[{ alt: "Photo", kind: "img", src: "/media/paper-photo.webp" }]}
        labels={{ download: "Save picture" }}
        onClose={() => {}}
      />,
    );
    expect(screen.getByRole("button", { name: "Save picture" })).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Download" })).toBeNull();
    cleanup();

    render(
      <LocaleProvider locale="zh-CN">
        <MotionProvider enabled={false}>
          <LightboxViewer
            initialIndex={0}
            items={[{ alt: "照片", kind: "img", src: "/media/paper-photo.webp" }]}
            onClose={() => {}}
          />
        </MotionProvider>
      </LocaleProvider>,
    );
    expect(screen.getByRole("button", { name: "下载" })).toBeTruthy();
    cleanup();

    renderViewer(
      <LightboxViewer
        initialIndex={0}
        items={[{ alt: "Torus", kind: "model", src: "/media/paper-torus.glb" }]}
        onClose={() => {}}
      />,
    );
    expect(screen.queryByRole("button", { name: "Download" })).toBeNull();
  });
});

describe("results ImageLightbox pan after zoom", () => {
  const results = [
    { img_src: "/img/a.jpg", title_text: "A", url: "https://example.com/a" },
    { img_src: "/img/b.jpg", title_text: "B", url: "https://example.com/b" },
  ] as unknown as ResultItem[];

  it("pans the zoomed image and suspends touch-swipe paging until zoomed back to 1x", () => {
    const onNavigate = vi.fn();
    render(
      <LocaleProvider locale="en">
        <MotionProvider enabled={false}>
          <ImageLightbox index={0} results={results} onClose={() => {}} onNavigate={onNavigate} />
        </MotionProvider>
      </LocaleProvider>,
    );
    const dialog = openDialog();
    const content = dialog.querySelector('[role="img"]') as HTMLElement;
    const stage = content.parentElement as HTMLElement;
    setBox(stage, 400, 300);
    setBox(content, 400, 300);

    // Unzoomed swipe still pages
    fireEvent.touchStart(dialog, { changedTouches: [{ clientX: 220 }] });
    fireEvent.touchEnd(dialog, { changedTouches: [{ clientX: 100 }] });
    expect(onNavigate).toHaveBeenCalledWith(1);
    onNavigate.mockClear();

    // Zoom to 2.01x and pan with pointer drag
    const zoomIn = screen.getByRole("button", { name: "Zoom in" });
    for (let i = 0; i < 5; i++) fireEvent.click(zoomIn);
    fireEvent.pointerDown(content, { clientX: 100, clientY: 100, pointerId: 1 });
    fireEvent.pointerMove(content, { clientX: 160, clientY: 120, pointerId: 1 });
    fireEvent.pointerUp(content, { pointerId: 1 });
    expectView(content, 60, 20, 2.01);

    // Horizontal touch travel while zoomed pans instead of paging
    fireEvent.touchStart(dialog, { changedTouches: [{ clientX: 220 }] });
    fireEvent.touchEnd(dialog, { changedTouches: [{ clientX: 100 }] });
    expect(onNavigate).not.toHaveBeenCalled();

    // Back to 1x restores touch swipe paging
    fireEvent.keyDown(dialog, { key: "0" });
    fireEvent.touchStart(dialog, { changedTouches: [{ clientX: 220 }] });
    fireEvent.touchEnd(dialog, { changedTouches: [{ clientX: 100 }] });
    expect(onNavigate).toHaveBeenCalledWith(1);
  });
});
