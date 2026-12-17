/**
 * Single source of truth for ZJ design-language class fragments.
 *
 * Recurring Tailwind combinations must be consumed via className={FRAGMENT};
 * when overriding, use cn(FRAGMENT, "override classes") and let tailwind-merge
 * resolve conflicts. Look here first for new UI and only add a fragment when
 * missing — never hand-write long class strings inside components.
 *
 * Migrated from the family contract (ZJBlog/ZJKVM/ZJStudio/ZJSearch
 * lib/styles.ts): the family sections are byte-identical across the four
 * repos today; app-specific additions live in their own sections below.
 */

/* ── Family fragments ────────────────────────────────────────────────────── */

/** Round icon button (shared by navigation bar / footer / action areas) */
export const ICON_BTN =
  "grid size-9 place-items-center rounded-full text-ink-2 transition-colors hover:bg-surface-2 hover:text-ink active:scale-[0.95] disabled:pointer-events-none disabled:opacity-40";

/** Card container: hairline border + surface background + soft warm shadow */
export const CARD = "rounded-2xl border border-line bg-surface shadow-card";

/** Card container + deepened shadow on hover */
export const CARD_HOVER = `${CARD} transition-shadow hover:shadow-pop`;

/** Card container + the paper pick-up: the card lifts off the desk on
 *  hover (half a step up + the pop shadow). The matter-tier face for
 *  clickable scene cards. */
export const CARD_HOVER_LIFT = `${CARD} transition-all dur-base hover:-translate-y-0.5 hover:shadow-pop`;

/** Receipt dot leader: the dotted run between a till line's label and its
 *  value (flex-1 dotted rule on the text baseline). */
export const RECEIPT_LEADER = "mx-1 min-w-4 flex-1 border-b border-dotted border-line/80";

/** Divider-row list (no bordered shell; callers compose CARD + DIVIDE_LIST for a card shell) */
export const DIVIDE_LIST = "divide-y divide-line/70";

/** Compact list row (callers compose CARD + DIVIDE_LIST for a card shell) */
export const LIST_ROW =
  "group flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-surface-2 sm:gap-6 sm:px-6";

/** The ink press: every solid control stamps down when pressed — the
 *  physical feedback that a control is a thing, not a state (DESIGN.md
 *  §10 materials; pair with any BTN or CHIP solid face). */
export const PRESS = "transition-transform active:scale-[0.97]";

/** Primary action button (gold pill) */
export const BTN_PRIMARY =
  "inline-flex h-10 items-center gap-2 rounded-full bg-accent-strong px-5 text-sm font-semibold text-accent-contrast shadow-card transition-all hover:bg-accent-strong-hover hover:shadow-pop disabled:pointer-events-none disabled:opacity-50 active:scale-[0.97]";

/** Secondary action button (outlined pill) */
export const BTN_OUTLINE =
  "inline-flex h-10 items-center gap-2 rounded-full border border-line bg-surface px-5 text-sm font-medium text-ink transition-colors hover:bg-surface-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.97]";

/** Tertiary action button (ghost pill: text only, hover lights the surface) */
export const BTN_GHOST =
  "inline-flex h-10 items-center gap-2 rounded-full px-5 text-sm font-medium text-ink-2 transition-colors hover:bg-surface-2 hover:text-ink disabled:pointer-events-none disabled:opacity-50 active:scale-[0.97]";

/** Danger alert box body (role=alert + copy stay at the call site) */
export const ALERT_DANGER = "rounded-lg border border-danger/60 bg-danger/10 p-4 text-sm";

/** Failed-resource tile: a dead image/media slot keeps its slot geometry on the
 *  secondary-surface ground with one muted glyph; the caller supplies the slot
 *  shape (aspect / size / radius) and the icon saying what is missing */
export const MEDIA_FAILED = "grid place-items-center content-center gap-2 bg-surface-2 text-ink-3";

/** Tag chip */
export const CHIP = "inline-flex items-center rounded-full border border-line px-2.5 py-0.5 text-xs text-ink-2";

