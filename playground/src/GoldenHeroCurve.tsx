import { useMotionAllowed } from "@hezhijie0327/zjdesign/hooks";
import { animate, type JSAnimation } from "animejs/animation";
import { useEffect, useId, useRef } from "react";

/** Golden ratio φ — golden spiral construction is pure φ geometry. */
export const HERO_GOLDEN_PHI = (1 + Math.sqrt(5)) / 2;
/** Centered hero SVG canvas on an exact φ frame (1618 × 1000). */
/** Medium controlled golden frame: 700 × (700/φ) ≈ 700 × 433 centered at (809, 305).
 *  Sits wholly in the open hero band above the 3 gateway cards and clear of side orbit badges. */
export const GOLDEN_FRAME_W = 700;
export const GOLDEN_FRAME_H = GOLDEN_FRAME_W / HERO_GOLDEN_PHI;
export const GOLDEN_FRAME_CX = GOLDEN_FRAME_W / 2;
export const GOLDEN_FRAME_CY = GOLDEN_FRAME_H / 2;
const DEG = 180 / Math.PI;
const f = (n: number) => n.toFixed(2);

export interface GoldenSpiralGeometry {
  frameW: number;
  frameH: number;
  originX: number;
  originY: number;
  squaresD: string;
  spiralD: string;
  diagAD: string;
  diagBD: string;
  poleX: number;
  poleY: number;
}

/** Exact golden rectangle tiled by golden squares stepping by 1/φ, continuous clockwise
 *  quarter-circle golden spiral, and two golden cut diagonals intersecting at the exact
 *  limit pole of the spiral arc centers. Pure closed-form φ math (SSR-safe). */
export function buildGoldenSpiralGeometry(
  frameW = GOLDEN_FRAME_W,
  cx = GOLDEN_FRAME_CX,
  cy = GOLDEN_FRAME_CY,
): GoldenSpiralGeometry {
  const W = frameW;
  const H = W / HERO_GOLDEN_PHI;
  const ox = cx - W / 2;
  const oy = cy - H / 2;
  let rx = ox;
  let ry = oy;
  let rw = W;
  let rh = H;
  let phase = 0;
  let squaresD = "";
  let spiralD = "";
  const centers: Array<[number, number]> = [];

  for (let i = 0; i < 10; i++) {
    const s = phase % 2 === 0 ? rh : rw;
    let sqX = rx;
    let sqY = ry;
    let sx = 0;
    let sy = 0;
    let ex = 0;
    let ey = 0;
    let nrx = rx;
    let nry = ry;
    let nrw = rw;
    let nrh = rh;

    if (phase === 0) {
      sqX = rx;
      sqY = ry;
      sx = rx;
      sy = ry + s;
      ex = rx + s;
      ey = ry;
      nrx = rx + s;
      nrw = rw - s;
    } else if (phase === 1) {
      sqX = rx;
      sqY = ry;
      sx = rx;
      sy = ry;
      ex = rx + s;
      ey = ry + s;
      nry = ry + s;
      nrh = rh - s;
    } else if (phase === 2) {
      sqX = rx + rw - s;
      sqY = ry;
      sx = rx + rw;
      sy = ry;
      ex = sqX;
      ey = sqY + s;
      nrw = rw - s;
    } else {
      sqX = rx;
      sqY = ry + rh - s;
      sx = rx + rw;
      sy = ry + rh;
      ex = rx;
      ey = ry + rh - s;
      nrh = rh - s;
    }

    squaresD += `M ${f(sqX)} ${f(sqY)} h ${f(s)} v ${f(s)} h ${f(-s)} Z `;
    spiralD += i === 0 ? `M ${f(sx)} ${f(sy)}` : "";
    spiralD += ` A ${f(s)} ${f(s)} 0 0 1 ${f(ex)} ${f(ey)}`;
    centers.push(phase % 2 === 0 ? [ex, sy] : [sx, ey]);

    rx = nrx;
    ry = nry;
    rw = nrw;
    rh = nrh;
    phase = (phase + 1) % 4;
  }

  const chain: Array<[number, number]> = [...centers];
  for (let i = 0; i < 40; i++) {
    const a = chain[chain.length - 2]!;
    const b = chain[chain.length - 1]!;
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    chain.push([b[0] + -dy / HERO_GOLDEN_PHI, b[1] + dx / HERO_GOLDEN_PHI]);
  }
  const [poleX, poleY] = chain[chain.length - 1]!;

  return {
    frameW: W,
    frameH: H,
    originX: ox,
    originY: oy,
    squaresD: squaresD.trim(),
    spiralD: spiralD.trim(),
    diagAD: `M ${f(ox)} ${f(oy)} L ${f(ox + W)} ${f(oy + H)}`,
    diagBD: `M ${f(ox + H)} ${f(oy + H)} L ${f(ox + W)} ${f(oy)}`,
    poleX,
    poleY,
  };
}

