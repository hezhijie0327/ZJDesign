// PolaroidCard: instant-photo print card — a straight cotton-paper mat with a
// concentric inner media slot and optional Tape sibling(s) in one torque-aware
// outer group (same torque law as PaperSheet: tilt="auto" micro-tilts ONLY a
// single-corner press; 0 or >=2 tapes stay straight at 0 deg). The media slot
// dies through the useImgFallback door + FailedImage keeping its slot geometry
// (DESIGN.md §5.4), and inner media radius stays concentric:
// outer --radius-card (17px) minus p-3 (12px, 4px grid) inset -> 5px.

import type { ReactNode } from "react";

import { cardTilt, Tape } from "../../atoms/Tape/index.ts";
import type { PaperTapeProps } from "../../elements/PaperSheet/index.ts";
import { useImgFallback } from "../../hooks/index.ts";
import { FailedImage } from "../../media/FailedImage.tsx";
import { cn, PAPER_CARD } from "../../styles/index.ts";

export interface PolaroidCardProps {
  /** Image URL (complete string literal so host asset rewriting sees it) */
  src: string;
  /** Accessible image alt (carried over to the failed tile) */
  alt: string;
  /** Media fit inside the square mat slot: "cover" (default) or "contain"
   *  (keeps non-square stickers/artwork uncropped on a warm backing) */
  fit?: "cover" | "contain";
  /** Native lazy loading (default "lazy") */
  loading?: "lazy" | "eager";
  /** Single-tape sugar (tapes wins when both given) */
  tape?: PaperTapeProps;
  /** Multi-corner tape composition */
  tapes?: PaperTapeProps[];
  /** Seed for tilt="auto" when tapes are omitted */
  seed?: string;
  /** Torque-aware tilt, identical to PaperSheet ("none" default, "auto" only
   *  tilts a single-tape sheet via cardTilt(seed)) */
  tilt?: "none" | "ccw" | "cw" | "auto";
  /** Top-start overlay on the photo (stamp badge, label chip) */
  badge?: ReactNode;
  /** Top-end overlay on the photo (count pill, status mark) */
  badgeEnd?: ReactNode;
  /** Bottom-centre overlay on the photo (pick banner, caption strip) */
  photoOverlay?: ReactNode;
  /** Body below the photo inside the mat (title, rating, actions) */
  children?: ReactNode;
  /** Card face classes (merged over the paper mat shell) */
  className?: string;
  /** Media slot classes (merged over the default square slot + bg-surface-2) */
  mediaClassName?: string;
  /** Body wrapper classes */
  bodyClassName?: string;
  /** Root id (anchor jump target) */
  id?: string;
}

export function PolaroidCard({
  alt,
  badge,
  badgeEnd,
  bodyClassName,
  children,
  className,
  fit = "cover",
  id,
  loading = "lazy",
  mediaClassName,
  photoOverlay,
  seed,
  src,
  tape,
  tapes,
  tilt = "none",
}: PolaroidCardProps) {
  const [failed, markFailed, ref] = useImgFallback(src);
  const items = tapes ?? (tape ? [tape] : []);
  const firstTapeSeed = items[0]?.seed;
  let tiltClass = "";
  if (tilt === "ccw") tiltClass = "-rotate-[0.35deg]";
  else if (tilt === "cw") tiltClass = "rotate-[0.35deg]";
  else if (tilt === "auto" && items.length === 1) {
    tiltClass = cardTilt(firstTapeSeed ?? seed ?? src);
  }

  return (
    <div className={cn("relative h-full", tiltClass)} id={id}>
      {items.map((t) => (
        <Tape className={cn("w-20 bg-accent-soft/80", t.className)} corner={t.corner} key={t.seed} seed={t.seed} />
      ))}
      <div className={cn(PAPER_CARD, "card-lift flex h-full flex-col border border-line p-3", className)}>
        <div
          className={cn(
            "relative aspect-square w-full overflow-hidden rounded-[calc(var(--radius-card)-0.75rem)] border border-line bg-surface-2",
            mediaClassName,
          )}
        >
          {failed ? (
            <FailedImage alt={alt} className="size-full" />
          ) : (
            <img
              alt={alt}
              className={cn("size-full", fit === "contain" ? "object-contain" : "object-cover")}
              loading={loading}
              onError={markFailed}
              ref={ref}
              src={src}
            />
          )}
          {badge ? <div className="absolute start-2.5 top-2.5">{badge}</div> : null}
          {badgeEnd ? <div className="absolute end-2.5 top-2.5">{badgeEnd}</div> : null}
          {photoOverlay ? (
            <div className="pointer-events-none absolute inset-x-2 bottom-2.5 flex justify-center">{photoOverlay}</div>
          ) : null}
        </div>
        {children ? <div className={cn("flex flex-1 flex-col pt-3", bodyClassName)}>{children}</div> : null}
      </div>
    </div>
  );
}
