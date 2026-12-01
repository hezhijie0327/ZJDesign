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
  "grid size-9 place-items-center rounded-full text-ink-2 transition-colors hover:bg-surface-2 hover:text-ink";

/** Card container: hairline border + surface background + soft warm shadow */
export const CARD = "rounded-2xl border border-line bg-surface shadow-card";

/** Card container + deepened shadow on hover */
export const CARD_HOVER = `${CARD} transition-shadow hover:shadow-pop`;

/** Divider-row list (no bordered shell; callers compose CARD + DIVIDE_LIST for a card shell) */
export const DIVIDE_LIST = "divide-y divide-line/70";

/** Compact list row (callers compose CARD + DIVIDE_LIST for a card shell) */
export const LIST_ROW =
  "group flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-surface-2 sm:gap-6 sm:px-6";

/** Primary action button (gold pill) */
export const BTN_PRIMARY =
  "inline-flex h-10 items-center gap-2 rounded-full bg-accent-strong px-5 text-sm font-semibold text-accent-contrast shadow-card transition-all hover:bg-accent-strong-hover hover:shadow-pop disabled:pointer-events-none disabled:opacity-50";

/** Secondary action button (outlined pill) */
export const BTN_OUTLINE =
  "inline-flex h-10 items-center gap-2 rounded-full border border-line bg-surface px-5 text-sm font-medium text-ink transition-colors hover:bg-surface-2 disabled:pointer-events-none disabled:opacity-50";

/** Tertiary action button (ghost pill: text only, hover lights the surface) */
export const BTN_GHOST =
  "inline-flex h-10 items-center gap-2 rounded-full px-5 text-sm font-medium text-ink-2 transition-colors hover:bg-surface-2 hover:text-ink disabled:pointer-events-none disabled:opacity-50";

/** Torn-edge paper strip button (pairs with the global .paper-strip background):
 *  the paper color is injected via [--strip:…], slightly tilted, lifted straight
 *  on hover. */
export const PAPER_STRIP =
  "paper-strip inline-flex h-10 items-center gap-2 px-5 text-sm font-medium text-ink transition-all hover:-translate-y-0.5 hover:rotate-0 active:translate-y-0";

/** Gold paper strip action (accent-strong face, tilts left; hover deepens the
 *  strip color) — combine with PAPER_STRIP */
export const STRIP_PRIMARY =
  "-rotate-1 text-accent-contrast [--strip:var(--accent-strong)] hover:[--strip:var(--accent-strong-hover)]";

/** Neutral paper strip action (surface face, tilts right; hover reads accent)
 *  — combine with PAPER_STRIP */
export const STRIP_PAPER = "rotate-1 [--strip:var(--surface)] hover:text-accent";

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

/** Input base: rounded field on the surface ground with an accent focus ring */
export const INPUT = "rounded-lg border border-line bg-surface px-3 text-sm transition-colors focus:ring-accent/30";

/** Floating panel (canvas chrome / overlay panels): tighter radius + pop shadow */
export const PANEL = "rounded-xl border border-line bg-surface shadow-pop";

/** Tape (paper-feel decoration): a translucent gold rectangle pressed over
 *  the paper edge; positioning / rotation / opacity come from the caller or
 *  the Tape component (seed physics). */
export const TAPE = "pointer-events-none absolute z-10 h-6 bg-accent-soft";

/** Ghost date watermark: hollow-outlined large mono digits (hollow-text),
 *  purely decorative so it must be aria-hidden; positional tweaks are applied
 *  by the consumer via cn (the parent needs overflow-x-clip to prevent
 *  small-screen overflow). */
export const GHOST_DATE =
  "hollow-text pointer-events-none absolute -top-5 right-0 select-none whitespace-nowrap font-mono text-[4.5rem] font-bold leading-none sm:-top-6 sm:text-[5.5rem]";

/** Page-level section shell (container + uniform vertical rhythm) */
export const SECTION = "container mx-auto px-4 py-14 sm:py-20";

/** Detail-page section shell (tighter rhythm for body pages) */
export const SECTION_DETAIL = "container mx-auto px-4 py-12 sm:py-16";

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
  "inline-flex h-7 items-center justify-center gap-1 whitespace-nowrap rounded-full px-3 text-xs font-medium transition-colors";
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
  "flex items-center gap-0.5 rounded-full border border-line/80 bg-bg/80 p-1 shadow-pop backdrop-blur-md";

/** Toolbar divider dot between action groups */
export const TOOLBAR_DIVIDER = "mx-0.5 h-5 w-px bg-line";

/** Status chip: mono, hairline, stage-safe. shrink-0: inside the chips pill
 *  the row scrolls horizontally instead of squeezing chips into two-line CJK
 *  wraps on narrow screens. */
export const STATUS_CHIP =
  "inline-flex h-6 shrink-0 items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 font-mono text-[11px] text-ink-2";

/** Modal shell: scrim + floating paper panel (family modal language) */
export const MODAL_SCRIM = "fixed inset-0 z-100 flex items-center justify-center bg-ink/30 px-4 backdrop-blur-[2px]";
export const MODAL_PANEL = "relative w-full overflow-hidden text-left";

/** Bottom sheet (mobile panels / keyboards) */
export const SHEET = "fixed inset-x-0 bottom-0 z-90 rounded-t-2xl border-t border-line bg-surface shadow-pop";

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
