/**
 * Single source of truth for ZJ design-language class fragments.
 *
 * Recurring Tailwind combinations must be consumed via className={FRAGMENT};
 * when overriding, use cn(FRAGMENT, "override classes") and let tailwind-merge
 * resolve conflicts. Look here first for new UI and only add a fragment when
 * missing — never hand-write long class strings inside components.
 *
 * Migrated from the family contract (ZJBlog/ZJKVM/ZJStudio/ZJSearch
 * lib/styles.ts). Compositions always go through cn() so overrides resolve
 * through tailwind-merge — never raw template concatenation.
 */

import { cn } from "./cn.ts";

/* ── Family fragments ────────────────────────────────────────────────────── */

/** The ink stamp press: `active:scale-[0.975]` compressed on `--dur-press`
 *  (93ms) down, released on the gentle mechanical `--ease-spring` (`--dur-base`
 *  243ms). `press-motion` separates mechanical tracks (transform / scale /
 *  translate / box-shadow) from chromatic tracks (background-color / border-color
 *  / color on `--dur-fast` `--ease-standard` — never `transition-all` or spring
 *  overshoot on colors). Shared by BTN_*, ICON_BTN and interactive CHIP_*. */
export const PRESS = "press-motion active:scale-[0.975] active:dur-press";

/** Round icon button (shared by navigation bar / footer / action areas);
 *  `shrink-0` keeps the 36px circle from squashing in tight flex toolbars. */
export const ICON_BTN = cn(
  "grid size-9 shrink-0 place-items-center rounded-full text-ink-2 hover:bg-surface-2 hover:text-ink disabled:pointer-events-none disabled:opacity-40",
  PRESS,
);

/** Card container: hairline border + surface background + soft warm shadow */
export const CARD = "rounded-card border border-line bg-surface paper-optics shadow-card";

/** Content paper card: cotton paper stock + contact shadow (reading surfaces) */
export const PAPER_CARD = "rounded-card bg-paper paper-optics shadow-card";

/** Card container + deepened shadow on hover */
export const CARD_HOVER = cn(CARD, "transition-shadow dur-base hover:shadow-pop");

/** Card container + the paper pick-up: the card lifts off the desk on
 *  hover (half a step up + the pop shadow). The matter-tier face for
 *  clickable scene cards. */
export const CARD_HOVER_LIFT = cn(CARD, "card-lift");

/** Interactive showcase card with the pointer-tracked warm sheen (paint sits
 *  in background-image, behind content); compose card-lift for paper lift. */
export const CARD_SHEEN = cn(CARD, "card-sheen hover:border-accent-strong/40 hover:shadow-pop");

/** Receipt dot leader: the dotted run between a till line's label and its
 *  value (flex-1 dotted rule on the text baseline). */
export const RECEIPT_LEADER = "mx-1 min-w-4 flex-1 border-b border-dotted border-line/80";

/** Divider-row list (no bordered shell; callers compose CARD + DIVIDE_LIST for
 *  a card shell). On a rounded shell add `overflow-hidden` so `LIST_ROW`'s
 *  square `hover:bg-surface-2` highlight clips to the corners instead of
 *  poking past the radius (see List/Accordion). */
export const DIVIDE_LIST = "divide-y divide-line/70";

/** Compact list row (callers compose CARD + DIVIDE_LIST for a card shell) */
export const LIST_ROW =
  "group flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-surface-2 sm:gap-6 sm:px-6";

/** Primary action button (amber satin stamp): hover LIFTS (`-translate-y-px` +
 *  `shadow-pop` + brighter `ink-stamp` satin crest on the same `bg-accent-strong`,
 *  never darkens like a press); active PRESSES (`scale(.975)`, `translate-y-0`,
 *  inset `shadow-pressed` — outer lift shadow collapses). */
export const BTN_PRIMARY = cn(
  "ink-stamp inline-flex h-10 items-center justify-center gap-2 rounded-full bg-accent-strong px-5 text-sm font-semibold text-accent-contrast shadow-card hover:-translate-y-px hover:shadow-pop active:translate-y-0 active:shadow-pressed disabled:pointer-events-none disabled:opacity-50",
  PRESS,
);

/** Secondary action button (outlined pill) */
export const BTN_OUTLINE = cn(
  "inline-flex h-10 items-center justify-center gap-2 rounded-full border border-line bg-surface px-5 text-sm font-medium text-ink hover:bg-surface-2 disabled:pointer-events-none disabled:opacity-50",
  PRESS,
);

/** Tertiary action button (ghost pill: text only, hover lights the surface) */
export const BTN_GHOST = cn(
  "inline-flex h-10 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium text-ink-2 hover:bg-surface-2 hover:text-ink disabled:pointer-events-none disabled:opacity-50",
  PRESS,
);

/** Danger alert box body (role=alert + copy stay at the call site) */
export const ALERT_DANGER = "rounded-field border border-danger/40 bg-danger-soft p-4 text-sm text-danger";

/** Failed-resource tile: a dead image/media slot keeps its slot geometry on the
 *  secondary-surface ground with one muted glyph; the caller supplies the slot
 *  shape (aspect / size / radius) and the icon saying what is missing */
export const MEDIA_FAILED = "grid place-items-center content-center gap-2 bg-surface-2 text-ink-3";

/** Tag chip */
export const CHIP = "inline-flex items-center rounded-full border border-line px-2.5 py-0.5 text-xs text-ink-2";

/** Small mono tag chip (keyboard hints / type markers) */
export const MONO_CHIP = cn(CHIP, "font-mono text-xs");

/** Mono metadata text (dates / counts / keyboard hints) */
export const META = "font-mono text-xs text-ink-3";

/** Eyebrow: small mono uppercase spaced label used for English accents next to
 *  headings and for group sub-headings. Informational text has a 12px font-size
 *  floor: eyebrows are decorative but also carry section names. */
