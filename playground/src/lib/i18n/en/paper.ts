// Domain wordbook module: paper. Composed in en.ts — do not edit generated counts by hand; add keys here.
export const enPaper = {
  "demo.paper.tape": "Seeded physics tape — deterministic rotation per seed, three corners.",
  "demo.paper.strip": "Torn-edge strip button via the --strip variable.",
  "demo.paper.materials":
    "The three materials (DESIGN.md §10): paper carries content, glass floats chrome, ink stamps actions.",
  "paper.materialsNote":
    "A control is never paper; content is never glass. The torn edge belongs to what stays on the desk, not to what moves when pressed.",
  "paper.materialPaper": "A note stays put",
  "paper.materialGlass": "Chrome floats above",
  "paper.materialInk": "Press me",
  "demo.paper.note": "Torn-edge note paper pinned by tape.",
  "demo.paper.photoFrame": "Instant-photo frame with the caption mat.",
  "demo.paper.ghost": "Hollow stroked watermark text (aria-hidden).",
  "demo.paper.marker": "Marker-pen highlight behind a headline keyword.",
  "demo.paper.film": "Film sprocket numerals — storyboard indices.",
  "demo.paper.postmark": "Round postmark stamp — dashed outer ring, solid inner ring.",
  "demo.paper.noteSheet": "The note sheet: torn-edge ground, corner tapes and the note rows.",
  "demo.paper.tapePhysics": "Tape physics across seeds — the djb2 readout proves the determinism.",
  "paper.goldStrip": "Gold strip",
  "paper.noteTitle": "Paper note with seeded tape",
  "paper.noteMeta": "deterministic ±4..7° rotation",

  // overlay & feedback
  "demo.paper.markerText": "marker-pen highlight",
  "demo.paper.markerAfter": ", torn gold strip behind the keyword.",
  "demo.paper.bareNoteBody":
    "The rotation rides the outer layer — the torn-edge clip-path clips its children, so the tape stays whole.",
  "demo.paper.tapePhysicsNote":
    "Pure djb2 of the seed: same seed, same tape. Placement is stable across re-renders and SSR — never random, never jittering.",

  // print
} as const;
