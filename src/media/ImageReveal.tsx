import { Maximize2 } from "lucide-react";
import type { MouseEvent as ReactMouseEvent } from "react";
import { createRoot } from "react-dom/client";
import { IconButton } from "../atoms/IconButton/IconButton.tsx";
import { reducedMotion } from "../hooks/motion.ts";
import { unmountRootAsync } from "../lib/unmountRoot.ts";
import { cn } from "../styles/cn.ts";
import { TILE_ACTION_DARK } from "../styles/fragments.ts";

/** The reveal chip: one floating expand button per prose container. Hovering a
 *  dimmed night-tier figure shows it at the image's corner; clicking it
 *  re-dispatches the image's own click — the figure lightbox, which always
 *  shows the raw, undimmed image (the dim lives in tokens/prose.css and
 *  only inside the dark/black tiers). The chip rides the container's
 *  mouseover (no surgery on the body's own tree, so build-time HTML layouts
 *  stay put), refuses to show outside the dark tiers, inside deck embeds
 *  (a slide is its own stage) and on failed tiles, and hides on scroll.
 *  Touch users reach the same raw view by tapping the figure directly.
 *  Returns the teardown. */

const CHIP = cn(
  TILE_ACTION_DARK,
  "fixed z-90 size-7 opacity-0 shadow-glass transition-opacity dur-fast motion-reduce:transition-none",
);

const HIDE_DELAY_MS = 120;
const CHIP_INSET = 6;

export function mountImageReveal(container: HTMLElement, label: string): () => void {
  const host = document.createElement("div");
  // No box of its own: the chip is position:fixed against the viewport
  host.style.display = "contents";
  document.body.appendChild(host);
  let chip: HTMLButtonElement | null = null;
  let current: HTMLImageElement | null = null;
  let hideTimer = 0;

  const isDark = () =>
    document.documentElement.classList.contains("dark") || document.documentElement.classList.contains("black");

  const hide = () => {
    window.clearTimeout(hideTimer);
    current = null;
    if (chip) {
      chip.style.opacity = "0";
      chip.style.pointerEvents = "none";
    }
  };

  const scheduleHide = () => {
    window.clearTimeout(hideTimer);
    if (reducedMotion()) {
      hide();
      return;
    }
    hideTimer = window.setTimeout(hide, HIDE_DELAY_MS);
  };

  const show = (img: HTMLImageElement) => {
    window.clearTimeout(hideTimer);
    if (
      !isDark() ||
      img.closest(".deck-embed") ||
      img.closest("[data-model-viewer]") ||
      img.closest("button") ||
      img.closest("[data-media-failed]") ||
      !chip
    ) {
      hide();
      return;
    }
    current = img;
    const box = img.getBoundingClientRect();
    chip.style.left = `${Math.max(box.right - 28 - CHIP_INSET, box.left)}px`;
    chip.style.top = `${box.top + CHIP_INSET}px`;
    chip.style.opacity = "1";
    chip.style.pointerEvents = "auto";
  };

  const reveal = (event: ReactMouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    const img = current;
    hide();
    // The image's own click — the container's gallery delegation opens the
    // raw view at this figure's document-order index
    img?.click();
  };

  const root = createRoot(host);
  root.render(
    <IconButton
      className={cn(CHIP, "pointer-events-none")}
      label={label}
      onClick={reveal}
      onMouseEnter={() => {
        window.clearTimeout(hideTimer);
      }}
      onMouseLeave={hide}
      ref={(el) => {
        chip = el;
      }}
      title={label}
      variant="bare"
    >
      <Maximize2 aria-hidden="true" className="size-3.5" />
    </IconButton>,
  );

  const onOver = (event: MouseEvent) => {
    if (!(event.target instanceof Element)) {
      return;
    }
    const img = event.target.closest("img");
    if (img instanceof HTMLImageElement && container.contains(img)) {
      show(img);
    } else {
      scheduleHide();
    }
  };
  const onOut = (event: MouseEvent) => {
    // Leaving towards the chip keeps it (its mouseenter re-arms the timer)
    if (event.relatedTarget === chip) {
      window.clearTimeout(hideTimer);
      return;
    }
    scheduleHide();
  };
  const onScroll = () => {
    hide();
  };
  container.addEventListener("mouseover", onOver);
  container.addEventListener("mouseout", onOut);
  window.addEventListener("scroll", onScroll, { capture: true, passive: true });
  return () => {
    container.removeEventListener("mouseover", onOver);
    container.removeEventListener("mouseout", onOut);
    window.removeEventListener("scroll", onScroll, { capture: true });
    host.remove();
    unmountRootAsync(root);
  };
}