export const EYEBROW = "font-mono text-xs uppercase tracking-[0.2em] text-ink-3";

/** Brand wordmark dot: the gold full stop after the serif wordmark (em-relative,
 *  scales with the wordmark font size; the 0.14em lead is part of the signature) */
export const BRAND_DOT = "ms-[0.14em] inline-block size-[0.25em] rounded-full bg-brand-period";

/** Field shell base: the bordered surface ground every input family member
 *  rides (Input / Textarea / Combobox / AutoComplete / Select / ColorPicker
 *  triggers). Size, padding and layout stay at the call site — the shell
 *  owns shape, ground, type, the field padding and the disabled
 *  treatment. Compose
 *  cn(INPUT, INPUT_IDLE) for a native field, swap INPUT_IDLE for
 *  INPUT_INVALID when invalid; a wrapped shell (Input's prefix/suffix span)
 *  re-states the focus treatment with focus-within: instead of focus:. */
export const INPUT =
  "field-optics rounded-field border bg-surface px-3 text-sm text-ink transition-colors outline-none placeholder:text-ink-3 disabled:pointer-events-none disabled:opacity-40";
/** Field-shell focus-within ring (shared by wrapped Input shells and
 *  TipTap-driven SearchBox / field triggers so every input focus looks identical). */
export const INPUT_FOCUS_WITHIN =
  "border-line hover:border-ink-3/50 focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/25";
/** Idle + focus treatment: hairline border, warm hover edge, the accent
 *  ring on focus (keyboard included — outline-none is safe, the ring shows). */
export const INPUT_IDLE = "border-line hover:border-ink-3/50 focus:border-accent focus:ring-2 focus:ring-accent/25";
/** The invalid state: the danger edge (pair with INPUT). */
export const INPUT_INVALID = "border-danger/60";

/** Floating panel (canvas chrome / overlay panels): tighter radius + pop shadow */
export const PANEL = "rounded-panel border border-line bg-surface shadow-pop";

/** The glass material (DESIGN.md §10): the normal floating-chrome shell —
 *  thinner translucent surface (`--glass-bg` 70% surface) + optical refraction
 *  blur (`backdrop-blur-glass` 0.75rem) + hairline + neutral-rim `shadow-glass`.
 *  Chrome floats ABOVE the content; content never rides glass. */
export const GLASS =
  "glass-optics border border-glass-line bg-glass shadow-glass backdrop-blur-glass backdrop-saturate-125";

/** Strong optical glass (92% surface) for text-dense floating menus/forms/toasts */
export const GLASS_STRONG =
  "glass-optics border border-glass-line bg-glass-strong shadow-glass backdrop-blur-glass backdrop-saturate-125";

/** Floating glass chrome with view-dependent refraction sheen (no lift/transform
 *  of its own). Sits on `GLASS_STRONG` because its wired carrier is NavBar
 *  (navigation labels need text-dense glass legibility). */
export const GLASS_SHEEN = cn(GLASS_STRONG, "glass-sheen");

/** Floating glass icon disc over media or stage: 92% strong glass + canonical
 *  static `glass-optics` refraction, amber-tinted tonal hover (text-ink →
 *  text-accent + warm rim — never inverts fg/bg contrast). */
export const GLASS_ICON_BTN = cn(
  "glass-optics grid size-9 place-items-center rounded-full border border-glass-line bg-glass-strong text-ink shadow-glass backdrop-blur-glass backdrop-saturate-125 hover:border-accent-strong/60 hover:text-accent disabled:pointer-events-none disabled:opacity-40",
  PRESS,
);

/** Tape (paper-feel decoration): a translucent gold rectangle pressed over
 *  the paper edge; positioning / rotation / opacity come from the caller or
 *  the Tape component (seed physics). */
export const TAPE = "paper-tape pointer-events-none absolute z-10 h-6 bg-accent-soft/80";

/** Ghost date watermark: hollow-outlined large mono digits (hollow-text),
 *  purely decorative so it must be aria-hidden; positional tweaks are applied
 *  by the consumer via cn (the parent needs overflow-x-clip to prevent
 *  small-screen overflow). Top inset keeps the digits inside their own row —
 *  a negative offset crossed the DIVIDE_LIST hairline above (read as the
 *  neighbor's date). */
export const GHOST_DATE =
  "hollow-text pointer-events-none absolute top-2 right-0 select-none whitespace-nowrap font-mono text-watermark font-bold leading-none sm:text-watermark-lg";

/** The opt-in wide frame for dashboard / full-width tool surfaces that
 *  deliberately span wider than the 80rem MEASURE column (`--frame-measure`
 *  in tokens.css). Default page chrome (NavBar / StoryBar / Footer) and
 *  content shells ride MEASURE so they share one left/right edge; only pair
 *  FRAME main content with a matching FRAME-width header/footer band when
 *  the whole route intentionally chooses the wider measure. */
export const FRAME = "mx-auto w-full max-w-[var(--frame-measure)] px-4";

/** The one page column every chrome container (NavBar, StoryBar, Footer)
 *  and content shell rides: fluid up to 80rem, then capped and centered, so
 *  brand, chapter bar, page titles and body share one left/right edge on
 *  every viewport. The SECTION shells add their vertical rhythm on top; a
 *  page with its own rhythm (a hero, a tool page) composes cn(MEASURE, "py-…"). */
export const MEASURE = "mx-auto w-full max-w-7xl px-4";

/** Page-level section shell (the content measure + uniform vertical rhythm) */
export const SECTION = cn(MEASURE, " py-14 sm:py-20");

/** Detail-page section shell (tighter rhythm for body pages) */
export const SECTION_DETAIL = cn(MEASURE, " py-12 sm:py-16");