/** Small mono tag chip (keyboard hints / type markers) */
export const MONO_CHIP = `${CHIP} font-mono text-xs`;

/** Mono metadata text (dates / counts / keyboard hints) */
export const META = "font-mono text-xs text-ink-3";

/** Eyebrow: small mono uppercase spaced label used for English accents next to
 *  headings and for group sub-headings. Informational text has a 12px font-size
 *  floor: eyebrows are decorative but also carry section names. */
export const EYEBROW = "font-mono text-xs uppercase tracking-[0.2em] text-ink-3";

/** Brand wordmark dot: the gold full stop after the serif wordmark (em-relative,
 *  scales with the wordmark font size; the 0.14em lead is part of the signature) */
export const BRAND_DOT = "ms-[0.14em] inline-block size-[0.25em] rounded-full bg-accent-strong";

/** Field shell base: the bordered surface ground every input family member
 *  rides (Input / Textarea / Combobox / AutoComplete / Select / ColorPicker
 *  triggers). Size, padding and layout stay at the call site — the shell
 *  owns shape, ground, type, the field padding and the disabled
 *  treatment. Compose
 *  cn(INPUT, INPUT_IDLE) for a native field, swap INPUT_IDLE for
 *  INPUT_INVALID when invalid; a wrapped shell (Input's prefix/suffix span)
 *  re-states the focus treatment with focus-within: instead of focus:. */
export const INPUT =
  "rounded-lg border bg-surface px-3 text-sm text-ink transition-colors outline-none placeholder:text-ink-3 disabled:pointer-events-none disabled:opacity-40";
/** Idle + focus treatment: hairline border, warm hover edge, the accent
 *  ring on focus (keyboard included — outline-none is safe, the ring shows). */
export const INPUT_IDLE = "border-line hover:border-ink-3/40 focus:border-ink-3/40 focus:ring-2 focus:ring-accent/30";
/** The invalid state: the danger edge (pair with INPUT). */
export const INPUT_INVALID = "border-danger/60";

/** Floating panel (canvas chrome / overlay panels): tighter radius + pop shadow */
export const PANEL = "rounded-xl border border-line bg-surface shadow-pop";

/** The glass material (DESIGN.md §10): the floating-chrome shell —
 *  translucent surface + blur + hairline + pop shadow. Chrome floats
 *  ABOVE the content; content never rides glass. The blur stays the
 *  backdrop-blur-md utility at the call site when the shell composes
 *  further classes. */
export const GLASS = "border border-glass-line bg-glass shadow-pop backdrop-blur-md";

/** Tape (paper-feel decoration): a translucent gold rectangle pressed over
 *  the paper edge; positioning / rotation / opacity come from the caller or
 *  the Tape component (seed physics). */
export const TAPE = "pointer-events-none absolute z-10 h-6 bg-accent-soft";

/** Ghost date watermark: hollow-outlined large mono digits (hollow-text),
 *  purely decorative so it must be aria-hidden; positional tweaks are applied
 *  by the consumer via cn (the parent needs overflow-x-clip to prevent
 *  small-screen overflow). Top inset keeps the digits inside their own row —
 *  a negative offset crossed the DIVIDE_LIST hairline above (read as the
 *  neighbor's date). */
export const GHOST_DATE =
  "hollow-text pointer-events-none absolute top-2 right-0 select-none whitespace-nowrap font-mono text-[4.5rem] font-bold leading-none sm:text-[5.5rem]";

/** The page frame: the fluid measure every CHROME container rides (NavBar,
 *  Footer, StoryBar, dashboard shells). Full-bleed up to 80rem, then fluid
 *  (`--frame-measure` in tokens.css) — brand and actions follow the
 *  viewport's edges on a wide screen. A grid or dashboard page that really
 *  wants the width rides FRAME directly; content shells use MEASURE. */
export const FRAME = "mx-auto w-full max-w-[var(--frame-measure)] px-4";

