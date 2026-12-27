/**
 * Semantic DOM selectors shared between `scripts/visual-audit.mjs` (passed as
 * strings into `page.evaluate` / `page.waitForFunction`) and jsdom regression
 * tests. Kept as pure CSS strings so the browser runs the exact selector the
 * tests assert against (no outer-closure capture inside `page.evaluate`).
 *
 * Why not global `main section` indices: `DemoDoc` wraps a route's live
 * Workbench in `<section data-doc-section="playground">` alongside sibling
 * `<section data-doc-section="…">` shells (`overview`, `examples`, `api`, …),
 * and the lightbox showcase itself nests its three `DemoCard` `<section>`s
 * inside a `<div class="space-y-6">`. Only outermost specimen `<section>`s
 * belonging to the playground region — direct children of the playground
 * DocSection or of its direct wrapper `<div>` — are specimen cards.
 */
export const LIGHTBOX_PLAYGROUND_SELECTOR = '[data-doc-section="playground"]';

export const LIGHTBOX_SPECIMEN_CARD_SELECTOR = `${LIGHTBOX_PLAYGROUND_SELECTOR} > section, ${LIGHTBOX_PLAYGROUND_SELECTOR} > div > section`;

/**
 * Open native `<dialog>` elements (Lightbox / LightboxViewer / ImageLightbox all
 * render native `<dialog>`; `stage` and `viewer` variants omit an explicit
 * `role="dialog"` attribute) plus any explicit ARIA dialog fallback.
 */
export const LIGHTBOX_OPEN_DIALOG_SELECTOR = 'dialog[open], [role="dialog"]';

/** Outermost lightbox specimen cards in `[data-doc-section="playground"]` document order. */
export function selectLightboxSpecimenCards(root: ParentNode): Element[] {
  return Array.from(root.querySelectorAll(LIGHTBOX_SPECIMEN_CARD_SELECTOR));
}