/** Chapter section: SECTION + paper-chapter rhythm with heading scroll
 *  offset (home / about chapters) */
export const SECTION_CHAPTER = cn(MEASURE, " py-14 sm:py-20 paper-chapter scroll-mt-28");

/** Detail-header meta row (date · stats · chips on one wrapping line) */
export const META_ROW = "mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-ink-3";

/** Content + sticky rail layout (list/detail pages, lg+): the main column
 *  composes its max width, the aside is the w-72 rail (18rem on the 4px grid).
 *  For the package PageFrame's responsive rail measure use PageFrame itself;
 *  true 61.8/38.2 golden splits come from GRID_PHI, not from rail widths. The
 *  sticky wrapper docks below the app bar. */
export const RAIL_LAYOUT = "mx-auto flex flex-wrap justify-center gap-10";
export const RAIL_ASIDE = "hidden w-72 shrink-0 lg:block";
export const RAIL_STICKY = "sticky top-[calc(4.5rem+env(safe-area-inset-top))]";

/** The list-page rail layout: fills the MEASURE content track (no inner
 *  max-width cap), so the heading's left/right edges, the main column and
 *  the aside's right edge all sit on the page's outer column boundaries. */
export const RAIL_LAYOUT_WIDE = "mx-auto flex w-full flex-wrap justify-start gap-10";

/** The rail's main column: flexes to fill the track beside the w-72 aside
 *  (at the 80rem cap: 80rem - 2rem gutters - 18rem rail - 2.5rem gap = 57.5rem). */
export const RAIL_MAIN = "min-w-0 flex-1";

/** Detail body grid with an optional right TOC rail: spans the full MEASURE
 *  content track — col 1 holds the header (row 1) and body (row 2) so title,
 *  export actions and prose share ONE track, while the 18rem aside sits in
 *  col 2 / row 2 (body row, stretched with it so its inner `sticky` nav keeps
 *  its full scroll travel). Matches RAIL_LAYOUT_WIDE + RAIL_MAIN + RAIL_ASIDE
 *  track-for-track so list→detail columns never shift. */
export const DETAIL_RAIL_GRID = "mx-auto grid w-full grid-cols-1 gap-x-10 lg:grid-cols-[minmax(0,1fr)_18rem]";
export const DETAIL_RAIL_HEAD = "w-full min-w-0 lg:col-start-1 lg:row-start-1";
export const DETAIL_RAIL_BODY = "w-full min-w-0 lg:col-start-1 lg:row-start-2";
export const DETAIL_RAIL_ASIDE = "lg:col-start-2 lg:row-start-2";

/** The editorial reading measure (long-form columns, tag pages): the 48rem
 *  reading width centered inside whatever shell it sits in. */
export const READING_MEASURE = "mx-auto max-w-3xl";

/** Editorial card title: serif, tight, one step above body. */
export const CARD_TITLE = "font-serif text-lg font-semibold tracking-editorial text-ink text-pretty";
/** The scene-card title tier: the same serif voice at the text-base
 *  bold face (AgendaCard / RecipeCard / ReceiptCard headers). */
export const CARD_TITLE_SM = "font-serif text-base font-semibold tracking-editorial text-ink text-pretty";

/** Loose body copy (descriptions under titles, note bodies). */
export const BODY = "text-sm leading-relaxed text-ink-2";

/** The φ page split (DESIGN.md §9.4, Showcase intent): the asymmetric two-column
 *  grid — 61.8% / 38.2% of the track after the card gap at lg+ (viewport
 *  breakpoint, so give it a wide page track), one column below. `GRID_PHI` puts
 *  the heavier column first (feature + detail, media + companion panel);
 *  `GRID_PHI_INV` mirrors it (lead-in + body). Do not apply it to detail TOCs or
 *  fixed-ratio instrument canvases. */
export const GRID_PHI = "grid grid-cols-1 gap-[var(--card-gap)] lg:grid-cols-[var(--phi-fr)_1fr]";
export const GRID_PHI_INV = "grid grid-cols-1 gap-[var(--card-gap)] lg:grid-cols-[1fr_var(--phi-fr)]";

/** The φ hero band (Showcase intent): `min-h: 100dvh / φ` (61.8dvh) for a real
 *  first-viewport statement band that names the page before the scroll starts —
 *  never a filler spacer inside a small card or preview box. */
export const HERO = "min-h-[var(--band-phi)]";

/* ── App-panel fragments (ZJKVM additions, now family-wide panel furniture) ── */

/** Floating panel row: label left, control right — the standard rhythm inside
 *  toolbar popovers and settings panels (a tighter LIST_ROW sibling) */
export const PANEL_ROW = "flex min-h-11 items-center justify-between gap-4 px-4 py-2.5";

/** Column variant of PANEL_ROW for wide controls (segmented with 4+ options):
 *  label on its own line, control takes the full row width */
export const PANEL_COL = "flex flex-col items-stretch gap-1.5 px-4 py-3";

/** Segmented control shell: warm track holding pill options */
export const SEGMENT = "inline-flex items-center gap-0.5 rounded-full bg-surface-2 p-1";

/** Segmented option base; never wraps — a pill label always stays on one line */
export const SEGMENT_ITEM =
  "inline-flex h-7 items-center justify-center gap-1 whitespace-nowrap rounded-full px-3 text-control font-medium transition-colors";
/** Segmented option, selected state (= accent-strong pill, family tab language) */
export const SEGMENT_ITEM_ON = cn(SEGMENT_ITEM, " bg-accent-strong text-accent-contrast");
/** Segmented option, idle state */
export const SEGMENT_ITEM_OFF = cn(SEGMENT_ITEM, " text-ink-2 hover:text-ink");

/** In-panel state chip: same height and typography as the h-8 row buttons so
 *  status and action in one row read as a single scale — semantics come from
 *  the color/label the caller applies */