/** The content measure — FRAME's capped sibling: fluid up to 80rem (one
 *  edge with the NavBar there), then capped and centered inside the frame,
 *  because a wider text line is not more information. The SECTION shells
 *  add their vertical rhythm on top; a page with its own rhythm (a hero, a
 *  tool page) composes cn(MEASURE, "py-…"). */
export const MEASURE = "mx-auto w-full max-w-7xl px-4";

/** Page-level section shell (the content measure + uniform vertical rhythm) */
export const SECTION = `${MEASURE} py-14 sm:py-20`;

/** Detail-page section shell (tighter rhythm for body pages) */
export const SECTION_DETAIL = `${MEASURE} py-12 sm:py-16`;

/** Chapter section: SECTION + paper-chapter rhythm with heading scroll
 *  offset (home / about chapters) */
export const SECTION_CHAPTER = `${MEASURE} py-14 sm:py-20 paper-chapter scroll-mt-28`;

/** Detail-header meta row (date · stats · chips on one wrapping line) */
export const META_ROW = "mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-ink-3";

/** Content + sticky rail layout (list/detail pages, lg+): the main column
 *  composes its max width, the aside is the w-72 rail — 288px against the
 *  48rem reading measure is 1 : 2.67, the φ² split landed on the 4px grid
 *  (DESIGN.md §9.4). The sticky wrapper docks below the app bar. */
export const RAIL_LAYOUT = "mx-auto flex flex-wrap justify-center gap-10";
export const RAIL_ASIDE = "hidden w-72 shrink-0 lg:block";
export const RAIL_STICKY = "sticky top-[calc(4.5rem+env(safe-area-inset-top))]";

/** The rail's WIDE tier (90rem frame): list pages running the shared frame
 *  rather than the reading measure. */
export const RAIL_LAYOUT_WIDE = `${RAIL_LAYOUT} max-w-6xl`;

/** The rail's main column: reading measure, never squeezed by the aside. */
export const RAIL_MAIN = "min-w-0 max-w-3xl flex-1";

/** The editorial reading measure (long-form columns, tag pages): the 48rem
 *  reading width centered inside whatever shell it sits in. */
export const READING_MEASURE = "mx-auto max-w-3xl";

/** Full-width button inside a flex row (the family button family's block
 *  form) — callers add the base (BTN_PRIMARY/OUTLINE/GHOST) themselves. */
export const BTN_BLOCK = "w-full justify-center";

/** Editorial card title: serif, tight, one step above body. */
export const CARD_TITLE = "font-serif text-xl font-semibold tracking-tight text-ink";
/** The scene-card title tier: the same serif voice at the text-base
 *  bold face (AgendaCard / RecipeCard / ReceiptCard headers). */
export const CARD_TITLE_SM = "font-serif text-base font-bold text-ink";

/** Loose body copy (descriptions under titles, note bodies). */
export const BODY = "text-sm leading-relaxed text-ink-2";

/** Quiet sans hint line (12px informational tier, not the mono META). */
export const HINT = "text-xs text-ink-3";

/** Card grid base: one column, the family card gap; containers add their
 *  @container column tiers. */
export const CARD_GRID = "grid grid-cols-1 gap-3";

/** The φ page split (DESIGN.md §9.4): the asymmetric two-column grid —
 *  61.8% / 38.2% at lg+, one column below. `GRID_PHI` puts the heavier
 *  column first (feature + detail, hero + panel); `GRID_PHI_INV` mirrors
 *  it (lead-in + body). */
export const GRID_PHI = "grid grid-cols-1 gap-[var(--card-gap)] lg:grid-cols-[1.618fr_1fr]";
export const GRID_PHI_INV = "grid grid-cols-1 gap-[var(--card-gap)] lg:grid-cols-[1fr_1.618fr]";

