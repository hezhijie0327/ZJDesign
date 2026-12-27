// Deterministic paper-craft seed physics for the deck template. Never random,
// never time-based, never jittering across re-renders: a given (content preset,
// seed) pair always produces the exact same SlideSpec objects for both the React
// preview and the PPTX exporter. Shifts use logical >>> per DESIGN.md §7.

export const DEFAULT_DECK_SEED = "golden-matter";

export const DECK_SEEDS = ["golden-matter", "raking-light", "archive-desk"] as const;
export type DeckSeedPreset = (typeof DECK_SEEDS)[number];

/** The family djb2 hash (same string space as Tape's seedHash). */
export function seedHash(seed: string): number {
  let h = 5381;
  for (let i = 0; i < seed.length; i++) {
    h = ((h << 5) + h + seed.charCodeAt(i)) >>> 0;
  }
  return h;
}

export interface SeedPhysics {
  /** marker-strip hand-press tilt in degrees (-0.8 … +0.8) */
  markRotate: number;
  /** pinned-note press tilt (±0.35° / ±0.45° — family cardTilt two-state) */
  noteRotate: number;
  /** postmark stamp angle (±6° … ±10°) */
  postmarkRotate: number;
  /** washi tape angle from the family tapePhysics formula (±4° … ±7°) */
  tapeRotate: number;
  /** washi tape inset from the family tapePhysics formula (24 … 40px, 4px grid) */
  tapeInset: number;
  /** tape tilt angle in degrees (family formula's positive magnitude) */
  tapeSide: "start" | "end";
}

export function seedPhysics(seed: string): SeedPhysics {
  const h = seedHash(seed);
  return {
    markRotate: ((h % 17) - 8) / 10,
    noteRotate: (h % 2 === 0 ? -1 : 1) * ((h >>> 2) % 2 === 0 ? 0.35 : 0.45),
    postmarkRotate: (h % 2 === 0 ? 1 : -1) * (6 + ((h >>> 4) % 5)),
    tapeRotate: (h % 2 === 0 ? 1 : -1) * (4 + ((h >>> 4) % 4)),
    tapeInset: 24 + ((h >>> 2) % 5) * 4,
    tapeSide: h % 2 === 0 ? "start" : "end",
  };
}