export const PANEL_STATE_CHIP =
  "inline-flex h-8 shrink-0 items-center gap-2 rounded-full border border-line px-3 text-sm font-medium";

/** Toolbar shell: floating optical glass capsule above content or a stage
 *  (70% glass-optics glass + glass-sheen, icon controls inside) */
export const TOOLBAR = cn(GLASS, "glass-sheen flex items-center gap-0.5 rounded-full p-1");

/** Toolbar divider dot between action groups */
export const TOOLBAR_DIVIDER = "mx-0.5 h-5 w-px bg-line";

/** Square icon button on the ICON_BTN physics: the fixed-frame tool chrome
 *  tier (monitor bars, media toolbars, PanelHeader close) — `rounded-field`
 *  instead of a floating circle. */
export const SEARCH_TRIGGER = cn(
  "card-sheen inline-flex h-9 items-center gap-2 rounded-full border border-line bg-surface px-3.5 text-control font-normal text-ink-2 shadow-card hover:border-accent-strong/40 hover:text-ink hover:shadow-pop active:scale-[0.975] active:dur-press disabled:pointer-events-none disabled:opacity-50",
);

export const ICON_BTN_SQUARE = cn(ICON_BTN, "rounded-field");

/** Sticky-capable panel header row: opaque surface strip (never translucent
 *  over scrolling body text), hairline seam, padding and slot alignment. */
export const PANEL_HEADER =
  "flex shrink-0 items-center justify-between gap-3 border-b border-line bg-surface px-4 py-2.5";

/** Matte paper-housing monitor frame: ONE surface card owning the single static
 *  `paper-optics` diffuse field around the status strip, optional tab track,
 *  control bar, fixed-dark media well and optional bottom dock — chrome on the
 *  frame seams, never stacked floating capsules or nested gradients over seams. */
export const MONITOR_FRAME =
  "flex min-h-0 flex-1 flex-col overflow-hidden rounded-card border border-line bg-surface paper-optics shadow-card data-[fullscreen]:rounded-none data-[fullscreen]:border-0 data-[fullscreen]:shadow-none";

/** Monitor frame horizontal chrome strip (status strip or control bar):
 *  transparent ground over the frame's matte surface + bottom hairline seam. */
export const MONITOR_BAR =
  "flex shrink-0 items-center justify-between gap-2 border-b border-line bg-transparent px-2.5 py-1.5";

/** Monitor media well: fixed-dark `bg-black` ground (registered fixed-dark
 *  letterbox exemption — stays black across light / dark / OLED palettes). */
export const MONITOR_WELL = "relative min-h-0 flex-1 bg-black";

/** ActionDock track: equal-width cells with even gutters (the border / surface
 *  seam belongs to the hosting bar, e.g. MonitorFrame's dock slot). */
export const ACTION_DOCK = "flex items-center gap-1 px-2 py-1.5";

/** ActionDock cell: icon over 13px control label, press physics; the component
 *  layers the active (`bg-accent-soft text-accent`) or idle tone on top. */
export const ACTION_DOCK_ITEM = cn(
  "flex min-h-12 flex-1 flex-col items-center justify-center gap-0.5 rounded-field px-2 text-control font-medium",
  PRESS,
);

/** Status chip: mono, hairline, stage-safe. shrink-0: inside the chips pill
 *  the row scrolls horizontally instead of squeezing chips into two-line CJK
 *  wraps on narrow screens. */
export const STATUS_CHIP =
  "inline-flex h-6 shrink-0 items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 font-mono text-chip text-ink-2";

/** Modal shell: scrim + floating paper panel (family modal language). The
 *  scrim is physical black (never `bg-ink/*`) — ink is a LIGHT color in the
 *  dark tiers, and an ink-alpha veil reads as a white fog over dark pages. */
export const SCRIM = "bg-scrim-modal backdrop-blur-scrim";
export const MODAL_SCRIM = cn(SCRIM, "fixed inset-0 z-100 flex items-center justify-center px-4");

/** The modal scrim when the dialog is portaled INTO an overlay drawer panel:
 *  absolute against the panel (the drawer is the page), so the dialog centers
 *  in the drawer instead of the viewport's far side. */
export const MODAL_SCRIM_PANEL = cn(SCRIM, "absolute inset-0 z-100 flex items-center justify-center px-4");

/** The static canvas-overlay panel: the floating furniture shell that sits
 *  OVER a stage/canvas (ZJStudio's workshop panels, ZJKVM's overlays) —
 *  translucent paper, hairline, blur. Positioning stays with the caller
 *  (absolute/fixed is the composition's business, not the shell's). */
export const CANVAS_PANEL = cn("rounded-panel", GLASS);

/** The floating canvas pill: stage-overlay chips (view strips, zoom
 *  badges, hint bars) — 92% strong optical glass with sheen over media pixels.
 *  Positioning stays with the caller, like CANVAS_PANEL. */
export const CANVAS_PILL = cn(GLASS_STRONG, "glass-sheen rounded-full");
export const MODAL_PANEL = "paper-optics relative w-full rounded-card bg-paper text-left text-ink shadow-pop";

/** Bottom sheet (mobile panels / keyboards) */
export const SHEET =
  "glass-optics fixed inset-x-0 bottom-0 z-90 rounded-t-sheet border-t border-glass-line bg-glass-strong pb-[env(safe-area-inset-bottom)] shadow-glass backdrop-blur-glass backdrop-saturate-125";

/** Ghost watermark: hollow outlined large mono text (family GHOST_DATE
 *  language, content-agnostic) — decorative, keep aria-hidden on consumers */
export const GHOST_TEXT =
  "hollow-text pointer-events-none absolute select-none whitespace-nowrap font-mono font-bold leading-none";

