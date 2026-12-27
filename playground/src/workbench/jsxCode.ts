// Pure JSX snippet formatting. Strings are ALWAYS escaped as string literals
// unless explicitly wrapped with jsxExpr() for trusted JSX/handler expressions.

import { sameModelValue } from "./model.ts";

export interface JsxExpr {
  readonly kind: "workbench-jsx-expr";
  readonly code: string;
}

/** Wrap an inner JS/JSX expression source (without outer braces), e.g. `<Link2 />` or `() => setOpen(false)`. */
export function jsxExpr(code: string): JsxExpr {
  return { kind: "workbench-jsx-expr", code };
}

function isJsxExpr(value: unknown): value is JsxExpr {
  if (typeof value !== "object" || value === null) return false;
  const v = value as { kind?: unknown; code?: unknown };
  return v.kind === "workbench-jsx-expr" && typeof v.code === "string";
}

/** In JSX string-literal attributes backslashes stay literal and & decodes entities, so only strict plain text goes bare. */
const SAFE_BARE_ATTR = /^[^"'\\&<>{}]*$/;

function hasControlChars(text: string): boolean {
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i);
    if (code < 32 || code === 127) return true;
  }
  return false;
}

function formatAttrValueText(value: string): string {
  return SAFE_BARE_ATTR.test(value) && !hasControlChars(value) ? `"${value}"` : `{${JSON.stringify(value)}}`;
}

/** Format a string child safely — expressions when JSX whitespace collapsing or syntax would change the text. */
export function formatJsxTextChild(text: string): string {
  const needsExpression =
    text.length === 0 || /^\s|\s$/.test(text) || / {2,}/.test(text) || /[<>&{}]/.test(text) || hasControlChars(text);
  return needsExpression ? `{${JSON.stringify(text)}}` : text;
}

export function formatJsxProp(name: string, value: unknown): string | null {
  if (value === undefined || value === null) return null;
  if (isJsxExpr(value)) return `${name}={${value.code}}`;
  if (typeof value === "boolean") return value ? name : `${name}={false}`;
  if (typeof value === "number") {
    if (!Number.isFinite(value)) throw new Error(`jsxCode: non-finite number for prop "${name}"`);
    return `${name}={${String(value)}}`;
  }
  if (typeof value === "string") return `${name}=${formatAttrValueText(value)}`;
  if (Array.isArray(value)) {
    if (!value.every((item) => typeof item === "string" || (typeof item === "number" && Number.isFinite(item)))) {
      throw new Error(`jsxCode: array prop "${name}" must contain only strings or finite numbers`);
    }
    const items = value.map((item) => JSON.stringify(item)).join(", ");
    return `${name}={[${items}]}`;
  }
  throw new Error(`jsxCode: prop "${name}" needs a primitive value or jsxExpr()`);
}

export interface FormatJsxPropsOptions {
  /** Props whose current value deep-equals (scalar/array) this entry are omitted. */
  defaults?: object;
  /** Always omitted (demo-owned layout wiring etc.). */
  omit?: readonly string[];
  /** Explicit leading prop order; remaining props keep object key order. */
  order?: readonly string[];
}

/** Formats non-omitted props as newline-separated two-space-indented JSX attribute lines. */
export function formatJsxProps(props: object, options?: FormatJsxPropsOptions): string {
  const record = props as Record<string, unknown>;
  const defaults = options?.defaults as Record<string, unknown> | undefined;
  const allKeys = Object.keys(record);
  let keys = allKeys;
  if (options?.order) {
    const orderSet = new Set(options.order);
    keys = [...options.order.filter((k) => allKeys.includes(k)), ...allKeys.filter((k) => !orderSet.has(k))];
  }
  const omitSet = new Set(options?.omit ?? []);
  const lines: string[] = [];
  for (const key of keys) {
    if (omitSet.has(key)) continue;
    const value = record[key];
    if (defaults && Object.hasOwn(defaults, key) && sameModelValue(value, defaults[key])) continue;
    const line = formatJsxProp(key, value);
    if (line !== null) lines.push(`  ${line}`);
  }
  return lines.join("\n");
}

export interface FormatJsxComponentOptions extends FormatJsxPropsOptions {
  /** Optional plain-text child — escaped via formatJsxTextChild, never raw HTML. */
  children?: string;
}

export function formatJsxComponent(tag: string, props: object, options?: FormatJsxComponentOptions): string {
  const attrs = formatJsxProps(props, options);
  if (options?.children === undefined || options.children === "") {
    return attrs ? `<${tag}\n${attrs}\n/>` : `<${tag} />`;
  }
  const open = attrs ? `<${tag}\n${attrs}>` : `<${tag}>`;
  return `${open}${formatJsxTextChild(options.children)}</${tag}>`;
}
