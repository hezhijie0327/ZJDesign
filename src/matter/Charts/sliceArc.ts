export interface PolarPoint {
  x: number;
  y: number;
}

/** Angle in degrees (0 deg = 3 o'clock, increasing clockwise). */
export function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number): PolarPoint {
  const rad = (angleDeg * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

/** Single closed slice path for pie (`innerRadius = 0`) and donut
 *  (`innerRadius > 0`) wedges sharing ONE geometry. Full-circle sweeps
 *  clamp to 359.99 deg so a 100% slice never collapses to zero-length arc. */
export function describeSlicePath(
  cx: number,
  cy: number,
  outerRadius: number,
  innerRadius: number,
  startAngle: number,
  sweepAngle: number,
): string {
  const sweep = Math.min(Math.max(sweepAngle, 0), 359.99);
  const endAngle = startAngle + sweep;
  const large = sweep > 180 ? 1 : 0;
  const outerStart = polarToCartesian(cx, cy, outerRadius, startAngle);
  const outerEnd = polarToCartesian(cx, cy, outerRadius, endAngle);
  if (innerRadius <= 0) {
    return `M ${cx.toFixed(3)} ${cy.toFixed(3)} L ${outerStart.x.toFixed(2)} ${outerStart.y.toFixed(2)} A ${outerRadius.toFixed(3)} ${outerRadius.toFixed(3)} 0 ${large} 1 ${outerEnd.x.toFixed(2)} ${outerEnd.y.toFixed(2)} Z`;
  }
  const innerStart = polarToCartesian(cx, cy, innerRadius, startAngle);
  const innerEnd = polarToCartesian(cx, cy, innerRadius, endAngle);
  return `M ${innerStart.x.toFixed(2)} ${innerStart.y.toFixed(2)} L ${outerStart.x.toFixed(2)} ${outerStart.y.toFixed(2)} A ${outerRadius.toFixed(3)} ${outerRadius.toFixed(3)} 0 ${large} 1 ${outerEnd.x.toFixed(2)} ${outerEnd.y.toFixed(2)} L ${innerEnd.x.toFixed(2)} ${innerEnd.y.toFixed(2)} A ${innerRadius.toFixed(3)} ${innerRadius.toFixed(3)} 0 ${large} 0 ${innerStart.x.toFixed(2)} ${innerStart.y.toFixed(2)} Z`;
}