/** Timeline fold toggle row (ZJSearch/ZJStudio family: think/step headers) */
export const META_TOGGLE = "inline-flex min-h-6 items-center gap-1 text-control transition-colors hover:text-ink";

/** The machine-voice pane (AI reading panes, args debug panes): the boxed
 *  ground that says "produced by the pipeline, not the answer" — ZJSearch
 *  family fragment, same name same value. */
export const READ_PANE =
  "rounded-lg bg-surface-2/50 py-2 ps-3 pe-10 text-xs leading-relaxed whitespace-pre-wrap break-words text-ink-2";

/** Hidden-scrollbar containers (long menus, snap strips): the scroll stays,
 *  the gutter disappears — viewport clipping still applies. */
export const SCROLLBAR_NONE = "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden";

// ---------------------------------------------------------------- chips &
// controls promoted from the ZJSearch control tier (same name same value
// family-wide — app-local copies are being retired onto these)

/** Round icon tile on the accent-soft ground (feature glyphs, empty-state
 *  discs, scene-card icons): the caller supplies the size class; the square
 *  variant overrides the radius via cn("rounded-xl"). */
export const ICON_TILE_SOFT = "grid shrink-0 place-items-center rounded-full bg-accent-soft text-accent";

/** Auxiliary circular ghost button, 28px with 14px icons -- the compact
 *  action tier for in-card rows (row actions, edit/delete); the 36px
 *  ICON_BTN stays the chrome-level tier. */
export const CHIP_BTN = cn(
  "grid size-7 place-items-center rounded-full text-ink-2 hover:bg-surface-2 hover:text-ink disabled:pointer-events-none disabled:opacity-40",
  PRESS,
);

/** Round pager button: the page/arrow circle of the pagination family
 *  (Pagination / CompactPager share it; a size-9 page
 *  overrides via cn("size-9")). */
export const PAGER_BTN = cn(
  "grid size-8 place-items-center rounded-full text-control disabled:pointer-events-none disabled:opacity-40",
  PRESS,
);
/** The current page's disc: the gold fill (pair with PAGER_BTN). */
export const PAGER_BTN_ON = "bg-accent-strong font-medium text-accent-contrast";

/** Action-group pill shell: the hairline capsule that wraps one action's
 *  buttons (ButtonGroup joined strip, ActionIconGroup toolbar face). */
export const GROUP_SHELL = "rounded-full border border-line bg-surface p-0.5 shadow-card";

/** The floating menu face (Dropdown / ContextMenu option panels): rounded-xl
 *  p-1 on the surface ground with the pop shadow. The Combobox typeahead
 *  renders its option rows with MENU_ROW too; SearchBox keeps its own
 *  suggestion panel (the search chrome is its job). */
export const MENU = cn(GLASS_STRONG, "rounded-menu p-1");
/** The compact menu option row (the 13px control tier; pair with MENU). */
export const MENU_ROW =
  "flex w-full items-center gap-2 rounded-field px-2.5 py-1.5 text-left text-control text-ink transition-colors hover:bg-surface-2/60";

/** Floating hover chip over media/cards: invisible until the row/card is
 *  hovered or keyboard-focused (focus-within keeps it tab-reachable). */
export const HOVER_CHIP =
  "grid size-7 place-items-center rounded-lg bg-surface/80 text-ink-3 backdrop-blur transition-opacity hover:text-ink opacity-0 group-hover:opacity-100 group-focus-within:opacity-100";

/** Outlined chip on the 13px control tier (choice chips, filter pills):
 *  one shape, two states -- pair with CHIP_OUTLINE_IDLE / CHIP_OUTLINE_ACTIVE. */
export const CHIP_OUTLINE = cn(
  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-control disabled:pointer-events-none disabled:opacity-40",
  PRESS,
);
export const CHIP_OUTLINE_IDLE = "border-line text-ink-3 hover:bg-surface-2 hover:text-ink";
export const CHIP_OUTLINE_ACTIVE =
  "border-accent-strong bg-accent-soft font-medium text-accent hover:text-accent-hover";

/** Borderless ghost pill on the same tier: the quiet half of a pill pair
 *  (cancel/dismiss beside a primary pill). */
export const CHIP_GHOST = cn(
  "inline-flex items-center rounded-full px-3 py-1.5 text-control text-ink-3 hover:bg-surface-2 hover:text-ink disabled:pointer-events-none disabled:opacity-40",
  PRESS,
);

/** Accent action chip on the 13px control tier (in-flow continue /
 *  regenerate-style actions): the solid accent fill. */
export const CHIP_SOLID = cn(
  "ink-stamp inline-flex items-center gap-1.5 rounded-full bg-accent-strong px-4 py-2 text-control font-medium text-accent-contrast hover:bg-accent-strong-hover disabled:pointer-events-none disabled:opacity-50",
  PRESS,
);

/** The destructive confirm pill: the solid-danger sibling of CHIP_SOLID.
 *  Hover stays in the solid-danger contrast family (`bg-danger` + `text-on-danger`
 *  unchanged, `on-danger` inner-tint border rim) — never inverts to soft danger. */
export const CHIP_DANGER = cn(
  "inline-flex items-center gap-1.5 rounded-full border border-transparent bg-danger px-4 py-1.5 text-control font-medium text-on-danger hover:border-on-danger/40 disabled:pointer-events-none disabled:opacity-50",
  PRESS,
);

/** Accent chip with the hairline ring (highlighted states that must not
 *  read as buttons). */
export const CHIP_ACCENT =
  "inline-flex items-center gap-1.5 rounded-full border border-accent-strong/40 bg-accent-soft px-3 py-1.5 text-control font-medium text-accent transition-colors hover:text-accent-hover";

/** Soft accent action pill without the ring (empty-state actions, card
 *  download chips); tonal hover deepens amber text within `accent-soft`. */