/** The φ hero band: the first viewport golden section — the statement band
 *  that names the page before the scroll starts. */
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
export const SEGMENT_ITEM_ON = `${SEGMENT_ITEM} bg-accent-strong text-accent-contrast`;
/** Segmented option, idle state */
export const SEGMENT_ITEM_OFF = `${SEGMENT_ITEM} text-ink-2 hover:text-ink`;

/** In-panel state chip: same height and typography as the h-8 row buttons so
 *  status and action in one row read as a single scale — semantics come from
 *  the color/label the caller applies */
export const PANEL_STATE_CHIP =
  "inline-flex h-8 shrink-0 items-center gap-2 rounded-full border border-line px-3 text-sm font-medium";

/** Toolbar shell: floating glass card above a stage */
export const TOOLBAR =
  "flex items-center gap-0.5 rounded-full border border-glass-line bg-glass p-1 shadow-pop backdrop-blur-md";

/** Toolbar divider dot between action groups */
export const TOOLBAR_DIVIDER = "mx-0.5 h-5 w-px bg-line";

/** Status chip: mono, hairline, stage-safe. shrink-0: inside the chips pill
 *  the row scrolls horizontally instead of squeezing chips into two-line CJK
 *  wraps on narrow screens. */
export const STATUS_CHIP =
  "inline-flex h-6 shrink-0 items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 font-mono text-chip text-ink-2";

/** Modal shell: scrim + floating paper panel (family modal language). The
 *  scrim is physical black (never `bg-ink/*`) — ink is a LIGHT color in the
 *  dark tiers, and an ink-alpha veil reads as a white fog over dark pages. */
export const MODAL_SCRIM = "fixed inset-0 z-100 flex items-center justify-center bg-scrim/30 px-4 backdrop-blur-[2px]";

/** The modal scrim when the dialog is portaled INTO an overlay drawer panel:
 *  absolute against the panel (the drawer is the page), so the dialog centers
 *  in the drawer instead of the viewport's far side. */
export const MODAL_SCRIM_PANEL =
  "absolute inset-0 z-100 flex items-center justify-center bg-scrim/30 px-4 backdrop-blur-[2px]";

/** The static canvas-overlay panel: the floating furniture shell that sits
 *  OVER a stage/canvas (ZJStudio's workshop panels, ZJKVM's overlays) —
 *  translucent paper, hairline, blur. Positioning stays with the caller
 *  (absolute/fixed is the composition's business, not the shell's). */
export const CANVAS_PANEL = "rounded-lg border border-glass-line bg-glass backdrop-blur-md";

/** The floating canvas pill: stage-overlay chips (view strips, zoom
 *  badges, hint bars) — translucent paper, hairline, card elevation.
 *  Positioning stays with the caller, like CANVAS_PANEL. */
export const CANVAS_PILL = "rounded-full border border-glass-line bg-glass shadow-card backdrop-blur";
export const MODAL_PANEL = "relative w-full overflow-hidden text-left";

/** Bottom sheet (mobile panels / keyboards) */
export const SHEET =
  "fixed inset-x-0 bottom-0 z-90 rounded-t-2xl border-t border-glass-line bg-glass pb-[env(safe-area-inset-bottom)] shadow-pop backdrop-blur-md";

/** Ghost watermark: hollow outlined large mono text (family GHOST_DATE
 *  language, content-agnostic) — decorative, keep aria-hidden on consumers */
export const GHOST_TEXT =
  "hollow-text pointer-events-none absolute select-none whitespace-nowrap font-mono font-bold leading-none";

/** Timeline fold toggle row (ZJSearch/ZJStudio family: think/step headers) */
export const META_TOGGLE = "inline-flex min-h-6 items-center gap-1 transition-colors hover:text-ink";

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
export const CHIP_BTN =
  "grid size-7 place-items-center rounded-full text-ink-2 transition-colors hover:bg-surface-2 hover:text-ink active:scale-[0.95] disabled:pointer-events-none disabled:opacity-40";

/** Round pager button: the page/arrow circle of the pagination family
 *  (Pagination / CompactPager / NumberPager share it; a size-9 page
 *  overrides via cn("size-9")). */
