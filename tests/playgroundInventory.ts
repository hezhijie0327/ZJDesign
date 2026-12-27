// Shared inventory helper for playground coverage tests and manifest generation.
// Pure Node fs/path — runs both in Vitest and via `node` (Node 24 type stripping).

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

export function cleanCode(s: string): string {
  return s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
}

export function resolveSourceFile(p: string): string | null {
  if (fs.existsSync(p) && fs.statSync(p).isFile()) return p;
  for (const ext of [".ts", ".tsx", "/index.ts", "/index.tsx"]) {
    if (fs.existsSync(p + ext)) return p + ext;
  }
  return null;
}

interface NamedReExport {
  local: string;
  exported: string;
  from: string;
}

const reExportsCache = new Map<string, { named: NamedReExport[]; stars: string[] }>();
const symbolCache = new Map<string, { file: string; name: string } | null>();
const exportedNamesCache = new Map<string, Set<string>>();
const fileSourceCache = new Map<string, string>();

function readSourceCached(file: string): string {
  const hit = fileSourceCache.get(file);
  if (hit !== undefined) return hit;
  const s = fs.readFileSync(file, "utf8");
  fileSourceCache.set(file, s);
  return s;
}

function getReExports(file: string): { named: NamedReExport[]; stars: string[] } {
  const resolved = resolveSourceFile(path.resolve(file));
  if (!resolved) return { named: [], stars: [] };
  const cached = reExportsCache.get(resolved);
  if (cached) return cached;
  const s = cleanCode(readSourceCached(resolved));
  const named: NamedReExport[] = [];
  const stars: string[] = [];
  for (const m of s.matchAll(/export\s+(?:type\s+)?\{([\s\S]*?)\}\s*from\s*["']([^"']+)["']/g)) {
    for (const raw of m[1]!.split(",")) {
      const p = raw.trim();
      if (!p || /^type\b/.test(p)) continue;
      const seg = p.split(/\s+as\s+/);
      named.push({
        local: seg[0]!.trim(),
        exported: (seg[1] || seg[0])!.trim(),
        from: path.resolve(path.dirname(resolved), m[2]!),
      });
    }
  }
  for (const m of s.matchAll(/export\s*\*\s*from\s*["']([^"']+)["']/g)) {
    stars.push(path.resolve(path.dirname(resolved), m[1]!));
  }
  const result = { named, stars };
  reExportsCache.set(resolved, result);
  return result;
}

function collectExportedNames(entry: string, seen = new Set<string>()): Set<string> {
  const f = resolveSourceFile(entry);
  if (!f || seen.has(f)) return new Set();
  seen = new Set(seen);
  seen.add(f);
  const r = getReExports(f);
  const hit = exportedNamesCache.get(f);
  if (hit) return new Set(hit);
  const set = new Set(r.named.map((n) => n.exported));
  const s = cleanCode(readSourceCached(f));
  for (const m of s.matchAll(/export\s+(?:async\s+)?(?:function|const|let|class)\s+([A-Za-z0-9_$]+)/g)) set.add(m[1]!);
  for (const st of r.stars) {
    for (const n of collectExportedNames(st, new Set(seen))) set.add(n);
  }
  exportedNamesCache.set(f, set);
  return new Set(set);
}

function resolveSymbol(file: string, name: string, seen = new Set<string>()): { file: string; name: string } | null {
  const resolved = resolveSourceFile(file);
  if (!resolved) return null;
  const key = `${resolved}#${name}`;
  if (seen.size === 0 && symbolCache.has(key)) return symbolCache.get(key)!;
  if (seen.has(key)) return null;
  seen = new Set(seen);
  seen.add(key);
  const { named, stars } = getReExports(resolved);
  for (const n of named) {
    if (n.exported === name) {
      const result = resolveSymbol(n.from, n.local, seen) ?? { file: n.from, name: n.local };
      if (seen.size <= 1) symbolCache.set(key, result);
      return result;
    }
  }
  const s = cleanCode(readSourceCached(resolved));
  const direct =
    new RegExp(`export\\s+(?:async\\s+)?(?:function|const|let|class)\\s+${name}\\b`).test(s) ||
    new RegExp(`export\\s*\\{[^}]*\\b${name}\\b[^}]*\\}`).test(s);
  if (direct && !named.some((n) => n.exported === name)) {
    const result = { file: resolved, name };
    if (seen.size <= 1) symbolCache.set(key, result);
    return result;
  }
  for (const st of stars) {
    const r = resolveSymbol(st, name, seen);
    if (r) {
      if (seen.size <= 1) symbolCache.set(key, r);
      return r;
    }
  }
  if (seen.size <= 1) symbolCache.set(key, null);
  return null;
}