export const CHIP_ACCENT_SOFT = cn(
  "inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1.5 text-control font-medium text-accent hover:text-accent-hover hover:shadow-card",
  PRESS,
);

/** Corner badge over media (duration / filesize): the 12px meta floor on a
 *  fixed-dark scrim, tabular numerals so grid rows align. */
export const TILE_BADGE = "absolute rounded bg-scrim px-1.5 py-0.5 text-xs font-medium tabular-nums text-white";

/** Touch-height touch-tier controls (the 36px+ mobile action rows): the
 *  family control sizes with the mobile tap floor. */
export const SEGMENT_TOUCH =
  "inline-flex min-h-9 flex-auto shrink-0 items-center justify-center gap-1.5 rounded-xl px-3 text-control transition-colors";
export const SEGMENT_TOUCH_ACTIVE = "bg-accent-strong font-medium text-accent-contrast";
export const SEGMENT_TOUCH_IDLE = "text-ink-2 hover:bg-surface-2 hover:text-ink";

/** The tablist shell (role=tablist segmented strips: the touch Tabs
 *  variant, category grids): the wide card shell holding wrapping
 *  options — a deliberately roomier tier than the MENU panel. */
export const TABLIST = "flex flex-wrap gap-1.5 rounded-2xl border border-line bg-surface p-2";

/** The 12px chip tier (in-row badges, festival chips, mirror chips): the
 *  compact halves of CHIP_SOLID / CHIP_DANGER / CHIP_ACCENT_SOFT /
 *  CHIP_OUTLINE — min-h-6 so text-only chips still hit the inline floor. */
export const CHIP_SOLID_SM =
  "inline-flex min-h-6 items-center gap-1 rounded-full bg-accent-strong px-2.5 py-0.5 text-control font-medium text-accent-contrast transition-colors hover:bg-accent-strong-hover disabled:pointer-events-none disabled:opacity-50 active:scale-[0.97]";
export const CHIP_OUTLINE_SM =
  "inline-flex min-h-6 items-center gap-1 rounded-full border px-2.5 py-0.5 text-control transition-colors";
export const CHIP_OUTLINE_SM_IDLE = "border-line text-ink-3 hover:bg-surface-2 hover:text-ink";
export const CHIP_OUTLINE_SM_ACTIVE = "border-accent-strong bg-accent-soft font-medium text-accent";

/** Elevated body cell (tool-call result bodies, key-value panes): the
 *  machine-output cell on the muted tier. */
export const BODY_CELL = "min-w-0 rounded-md bg-surface-2/60 px-2.5 py-2";

/** The data-table family shell (Table / ProTable / ComparisonTable): the
 *  hairline rounded shell + the muted header band + the row/cell rhythm,
 *  stated once — the three tables used to hand-type it with drift (mono
 *  header here, non-mono there, /50 vs /60 band). */
export const TABLE_SHELL = "overflow-x-auto rounded-card border border-line bg-surface";
export const TABLE_HEAD_ROW = "border-b border-line bg-surface-2/50";
export const TABLE_TH = "px-4 py-2.5 text-xs font-medium text-ink-3";
export const TABLE_TD = "px-4 py-2 align-middle text-ink-2";

/** The flat card tier (dense result lists, media rows): the CARD shell
 *  without the shadow — the results-area language, where 15+ cards on one
 *  page read calmer flat; CARD keeps the shadow for showcase surfaces. */
export const CARD_FLAT = "rounded-card border border-line bg-surface";

/** Inner surface cell (field/list/ledger box): one solid border + surface token
 *  — replaces ad-hoc border-line/70, border-line/80 and padding drift. */
export const SURFACE_CELL = "rounded-field border border-line bg-surface";

/** Third-party favicon backplate: fixed light plate keeps multicolor or dark
 *  brand glyphs legible on dark/OLED grounds (registered fixed-light logo
 *  plate exemption alongside the QR scan ground). */
export const FAVICON_PLATE = "bg-white ring-1 ring-line/60";

/** The glass card tier (matter scenes on a stage, floating showcases): the
 *  CARD shell as translucent paper — the surface at 78% over a backdrop
 *  blur reads as frosted stock, the hairline warms down so the blur seam
 *  stays quiet. Sits on imagery/gradient stages; on the plain page ground
 *  CARD is calmer. */
export const CARD_GLASS = cn("rounded-card", GLASS);

/** The over-media dark action family (play/close discs on thumbnails):
 *  the fixed-dark disc that stays readable over any image in every
 *  palette — the accent-strong hover lifts it. */
export const TILE_ACTION_DARK = cn(
  "grid place-items-center rounded-full bg-scrim text-white hover:bg-accent-strong hover:text-accent-contrast active:scale-95 active:dur-press",
  PRESS,
);
/** Soft-accent icon/chip ground with the mandatory contrast hover lift
 *  (accent-soft -> accent-strong); callers compose their own shape — round
 *  discs, rounded tiles, chips. The chip-shaped halves live as
 *  CHIP_ACCENT_SOFT(+_SM). */
export const TILE_ACCENT_SOFT =
  "bg-accent-soft text-accent transition-colors hover:bg-accent-strong hover:text-accent-contrast";

export const TILE_CENTER_ACTION = cn(TILE_ACTION_DARK, " size-12 hover:scale-105");
export const TILE_CLOSE_ACTION = cn(TILE_ACTION_DARK, " size-7 hover:text-accent-contrast");

// ---------------------------------------------------------------- badges
// (the status tier: chips that read state, not action — interactive
// pills stay in the CHIP_* families above; tone × variant resolves in
// the Badge component over this matrix.)

/** Badge base shape: the 12px inline status floor (same metrics as the
 *  CHIP_*_SM tier) */
export const BADGE = "inline-flex min-h-6 items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium";

