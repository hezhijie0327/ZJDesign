// The deck template's palette & font table — re-exported from the ONE shared
// Golden Matter source in src/lib/brandDeck.ts so the PPT template (screen,
// print and PPTX export) and the Marp slide theme (marp-theme.ts) read the exact
// same token map, physical ink-plate values and font stacks. All hexes in
// DECK_HEX* are bare 6-digit uppercase with NO leading "#" (pptxgenjs consumes
// raw hex; CSS gets "#" only via vars). Physical ink plates never flip on
// screen; on physical print they become white paper with light ink (see
// SpecStage.tsx SPEC_DECK_CSS).

export type { DeckColor, DeckFont, DeckTier } from "../../../src/lib/brandDeck.ts";
export {
  DECK_CSS,
  DECK_FONT_CSS,
  DECK_FONT_PPT,
  DECK_H,
  DECK_HEX,
  DECK_HEX_TIERS,
  DECK_PX_PER_IN,
  DECK_TOKEN_VAR,
  DECK_W,
  PPT_LATIN_TO_EA,
} from "../../../src/lib/brandDeck.ts";
