import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { useEffect, useState } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { PosterShareSheet } from "../src/elements/PosterShareSheet/PosterShareSheet.tsx";
import { POLAROID_POSTER_ASPECT } from "../src/elements/PosterShareSheet/polaroidPoster.ts";
import { QRCode } from "../src/elements/QRCode/QRCode.tsx";
import { QR_BG, QR_INK } from "../src/elements/ShareSheet/shareCard.ts";
import { useComposedShareCard } from "../src/elements/ShareSheet/useComposedShareCard.ts";
import { PolaroidCard } from "../src/matter/PolaroidCard/PolaroidCard.tsx";
import { ReceiptCard } from "../src/matter/ReceiptCard/ReceiptCard.tsx";
import { ICON_BTN } from "../src/styles/index.ts";

const createObjectURLMock = vi.fn(() => "blob:mock-poster");
const revokeObjectURLMock = vi.fn();
const originalCreate = URL.createObjectURL;
const originalRevoke = URL.revokeObjectURL;

beforeEach(() => {
  createObjectURLMock.mockClear();
  revokeObjectURLMock.mockClear();
  URL.createObjectURL = createObjectURLMock as unknown as typeof URL.createObjectURL;
  URL.revokeObjectURL = revokeObjectURLMock as unknown as typeof URL.revokeObjectURL;
});

afterEach(() => {
  cleanup();
  URL.createObjectURL = originalCreate;
  URL.revokeObjectURL = originalRevoke;
});

describe("ICON_BTN fragment", () => {
  it("carries shrink-0 so 36px icon buttons never squash inside flex rows", () => {
    expect(ICON_BTN).toContain("size-9");
    expect(ICON_BTN).toContain("shrink-0");
  });
});

describe("PolaroidCard", () => {
  it("renders media with fit, concentric radius and body/overlays", () => {
    const { container } = render(
      <PolaroidCard
        alt="Hug print"
        badge={<span>Hot</span>}
        badgeEnd={<span>×2</span>}
        fit="contain"
        mediaClassName="bg-accent-soft"
        photoOverlay={<span>Pick</span>}
        src="/img/hug.webp"
      >
        <h3>Hug</h3>
      </PolaroidCard>,
    );
    const img = container.querySelector("img") as HTMLImageElement;
    expect(img.getAttribute("src")).toBe("/img/hug.webp");
    expect(img.getAttribute("loading")).toBe("lazy");
    expect(img.className).toContain("object-contain");
    const slot = img.parentElement as HTMLElement;
    expect(slot.className).toContain("aspect-square");
    expect(slot.className).toContain("rounded-[calc(var(--radius-card)-0.75rem)]");
    expect(slot.className).toContain("bg-accent-soft");
    expect(slot.className).not.toContain("bg-surface-2");
    expect(screen.getByText("Hot")).not.toBeNull();
    expect(screen.getByText("×2")).not.toBeNull();
    expect(screen.getByText("Pick")).not.toBeNull();
    expect(screen.getByText("Hug")).not.toBeNull();
  });

  it("places single-corner Tape as a sibling of the card face in one shared group-lift with auto torque tilt", () => {
    const { container } = render(
      <PolaroidCard alt="A" src="/a.webp" tape={{ corner: "start", seed: "dish-1" }} tilt="auto">
        body
      </PolaroidCard>,
    );
    const root = container.firstElementChild as HTMLElement;
    const tape = container.querySelector(".paper-tape") as HTMLElement;
    const face = root.querySelector(".group-lift-face") as HTMLElement;
    expect(tape).not.toBeNull();
    expect(face).not.toBeNull();
    expect(root.classList.contains("group-lift")).toBe(true);
    expect(root.className).not.toContain("shadow-");
    expect(face.className).not.toContain("card-lift");
    expect(tape.parentElement).toBe(root);
    expect(face.parentElement).toBe(root);
    expect(face.querySelector(".paper-tape")).toBeNull();
    expect(root.className.includes("-rotate-[0.35deg]") || root.className.includes("rotate-[0.45deg]")).toBe(true);
  });

  it("keeps two-corner tapes straight under tilt='auto' (torque balance)", () => {
    const { container } = render(
      <PolaroidCard
        alt="A"
        src="/a.webp"
        tapes={[
          { corner: "start", seed: "a" },
          { corner: "end", seed: "b" },
        ]}
        tilt="auto"
      />,
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root.className).not.toContain("rotate-");
    expect(container.querySelectorAll(".paper-tape")).toHaveLength(2);
  });

  it("dies through FailedImage keeping the media slot when img errors", () => {
    const { container } = render(<PolaroidCard alt="Dead dish" src="/missing.webp" />);
    const img = container.querySelector("img") as HTMLImageElement;
    fireEvent.error(img);
    expect(container.querySelector("img")).toBeNull();
    const failed = container.querySelector("[data-media-failed]") as HTMLElement;
    expect(failed).not.toBeNull();
    expect(failed.getAttribute("role")).toBe("img");
    expect(failed.getAttribute("aria-label")).toBe("Dead dish");
    expect(failed.parentElement?.className).toContain("aspect-square");
  });
});