export const PAGER_BTN =
  "grid size-8 place-items-center rounded-full text-control transition-colors active:scale-[0.95] disabled:pointer-events-none disabled:opacity-40";
/** The current page's disc: the gold fill (pair with PAGER_BTN). */
export const PAGER_BTN_ON = "bg-accent-strong font-medium text-accent-contrast";

/** Action-group pill shell: the hairline capsule that wraps one action's
 *  buttons (ButtonGroup joined strip, ActionIconGroup toolbar face). */
export const GROUP_SHELL = "rounded-full border border-line bg-surface p-0.5 shadow-card";

/** The floating menu face (Dropdown / ContextMenu option panels): rounded-xl
 *  p-1 on the surface ground with the pop shadow. The Combobox typeahead
 *  renders its option rows with MENU_ROW too; SearchBox keeps its own
 *  suggestion panel (the search chrome is its job). */
export const MENU = "rounded-xl border border-glass-line bg-glass-strong p-1 shadow-pop backdrop-blur-md";
/** The compact menu option row (the 13px control tier; pair with MENU). */
export const MENU_ROW =
  "flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-control transition-colors hover:bg-surface-2";

/** Floating hover chip over media/cards: invisible until the row/card is
 *  hovered or keyboard-focused (focus-within keeps it tab-reachable). */
export const HOVER_CHIP =
  "grid size-7 place-items-center rounded-lg bg-surface/80 text-ink-3 backdrop-blur transition-opacity hover:text-ink opacity-0 group-hover:opacity-100 group-focus-within:opacity-100";

/** Outlined chip on the 13px control tier (choice chips, filter pills):
 *  one shape, two states -- pair with CHIP_OUTLINE_IDLE / CHIP_OUTLINE_ACTIVE. */
export const CHIP_OUTLINE =
  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-control transition-colors";
export const CHIP_OUTLINE_IDLE = "border-line text-ink-3 hover:bg-surface-2 hover:text-ink";
export const CHIP_OUTLINE_ACTIVE =
  "border-accent-strong bg-accent-soft font-medium text-accent hover:text-accent-hover";

/** Borderless ghost pill on the same tier: the quiet half of a pill pair
 *  (cancel/dismiss beside a primary pill). */
export const CHIP_GHOST =
  "inline-flex items-center rounded-full px-3 py-1.5 text-control text-ink-3 transition-colors hover:bg-surface-2 hover:text-ink";

/** Accent action chip on the 13px control tier (in-flow continue /
 *  regenerate-style actions): the solid accent fill. */
export const CHIP_SOLID =
  "inline-flex items-center gap-1.5 rounded-full bg-accent-strong px-4 py-2 text-control font-medium text-accent-contrast transition-colors hover:bg-accent-strong-hover disabled:pointer-events-none disabled:opacity-50 active:scale-[0.97]";

/** The destructive confirm pill: the solid-danger sibling of CHIP_SOLID. */
export const CHIP_DANGER =
  "inline-flex items-center gap-1.5 rounded-full bg-danger px-4 py-1.5 text-control font-medium text-white transition-colors hover:bg-danger/85";

/** Accent chip with the hairline ring (highlighted states that must not
 *  read as buttons). */
export const CHIP_ACCENT =
  "inline-flex items-center gap-1.5 rounded-full border border-accent-strong/40 bg-accent-soft px-3 py-1.5 text-control font-medium text-accent transition-colors hover:text-accent-hover";

/** Soft accent action pill without the ring (empty-state actions, card
 *  download chips); hover deepens to the accent-strong fill. */
export const CHIP_ACCENT_SOFT =
  "inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1.5 text-control font-medium text-accent transition-all active:scale-[0.97] hover:bg-accent-strong hover:text-accent-contrast";

/** Corner badge over media (duration / filesize): the 12px meta floor on a
 *  fixed-dark scrim, tabular numerals so grid rows align. */
export const TILE_BADGE = "absolute rounded bg-scrim/70 px-1.5 py-0.5 text-xs font-medium tabular-nums text-white";