export const BADGE_SOFT_NEUTRAL = "bg-surface-2 text-ink-2";
export const BADGE_SOFT_ACCENT = "bg-accent-soft text-accent";
export const BADGE_SOFT_OK = "bg-ok-soft text-ok";
export const BADGE_SOFT_DANGER = "bg-danger-soft text-danger";
export const BADGE_SOFT_WARNING = "bg-warning-soft text-warning";

export const BADGE_SOLID_NEUTRAL = "bg-ink text-bg";
export const BADGE_SOLID_ACCENT = "bg-accent-strong text-accent-contrast";
export const BADGE_SOLID_OK = "bg-ok text-on-ok";
export const BADGE_SOLID_DANGER = "bg-danger text-on-danger";
export const BADGE_SOLID_WARNING = "bg-warning text-on-warning";

export const BADGE_OUTLINE_NEUTRAL = "border border-line text-ink-3";
export const BADGE_OUTLINE_ACCENT = "border border-accent-strong/40 text-accent";
export const BADGE_OUTLINE_OK = "border border-ok/40 text-ok";
export const BADGE_OUTLINE_DANGER = "border border-danger/40 text-danger";
export const BADGE_OUTLINE_WARNING = "border border-warning/40 text-warning";

// ---------------------------------------------------------------- chat
// (the conversation spine: bubble faces and the delegated sub-agent chip)

/** Chat bubble shell: the rounded message face; the placement/tone pairs
 *  below mark which side spoke and on which ground. Width caps at 88% —
 *  override via className when a row needs more. */
export const BUBBLE = "max-w-[88%] rounded-2xl px-3 py-2 text-sm";
/** Assistant-side corner notch (bottom-left) */
export const BUBBLE_START = "rounded-bl-md";
/** User-side corner notch (bottom-right), right-aligned */
export const BUBBLE_END = "ml-auto rounded-br-md";
/** The user's face (accent-soft ground) */
export const BUBBLE_ACCENT = "bg-accent-soft";
/** Quiet neutral warm-grey user bubble face (no border, symmetric corners) */
export const BUBBLE_NEUTRAL = "bg-surface-2 text-ink";
/** The assistant's answer face (hairline + page ground) */
export const BUBBLE_PAPER = "border border-line bg-bg leading-6";
/** Delegated sub-agent chip (think rows / call rows / pending rows) */
export const AGENT_CHIP =
  "inline-flex shrink-0 items-center rounded-full border border-accent/40 bg-accent-soft px-1.5 text-micro text-accent";

/** Hover-revealed message toolbar: hidden & click-transparent until the row
 *  (or a child focus / open popover) is active; always visible on coarse
 *  pointers. Pair with `group` on the message row. */
export const MESSAGE_ACTIONS_REVEAL =
  "pointer-events-none opacity-0 transition-opacity dur-base group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100 group-has-[[data-popup-open]]:pointer-events-auto group-has-[[data-popup-open]]:opacity-100 [@media(pointer:coarse)]:pointer-events-auto [@media(pointer:coarse)]:opacity-100";

/** Quiet process / reasoning disclosure trigger on open paper. */
export const CHAT_DISCLOSURE_ROW =
  "inline-flex max-w-full items-center gap-1.5 rounded-field text-xs text-ink-3 transition-colors dur-base hover:text-ink-2";

/** Left hairline guide rail for expanded process timelines / steps. */
export const CHAT_TIMELINE_RAIL = "ml-2 border-l border-line pl-3";

/** Opaque paper tray card docking seamlessly onto the composer's top edge
 *  (paper = resting context; glass stays on floating lenses only). */
export const CHAT_TRAY = "rounded-t-card border-b border-line bg-surface";

/** Seamless upper tray when another tray is docked directly above it. */
export const CHAT_TRAY_STACKED = "rounded-t-none";

/** Floating optical-glass run-status lens hovering above the composer (the
 *  only floating glass pill in the composer dock). */
export const CHAT_STATUS_LENS = cn(GLASS_STRONG, "flex items-center gap-2 rounded-full px-3 py-1 text-xs text-ink-2");

/** Solid ink Stop stamp (paired with the amber Send stamp). */
export const SEND_BTN_STOP =
  "grid size-9 shrink-0 place-items-center rounded-full bg-ink text-bg shadow-card transition-transform dur-base ease-spring hover:shadow-pop active:scale-[0.975] active:dur-press disabled:pointer-events-none disabled:opacity-40";

/** Inline prose link inside chat answers (mirrors MD.a, defined here so
 *  ./chat never statically imports ./markdown). */
/** Active label text sheen (thinking / running tool status sweep; pair with
 *  motion gating — CSS also collapses under prefers-reduced-motion). */
export const SHIMMER_TEXT = "zjs-shimmer-text";

/** Completed-sentence ticker roll (key by the committed sentence text). */
export const STREAM_ROLL = "zjs-stream-roll";

export const CHAT_INLINE_LINK =
  "font-medium text-accent underline decoration-1 underline-offset-4 transition-colors hover:text-accent-hover";

/* ---- results-area vocabulary (the AI surfaces' shared fragments) ---- */

/** Responsive variant of SCROLLBAR_NONE: the hidden-scrollbar swipe
 *  behaviour kicks in from `sm:` up (below it the row wraps). */
export const SCROLLBAR_NONE_SM = "sm:[scrollbar-width:none] sm:[&::-webkit-scrollbar]:hidden";

/** Multi-part meta row that swipes horizontally on overflow (children
 *  never shrink).  Callers add their own gap and text size.  (The
 *  package's own META_ROW above is the wrapping variant — the swipe one
 *  kept its ZJSearch-era name there.) */
export const META_ROW_SWIPE = `flex items-center overflow-x-auto whitespace-nowrap [&>*]:shrink-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`;