describe("ReceiptCard extensions (backward compatible)", () => {
  const base = {
    lines: [{ label: "Tea", value: "× 2" }],
    title: "Cafe",
    total: "× 10",
  };

  it("keeps bare .paper-contour root and baseline rows when no extensions given", () => {
    const { container } = render(<ReceiptCard {...base} />);
    const root = container.firstElementChild as HTMLElement;
    expect(root.classList.contains("paper-contour")).toBe(true);
    expect(container.querySelector(".paper-tape")).toBeNull();
    expect(container.querySelector("dl > div")?.className).toContain("items-baseline");
  });

  it("supports tape sibling outside mask, leading slot and stampNote", () => {
    const { container } = render(
      <ReceiptCard
        {...base}
        className="max-w-xs"
        lines={[{ label: "Tea", value: "× 2", leading: <img alt="" src="/thumb.webp" /> }]}
        stamp={<span data-testid="seal">PAID</span>}
        stampNote="NO. 0520"
        tape={{ corner: "center", seed: "slip" }}
      />,
    );
    const outer = container.firstElementChild as HTMLElement;
    expect(outer.className).toContain("relative");
    const contour = outer.querySelector(".paper-contour") as HTMLElement;
    const tape = outer.querySelector(".paper-tape") as HTMLElement;
    expect(tape.parentElement).toBe(outer);
    expect(contour.querySelector(".paper-tape")).toBeNull();
    expect(contour.querySelector("dl > div")?.className).toContain("items-center");
    expect(screen.getByText("NO. 0520")).not.toBeNull();
    expect(screen.getByTestId("seal")).not.toBeNull();
  });
});

function DelayedPortalQrHost({ onCompose }: { onCompose: (svg: string) => Promise<Blob> }) {
  const { qrBoxRef } = useComposedShareCard(true, onCompose);
  // Mirrors Modal's useExitPresence: open flips true one render before portal children mount.
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  return mounted ? (
    <div ref={qrBoxRef}>
      <QRCode value="https://example.test/delayed-portal" />
    </div>
  ) : null;
}

function TokenQrHost({ onCompose }: { onCompose: (svg: string) => Promise<Blob> }) {
  const { qrBoxRef } = useComposedShareCard(true, onCompose);
  return (
    <div ref={qrBoxRef}>
      <QRCode color="var(--ink)" bg="var(--paper)" value="https://example.test/token" />
    </div>
  );
}

