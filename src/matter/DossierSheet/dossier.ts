// Dossier sheet model: a sealed-file body (decrypted Markdown compiled to a
// flat run of HTML blocks) chunked into the designed layout. Client-side —
// DOMParser is the parser. Everything is read structurally (element types),
// never by matching copy, so the content stays free of layout hints.
// Authoring contract (the ZJBlog resume, family-wide):
//   - everything before the first h2 is the letterhead: an optional portrait
//     img, then the name and headline paragraphs, a paragraph of code spans
//     (quick-fact chips), a blockquote (positioning statement), a ul (contact
//     lines) and a two-row table (stats: figures over captions);
//   - a quick-fact chip or a contact line may name an icon: the registered
//     icon name goes in front of the chip text ("cake 2000-03-27",
//     "briefcase 2021-07" — dated chips render the number computed from
//     today) or, for a contact line, in a leading code span; anything else
//     stays plain text;
//   - every h2 opens a section; "Title · LABEL" splits into title + eyebrow;
//   - an optional HTML comment `<!-- layout: kind[/variant] -->` immediately
//     before or after a section's h2 picks that section's layout independently
//     (sections stay separate MD segments — the same content kind can pick
//     different layouts in two sections). Kinds: cards, timeline, ledger,
//     chips, prose, quote. Explicit-layout sections never merge into shared
//     compact bands; unlabelled consecutive entry-less sections still pair up
//     (at most two per compact band);
//   - a section holding h3 entries takes the full width (the paragraph right
//     after an entry heading is its meta line: "role · 2026.05 – now");
//   - inside a section a dl reads as term/description rows, a list of bare
//     code spans as chips, and a list whose items carry a nested list as
//     labelled chip groups; anything else is article prose.

/** Icons an author may name in front of a quick fact or a contact line —
 *  lucide names in kebab-case, plus the `github` and `wechat` brand marks
 *  (simple-icons glyphs — lucide ships no brand marks). The view renders
 *  each name through its matching icon; a leading word outside this list
 *  stays part of the text. */
export const DOSSIER_ICON_NAMES = [
  "cake",
  "briefcase",
  "graduation-cap",
  "map-pin",
  "calendar-clock",
  "house",
  "flag",
  "phone",
  "mail",
  "message-circle",
  "github",
  "wechat",
] as const;
export type DossierIconName = (typeof DOSSIER_ICON_NAMES)[number];