/** Resolve `return someHelper(...)` where the local or relative-imported helper itself renders JSX. */
function returnsJsxThroughHelper(slice: string, fromFile: string): boolean {
  const m = /\breturn\s+([A-Za-z_$][\w$]*)\s*\(/.exec(slice);
  if (!m?.[1]) return false;
  const helper = m[1];
  const src = cleanCode(readSourceCached(fromFile));
  const localSpan = extractFunctionSpan(src, helper);
  if (localSpan && /<[A-Za-z][A-Za-z0-9]*[\s/>]/.test(localSpan)) return true;
  for (const im of src.matchAll(/import\s*\{([^}]*)\}\s*from\s*["'](\.[^"']+)["']/g)) {
    for (const raw of im[1]!.split(",")) {
      const seg = raw.trim().split(/\s+as\s+/);
      const imported = seg[0]!.trim();
      const local = (seg[1] || seg[0])!.trim();
      if (local !== helper) continue;
      const target = resolveSourceFile(path.resolve(path.dirname(fromFile), im[2]!));
      if (!target) continue;
      const targetSrc = cleanCode(readSourceCached(target));
      const span = extractFunctionSpan(targetSrc, imported);
      if (span && /<[A-Za-z][A-Za-z0-9]*[\s/>]/.test(span)) return true;
    }
  }
  return false;
}

function matchingBracket(src: string, openIndex: number, open: string, close: string): number {
  let depth = 0;
  for (let i = openIndex; i < src.length; i++) {
    const c = src[i];
    if (c === open) depth++;
    else if (c === close) {
      depth--;
      if (depth === 0) return i;
    }
  }
  return src.length - 1;
}

/** Isolate a single top-level export declaration so sibling JSX in the file never leaks in. */
function declarationSlice(src: string, name: string): string {
  const re = new RegExp(`export\\s+(?:async\\s+)?function\\s+${name}\\b|export\\s+(?:const|let|class)\\s+${name}\\b`);
  const m = re.exec(src);
  if (!m) {
    const r2 = new RegExp(`(?:function\\s+${name}\\b|(?:const|let|class)\\s+${name}\\b)`);
    const mm = r2.exec(src);
    if (!mm) return "";
    const expStart = src.lastIndexOf("export ", mm.index);
    const st = expStart >= 0 ? expStart : mm.index;
    return src.slice(st, st + 12000).split(/\nexport\s+(?:function|const|type|interface)\s/)[0] ?? "";
  }
  const start = m.index;
  if (/\b(const|let)\b/.test(m[0])) {
    let p = 0;
    let b = 0;
    let c = 0;
    for (let i = start + m[0].length; i < src.length; i++) {
      const ch = src[i];
      if (ch === "(") p++;
      else if (ch === ")") p--;
      else if (ch === "[") b++;
      else if (ch === "]") b--;
      else if (ch === "{") c++;
      else if (ch === "}") c--;
      if (p <= 0 && b <= 0 && c <= 0 && ch === "\n") {
        const rest = src.slice(i + 1);
        if (/^(?:export\s|function\s+[A-Z]|const\s+[A-Z])/.test(rest)) return src.slice(start, i);
      }
    }
    return src.slice(start);
  }
  const pOpen = src.indexOf("(", m.index);
  const pClose = matchingBracket(src, pOpen, "(", ")");
  const bOpen = src.indexOf("{", pClose);
  if (bOpen < 0) return src.slice(start, start + 400);
  return src.slice(start, matchingBracket(src, bOpen, "{", "}") + 1);
}

export function walkFiles(d: string): string[] {
  return fs
    .readdirSync(d, { withFileTypes: true })
    .flatMap((e) =>
      e.isDirectory()
        ? e.name === "node_modules" || e.name === "dist" || e.name.startsWith(".")
          ? []
          : walkFiles(path.join(d, e.name))
        : [path.join(d, e.name)],
    );
}

interface RawComponent {
  key: string;
  name: string;
  localName: string;
  file: string;
  subpaths: string[];
}

let cachedComponents: PublicComponent[] | null = null;

export interface PublicComponent {
  key: string;
  name: string;
  /** Canonical token used in DemoEntry.components ("Button" or "results:Lightbox"). */
  token: string;
  localName: string;
  file: string;
  subpaths: string[];
}