describe("PosterShareSheet", () => {
  const labels = {
    title: "Share poster",
    eyebrow: "POSTER",
    hint: "Save or scan",
    saveCard: "Save poster",
    copyLink: "Copy link",
    copied: "Copied",
    systemShare: "Share",
    cardMaking: "Rendering poster",
    cardAlt: "Poster preview",
    qrHint: "Point a camera here",
  };

  it("applies qrProps styling to live and hidden QRs while keeping poster source fixed print bg/ink", async () => {
    const compose = vi.fn(async (_qrSvg: string) => new Blob(["png"], { type: "image/png" }));
    render(
      <PosterShareSheet
        aspectRatio={POLAROID_POSTER_ASPECT}
        compose={compose}
        href="https://example.test/menu/?t=1"
        labels={labels}
        onClose={() => {}}
        open
        qrProps={{
          dotStyle: "rounded",
          eyeStyle: "rounded",
          icon: (
            <svg viewBox="0 0 24 24">
              <title>Mark</title>
              <circle cx="12" cy="12" r="8" fill="#07C160" />
            </svg>
          ),
          iconShape: "roundedSquare",
        }}
      />,
    );
    await waitFor(() => expect(compose).toHaveBeenCalled());
    const svgs = Array.from(document.querySelectorAll('[role="dialog"] svg[role="img"]'));
    const visibleQr = svgs.find((s) => !s.closest(".sr-only"));
    const hiddenQr = svgs.find((s) => s.closest(".sr-only"));
    expect(visibleQr?.querySelector("rect")?.getAttribute("fill")).toBe("var(--paper)");
    expect(hiddenQr?.querySelector("rect")?.getAttribute("fill")).toBe(QR_BG);
    expect(
      visibleQr?.querySelector('g[fill-rule="evenodd"] path[fill-rule="evenodd"]') ||
        visibleQr?.querySelector("rect[rx]"),
    ).not.toBeNull();
    expect(hiddenQr?.querySelector("rect[rx]")).not.toBeNull(); // roundedSquare badge rect on export source too
    expect(hiddenQr?.getAttribute("viewBox")).toBe(visibleQr?.getAttribute("viewBox")); // identical matrix geometry
  });

  it("renders live QR + summary, composes from QR svg and revokes blob on unmount", async () => {
    const compose = vi.fn(async (_qrSvg: string) => new Blob(["png"], { type: "image/png" }));
    const { unmount } = render(
      <PosterShareSheet
        aspectRatio={POLAROID_POSTER_ASPECT}
        compose={compose}
        href="https://example.test/item?t=1"
        labels={labels}
        onClose={() => {}}
        open
        summary={<div data-testid="summary">2 items</div>}
      />,
    );
    // Live QR svg and summary are in the DOM immediately on open
    expect(document.querySelector('[role="dialog"] svg[role="img"]')).not.toBeNull();
    // Visible preview QR follows theme tokens; hidden export source uses fixed hex paper/ink.
    const allQrSvgs = Array.from(document.querySelectorAll('[role="dialog"] svg[role="img"]'));
    const visibleQr = allQrSvgs.find((s) => !s.closest(".sr-only"));
    const hiddenQr = allQrSvgs.find((s) => s.closest(".sr-only"));
    expect(visibleQr?.querySelector("rect")?.getAttribute("fill")).toBe("var(--paper)");
    expect(hiddenQr?.querySelector("rect")?.getAttribute("fill")).toBe(QR_BG);
    expect(screen.getByTestId("summary").textContent).toBe("2 items");
    expect(screen.getByText("Point a camera here")).not.toBeNull();
    // Fixed aspect-ratio preview frame before blob lands (modal portals to body)
    const ratioBox = document.querySelector('[style*="aspect-ratio"]') as HTMLElement;
    expect(ratioBox).not.toBeNull();

    await waitFor(() => {
      expect(screen.getByAltText("Poster preview").getAttribute("src")).toBe("blob:mock-poster");
    });
    expect(compose).toHaveBeenCalledTimes(1);
    const qrSvg = String(compose.mock.calls[0]?.[0]);
    expect(qrSvg).toContain("<svg");
    // Default ISO 4-module quiet zone (uqr 1 + margin 3 each side) and explicit hex fills for canvas rasterization.
    const encodedSize = (await import("uqr")).encode("https://example.test/item?t=1", { ecc: "M" }).size;
    expect(qrSvg).toContain(`viewBox="0 0 ${encodedSize + 6} ${encodedSize + 6}"`);
    expect(qrSvg).toContain(`fill="${QR_INK}"`);
    const save = screen.getByText("Save poster").closest("a") as HTMLAnchorElement;
    expect(save.getAttribute("download")).toBe("share-card.png");
    expect(save.getAttribute("href")).toBe("blob:mock-poster");

    unmount();
    expect(revokeObjectURLMock).toHaveBeenCalledWith("blob:mock-poster");
  });

  it("inlines var(--token) paint attributes when serializing a custom QR svg for canvas", async () => {
    const compose = vi.fn(async (_svg: string) => new Blob(["png"], { type: "image/png" }));
    render(<TokenQrHost onCompose={compose} />);
    await waitFor(() => expect(compose).toHaveBeenCalledTimes(1));
    const svgMarkup = String(compose.mock.calls[0]?.[0]);
    expect(svgMarkup).toContain("<svg");
    expect(svgMarkup).not.toContain("var(--ink)");
    expect(svgMarkup).not.toContain("var(--paper)");
    expect(svgMarkup).not.toContain('fill=""');
  });

  it("waits for a delayed portal-mounted QR svg instead of composing an empty string", async () => {
    const compose = vi.fn(async (_svg: string) => new Blob(["png"], { type: "image/png" }));
    render(<DelayedPortalQrHost onCompose={compose} />);
    await waitFor(() => expect(compose).toHaveBeenCalledTimes(1));
    const qrSvg = String(compose.mock.calls[0]?.[0]);
    expect(qrSvg).toContain("<svg");
    expect(qrSvg.length).toBeGreaterThan(200);
  });

  it("re-composes when compose identity or href changes", async () => {
    const composeA = vi.fn(async (_qrSvg: string) => new Blob(["a"], { type: "image/png" }));
    const composeB = vi.fn(async (_qrSvg: string) => new Blob(["b"], { type: "image/png" }));
    const { rerender } = render(
      <PosterShareSheet
        aspectRatio={POLAROID_POSTER_ASPECT}
        compose={composeA}
        href="https://example.test/a"
        labels={labels}
        onClose={() => {}}
        open
      />,
    );
    await waitFor(() => expect(composeA).toHaveBeenCalledTimes(1));
    rerender(
      <PosterShareSheet
        aspectRatio={POLAROID_POSTER_ASPECT}
        compose={composeB}
        href="https://example.test/b"
        labels={labels}
        onClose={() => {}}
        open
      />,
    );
    await waitFor(() => expect(composeB).toHaveBeenCalledTimes(1));
  });

  it("routes a dead poster preview through the failed-image door without losing the slot", async () => {
    const compose = vi.fn(async (_qrSvg: string) => new Blob(["png"], { type: "image/png" }));
    render(
      <PosterShareSheet
        aspectRatio={POLAROID_POSTER_ASPECT}
        compose={compose}
        href="https://example.test/item"
        labels={labels}
        onClose={() => {}}
        open
      />,
    );
    await waitFor(() => expect(screen.getByAltText("Poster preview").tagName).toBe("IMG"));
    fireEvent.error(screen.getByAltText("Poster preview"));
    const failed = document.querySelector("[data-media-failed]") as HTMLElement;
    expect(failed).not.toBeNull();
    expect(failed.getAttribute("role")).toBe("img");
    expect(failed.getAttribute("aria-label")).toBe("Poster preview");
    expect(failed.className).toContain("size-full");
    expect(screen.queryByAltText("Poster preview")).toBeNull();
  });
});