/** Touch meta chip (engine pills, tappable tag/source chips): min-h-6 keeps
 *  a 24px row height on the 13px `text-control` control floor. Passive
 *  non-touch tags use `CHIP` (12px meta tier). */
/** Compact 12px meta-row action chip (pairs with `Badge size="xs"` height & type
 *  on result-card rows — never mixes 13px `CHIP_TOUCH` into 12px meta rows). */
export const CHIP_META =
  "inline-flex min-h-5 items-center gap-1 rounded-full px-2 py-0 text-xs leading-4 transition-colors";
export const CHIP_META_IDLE = "bg-surface-2 text-ink-3 hover:bg-surface hover:text-ink";
export const CHIP_META_OUTLINE =
  "inline-flex min-h-5 items-center gap-1 rounded-full border border-line px-2 py-0 text-xs leading-4 text-ink-2 transition-colors hover:border-accent-strong/40 hover:text-accent";
/** Accent-face compact meta action chip (the primary action on a card row,
 *  e.g. PDF on a paper result) — same 12px/20px geometry as CHIP_META. */
export const CHIP_META_ACCENT =
  "inline-flex min-h-5 items-center gap-1 rounded-full bg-accent-soft px-2 py-0 text-xs leading-4 text-accent transition-colors hover:bg-accent-strong hover:text-accent-contrast";

export const CHIP_TOUCH =
  "inline-flex min-h-6 items-center gap-1 rounded-full bg-surface-2 px-2 py-0.5 text-control transition-colors";

/** Mono-token variant of CHIP_TOUCH (IPs, digests, language pairs). */
export const MONO_CHIP_TOUCH = cn(CHIP_TOUCH, " font-mono text-ink-2");

/** Hover behaviour for interactive chips — every hoverable chip raises
 *  its text colour the same way. */
export const CHIP_HOVER = "hover:text-ink";

/** Square code chip (inline code tokens: algo names, config keys). */
export const CODE_CHIP = "rounded bg-surface-2 px-1.5 py-0.5 font-mono text-xs text-ink-2";

/** Pill chip on the 13px control tier: rounded surface fill; callers
 *  append their own gap-* and hover colour. */
export const PILL =
  "inline-flex items-center rounded-full bg-surface-2 px-3 py-1.5 text-control text-ink-2 transition-colors";

/** Outlined action pill (empty-state actions, pagination): bordered chip
 *  that raises to the accent on hover. */
export const OUTLINE_PILL =
  "inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2 text-control font-medium text-ink-2 transition-colors hover:border-accent hover:text-accent";

/** Shared disabled treatment for secondary controls: dimmed and
 *  click-transparent, never invisible. */
export const DISABLED = "disabled:pointer-events-none disabled:opacity-40";

/** The [n] cite chip: the squared accent-soft marker that locates a
 *  source in the rail (the HTML-string renderer and the JSX renderer
 *  share it). */
export const CITE_CHIP =
  "inline-flex h-4 min-w-4 items-center justify-center rounded bg-accent-soft px-1 align-baseline text-xs font-medium leading-4 text-accent";
export const CITE_CHIP_HOVER = "mx-0.5 cursor-pointer transition-colors hover:text-accent-hover";
/** The phantom variant: a [n] whose source never landed (not clickable,
 *  deliberately muted so it does not invite a click). */
export const CITE_CHIP_PHANTOM =
  "inline-flex h-4 min-w-4 items-center justify-center rounded bg-surface-2 px-1 text-xs leading-4 text-ink-2";

/** Compact segmented control (in-row choice groups): SEGMENT_TOUCH at the
 *  13px control tier with a tighter pad — pair with SEGMENT_TOUCH_ACTIVE /
 *  SEGMENT_TOUCH_IDLE. */
export const SEGMENT_TOUCH_SM =
  "flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-control transition-colors";

/** Destructive action button: soft cinnabar ground + danger text (h-10 tier).
 *  Hover stays in one contrast family (`bg-danger-soft` + `text-danger` held
 *  constant ≥4.5:1 on every interpolated frame) while the cinnabar border
 *  deepens from /50 to solid and a contact shadow grounds the pill — never
 *  animates foreground/background inversion through unreadable frames. */
export const BTN_DANGER = cn(
  "inline-flex h-10 items-center justify-center gap-2 rounded-full border border-danger/50 bg-danger-soft px-5 text-sm font-medium text-danger hover:border-danger hover:shadow-card active:border-danger active:shadow-pressed disabled:pointer-events-none disabled:opacity-50",
  PRESS,
);

/** Removable Tag inner close button face (atoms cannot import IconButton —
 *  shared fragment keeps the close skin in one place; 20px hit area with
 *  negative end margin compensating the chip padding). */
export const TAG_CLOSE =
  "ms-0.5 -me-1 grid size-5 shrink-0 place-items-center rounded-full text-ink-3 transition-colors dur-base hover:bg-surface-2 hover:text-ink";

/** Switch track & thumb base skins (shared by Switch and non-interactive menu
 *  switch previews rendered on plain <span>s — never nest two <button>s). */
export const SWITCH_TRACK =
  "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition-colors dur-base";
export const SWITCH_THUMB =
  "size-5 rounded-full bg-switch-thumb shadow-switch-thumb ring-1 ring-inset ring-line/60 transition-transform dur-base ease-spring";

/** Solid amber ink-stamp icon disc (Button/IconButton primary face — Send, play,
 *  gold submit circle). Size comes from IconButton size axis (size-9 default).
 *  Same hover-lift vs active-press separation as BTN_PRIMARY. */
export const ICON_BTN_PRIMARY = cn(
  "grid shrink-0 place-items-center rounded-full ink-stamp bg-accent-strong text-accent-contrast shadow-card hover:-translate-y-px hover:shadow-pop active:translate-y-0 active:shadow-pressed disabled:pointer-events-none disabled:opacity-40",
  PRESS,
);
