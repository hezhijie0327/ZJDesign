import { useId } from "react";

import { cn } from "../styles/cn.ts";
import { familyGradientId } from "./familyMarkSvg.ts";
import type { FamilyMarkKey, FamilyMarkShape } from "./familyMarks.ts";
import { FAMILY_MARK_DOT, FAMILY_MARK_MATERIAL, FAMILY_MARKS, familyMarkGlyphD } from "./familyMarks.ts";

/** Complete canonical path `d` per product (compound subpaths derived directly
 *  from `FAMILY_MARKS` — magnifier handle, KVM chevron and both design bars
 *  included). `<FamilyMark glyph={FAMILY_GLYPHS.x}>` resolves via `KNOWN_GLYPHS`
 *  to the exact multi-primitive favicon artwork (`<FamilyMark product="...">`). */
export const FAMILY_GLYPHS: Record<FamilyMarkKey, string> = {
  blog: familyMarkGlyphD("blog"),
  search: familyMarkGlyphD("search"),
  kvm: familyMarkGlyphD("kvm"),
  studio: familyMarkGlyphD("studio"),
  design: familyMarkGlyphD("design"),
};

// Older releases exposed single-stroke approximations (and incomplete glyph
// strings missing the search handle / KVM chevron / second design bar).
// Mapping them back to canonical products heals existing `glyph` call sites.
const LEGACY_GLYPH_ALIASES: Record<string, FamilyMarkKey> = {
  "M 22 22 H 76 L 22 74 H 56": "blog",
  "M51 16 A35 35 0 1 0 51.01 16 M64 60 L82 78": "search",
  "M 20 42 A 22 22 0 1 1 64 42 A 22 22 0 1 1 20 42 Z": "search",
  "M 78 55 V 27 A 11 11 0 0 0 67 16 H 26 A 11 11 0 0 0 15 27 V 63 A 11 11 0 0 0 26 74 H 60": "kvm",
  "M 78 55 V 27 A 11 11 0 0 0 67 16 H 26 A 11 11 0 0 0 15 27 V 63 A 11 11 0 0 0 26 74 H 60 M 32 37 L 45 45 L 32 53":
    "kvm",
  "M 45 14 C 48 34, 58 44, 76 45 C 58 48, 48 58, 45 76 C 42 58, 32 48, 14 45 C 32 44, 42 34, 45 14 Z": "studio",
  "M25 15 H64 A10 10 0 0 1 74 25 V64 A10 10 0 0 1 64 74 H25 A10 10 0 0 1 15 64 V25 A10 10 0 0 1 25 15 Z M74 54.5 L64 44.5 A6.5 6.5 0 0 0 55 44.5 L25 74 M60 32 L60.01 32":
    "studio",
  "M 26 18 H 52 A 8 8 0 0 1 60 26 V 74 A 8 8 0 0 1 52 82 H 26 A 8 8 0 0 1 18 74 V 26 A 8 8 0 0 1 26 18 Z": "design",
  "M18 18 H60 V82 H18 Z M70 18 H84 V62 H70 Z": "design",
};

// Previous canonical multi-primitive artwork (pre-φ micro-tune: lens r=22, design 42×64 / 14×44) heals here too.
LEGACY_GLYPH_ALIASES["M 20 42 A 22 22 0 1 1 64 42 A 22 22 0 1 1 20 42 Z M 58 58 L 68 68"] = "search";
LEGACY_GLYPH_ALIASES[
  "M 26 18 H 52 A 8 8 0 0 1 60 26 V 74 A 8 8 0 0 1 52 82 H 26 A 8 8 0 0 1 18 74 V 26 A 8 8 0 0 1 26 18 Z M 77 18 H 77 A 7 7 0 0 1 84 25 V 55 A 7 7 0 0 1 77 62 H 77 A 7 7 0 0 1 70 55 V 25 A 7 7 0 0 1 77 18 Z"
] = "design";

const KNOWN_GLYPHS: Record<string, FamilyMarkKey> = { ...LEGACY_GLYPH_ALIASES };
for (const key of Object.keys(FAMILY_GLYPHS) as FamilyMarkKey[]) {
  KNOWN_GLYPHS[FAMILY_GLYPHS[key]] = key;
}

