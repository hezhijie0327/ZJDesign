// Domain wordbook module: paper. Composed in en.ts — do not edit generated counts by hand; add keys here.
export const enPaper = {
  "demo.paper.tape":
    "Seeded physics tape — deterministic offset and ±4°–7° rotation per seed, at start, end, or center placement.",
  "demo.paper.strip": "Torn-edge strip (marker-strip): irregular polygon clip-path cut with a -0.5deg hand-torn tilt.",
  "demo.paper.materials":
    "The three materials (DESIGN.md §10): paper carries content, glass floats above it as chrome, and ink stamps actions.",
  "paper.materialsNote":
    "Content belongs on paper and floating controls on glass. Torn edges belong to stationary sheets, not to controls that move when pressed.",
  "paper.materialPaper": "Paper carries content",
  "paper.materialGlass": "Chrome floats above",
  "paper.materialInk": "Press me",
  "demo.paper.note":
    "Torn-edge PaperSheet workbench — static tilt, ruled lines, blank cotton finish, and tape placement.",
  "demo.paper.noteGroupPaper": "Paper surface & rules",
  "demo.paper.noteGroupTape": "Tape & seed",
  "demo.paper.noteGroupContent": "Note content",
  "demo.paper.noteTiltField": "Tilt",
  "demo.paper.noteTiltHint":
    "With tilt='auto', cardTilt(seed) tilts only a single non-center tape by -0.35° or +0.45°; center, paired, and zero tapes stay at 0°.",
  "demo.paper.noteRuledField": "Ruled lines",
  "demo.paper.noteRuledHint": "Blank finish (blank) disables and hides ruled lines.",
  "demo.paper.noteBlankField": "Blank finish",
  "demo.paper.noteListField": "Divided list",
  "demo.paper.noteTapeField": "Tape preset",
  "demo.paper.noteTapeNone": "None",
  "demo.paper.noteTapeStart": "Start corner",
  "demo.paper.noteTapeCenter": "Top center",
  "demo.paper.noteTapeEnd": "End corner",
  "demo.paper.noteTapePair": "Two corners",
  "demo.paper.noteSeedField": "Seed",
  "demo.paper.noteSeedRequired": "Enter a non-empty seed so tape placement is deterministic.",
  "demo.paper.noteTitleField": "Title",
  "demo.paper.noteMetaField": "Meta line",
  "demo.paper.notePresetAuto": "Corner slip",
  "demo.paper.notePresetRuled": "Ruled list",
  "demo.paper.notePresetBlank": "Blank top-center",
  "demo.paper.noteGalleryTitle": "Tilt response under tilt='auto'",
  "demo.paper.photoFrame":
    "Instant-photo mat on cotton paper with a hairline border, φ image slot, and a thick 1.75rem bottom margin.",
  "demo.paper.ghost": "Hollow stroked watermark text (aria-hidden).",
  "demo.paper.marker":
    "Marker-style highlight using a torn-strip bar anchored to the em-box bottom, never slicing across glyphs.",
  "demo.paper.film": "Film sprocket numerals — storyboard indices.",
  "demo.paper.postmark": "Round postmark stamp — dashed outer ring, solid inner ring.",
  "demo.paper.noteSheet": "Torn-edge PaperSheet notes with sibling Tape and NoteRow rows.",
  "demo.paper.tapePhysics":
    "Tape physics across five seeds — djb2-derived offsets and angles stay identical on every render.",
  "paper.goldStrip": "Gold strip",
  "paper.noteTitle": "Paper note with seeded tape",
  "paper.noteMeta": "deterministic ±4..7° rotation",

  // overlay & feedback
  "demo.paper.markerText": "Torn-strip highlight",
  "demo.paper.markerAfter": " — the bar sits at the bottom of the em box and never covers the letters.",
  "demo.paper.bareNoteBody":
    "Tilt applies to the outer wrapper, while tape renders as a sibling outside the clipped paper-note face — so clip-path never cuts it.",
  "demo.paper.tapePhysicsNote":
    "Pure djb2 of the seed sets top offset (-6 to -9px) and rotation (±4°–7°): same seed, same placement. Stable across re-renders and SSR, with no randomness or jitter.",

  // print
} as const;
