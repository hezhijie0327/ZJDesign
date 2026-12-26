/** Curated geometric path builders for QRCode — four dot styles and three eye
 *  styles chosen for the ZJ warm-paper / carbon-ink / amber-gold language rather
 *  than an exhaustive novelty catalogue. Radii and module partitions derive from
 *  φ (mirrors `--phi` in tokens.css) in QR module units. Pure string helpers —
 *  no React, no DOM. */

export const QRCODE_DOT_STYLES = ["square", "rounded", "dots", "grid"] as const;

export type QRCodeDotStyle = (typeof QRCODE_DOT_STYLES)[number];

export const QRCODE_EYE_STYLES = ["square", "rounded", "circle", "tile"] as const;

export type QRCodeEyeStyle = (typeof QRCODE_EYE_STYLES)[number];

/** Golden ratio φ = 1.61803398875 and its exact negative powers. */
const PHI = 1.61803398875;
/** 1/φ = φ − 1 ≈ 0.618 (major segment of a 1-module span). */
const INV_PHI = 1 / PHI;
/** 1/φ² = 1 − 1/φ ≈ 0.382 (minor segment of a 1-module span). */
const INV_PHI_SQ = 1 / (PHI * PHI);

/** Shared dot geometry constants — dotStylePath and finderPathD reference the SAME
 *  values so paired dot and eye styles derive from one source, never drift apart. */
/** `rounded` capsule corner radius on a 1×1 module (modules fuse into 0.5 capsule ends). */
const ROUNDED_DOT_RADIUS = 0.5;
/** `dots` circle radius (1/φ²). */
const DOT_RADIUS = INV_PHI_SQ;
/** `grid` tile side (1/φ) and centering inset (half the 1/φ² gutter). */
const GRID_TILE_SIDE = INV_PHI;
const GRID_TILE_INSET = (1 - GRID_TILE_SIDE) / 2;
/** `grid` corner-to-side ratio — also applied to the paired `tile` eye's corners. */
const GRID_CORNER_RATIO = GRID_TILE_INSET / GRID_TILE_SIDE;
/** `circle` eye pupil radius = φ^(2/3) modules (golden power scale, decode-verified). */
const CIRCLE_PUPIL_RADIUS = Math.cbrt(PHI * PHI);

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

/** Finder pattern in its local 0..7 unit box — geometry derived from the shared
 *  dot constants of the matching dot style (outer ring, inner hole, core filled with
 *  even-odd parity on one <path>). Continuous rings keep crosshair run ratios stable.
 *  - square (companion of square): exact ISO 7×7 / 5×5 / 3×3.
 *  - rounded (companion of rounded, capsule radius r = 0.5): outer R = 3r and inner
 *    hole r inset by 1 module (corner centers both at 3r = 1.5 — true concentric
 *    arcs), core corner radius = r — literally the rounded dot block's own radius.
 *  - circle (companion of dots, circular motif): concentric circles outer 3.5 /
 *    hole 2.5 (1-module ring) and pupil radius φ^(2/3) — decode-verified circle scale.
 *  - tile (companion of grid, corner-to-side ratio c/s): corners at ratio × side —
 *    outer R = 7c/s, concentric hole R − 1, core radius 3c/s — identical roundness
 *    ratio to the grid tiles. */
export function finderPathD(style: QRCodeEyeStyle): string {
  const ring = (outer: string, hole: string, core: string) => outer + hole + core;
  switch (style) {
    case "square":
      return ring(roundedRectD(0, 0, 7, 7, 0), roundedRectD(1, 1, 5, 5, 0), roundedRectD(2, 2, 3, 3, 0));
    case "rounded": {
      const r = ROUNDED_DOT_RADIUS;
      return ring(roundedRectD(0, 0, 7, 7, 3 * r), roundedRectD(1, 1, 5, 5, r), roundedRectD(2, 2, 3, 3, r));
    }
    case "circle":
      return ring(circleD(3.5, 3.5, 3.5), circleD(3.5, 3.5, 2.5), circleD(3.5, 3.5, CIRCLE_PUPIL_RADIUS));
    case "tile": {
      const outerR = 7 * GRID_CORNER_RATIO;
      return ring(
        roundedRectD(0, 0, 7, 7, outerR),
        roundedRectD(1, 1, 5, 5, outerR - 1),
        roundedRectD(2, 2, 3, 3, 3 * GRID_CORNER_RATIO),
      );
    }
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
    const radius = ROUNDED_DOT_RADIUS;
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
        if (row[x]) d += circleD(offsetX + x + 0.5, offsetY + y + 0.5, DOT_RADIUS);
      }
    }
    return d;
  }

  // grid: golden partition of each 1-module cell (shares GRID_TILE_SIDE / GRID_TILE_INSET with tile eye).
  const side = GRID_TILE_SIDE;
  const inset = GRID_TILE_INSET;
  for (let y = 0; y < n; y++) {
    const row = grid[y]!;
    for (let x = 0; x < n; x++) {
      if (row[x]) d += roundedRectD(offsetX + x + inset, offsetY + y + inset, side, side, inset);
    }
  }
  return d;
}

/** 5×5 alignment bullseye dark-module pattern (16 outer ring modules + 1 center module). */
const BULLSEYE_DARK_GRID: readonly (readonly boolean[])[] = Array.from({ length: 5 }, (_, y) =>
  Array.from({ length: 5 }, (_, x) => Math.max(Math.abs(x - 2), Math.abs(y - 2)) !== 1),
);

/** Alignment bullseye path in its local 0..5 unit box, built from the SELECTED dotStyle's
 *  own module geometry and scale so alignment never introduces oversized or alien shapes:
 *  - square: dotStylePath("square") square bullseye modules (union via nonzero).
 *  - rounded: dotStylePath("rounded") fused capsule bullseye modules (union via nonzero).
 *  - dots: continuous circular ring of thickness = data dot DIAMETER (2 × DOT_RADIUS) plus a
 *    center dot of the EXACT data dot radius (DOT_RADIUS = 1/φ²) — needs fill-rule="evenodd"
 *    on a wrapper <g> to cut the inner hole (outer 2.5, hole 2.5 − 2·DOT_RADIUS, core DOT_RADIUS).
 *  - grid: full 1×1 module cells with the shared GRID_TILE_INSET corner radius (union via
 *    nonzero) — corner roundness from grid tiles, 1-module cell width keeps crosshair continuous.
 *  Render inside `<g data-alignment="" fill-rule={...}>`. */
export function alignmentPathD(style: QRCodeDotStyle): string {
  switch (style) {
    case "square":
      return dotStylePath("square", BULLSEYE_DARK_GRID, 0, 0);
    case "rounded":
      return dotStylePath("rounded", BULLSEYE_DARK_GRID, 0, 0);
    case "dots": {
      const outerR = 2.5;
      const holeR = outerR - 2 * DOT_RADIUS;
      return circleD(outerR, outerR, outerR) + circleD(outerR, outerR, holeR) + circleD(outerR, outerR, DOT_RADIUS);
    }
    case "grid": {
      let d = "";
      for (let y = 0; y < 5; y++) {
        for (let x = 0; x < 5; x++) {
          if (BULLSEYE_DARK_GRID[y]![x]) d += roundedRectD(x, y, 1, 1, GRID_TILE_INSET);
        }
      }
      return d;
    }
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