export interface FamilyMarkProps {
  /** Canonical family product — renders the exact favicon artwork. Preferred. */
  product?: FamilyMarkKey;
  /** Custom path `d`, or a `FAMILY_GLYPHS` token (resolved to its favicon artwork). */
  glyph?: string;
  /** Rendered square size in px (viewBox scales proportionally) */
  size?: number;
  /** Accessible label (aria-hidden when omitted — decorative) */
  label?: string;
  /** Hide the signature anchor dot (glyph-only lockup) */
  hideDot?: boolean;
  /** Stroke weight for custom `glyph` paths only (canonical favicon weights never override) */
  strokeWidth?: number;
  className?: string;
}

function renderCanonicalShape(shape: FamilyMarkShape, paint: string, index: number) {
  switch (shape.kind) {
    case "path":
      return (
        <path
          d={shape.d}
          fill="none"
          key={index}
          stroke={paint}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={shape.strokeWidth}
        />
      );
    case "fillPath":
      return (
        <path
          d={shape.d}
          fill={paint}
          key={index}
          stroke={paint}
          strokeWidth={shape.strokeWidth}
          strokeLinejoin="round"
        />
      );
    case "circle":
      return (
        <circle
          cx={shape.cx}
          cy={shape.cy}
          fill="none"
          key={index}
          r={shape.r}
          stroke={paint}
          strokeWidth={shape.strokeWidth}
        />
      );
    case "line":
      return (
        <line
          key={index}
          stroke={paint}
          strokeLinecap="round"
          strokeWidth={shape.strokeWidth}
          x1={shape.x1}
          x2={shape.x2}
          y1={shape.y1}
          y2={shape.y2}
        />
      );
    case "rect":
      return (
        <rect
          fill={paint}
          height={shape.height}
          key={index}
          rx={shape.rx}
          width={shape.width}
          x={shape.x}
          y={shape.y}
        />
      );
  }
}

/** The family product mark on the favicon's exact artwork: `viewBox 0 0 100 100`,
 *  φ-spaced satin ink gradient + warm contact shadow on the glyph group, and a
 *  liquid amber droplet anchor dot at (81,81) r=8. Pass `product` for the five
 *  family marks; custom `glyph` paths still render as stroke-only paths. */
export function FamilyMark({
  product,
  glyph,
  size = 30,
  label,
  hideDot = false,
  strokeWidth = 13,
  className,
}: FamilyMarkProps) {
  const reactId = useId();
  const canonical: FamilyMarkKey | undefined = product ?? (glyph ? KNOWN_GLYPHS[glyph] : undefined);
  const gradientId = canonical
    ? `${familyGradientId(canonical)}-${reactId.replaceAll(":", "")}`
    : `fm-${reactId.replaceAll(":", "")}`;
  const dotGradientId = `${gradientId}Dot`;
  const filterId = `${gradientId}Shadow`;
  const paint = `url(#${gradientId})`;
  const { inkStops, dotRadial, dotStops, shadow } = FAMILY_MARK_MATERIAL;

  return (
    <svg
      aria-hidden={label ? undefined : true}
      aria-label={label}
      className={cn("shrink-0", className)}
      fill="none"
      height={size}
      role={label ? "img" : undefined}
      viewBox="0 0 100 100"
      width={size}
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" x2="100%" y1="0%" y2="100%">
          {inkStops.map((s) => (
            <stop key={s.offset} offset={s.offset} stopColor={s.color} />
          ))}
        </linearGradient>
        <radialGradient
          cx={dotRadial.cx}
          cy={dotRadial.cy}
          fx={dotRadial.fx}
          fy={dotRadial.fy}
          id={dotGradientId}
          r={dotRadial.r}
        >
          {dotStops.map((s) => (
            <stop key={s.offset} offset={s.offset} stopColor={s.color} />
          ))}
        </radialGradient>
        <filter colorInterpolationFilters="sRGB" height="145%" id={filterId} width="140%" x="-20%" y="-20%">
          <feDropShadow
            dx={shadow.dx}
            dy={shadow.dy}
            floodColor={shadow.floodColor}
            floodOpacity={shadow.floodOpacity}
            stdDeviation={shadow.stdDeviation}
          />
        </filter>
      </defs>
      {canonical ? (
        <g filter={`url(#${filterId})`}>
          {FAMILY_MARKS[canonical].shapes.map((shape, i) => renderCanonicalShape(shape, paint, i))}
        </g>
      ) : glyph ? (
        <path d={glyph} stroke={paint} strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} />
      ) : null}
      {!hideDot && (
        <circle cx={FAMILY_MARK_DOT.cx} cy={FAMILY_MARK_DOT.cy} fill={`url(#${dotGradientId})`} r={FAMILY_MARK_DOT.r} />
      )}
    </svg>
  );
}