const GEO = buildGoldenSpiralGeometry();

function safeLength(p: SVGPathElement | null | undefined): number {
  if (!p || typeof p.getTotalLength !== "function") return 1400;
  try {
    const n = p.getTotalLength();
    return Number.isFinite(n) && n > 1 ? n : 1400;
  } catch {
    return 1400;
  }
}

/** Hero's ONE golden-ratio curve: a medium, centered golden spiral drawn with ZJDesign's
 *  liquid amber ribbon material. On mount the liquid droplet rides the drawing pen nib
 *  along the spiral via anime.js springs/easing and dissolves softly into the golden eye;
 *  settled hero carries ZERO looping animations (DESIGN.md §1 Restraint). */
export function GoldenHeroCurve() {
  const motionAllowed = useMotionAllowed();
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const satinId = `zgh-satin-${uid}`;
  const dropId = `zgh-drop-${uid}`;
  const constructionRef = useRef<SVGGElement>(null);
  const ribbonRef = useRef<SVGGElement>(null);
  const dropletRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const anims: JSAnimation[] = [];
    const construction = constructionRef.current;
    const ribbon = ribbonRef.current;
    const droplet = dropletRef.current;

    const clearAll = () => {
      if (ribbon) {
        for (const p of ribbon.querySelectorAll<SVGPathElement>("[data-golden-ribbon]")) {
          p.style.strokeDasharray = "";
          p.style.strokeDashoffset = "";
        }
      }
      if (construction) construction.style.opacity = "";
      if (droplet) {
        droplet.style.opacity = "0";
        droplet.style.transform = "";
      }
    };

    if (!motionAllowed) {
      clearAll();
      // Static golden eye marker stays crisp via construction hairlines; droplet rests hidden.
      return () => clearAll();
    }

    if (construction) {
      const el = construction;
      anims.push(
        animate(el, {
          opacity: [0, 1],
          duration: 420,
          ease: "outQuad",
          onComplete: () => {
            el.style.opacity = "";
          },
        }),
      );
    }

    const paths = ribbon ? [...ribbon.querySelectorAll<SVGPathElement>("[data-golden-ribbon]")] : [];
    const main = ribbon?.querySelector<SVGPathElement>("[data-golden-main]") ?? null;
    const len = safeLength(main);

    for (const p of paths) {
      p.style.strokeDasharray = `${len}`;
      p.style.strokeDashoffset = `${len}`;
    }

    if (main && typeof main.getPointAtLength === "function" && droplet) {
      const place = (u: number, moving: boolean) => {
        const d = Math.min(len, Math.max(0, u * len));
        const pt = main.getPointAtLength(d);
        if (moving) {
          const pA = main.getPointAtLength(Math.max(0, d - 3));
          const pB = main.getPointAtLength(Math.min(len, d + 3));
          const angle = Math.atan2(pB.y - pA.y, pB.x - pA.x) * DEG;
          droplet.style.transform = `translate(${pt.x.toFixed(2)}px, ${pt.y.toFixed(2)}px) rotate(${angle.toFixed(2)}deg) scale(1.24, 0.806)`;
          droplet.style.opacity = String(Math.min(0.95, u * 8 + 0.2));
        } else {
          droplet.style.transform = `translate(${GEO.poleX.toFixed(2)}px, ${GEO.poleY.toFixed(2)}px)`;
        }
      };

      place(0, false);
      anims.push(
        animate(paths, {
          strokeDashoffset: [len, 0],
          duration: 680,
          ease: "inOutCubic",
          onComplete: () => {
            for (const p of paths) {
              p.style.strokeDasharray = "";
              p.style.strokeDashoffset = "";
            }
          },
        }),
      );

      const rider = { u: 0 };
      anims.push(
        animate(rider, {
          u: 1,
          duration: 680,
          ease: "inOutCubic",
          onUpdate: () => place(rider.u, true),
          onComplete: () => {
            place(1, false);
            // Dissolve the nib droplet into the golden eye — never a settled loop or stray bead on text
            anims.push(
              animate(droplet, {
                opacity: [0.9, 0],
                duration: 320,
                ease: "outQuad",
                onComplete: () => {
                  droplet.style.opacity = "0";
                  droplet.style.transform = "";
                },
              }),
            );
          },
        }),
      );
    } else {
      for (const p of paths) {
        p.style.strokeDasharray = "";
        p.style.strokeDashoffset = "";
      }
      if (droplet) droplet.style.opacity = "0";
    }

    return () => {
      for (const a of anims) a.revert(false);
      clearAll();
    };
  }, [motionAllowed]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0" data-golden-hero-curve="">
      <div
        className="absolute top-1/2 left-1/2 aspect-phi w-80 -translate-x-1/2 -translate-y-1/2 sm:w-[28rem] lg:w-[36rem]"
        style={{
          maskImage:
            "radial-gradient(ellipse 48% 44% at 50% 50%, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.9) 70%, black 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 48% 44% at 50% 50%, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.9) 70%, black 100%)",
        }}
      >
        <svg
          aria-hidden="true"
          className="h-full w-full"
          fill="none"
          preserveAspectRatio="xMidYMid meet"
          viewBox={`0 0 ${f(GOLDEN_FRAME_W)} ${f(GOLDEN_FRAME_H)}`}
        >
          <defs>
            <linearGradient gradientUnits="objectBoundingBox" id={satinId} x1="0%" x2="100%" y1="0%" y2="100%">
              <stop offset="0%" stopColor="var(--accent)" />
              <stop offset="38.2%" stopColor="var(--accent-strong)" />
              <stop offset="61.8%" stopColor="var(--accent)" />
              <stop offset="100%" stopColor="var(--accent-strong)" />
            </linearGradient>
            <radialGradient cx="32%" cy="28%" fx="30%" fy="26%" id={dropId} r="75%">
              <stop offset="0%" stopColor="var(--accent-soft)" />
              <stop offset="38.2%" stopColor="var(--accent)" />
              <stop offset="100%" stopColor="var(--accent-strong)" />
            </radialGradient>
          </defs>

          <g ref={constructionRef}>
            <rect
              height={GEO.frameH}
              stroke="var(--accent)"
              strokeOpacity="0.34"
              strokeWidth="1.2"
              width={GEO.frameW}
              x={GEO.originX}
              y={GEO.originY}
            />
            <path d={GEO.squaresD} stroke="var(--accent)" strokeOpacity="0.36" strokeWidth="1" />
            <path
              d={`${GEO.diagAD} ${GEO.diagBD}`}
              stroke="var(--accent)"
              strokeDasharray="4 5"
              strokeOpacity="0.3"
              strokeWidth="1"
            />
            <circle cx={GEO.poleX} cy={GEO.poleY} r="12" stroke="var(--accent)" strokeOpacity="0.5" strokeWidth="1.3" />
          </g>

          <g ref={ribbonRef}>
            <path
              data-golden-ribbon=""
              d={GEO.spiralD}
              stroke="var(--accent-soft)"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeOpacity="0.5"
              strokeWidth="14"
            />
            <path
              data-golden-main=""
              data-golden-ribbon=""
              d={GEO.spiralD}
              stroke={`url(#${satinId})`}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeOpacity="0.78"
              strokeWidth="2.8"
            />
            <path
              data-golden-ribbon=""
              d={GEO.spiralD}
              stroke="var(--paper)"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeOpacity="0.55"
              strokeWidth="0.9"
              transform="translate(-0.6 -0.8)"
            />
          </g>

          <g data-golden-droplet="" ref={dropletRef} style={{ opacity: 0 }}>
            <circle cx="0" cy="0" fill="var(--accent-soft)" r="20" />
            <circle cx="0" cy="0" fill={`url(#${dropId})`} r="8" stroke="var(--paper)" strokeWidth="1.1" />
            <circle cx="-2" cy="-2.2" fill="var(--paper)" opacity="0.85" r="1.8" />
          </g>
        </svg>
      </div>
    </div>
  );
}
