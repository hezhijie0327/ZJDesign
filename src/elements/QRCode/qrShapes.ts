/** Curated geometric path builders for QRCode — four dot styles and three eye
 *  styles chosen for the ZJ warm-paper / carbon-ink / amber-gold language rather
 *  than an exhaustive novelty catalogue. Radii and module partitions derive from
 *  φ (mirrors `--phi` in tokens.css) in QR module units. Pure string helpers —
 *  no React, no DOM. */

export const QRCODE_DOT_STYLES = ["square", "rounded", "dots", "grid"] as const;

export type QRCodeDotStyle = (typeof QRCODE_DOT_STYLES)[number];

export const QRCODE_EYE_STYLES = ["square", "rounded", "circle"] as const;

export type QRCodeEyeStyle = (typeof QRCODE_EYE_STYLES)[number];

/** Golden ratio φ = 1.61803398875 and its exact negative powers. */
const PHI = 1.61803398875;
/** 1/φ = φ − 1 ≈ 0.618 (major segment of a 1-module span). */
const INV_PHI = 1 / PHI;
/** 1/φ² = 1 − 1/φ ≈ 0.382 (minor segment of a 1-module span). */
const INV_PHI_SQ = 1 / (PHI * PHI);

type Radii = readonly [number, number, number, number];

function fmt(n: number): string {
  return Number(n.toFixed(3)).toString();
}

function roundedRectD(x: number, y: number, w: number, h: number, r: number | Radii): string {
  const limit = Math.min(w, h) / 2;
  const raw: Radii = typeof r === "number" ? [r, r, r, r] : r;
  const clamp = (v: number) => Math.min(Math.max(v, 0), limit);
  const tl = clamp(raw[0]);
  const tr = clamp(raw[1]);
  const br = clamp(raw[2]);
  const bl = clamp(raw[3]);
  let d = `M${fmt(x + tl)} ${fmt(y)}H${fmt(x + w - tr)}`;
  if (tr > 0) d += `A${fmt(tr)} ${fmt(tr)} 0 0 1 ${fmt(x + w)} ${fmt(y + tr)}`;
  d += `V${fmt(y + h - br)}`;
  if (br > 0) d += `A${fmt(br)} ${fmt(br)} 0 0 1 ${fmt(x + w - br)} ${fmt(y + h)}`;
  d += `H${fmt(x + bl)}`;
  if (bl > 0) d += `A${fmt(bl)} ${fmt(bl)} 0 0 1 ${fmt(x)} ${fmt(y + h - bl)}`;
  d += `V${fmt(y + tl)}`;
  if (tl > 0) d += `A${fmt(tl)} ${fmt(tl)} 0 0 1 ${fmt(x + tl)} ${fmt(y)}`;
  return `${d}Z`;
}

function circleD(cx: number, cy: number, r: number): string {
  const d = fmt(r * 2);
  return `M${fmt(cx - r)} ${fmt(cy)}a${fmt(r)} ${fmt(r)} 0 1 0 ${d} 0a${fmt(r)} ${fmt(r)} 0 1 0 ${fmt(-r * 2)} 0Z`;
}

function rectD(x: number, y: number, w: number, h: number): string {
  return `M${fmt(x)} ${fmt(y)}h${fmt(w)}v${fmt(h)}h${fmt(-w)}Z`;
}

/** Finder pattern in its local 0..7 unit box. Outer ring, inner hole and core are
 *  nested subpaths filled with even-odd parity so one <path> draws the whole eye.
 *  - square: exact ISO 7×7 / 5×5 / 3×3.
 *  - rounded: outer radius φ and hole radius 1/φ inset by 1 module share the exact
 *    corner center (φ, φ) — true concentric arcs — with a 1/φ²-corner squircle 3×3
 *    pupil that preserves the 3-module crosshair run across a wide band.
 *  - circle: concentric circles at radii 1.5 / 2.5 / 3.5 (uniform 1-module ring and
 *    clearance, maximal timing/sampling stability). */
export function finderPathD(style: QRCodeEyeStyle): string {
  const ring = (outer: string, hole: string, core: string) => outer + hole + core;
  switch (style) {
    case "square":
      return ring(roundedRectD(0, 0, 7, 7, 0), roundedRectD(1, 1, 5, 5, 0), roundedRectD(2, 2, 3, 3, 0));
    case "rounded":
      return ring(
        roundedRectD(0, 0, 7, 7, PHI),
        roundedRectD(1, 1, 5, 5, INV_PHI),
        roundedRectD(2, 2, 3, 3, INV_PHI_SQ),
      );
    case "circle":
      return ring(circleD(3.5, 3.5, 3.5), circleD(3.5, 3.5, 2.5), circleD(3.5, 3.5, 1.5));
  }
}

