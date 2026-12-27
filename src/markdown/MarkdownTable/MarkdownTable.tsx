import {
  type CSSProperties,
  memo,
  type ReactNode,
  type UIEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { CopyButton } from "../../elements/CopyButton/CopyButton.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { MD } from "../md.ts";

export interface MarkdownTableLabels {
  /** Idle button label (defaults to `t("copy.markdown")`) */
  copyTable?: string;
  /** Confirmation label during the copied feedback window (defaults to `t("copy.copied")`) */
  copied?: string;
}

export interface MarkdownTableProps {
  children?: ReactNode;
  /** HAST `table` element handed down by react-markdown (`passNode` is on) */
  node?: unknown;
  labels?: MarkdownTableLabels;
  className?: string;
  style?: CSSProperties;
}

type Align = "left" | "center" | "right" | null;

interface CellData {
  text: string;
  align: Align;
}

const EMPTY_CELL: CellData = { text: "", align: null };

interface HastElementLike {
  type: string;
  tagName: string;
  properties?: Record<string, unknown>;
  children?: unknown[];
}

function asElement(node: unknown, tagName?: string): HastElementLike | null {
  if (node === null || typeof node !== "object") return null;
  const n = node as { type?: unknown; tagName?: unknown; properties?: unknown; children?: unknown };
  if (n.type !== "element" || typeof n.tagName !== "string") return null;
  if (tagName !== undefined && n.tagName.toLowerCase() !== tagName.toLowerCase()) return null;
  return {
    type: "element",
    tagName: n.tagName.toLowerCase(),
    properties:
      n.properties !== null && typeof n.properties === "object" ? (n.properties as Record<string, unknown>) : undefined,
    children: Array.isArray(n.children) ? n.children : undefined,
  };
}

function elementChildren(node: HastElementLike, tagName?: string): HastElementLike[] {
  const out: HastElementLike[] = [];
  for (const child of node.children ?? []) {
    const el = asElement(child, tagName);
    if (el) out.push(el);
  }
  return out;
}

function rowCells(row: HastElementLike): HastElementLike[] {
  return (row.children ?? [])
    .map((child) => asElement(child))
    .filter((el): el is HastElementLike => el !== null && (el.tagName === "th" || el.tagName === "td"));
}

function normalizeAlign(value: unknown): Align {
  if (typeof value !== "string") return null;
  const v = value.trim().toLowerCase();
  return v === "left" || v === "center" || v === "right" ? v : null;
}

/** CommonMark code-span encoding: N backticks where N exceeds the longest
 *  backtick run inside the content; pad with spaces when content starts or
 *  ends with a backtick. */
function encodeInlineCode(text: string): string {
  let longestRun = 0;
  for (const run of text.match(/`+/g) ?? []) longestRun = Math.max(longestRun, run.length);
  const fence = "`".repeat(longestRun + 1);
  const needsPad = text.startsWith("`") || text.endsWith("`");
  const body = needsPad ? ` ${text} ` : text;
  return `${fence}${body}${fence}`;
}

function hastPlainText(node: unknown): string {
  if (node === null || typeof node !== "object") return "";
  const n = node as { type?: unknown; value?: unknown; children?: unknown };
  if (n.type === "text") return typeof n.value === "string" ? n.value : "";
  if (Array.isArray(n.children)) return n.children.map(hastPlainText).join("");
  return "";
}

function renderHastInline(node: unknown): string {
  if (node === null || typeof node !== "object") return "";
  const n = node as {
    type?: unknown;
    tagName?: unknown;
    value?: unknown;
    properties?: Record<string, unknown>;
    children?: unknown;
  };
  if (n.type === "text") return typeof n.value === "string" ? n.value : "";
  if (n.type !== "element" || typeof n.tagName !== "string") return "";
  const children = Array.isArray(n.children) ? n.children : [];
  if (n.tagName.toLowerCase() === "br") return "<br>";
  if (n.tagName.toLowerCase() === "code") {
    return encodeInlineCode(children.map(hastPlainText).join(""));
  }
  const inner = children.map(renderHastInline).join("");
  switch (n.tagName.toLowerCase()) {
    case "strong":
    case "b":
      return inner ? `**${inner}**` : "";
    case "em":
    case "i":
      return inner ? `*${inner}*` : "";
    case "del":
    case "s":
      return inner ? `~~${inner}~~` : "";
    case "a": {
      const href = n.properties?.href;
      return typeof href === "string" && href ? `[${inner}](${href})` : inner;
    }
    case "img": {
      const src = n.properties?.src;
      const alt = n.properties?.alt;
      return typeof src === "string" && src ? `![${typeof alt === "string" ? alt : ""}](${src})` : "";
    }
    default:
      return inner;
  }
}

function escapeCell(text: string): string {
  return text.replaceAll("|", "\\|").replace(/\r?\n/g, "<br>").trim();
}

function readHastAlign(cell: HastElementLike | undefined): Align {
  if (!cell?.properties) return null;
  const style = cell.properties.style;
  if (typeof style === "string") {
    const m = /text-align\s*:\s*(left|center|right)\b/i.exec(style);
    const fromStyle = normalizeAlign(m?.[1]);
    if (fromStyle) return fromStyle;
  } else if (style !== null && typeof style === "object") {
    const fromStyle = normalizeAlign((style as Record<string, unknown>).textAlign);
    if (fromStyle) return fromStyle;
  }
  return normalizeAlign(cell.properties.align);
}

function alignToDivider(align: Align): string {
  switch (align) {
    case "center":
      return ":---:";
    case "left":
      return ":---";
    case "right":
      return "---:";
    default:
      return "---";
  }
}

function formatTable(header: CellData[], body: CellData[][]): string {
  let columnCount = header.length;
  for (const row of body) {
    if (row.length > columnCount) columnCount = row.length;
  }
  if (columnCount === 0) return "";

  const pad = (cells: CellData[]): CellData[] => Array.from({ length: columnCount }, (_, i) => cells[i] ?? EMPTY_CELL);

  const headerCells = pad(header);
  const bodyRows = body.map(pad);
  const aligns = headerCells.map((cell, i) => cell.align ?? bodyRows[0]?.[i]?.align ?? null);

  const headerLine = `| ${headerCells.map((c) => c.text).join(" | ")} |`;
  const dividerLine = `| ${aligns.map(alignToDivider).join(" | ")} |`;
  const bodyLines = bodyRows.map((row) => `| ${row.map((c) => c.text).join(" | ")} |`);
  return [headerLine, dividerLine, ...bodyLines].join("\n");
}

/** Serialize a HAST `table` element into a GFM Markdown table. Returns `""`
 *  when `tableNode` is not a HAST `table` element (caller falls back to DOM). */
export function hastTableToMarkdown(tableNode: unknown): string {
  const table = asElement(tableNode, "table");
  if (!table) return "";

  const sectionRows = (tag: string): HastElementLike[] =>
    elementChildren(table, tag).flatMap((section) => elementChildren(section, "tr"));
  const theadRows = sectionRows("thead");
  const tbodyRows = sectionRows("tbody");
  const tfootRows = sectionRows("tfoot");
  const directRows = elementChildren(table, "tr");

  let headerRow: HastElementLike | undefined;
  let bodyRowNodes: HastElementLike[];
  if (theadRows.length > 0) {
    headerRow = theadRows[0];
    bodyRowNodes = [...theadRows.slice(1), ...directRows, ...tbodyRows, ...tfootRows];
  } else if (directRows.length > 0) {
    headerRow = directRows[0];
    bodyRowNodes = [...directRows.slice(1), ...tbodyRows, ...tfootRows];
  } else if (tbodyRows.length > 0 && rowCells(tbodyRows[0] as HastElementLike).some((c) => c.tagName === "th")) {
    headerRow = tbodyRows[0];
    bodyRowNodes = [...tbodyRows.slice(1), ...tfootRows];
  } else {
    bodyRowNodes = [...tbodyRows, ...tfootRows];
  }

  const header: CellData[] = headerRow
    ? rowCells(headerRow).map((c) => ({ text: escapeCell(renderHastInline(c)), align: readHastAlign(c) }))
    : [];
  const body = bodyRowNodes.map((row) =>
    rowCells(row).map((c) => ({ text: escapeCell(renderHastInline(c)), align: readHastAlign(c) })),
  );
  return formatTable(header, body);
}

function renderDomInline(node: ChildNode): string {
  if (node.nodeType === 3) return node.nodeValue ?? "";
  if (node.nodeType !== 1 || !(node instanceof HTMLElement)) return "";
  const tag = node.tagName;
  if (tag === "BR") return "<br>";
  if (tag === "CODE") return encodeInlineCode(node.textContent ?? "");
  const inner = Array.from(node.childNodes).map(renderDomInline).join("");
  switch (tag) {
    case "STRONG":
    case "B":
      return inner ? `**${inner}**` : "";
    case "EM":
    case "I":
      return inner ? `*${inner}*` : "";
    case "DEL":
    case "S":
      return inner ? `~~${inner}~~` : "";
    case "A": {
      const href = node.getAttribute("href");
      return href ? `[${inner}](${href})` : inner;
    }
    case "IMG": {
      const src = node.getAttribute("src");
      return src ? `![${node.getAttribute("alt") ?? ""}](${src})` : "";
    }
    default:
      return inner;
  }
}

function domRowsIn(section: Element): HTMLTableRowElement[] {
  return Array.from(section.children).filter((el): el is HTMLTableRowElement => el.tagName === "TR");
}

/** Fallback serializer reading the rendered `<table>` DOM when `node` is
 *  absent or not a standard HAST element. */
function domTableToMarkdown(table: HTMLTableElement): string {
  const sectionRows = (tag: string): HTMLTableRowElement[] =>
    Array.from(table.children)
      .filter((el) => el.tagName === tag)
      .flatMap((el) => domRowsIn(el));
  const theadRows = sectionRows("THEAD");
  const tbodyRows = sectionRows("TBODY");
  const tfootRows = sectionRows("TFOOT");
  const directRows = domRowsIn(table);

  const hasTh = (row: HTMLTableRowElement | undefined) =>
    row ? Array.from(row.cells).some((c) => c.tagName === "TH") : false;

  let headerRow: HTMLTableRowElement | undefined;
  let bodyRowEls: HTMLTableRowElement[];
  if (theadRows.length > 0) {
    headerRow = theadRows[0];
    bodyRowEls = [...theadRows.slice(1), ...directRows, ...tbodyRows, ...tfootRows];
  } else if (directRows.length > 0) {
    headerRow = directRows[0];
    bodyRowEls = [...directRows.slice(1), ...tbodyRows, ...tfootRows];
  } else if (tbodyRows.length > 0 && hasTh(tbodyRows[0])) {
    headerRow = tbodyRows[0];
    bodyRowEls = [...tbodyRows.slice(1), ...tfootRows];
  } else {
    bodyRowEls = [...tbodyRows, ...tfootRows];
  }

  const cellData = (row: HTMLTableRowElement | undefined): CellData[] =>
    row
      ? Array.from(row.cells).map((cell) => ({
          text: escapeCell(Array.from(cell.childNodes).map(renderDomInline).join("")),
          align: normalizeAlign(cell.style.textAlign) ?? normalizeAlign(cell.getAttribute("align")),
        }))
      : [];

  return formatTable(cellData(headerRow), bodyRowEls.map(cellData));
}

const COPY_BUTTON_BASE =
  "absolute end-2 top-2 z-10 bg-surface text-ink-2 shadow-card transition-opacity dur-base hover:text-ink";
const COPY_BUTTON_IDLE =
  "pointer-events-none opacity-0 group-hover/table:pointer-events-auto group-hover/table:opacity-100 group-focus-within/table:pointer-events-auto group-focus-within/table:opacity-100 focus-visible:pointer-events-auto focus-visible:opacity-100 [@media(pointer:coarse)]:pointer-events-auto [@media(pointer:coarse)]:opacity-100";

/** Editorial markdown table: wide tables scroll horizontally inside their
 *  own frame (`MD.tableWrap`) instead of widening the page; the copy capsule
 *  lives on the non-scrolling outer wrapper so it never scrolls away. Cut
 *  inline edges carry an alpha-only `mask-image` scroll cue (only on edges with
 *  hidden overflow — zero overlay element or glass on reading text) and a
 *  token-colored thin scrollbar. */
export const MarkdownTable = memo(function MarkdownTable({
  children,
  node,
  labels,
  className,
  style,
}: MarkdownTableProps) {
  const t = useZjT();
  const tableRef = useRef<HTMLTableElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const nodeRef = useRef<unknown>(node);
  nodeRef.current = node;
  const [edges, setEdges] = useState({ start: false, end: false, rtl: false });

  const readEdges = useCallback((el: HTMLDivElement) => {
    const offset = Math.abs(el.scrollLeft);
    const maxOffset = Math.max(0, el.scrollWidth - el.clientWidth);
    return {
      start: offset > 4,
      end: maxOffset - offset > 4,
      rtl: getComputedStyle(el).direction === "rtl",
    };
  }, []);

  const measure = useCallback(() => {
    const el = wrapRef.current;
    if (el) setEdges(readEdges(el));
  }, [readEdges]);

  useEffect(() => {
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    if (wrapRef.current) observer.observe(wrapRef.current);
    if (tableRef.current) observer.observe(tableRef.current);
    return () => observer.disconnect();
  }, [measure]);

  const onScroll = (event: UIEvent<HTMLDivElement>) => {
    setEdges(readEdges(event.currentTarget));
  };

  const idleLabel = labels?.copyTable ?? t("copy.markdown");
  const doneLabel = labels?.copied ?? t("copy.copied");

  const direction = edges.rtl ? "to left" : "to right";
  const maskImage =
    edges.start || edges.end
      ? `linear-gradient(${direction}, ${
          edges.start ? "transparent 0, black 18px" : "black 0"
        }, ${edges.end ? "black calc(100% - 18px), transparent 100%" : "black 100%"})`
      : undefined;
  const edgeCue = edges.start ? (edges.end ? "both" : "start") : edges.end ? "end" : undefined;

  return (
    <div className="group/table relative">
      <CopyButton
        className={cn(COPY_BUTTON_BASE, COPY_BUTTON_IDLE)}
        copiedLabel={doneLabel}
        label={idleLabel}
        size="sm"
        style={{ transitionProperty: "opacity, transform" }}
        value={() => {
          const fromHast = hastTableToMarkdown(nodeRef.current);
          if (fromHast) return fromHast;
          return tableRef.current ? domTableToMarkdown(tableRef.current) : "";
        }}
      />
      <div
        ref={wrapRef}
        data-edge-cue={edgeCue}
        className={cn(MD.tableWrap, "[scrollbar-width:thin] [scrollbar-color:var(--line)_transparent]")}
        onScroll={onScroll}
        style={{ maskImage, WebkitMaskImage: maskImage }}
      >
        <table ref={tableRef} className={cn(MD.table, className)} style={style}>
          {children}
        </table>
      </div>
    </div>
  );
});