/** Touch-height touch-tier controls (the 36px+ mobile action rows): the
 *  family control sizes with the mobile tap floor. */
export const SEGMENT_TOUCH =
  "inline-flex min-h-9 flex-1 items-center justify-center gap-1.5 rounded-xl px-3 text-control transition-colors";
export const SEGMENT_TOUCH_ACTIVE = "bg-accent-strong font-medium text-accent-contrast";
export const SEGMENT_TOUCH_IDLE = "text-ink-2 hover:bg-surface-2 hover:text-ink";

/** The 12px chip tier (in-row badges, festival chips, mirror chips): the
 *  compact halves of CHIP_SOLID / CHIP_DANGER / CHIP_ACCENT_SOFT /
 *  CHIP_OUTLINE — min-h-6 so text-only chips still hit the inline floor. */
export const CHIP_SOLID_SM =
  "inline-flex min-h-6 items-center gap-1 rounded-full bg-accent-strong px-2.5 py-0.5 text-xs font-medium text-accent-contrast transition-colors hover:bg-accent-strong-hover disabled:pointer-events-none disabled:opacity-50 active:scale-[0.97]";
export const CHIP_DANGER_SM =
  "inline-flex min-h-6 items-center gap-1 rounded-full bg-danger px-2.5 py-0.5 text-xs font-medium text-white transition-colors hover:bg-danger/85";
export const CHIP_ACCENT_SOFT_SM =
  "inline-flex min-h-6 items-center gap-1 rounded-full bg-accent-soft px-2 py-0.5 text-xs font-medium text-accent transition-colors hover:bg-accent-strong hover:text-accent-contrast";
export const CHIP_OUTLINE_SM =
  "inline-flex min-h-6 items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs transition-colors";
export const CHIP_OUTLINE_SM_IDLE = "border-line text-ink-3 hover:bg-surface-2 hover:text-ink";
export const CHIP_OUTLINE_SM_ACTIVE = "border-accent-strong bg-accent-soft font-medium text-accent";

/** Elevated body cell (tool-call result bodies, key-value panes): the
 *  machine-output cell on the muted tier. */
export const BODY_CELL = "min-w-0 rounded-md bg-surface-2/60 px-2.5 py-2";

/** The data-table family shell (Table / ProTable / ComparisonTable): the
 *  hairline rounded shell + the muted header band + the row/cell rhythm,
 *  stated once — the three tables used to hand-type it with drift (mono
 *  header here, non-mono there, /50 vs /60 band). */
export const TABLE_SHELL = "overflow-x-auto rounded-xl border border-line bg-surface";
export const TABLE_HEAD_ROW = "border-b border-line bg-surface-2/50";
export const TABLE_TH = "px-4 py-2.5 text-xs font-medium text-ink-3";
export const TABLE_TD = "px-4 py-2 align-middle text-ink-2";

/** The flat card tier (dense result lists, media rows): the CARD shell
 *  without the shadow — the results-area language, where 15+ cards on one
 *  page read calmer flat; CARD keeps the shadow for showcase surfaces. */
export const CARD_FLAT = "rounded-2xl border border-line bg-surface";

/** The glass card tier (matter scenes on a stage, floating showcases): the
 *  CARD shell as translucent paper — the surface at 78% over a backdrop
 *  blur reads as frosted stock, the hairline warms down so the blur seam
 *  stays quiet. Sits on imagery/gradient stages; on the plain page ground
 *  CARD is calmer. */
export const CARD_GLASS = `rounded-2xl ${GLASS}`;

/** The over-media dark action family (play/close discs on thumbnails):
 *  the fixed-dark disc that stays readable over any image in every
 *  palette — the accent-strong hover lifts it. */
export const TILE_ACTION_DARK =
  "grid place-items-center rounded-full bg-scrim/70 text-white transition-all hover:bg-accent-strong hover:text-accent-contrast";
