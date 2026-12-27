// Route-arrow scoping for the playground shell's global ArrowLeft/ArrowRight
// shortcuts. Decks that own arrow paging (SpecStage template stage / thumbnails,
// full non-embedded DeckViewer in paged mode, or a focused/hovered embedded deck)
// must win over route prev/next navigation regardless of window listener order.

const OWNER_ANCESTOR_SELECTOR = ".deck-root, [data-deck-stage-box], [data-layout-thumb]";

/** Hovered surfaces whose own keyboard model pages slides on hover (template
 *  stage) or owns window arrows while hovered (full DeckViewer). Embedded
 *  DeckViewer islands only own keys when focused (target inside root). */
const HOVER_OWNERS = ["[data-deck-stage-box]:hover", ".deck-root:not([data-embedded]):hover"] as const;

/** Full (non-embedded) DeckViewer pages ArrowLeft/ArrowRight on window keydown
 *  whenever it is in paged mode, so route arrows yield across the whole route. */
const FULL_PAGED_DECK_SELECTOR = ".deck-root:not([data-embedded])[data-mode='paged']";

function isInsideOwner(node: Element | null): boolean {
  return Boolean(node && typeof node.closest === "function" && node.closest(OWNER_ANCESTOR_SELECTOR));
}

function hasHoveredOwner(doc: Document): boolean {
  if (typeof doc.querySelector !== "function") return false;
  try {
    return HOVER_OWNERS.some((sel) => doc.querySelector(sel) !== null);
  } catch {
    // Environments without :hover selector support fall back to target/focus checks
    return false;
  }
}

/** True when a deck surface owns ArrowLeft/ArrowRight for this keydown target. */
export function deckOwnsArrowKey(target?: EventTarget | null, doc?: Document): boolean {
  const d = doc ?? (typeof document !== "undefined" ? document : undefined);
  if (!d) return false;
  if (target instanceof Element && isInsideOwner(target)) return true;
  if (d.activeElement instanceof Element && isInsideOwner(d.activeElement)) return true;
  if (d.querySelector("[data-deck-hover]")) return true;
  if (hasHoveredOwner(d)) return true;
  if (typeof d.querySelector === "function" && d.querySelector(FULL_PAGED_DECK_SELECTOR)) return true;
  return false;
}

function isEventLike(value: unknown): value is { target: EventTarget | null } {
  return typeof value === "object" && value !== null && "target" in value;
}

/** Wrapper for App's route prev/next `onFire` callbacks: `ShortcutLayer` passes
 *  the KeyboardEvent through `useHotkeys` at runtime (`handler(event)`). Skip the
 *  route change when a deck owns arrows; `t` / `l` / `k` bindings never use this. */
export function runRouteArrowUnlessDeck(args: readonly unknown[], action: () => void): void {
  const first = args[0];
  const target = isEventLike(first) ? first.target : null;
  if (deckOwnsArrowKey(target)) return;
  action();
}