/** Build one SVG path string for every true module in `grid`. Coordinates are
 *  shifted by (offsetX, offsetY) into the QR viewBox.
 *  - square: exact grid squares with a hairline overlap against anti-alias seams.
 *  - rounded: connected modules fuse into liquid ribbons with 0.5-module capsule
 *    ends (isolated modules become full circles).
 *  - dots: circles of radius 1/φ² (diameter 2/φ²) leaving an exact 1/φ³ gutter.
 *  - grid: golden-section tiles of side 1/φ separated by a 1/φ² gutter (1/φ + 1/φ² = 1),
 *    corner radius half the gutter (1/(2φ²)). */
export function dotStylePath(
  style: QRCodeDotStyle,
  grid: readonly (readonly boolean[])[],
  offsetX: number,
  offsetY: number,
): string {
  const n = grid.length;
  let d = "";

  if (style === "square") {
    for (let y = 0; y < n; y++) {
      const row = grid[y]!;
      for (let x = 0; x < n; x++) {
        if (row[x]) d += rectD(offsetX + x, offsetY + y, 1.02, 1.02);
      }
    }
    return d;
  }

  if (style === "rounded") {
    const radius = 0.5;
    for (let y = 0; y < n; y++) {
      const row = grid[y]!;
      for (let x = 0; x < n; x++) {
        if (!row[x]) continue;
        const up = grid[y - 1]?.[x] === true;
        const down = grid[y + 1]?.[x] === true;
        const left = grid[y]?.[x - 1] === true;
        const right = grid[y]?.[x + 1] === true;
        const rx = offsetX + x - (left ? 0.01 : 0);
        const ry = offsetY + y - (up ? 0.01 : 0);
        const rw = 1 + (left ? 0.01 : 0) + (right ? 0.01 : 0);
        const rh = 1 + (up ? 0.01 : 0) + (down ? 0.01 : 0);
        d += roundedRectD(rx, ry, rw, rh, [
          !up && !left ? radius : 0,
          !up && !right ? radius : 0,
          !down && !right ? radius : 0,
          !down && !left ? radius : 0,
        ]);
      }
    }
    return d;
  }

  if (style === "dots") {
    for (let y = 0; y < n; y++) {
      const row = grid[y]!;
      for (let x = 0; x < n; x++) {
        if (row[x]) d += circleD(offsetX + x + 0.5, offsetY + y + 0.5, INV_PHI_SQ);
      }
    }
    return d;
  }

  // grid: golden partition of each 1-module cell.
  const side = INV_PHI;
  const inset = (1 - side) / 2;
  for (let y = 0; y < n; y++) {
    const row = grid[y]!;
    for (let x = 0; x < n; x++) {
      if (row[x]) d += roundedRectD(offsetX + x + inset, offsetY + y + inset, side, side, inset);
    }
  }
  return d;
}

/** Alignment bullseye path in its local 0..5 unit box — shape language matches the
 *  chosen dot style so styled matrices never carry alien square bullseyes.
 *  Meant to be drawn inside a `<g fill-rule="evenodd">` wrapper (outer/hole/core
 *  subpaths share winding; even-odd parity cuts the hole and core cleanly).
 *  - square: exact ISO 5×5 / 3×3 / 1×1.
 *  - dots: concentric circles at radii 0.5 / 1.5 / 2.5 (1-module ring and clearance).
 *  - rounded / grid: concentric φ squircle outer (R = φ) and hole (r = 1/φ inset by 1)
 *    plus a 1/φ²-radius rounded 1×1 core. */
export function alignmentPathD(style: QRCodeDotStyle): string {
  switch (style) {
    case "square":
      return roundedRectD(0, 0, 5, 5, 0) + roundedRectD(1, 1, 3, 3, 0) + roundedRectD(2, 2, 1, 1, 0);
    case "dots":
      return circleD(2.5, 2.5, 2.5) + circleD(2.5, 2.5, 1.5) + circleD(2.5, 2.5, 0.5);
    case "rounded":
    case "grid":
      return roundedRectD(0, 0, 5, 5, PHI) + roundedRectD(1, 1, 3, 3, INV_PHI) + roundedRectD(2, 2, 1, 1, INV_PHI_SQ);
  }
}

/** Locate the top-left pure-module [x, y] of every 5×5 alignment block marked true
 *  in `bullseyeGrid` (uqr marks all 25 modules — dark and light — of a bullseye with
 *  QrCodeDataType.Alignment). Top-left = true cell whose left and upper neighbors
 *  are not part of an alignment block, verified over the full 5×5 extent. */
export function bullseyeOrigins(bullseyeGrid: readonly (readonly boolean[])[]): Array<[number, number]> {
  const n = bullseyeGrid.length;
  const on = (x: number, y: number) => bullseyeGrid[y]?.[x] === true;
  const origins: Array<[number, number]> = [];
  for (let y = 0; y <= n - 5; y++) {
    for (let x = 0; x <= n - 5; x++) {
      if (!on(x, y) || on(x - 1, y) || on(x, y - 1)) continue;
      let complete = true;
      for (let j = 0; j < 5 && complete; j++) {
        for (let i = 0; i < 5; i++) {
          if (!on(x + i, y + j)) {
            complete = false;
            break;
          }
        }
      }
      if (complete) origins.push([x, y]);
    }
  }
  return origins;
}