/** Soft-accent icon/chip ground with the mandatory contrast hover lift
 *  (accent-soft -> accent-strong); callers compose their own shape — round
 *  discs, rounded tiles, chips. The chip-shaped halves live as
 *  CHIP_ACCENT_SOFT(+_SM). */
export const TILE_ACCENT_SOFT =
  "bg-accent-soft text-accent transition-colors hover:bg-accent-strong hover:text-accent-contrast";

export const TILE_CENTER_ACTION = `${TILE_ACTION_DARK} size-12 hover:scale-105`;
export const TILE_CLOSE_ACTION = `${TILE_ACTION_DARK} size-7 hover:text-accent-contrast`;

// ---------------------------------------------------------------- badges
// (the status tier: chips that read state, not action — interactive
// pills stay in the CHIP_* families above; tone × variant resolves in
// the Badge component over this matrix.)

/** Badge base shape: the 12px inline status floor (same metrics as the
 *  CHIP_*_SM tier) */
export const BADGE = "inline-flex min-h-6 items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium";

export const BADGE_SOFT_NEUTRAL = "bg-surface-2 text-ink-2";
export const BADGE_SOFT_ACCENT = "bg-accent-soft text-accent";
export const BADGE_SOFT_OK = "bg-ok/10 text-ok";
export const BADGE_SOFT_DANGER = "bg-danger/10 text-danger";
export const BADGE_SOFT_WARNING = "bg-warning/10 text-warning";

export const BADGE_SOLID_NEUTRAL = "bg-ink text-bg";
export const BADGE_SOLID_ACCENT = "bg-accent-strong text-accent-contrast";
export const BADGE_SOLID_OK = "bg-ok text-white";
export const BADGE_SOLID_DANGER = "bg-danger text-white";
export const BADGE_SOLID_WARNING = "bg-warning text-white";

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
/** The assistant's answer face (hairline + page ground) */
export const BUBBLE_PAPER = "border border-line bg-bg leading-6";
/** Delegated sub-agent chip (think rows / call rows / pending rows) */
export const AGENT_CHIP =
  "inline-flex shrink-0 items-center rounded-full border border-accent/40 bg-accent-soft px-1.5 text-micro text-accent";

/* ---- results-area vocabulary (the AI surfaces' shared fragments) ---- */

/** Responsive variant of SCROLLBAR_NONE: the hidden-scrollbar swipe
 *  behaviour kicks in from `sm:` up (below it the row wraps). */
export const SCROLLBAR_NONE_SM = "sm:[scrollbar-width:none] sm:[&::-webkit-scrollbar]:hidden";

/** Multi-part meta row that swipes horizontally on overflow (children
 *  never shrink).  Callers add their own gap and text size.  (The
 *  package's own META_ROW above is the wrapping variant — the swipe one
 *  kept its ZJSearch-era name there.) */
export const META_ROW_SWIPE = `flex items-center overflow-x-auto whitespace-nowrap [&>*]:shrink-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`;

/** Tiny meta chip (engine pills, mono tokens, tag pills): min-h-6 keeps
 *  every chip a 24px touch target without changing the 12px type tier. */
export const CHIP_TOUCH =
  "inline-flex min-h-6 items-center gap-1 rounded-full bg-surface-2 px-2 py-0.5 transition-colors";

/** Mono-token variant of CHIP_TOUCH (IPs, digests, language pairs). */
export const MONO_CHIP_TOUCH = `${CHIP_TOUCH} font-mono text-xs text-ink-2`;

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

/** Destructive action button: the danger sibling of BTN_OUTLINE — the
 *  outlined pill on the danger ground (h-10 control tier, like
 *  BTN_PRIMARY/OUTLINE/GHOST). */
export const BTN_DANGER =
  "inline-flex h-10 items-center gap-2 rounded-full border border-danger/60 bg-danger/10 px-5 text-sm font-medium text-[color:color-mix(in_oklab,var(--danger)_82%,var(--ink))] transition-colors hover:bg-danger/20 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.97]";