function subpathEntry(sub: string): string | null {
  const exportsPkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8")) as {
    exports: Record<string, string | { import?: string }>;
  };
  const spec = exportsPkg.exports[sub];
  if (!spec) return null;
  const target = typeof spec === "string" ? spec : spec.import;
  if (!target) return null;
  const rel = target.replace("./dist/", "src/").replace(/\.mjs$/, "");
  const candidates = [rel.endsWith("index") ? `${rel}.ts` : `${rel}/index.ts`, `${rel}.ts`];
  return candidates.map((c) => path.join(ROOT, c)).find((c) => fs.existsSync(c)) ?? null;
}

/** Discover every public React component identity from package.json exports (excluding styles/tokens/node-crypto). */
export function getPublicComponents(): PublicComponent[] {
  if (cachedComponents) return cachedComponents;
  const map = new Map<string, RawComponent>();
  const subExportNames = new Map<string, Map<string, Set<string>>>(); // sub -> key -> exported names

  const exportKeys = Object.keys(
    (JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8")) as { exports: Record<string, unknown> })
      .exports,
  ).filter(
    (k) =>
      k.startsWith(".") && !k.includes("*") && !["./package.json", "./tokens", "./crypto/node", "./styles"].includes(k),
  );

  for (const sub of exportKeys) {
    const entry = subpathEntry(sub);
    if (!entry) continue;
    for (const exportedName of collectExportedNames(entry)) {
      if (!/^[A-Z]/.test(exportedName)) continue;
      if (exportedName === exportedName.toUpperCase() && exportedName.includes("_")) continue;
      const def = resolveSymbol(entry, exportedName);
      if (!def?.file.endsWith(".tsx")) continue;
      const src = cleanCode(fs.readFileSync(def.file, "utf8"));
      const slice = declarationSlice(src, def.name);
      const hasJsx =
        /(?:return|createPortal)\s*\(?\s*<(?:[A-Za-z>])|=>\s*\(?\s*<(?:[A-Za-z>])|createElement\s*\(|\bjsx\s*\(/.test(
          slice,
        ) ||
        (/\breturn\b/.test(slice) && /<[A-Z][A-Za-z0-9.]*/.test(slice)) ||
        returnsJsxThroughHelper(slice, def.file);
      if (!hasJsx) continue;
      if (/\.create(?:<[^>]+>)?\s*\(/.test(slice.slice(0, 140))) continue;
      if (/extends\s+(Error|Map|Set)\b/.test(slice.slice(0, 200))) continue;

      const key = `${path.relative(ROOT, def.file).replaceAll("\\", "/")}#${def.name}`;
      const shortSub = sub === "." ? "main" : sub.replace(/^\.\//, "");
      if (!map.has(key)) {
        map.set(key, { key, name: exportedName, localName: def.name, file: key.split("#")[0]!, subpaths: [shortSub] });
      } else if (!map.get(key)!.subpaths.includes(shortSub)) {
        map.get(key)!.subpaths.push(shortSub);
      }
      if (!subExportNames.has(sub)) subExportNames.set(sub, new Map());
      const byKey = subExportNames.get(sub)!;
      if (!byKey.has(key)) byKey.set(key, new Set());
      byKey.get(key)!.add(exportedName);
    }
  }

  const mainNames = subExportNames.get(".") ?? new Map<string, Set<string>>();
  const out: PublicComponent[] = [];
  for (const raw of map.values()) {
    const mainSet = mainNames.get(raw.key);
    const subpaths = [...raw.subpaths].sort();
    let token: string;
    if (mainSet && mainSet.size > 0) {
      // Prefer the local name when exported under it; else the alphabetically first main name.
      token = mainSet.has(raw.localName) ? raw.localName : [...mainSet].sort()[0]!;
    } else {
      // Prefer the subpath matching the source directory (markdown, results, chat, ai, editor…).
      const dirSeg = raw.file.split("/")[1] ?? "";
      const preferredSub =
        dirSeg && subpaths.includes(dirSeg) ? dirSeg : (subpaths.find((s) => s !== "main") ?? subpaths[0] ?? "");
      const subKey = preferredSub === "main" ? "." : `./${preferredSub}`;
      const names = subExportNames.get(subKey)?.get(raw.key) ?? new Set([raw.name]);
      const exportName = names.has(raw.localName) ? raw.localName : [...names].sort()[0]!;
      token = `${preferredSub}:${exportName}`;
    }
    out.push({ key: raw.key, name: raw.name, token, localName: raw.localName, file: raw.file, subpaths });
  }
  cachedComponents = out.sort((a, b) => a.token.localeCompare(b.token));
  return cachedComponents;
}

/** Extract the full body span of a named function or arrow const inside a source text. */
export function extractFunctionSpan(src: string, name: string): string {
  const re = new RegExp(
    `(?:export\\s+)?(?:async\\s+)?function\\s+${name}\\b|(?:export\\s+)?const\\s+${name}\\s*(?::[^=]+)?=\\s*(?:async\\s*)?(?:\\([^)]*\\)|[A-Za-z_$][\\w$]*)\\s*(?::[^=]+)?=>`,
  );
  const m = re.exec(src);
  if (!m) return "";
  if (src.slice(m.index, m.index + m[0].length).includes("function")) {
    const pOpen = src.indexOf("(", m.index);
    const pClose = matchingBracket(src, pOpen, "(", ")");
    const bOpen = src.indexOf("{", pClose);
    if (bOpen < 0) return "";
    return src.slice(m.index, matchingBracket(src, bOpen, "{", "}") + 1);
  }
  const next = src
    .slice(m.index + m[0].length)
    .search(/\n(?:export\s+(?:function|const|interface|type)|function\s+[A-Z])/);
  return next < 0 ? src.slice(m.index) : src.slice(m.index, m.index + m[0].length + next);
}

export interface RegistryRouteMeta {
  groupId: string;
  demoId: string;
  routeKey: string;
  title: string;
  file: string;
  exportName: string;
}

/** Parse demos.ts statically so Node scripts and Vitest share one route table. */
export function getRegistryRoutes(): RegistryRouteMeta[] {
  const raw = cleanCode(fs.readFileSync(path.join(ROOT, "playground/src/lib/demos.ts"), "utf8"));
  const startIdx = raw.indexOf("const RAW_GROUPS");
  const endIdx = raw.indexOf("/** Default documented subpath per group");
  const body = raw.slice(startIdx, endIdx > startIdx ? endIdx : undefined);
  const groupRe = /\{\s*id:\s*"([^"]+)",\s*nameKey:\s*"section\.[^"]+",\s*demos:\s*\[/g;
  const headers = [...body.matchAll(groupRe)];
  const routes: RegistryRouteMeta[] = [];
  for (let i = 0; i < headers.length; i++) {
    const groupId = headers[i]![1]!;
    const blockStart = headers[i]!.index;
    const blockEnd = i + 1 < headers.length ? headers[i + 1]!.index : body.length;
    const block = body.slice(blockStart, blockEnd);
    for (const m of block.matchAll(/component:\s*demo\("([^"]+)",\s*"([^"]+)"\)/g)) {
      const before = block.slice(0, m.index);
      const demoId = [...before.matchAll(/\bid:\s*"([^"]+)"/g)].at(-1)?.[1] ?? "";
      const title = [...before.matchAll(/\btitle:\s*"([^"]+)"/g)].at(-1)?.[1] ?? "";
      routes.push({ groupId, demoId, routeKey: `${groupId}/${demoId}`, title, file: m[1]!, exportName: m[2]! });
    }
  }
  const totalCalls = body.match(/component:\s*demo\(/g)?.length ?? 0;
  if (routes.length !== totalCalls) {
    throw new Error(`getRegistryRoutes parsed ${routes.length} routes but found ${totalCalls} demo() calls`);
  }
  return routes;
}

function fileExportsName(src: string, name: string): boolean {
  const clean = cleanCode(src);
  return (
    new RegExp(`export\\s+(?:async\\s+)?function\\s+${name}\\b`).test(clean) ||
    new RegExp(`export\\s+(?:const|let)\\s+${name}\\b`).test(clean) ||
    new RegExp(`export\\s*\\{[^}]*\\b${name}\\b`).test(clean)
  );
}

export function demoModuleExports(file: string, exportName: string): boolean {
  const full = path.join(ROOT, "playground/src/demos", `${file}.tsx`);
  if (!fs.existsSync(full)) return false;
  return fileExportsName(fs.readFileSync(full, "utf8"), exportName);
}

/** Resolve a package subpath specifier ("@hezhijie0327/zjdesign" or ".../results") to its src entry file. */
function packageEntryForImport(specifier: string): string | null {
  const m = /^@hezhijie0327\/zjdesign(?:\/([^"']+))?$/.exec(specifier);
  if (!m) return null;
  const sub = m[1];
  if (!sub) return path.join(ROOT, "src/index.ts");
  if (sub === "crypto/node") return path.join(ROOT, "src/crypto/node.ts");
  return resolveSourceFile(path.join(ROOT, "src", sub));
}

/** Build local JSX tag -> public component keys map from a module's package imports (alias-safe). */
function buildPackageTagMap(src: string, keyToToken: Map<string, string>): Map<string, Set<string>> {
  const tagMap = new Map<string, Set<string>>();
  for (const m of src.matchAll(/import\s*\{([^}]*)\}\s*from\s*["'](@hezhijie0327\/zjdesign(?:\/[^"']*)?)["']/g)) {
    const entry = packageEntryForImport(m[2]!);
    if (!entry) continue;
    for (const raw of m[1]!.split(",")) {
      const part = raw.trim();
      if (!part || part.startsWith("type ")) continue;
      const seg = part.split(/\s+as\s+/);
      const imported = seg[0]!.trim();
      const local = (seg[1] || seg[0])!.trim();
      const def = resolveSymbol(entry, imported);
      if (!def) continue;
      const key = `${path.relative(ROOT, def.file).replaceAll("\\", "/")}#${def.name}`;
      if (!keyToToken.has(key)) continue;
      if (!tagMap.has(local)) tagMap.set(local, new Set());
      tagMap.get(local)!.add(keyToToken.get(key)!);
    }
  }
  return tagMap;
}

/** Compute JSX-rendered public component tokens per route: follows local same-file AND cross-file
 *  demo helper functions transitively, resolving package imports via physical definition identity
 *  (alias- and subpath-safe — never guesses by bare tag name). */
export function computeDirectRouteComponents(components = getPublicComponents()): Map<string, Set<string>> {
  const keyToToken = new Map<string, string>();
  for (const c of components) keyToToken.set(c.key, c.token);

  const fileSrcCache = new Map<string, string>();
  const readAbs = (absFile: string): string => {
    if (!fileSrcCache.has(absFile)) {
      fileSrcCache.set(absFile, fs.existsSync(absFile) ? cleanCode(fs.readFileSync(absFile, "utf8")) : "");
    }
    return fileSrcCache.get(absFile)!;
  };
  const tagMapCache = new Map<string, Map<string, Set<string>>>();
  const tagMapFor = (absFile: string): Map<string, Set<string>> => {
    if (!tagMapCache.has(absFile)) tagMapCache.set(absFile, buildPackageTagMap(readAbs(absFile), keyToToken));
    return tagMapCache.get(absFile)!;
  };

  /** Relative local imports inside a module: local tag name -> { fileAbs, exportName }. */
  const localImportsFor = (absFile: string): Map<string, { fileAbs: string; exportName: string }> => {
    const out = new Map<string, { fileAbs: string; exportName: string }>();
    const src = readAbs(absFile);
    for (const m of src.matchAll(/import\s*\{([^}]*)\}\s*from\s*["'](\.[^"']+)["']/g)) {
      const resolved = resolveSourceFile(path.resolve(path.dirname(absFile), m[2]!));
      if (!resolved) continue;
      for (const raw of m[1]!.split(",")) {
        const part = raw.trim();
        if (!part || part.startsWith("type ")) continue;
        const seg = part.split(/\s+as\s+/);
        const imported = seg[0]!.trim();
        const local = (seg[1] || seg[0])!.trim();
        out.set(local, { fileAbs: resolved, exportName: imported });
      }
    }
    return out;
  };

  const out = new Map<string, Set<string>>();
  for (const r of getRegistryRoutes()) {
    const entryFile = path.join(ROOT, "playground/src/demos", `${r.file}.tsx`);
    const found = new Set<string>();
    const queue: Array<{ fileAbs: string; fn: string }> = [{ fileAbs: entryFile, fn: r.exportName }];
    const seenFns = new Set<string>();
    while (queue.length) {
      const { fileAbs, fn } = queue.shift()!;
      const sig = `${fileAbs}#${fn}`;
      if (seenFns.has(sig)) continue;
      seenFns.add(sig);
      const body = extractFunctionSpan(readAbs(fileAbs), fn);
      if (!body) continue;
      const tagMap = tagMapFor(fileAbs);
      const localImports = localImportsFor(fileAbs);
      for (const tagMatch of body.matchAll(/<([A-Z][A-Za-z0-9]*)\b/g)) {
        const tag = tagMatch[1]!;
        const tokens = tagMap.get(tag);
        if (tokens) {
          for (const t of tokens) found.add(t);
          continue;
        }
        const imp = localImports.get(tag);
        if (imp?.fileAbs.includes("/demos/")) {
          queue.push({ fileAbs: imp.fileAbs, fn: imp.exportName });
        } else {
          queue.push({ fileAbs, fn: tag });
        }
      }
    }
    out.set(r.routeKey, found);
  }
  return out;
}