export interface DossierPhoto {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

/** One figure of the stats strip ("6" years over "work experience") */
export interface DossierStat {
  /** Inline HTML */
  value: string;
  /** Inline HTML */
  label: string;
}

/** A quick-fact chip: its text plus the icon named in front of it, if any */
export interface DossierFact {
  icon?: DossierIconName;
  /** Inline HTML */
  text: string;
}

/** A contact line, with the icon its leading code span named, if any */
export interface DossierContact {
  icon?: DossierIconName;
  /** Inline HTML */
  html: string;
}

export interface DossierLetterhead {
  photo?: DossierPhoto;
  /** Plain text */
  name: string;
  /** Inline HTML */
  headline?: string;
  facts: DossierFact[];
  /** Inline HTML */
  statement?: string;
  contacts: DossierContact[];
  stats: DossierStat[];
}

export interface DossierDef {
  /** Inline HTML */
  term: string;
  /** One line of description per entry — a term may carry several (a school
   *  with two dated roles, for instance) */
  desc: string[];
}

export interface DossierChipGroup {
  /** Inline HTML */
  label?: string;
  items: string[];
}

export type DossierBlock =
  | { kind: "prose"; html: string }
  | { kind: "defs"; items: DossierDef[] }
  | { kind: "chips"; groups: DossierChipGroup[] };

export interface DossierEntry {
  /** Inline HTML */
  title: string;
  /** Date range ("2026.05 – now") */
  period?: string;
  /** Role or organisation named on the meta line */
  context?: string;
  /** Body blocks (dated roles, achievement bullets, prose) — the same
   *  structural reader as the section lead, so a definition list inside an
   *  entry renders as the sheet's term/description rows rather than raw HTML */
  blocks: DossierBlock[];
}

export type DossierLayoutKind = "cards" | "timeline" | "ledger" | "chips" | "prose" | "quote";

const DOSSIER_LAYOUT_KINDS: readonly string[] = ["cards", "timeline", "ledger", "chips", "prose", "quote"];

/** Parse the payload of a `<!-- layout: kind[/variant] -->` comment (null for
 *  other comments or unknown kinds — unknown layouts degrade safely to auto). */
export function parseDossierLayoutComment(text: string): { layout: DossierLayoutKind; variant?: string } | null {
  const match = /^\s*layout\s*:\s*([a-z]+)(?:\/([\w-]+))?\s*$/i.exec(text);
  if (!match) return null;
  const kind = (match[1] ?? "").toLowerCase();
  if (!DOSSIER_LAYOUT_KINDS.includes(kind)) return null;
  return { layout: kind as DossierLayoutKind, ...(match[2] ? { variant: match[2] } : {}) };
}

export interface DossierSection {
  /** Plain text */
  title: string;
  /** Eyebrow label (plain text) */
  en?: string;
  /** Blocks before the first entry */
  blocks: DossierBlock[];
  entries: DossierEntry[];
  /** Explicit layout chosen by `<!-- layout: kind[/variant] -->` (absent = auto) */
  layout?: DossierLayoutKind;
  /** Optional variant after `/` in the layout directive */
  variant?: string;
  /** Sequential 1-based position label ("01", "02") assigned by the parser */
  index?: string;
  /** Raw section-body HTML (before blocks split) — the `prose` layout renders
   *  this single segment straight through the Markdown/prose renderer */
  bodyHtml?: string;
}

/** Layout band: `custom` is one standalone explicit-layout section; `compact`
 *  pairs up to two auto entry-less sections side by side; `narrative` is a
 *  section with entries (or auto full-width section). `grid` marks entries
 *  short enough to sit two abreast. */
export type DossierBand =
  | { kind: "compact"; sections: DossierSection[] }
  | { kind: "narrative"; index: string; section: DossierSection; grid: boolean }
  | { kind: "custom"; index: string; section: DossierSection };

export interface DossierSheet {
  letterhead: DossierLetterhead;
  bands: DossierBand[];
}

const LABEL_SEPARATOR = " · ";
/** A period part starts with a four-digit year ("2026.05 – …") */
const PERIOD = /^\d{4}\.\d{2}/;
/** Lists and tables inside an entry body mean achievements, not a one-liner */
const RICH_BODY = /<(ul|ol|table)\b/i;

/** Heading text -> title + eyebrow label (the part after the separator). */
function splitTitle(text: string): { title: string; en?: string } {
  const at = text.lastIndexOf(LABEL_SEPARATOR);
  return at === -1 ? { title: text } : { title: text.slice(0, at), en: text.slice(at + LABEL_SEPARATOR.length).trim() };
}

function readPhoto(el: HTMLElement): DossierPhoto {
  const dimension = (name: string): number | undefined => {
    const value = Number(el.getAttribute(name));
    return value > 0 ? value : undefined;
  };
  const width = dimension("width");
  const height = dimension("height");
  return {
    src: el.getAttribute("src") ?? "",
    alt: el.getAttribute("alt") ?? "",
    ...(width !== undefined ? { width } : {}),
    ...(height !== undefined ? { height } : {}),
  };
}

function children<T extends Element>(el: Element, selector: string): T[] {
  const scoped = selector
    .split(",")
    .map((part) => `:scope > ${part.trim()}`)
    .join(", ");
  return Array.from(el.querySelectorAll(scoped)) as T[];
}

/** The registered icon a text opens with, when it names one (its first word). */
function readIcon(text: string): DossierIconName | undefined {
  const name = text.trim().split(/\s/, 1)[0] ?? "";
  return (DOSSIER_ICON_NAMES as readonly string[]).includes(name) ? (name as DossierIconName) : undefined;
}

/** A list item that is exactly one code span reads as that span's text. */
function chipText(li: HTMLElement): string {
  const code = li.firstElementChild;
  return li.children.length === 1 && code instanceof HTMLElement && code.tagName === "CODE"
    ? code.innerHTML
    : li.innerHTML;
}

const isChipItem = (li: HTMLElement): boolean => li.children.length === 1 && li.firstElementChild?.tagName === "CODE";

function readChipGroup(li: HTMLElement): DossierChipGroup {
  const copy = li.cloneNode(true) as HTMLElement;
  for (const nested of children<HTMLElement>(copy, "ul, ol")) {
    nested.remove();
  }
  const label = copy.innerHTML.trim();
  const items = children<HTMLElement>(li, "ul, ol").flatMap((nested) =>
    children<HTMLElement>(nested, "li").map(chipText),
  );
  return { ...(label ? { label } : {}), items };
}

/** Section/entry body -> typed blocks; neighbouring plain blocks share one prose run. */
function readBlocks(nodes: HTMLElement[]): DossierBlock[] {
  const blocks: DossierBlock[] = [];
  let prose = "";
  const flush = (): void => {
    if (prose !== "") {
      blocks.push({ kind: "prose", html: prose });
      prose = "";
    }
  };
  for (const el of nodes) {
    const items = el.tagName === "UL" ? children<HTMLElement>(el, "li") : [];
    if (el.tagName === "DL") {
      flush();
      const defs: DossierDef[] = [];
      let current: DossierDef | undefined;
      for (const child of Array.from(el.children)) {
        if (child.tagName === "DT") {
          current = { term: child.innerHTML.trim(), desc: [] };
          defs.push(current);
        } else if (child.tagName === "DD" && current) {
          current.desc.push(child.innerHTML.trim());
        }
      }
      blocks.push({ kind: "defs", items: defs });
    } else if (items.length > 0 && children(el, "li > ul, li > ol").length > 0) {
      flush();
      blocks.push({ kind: "chips", groups: items.map(readChipGroup) });
    } else if (items.length > 0 && items.every(isChipItem)) {
      flush();
      blocks.push({ kind: "chips", groups: [{ items: items.map(chipText) }] });
    } else {
      prose += el.outerHTML;
    }
  }
  flush();
  return blocks;
}

/** The paragraph right after an entry heading is its meta line ("role ·
 *  2022.11 – 2026.03") only when it names a period — a dated range is what
 *  tells a meta line apart from the entry's first paragraph. */
function readMeta(el: HTMLElement): Pick<DossierEntry, "context" | "period"> {
  const parts = (el.textContent ?? "")
    .split(LABEL_SEPARATOR)
    .map((part) => part.trim())
    .filter((part) => part !== "");
  const period = parts.find((part) => PERIOD.test(part));
  if (period === undefined) {
    return {};
  }
  const context = parts.filter((part) => part !== period).join(LABEL_SEPARATOR);
  return { period, ...(context ? { context } : {}) };
}

function readStats(table: HTMLTableElement): DossierStat[] {
  const [figures, captions] = Array.from(table.rows);
  if (!figures || !captions) {
    return [];
  }
  return Array.from(figures.cells).map((cell, i) => ({
    value: cell.innerHTML.trim(),
    label: captions.cells[i]?.innerHTML.trim() ?? "",
  }));
}

/** A paragraph made of code spans only is the quick-fact chip row; a chip
 *  names its icon with the word in front of its text ("cake 26"). */
function readFacts(el: HTMLElement): DossierFact[] | null {
  const codes = Array.from(el.children).filter((child) => child.tagName === "CODE");
  if (codes.length < 2 || codes.length !== el.children.length) {
    return null;
  }
  return codes.map((code) => {
    const html = code.innerHTML.trim();
    const icon = readIcon(html);
    // The name is plain ASCII, so it offsets the same way in text and HTML
    return { ...(icon ? { icon } : {}), text: icon ? html.slice(icon.length).trim() : html };
  });
}

/** A contact line names its icon with a leading code span. */
function readContact(li: HTMLElement): DossierContact {
  const lead = li.firstElementChild;
  const icon = lead?.tagName === "CODE" ? readIcon(lead.textContent ?? "") : undefined;
  if (icon === undefined) {
    return { html: li.innerHTML };
  }
  const copy = li.cloneNode(true) as HTMLElement;
  copy.firstElementChild?.remove();
  return { icon, html: copy.innerHTML.trim() };
}

function readLetterhead(el: HTMLElement, letterhead: DossierLetterhead): void {
  if (el.tagName === "UL") {
    letterhead.contacts.push(...children<HTMLElement>(el, "li").map(readContact));
    return;
  }
  if (el.tagName === "BLOCKQUOTE") {
    letterhead.statement ??= el.querySelector("p")?.innerHTML ?? el.innerHTML;
    return;
  }
  // A raw <img> line compiles to a top-level image, an inline one to a
  // paragraph wrapping only that image — both are the portrait
  const portrait = el.tagName === "IMG" ? el : el.tagName === "P" ? el.querySelector("img") : null;
  if (portrait) {
    letterhead.photo ??= readPhoto(portrait);
    return;
  }
  const table = el.tagName === "TABLE" ? el : el.firstElementChild;
  if (table instanceof HTMLTableElement) {
    letterhead.stats = readStats(table);
    return;
  }
  if (el.tagName === "P") {
    if (letterhead.name === "") {
      letterhead.name = (el.textContent ?? "").trim();
      return;
    }
    letterhead.headline ??= el.innerHTML;
    letterhead.facts = readFacts(el) ?? letterhead.facts;
  }
}

/** Parse the compiled Markdown body of a sealed file into the dossier sheet. */
export function parseDossierSheet(html: string): DossierSheet {
  const doc = new DOMParser().parseFromString(html, "text/html");
  const letterhead: DossierLetterhead = { name: "", facts: [], contacts: [], stats: [] };
  const sections: DossierSection[] = [];
  const bands: DossierBand[] = [];
  let section: DossierSection | null = null;
  let lead: HTMLElement[] = [];
  let entry: DossierEntry | null = null;
  let entryNodes: HTMLElement[] = [];
  // Past the header zone a list/table starts the achievements: the meta line, if any,
  // comes before it (a note such as a blockquote may sit ahead of the meta line)
  let entryHasBlock = false;
  // Layout comment placement support: `<!-- layout: … -->` either right BEFORE
  // the target <h2> or immediately AFTER it (before any body element).
  let afterH2 = false;
  let pendingLayout: { layout: DossierLayoutKind; variant?: string } | undefined;

  const closeLead = (): void => {
    if (section) {
      section.blocks = readBlocks(lead);
      section.bodyHtml = lead.map((el) => el.outerHTML).join("");
    }
    lead = [];
  };

  const closeEntry = (): void => {
    if (entry) {
      entry.blocks = readBlocks(entryNodes);
    }
    entryNodes = [];
    entryHasBlock = false;
  };

  // HTML5 tree construction parks a comment at character 0 (before <html>) on
  // the Document node outside <body> — include non-body comments (they are
  // leading comments before the first section) alongside body child nodes.
  const outerComments: Node[] = [];
  const commentWalker = doc.createTreeWalker(doc, 128); // NodeFilter.SHOW_COMMENT
  for (let n = commentWalker.nextNode(); n; n = commentWalker.nextNode()) {
    if (!doc.body.contains(n)) outerComments.push(n);
  }
  const topNodes: Node[] = [...outerComments, ...Array.from(doc.body.childNodes)];

  for (const node of topNodes) {
    if (node.nodeType === 8) {
      const parsed = parseDossierLayoutComment((node as { data?: string }).data ?? "");
      if (parsed) {
        if (section && afterH2) {
          section.layout = parsed.layout;
          section.variant = parsed.variant;
        } else {
          pendingLayout = parsed;
        }
      }
      continue;
    }
    if (node.nodeType !== 1) continue;
    const el = node as HTMLElement;
    if (el.tagName === "H2") {
      closeEntry();
      closeLead();
      const { title, en } = splitTitle((el.textContent ?? "").trim());
      section = {
        title,
        ...(en ? { en } : {}),
        blocks: [],
        entries: [],
        ...(pendingLayout ? { layout: pendingLayout.layout, variant: pendingLayout.variant } : {}),
      };
      pendingLayout = undefined;
      afterH2 = true;
      sections.push(section);
      entry = null;
      continue;
    }
    afterH2 = false;
    if (section === null) {
      readLetterhead(el, letterhead);
      continue;
    }
    if (el.tagName === "H3") {
      closeEntry();
      closeLead();
      entry = { title: el.innerHTML, blocks: [] };
      section.entries.push(entry);
      continue;
    }
    if (entry && !entryHasBlock && entry.period === undefined && el.tagName === "P") {
      const meta = readMeta(el);
      if (meta.period !== undefined) {
        Object.assign(entry, meta);
        continue;
      }
    }
    if (entry) {
      if (["UL", "OL", "DL", "TABLE"].includes(el.tagName)) {
        entryHasBlock = true;
      }
      entryNodes.push(el);
    } else {
      lead.push(el);
    }
  }
  closeEntry();
  closeLead();

  let seq = 0;
  for (const item of sections) {
    seq += 1;
    const index = String(seq).padStart(2, "0");
    item.index = index;
    // An explicit layout directive gives the section its own standalone MD
    // band — never folded into a multi-section compact grid with neighbours.
    if (item.layout) {
      bands.push({ kind: "custom", index, section: item });
      continue;
    }
    if (item.entries.length === 0) {
      const last = bands[bands.length - 1];
      if (last?.kind === "compact" && last.sections.length < 2) {
        last.sections.push(item);
      } else {
        bands.push({ kind: "compact", sections: [item] });
      }
      continue;
    }
    const plain = (entry: DossierEntry): boolean =>
      entry.period === undefined &&
      entry.context === undefined &&
      entry.blocks.every((block) => block.kind === "prose") &&
      !RICH_BODY.test(entry.blocks.map((block) => (block.kind === "prose" ? block.html : "")).join(""));
    bands.push({
      kind: "narrative",
      index,
      section: item,
      grid: item.entries.length > 1 && item.entries.every(plain),
    });
  }
  return { letterhead, bands };
}
