import { Buffer } from "node:buffer";
import { inflateRawSync } from "node:zlib";
import { render } from "@testing-library/react";
import { createElement } from "react";
import { beforeAll, describe, expect, it } from "vitest";
import { DECK_CONTENT_PRESETS } from "../playground/src/deck/presets.ts";
import { SpecStage } from "../playground/src/deck/SpecStage.tsx";
import { createSlides, SLIDES } from "../playground/src/deck/slides.ts";
import type { DeckTier } from "../playground/src/deck/tokens.ts";
import { DECK_HEX_TIERS } from "../playground/src/deck/tokens.ts";
import {
  buildDeckPptx,
  dedupePPr,
  fixRunTypography,
  injectTheme,
  normalizeSoftBreaks,
} from "../playground/src/lib/deckPptx.ts";

/** Minimal ZIP reader using Node built-ins only (no jszip resolution from /tests). */
function readZipEntries(data: Uint8Array): Map<string, Buffer> {
  const buf = Buffer.from(data.buffer, data.byteOffset, data.byteLength);
  let eocd = -1;
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 65557); i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) {
      eocd = i;
      break;
    }
  }
  if (eocd < 0) throw new Error("ZIP EOCD not found");
  const count = buf.readUInt16LE(eocd + 10);
  let pos = buf.readUInt32LE(eocd + 16);
  const out = new Map<string, Buffer>();
  for (let n = 0; n < count; n++) {
    if (buf.readUInt32LE(pos) !== 0x02014b50) throw new Error("bad central directory entry");
    const method = buf.readUInt16LE(pos + 10);
    const compSize = buf.readUInt32LE(pos + 20);
    const nameLen = buf.readUInt16LE(pos + 28);
    const extraLen = buf.readUInt16LE(pos + 30);
    const commentLen = buf.readUInt16LE(pos + 32);
    const localOff = buf.readUInt32LE(pos + 42);
    const name = buf.toString("utf8", pos + 46, pos + 46 + nameLen);
    pos += 46 + nameLen + extraLen + commentLen;
    if (name.endsWith("/")) continue;
    const lNameLen = buf.readUInt16LE(localOff + 26);
    const lExtraLen = buf.readUInt16LE(localOff + 28);
    const start = localOff + 30 + lNameLen + lExtraLen;
    const raw = buf.subarray(start, start + compSize);
    out.set(name, method === 8 ? inflateRawSync(raw) : Buffer.from(raw));
  }
  return out;
}

function escapeXml(t: string): string {
  return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function tagsOf(el: Element): string[] {
  return Array.from(el.children).map((c) => c.tagName);
}

function expectRankOrder(el: Element, order: readonly string[], label: string): void {
  const tags = tagsOf(el);
  let last = -1;
  for (const t of tags) {
    const idx = order.indexOf(t);
    expect(idx, `${label}: unexpected child ${t} in [${tags.join(" ")}]`).toBeGreaterThanOrEqual(0);
    expect(idx, `${label}: child ${t} out of schema order in [${tags.join(" ")}]`).toBeGreaterThanOrEqual(last);
    last = idx;
  }
}

function expectOoxmlParagraphSequences(doc: Document, fileName: string): void {
  for (const tag of ["p:txBody", "a:txBody"]) {
    for (const body of Array.from(doc.getElementsByTagName(tag))) {
      const kids = tagsOf(body);
      expect(kids[0], `${fileName} ${tag} must start with bodyPr`).toBe("a:bodyPr");
      for (const k of kids) expect(["a:bodyPr", "a:lstStyle", "a:p"], `${fileName} ${tag} child`).toContain(k);
      expect(kids.filter((k) => k === "a:p").length, `${fileName} ${tag} needs a:p`).toBeGreaterThan(0);
      expect(kids[kids.length - 1]).toBe("a:p");
    }
  }
  for (const p of Array.from(doc.getElementsByTagName("a:p"))) {
    const kids = tagsOf(p);
    expect(kids.filter((k) => k === "a:pPr").length).toBeLessThanOrEqual(1);
    expect(kids.filter((k) => k === "a:endParaRPr").length).toBeLessThanOrEqual(1);
    if (kids.includes("a:pPr")) expect(kids[0]).toBe("a:pPr");
    if (kids.includes("a:endParaRPr")) expect(kids[kids.length - 1]).toBe("a:endParaRPr");
    for (const k of kids) expect(["a:pPr", "a:r", "a:br", "a:fld", "a:endParaRPr"]).toContain(k);
  }
  const pPrOrder = [
    "a:lnSpc",
    "a:spcBef",
    "a:spcAft",
    "a:buClrTx",
    "a:buClr",
    "a:buSzTx",
    "a:buSzPct",
    "a:buSzPts",
    "a:buFontTx",
    "a:buFont",
    "a:buNone",
    "a:buAutoNum",
    "a:buChar",
    "a:tabLst",
    "a:defRPr",
    "a:extLst",
  ] as const;
  for (const pPr of Array.from(doc.getElementsByTagName("a:pPr"))) {
    expectRankOrder(pPr, pPrOrder, `${fileName} pPr`);
  }
  const rPrOrder = [
    "a:ln",
    "a:noFill",
    "a:solidFill",
    "a:gradFill",
    "a:blipFill",
    "a:pattFill",
    "a:grpFill",
    "a:effectLst",
    "a:effectDag",
    "a:highlight",
    "a:uLnTx",
    "a:uLn",
    "a:uFillTx",
    "a:uFill",
    "a:latin",
    "a:ea",
    "a:cs",
    "a:sym",
    "a:hlinkClick",
    "a:hlinkMouseOver",
    "a:rtl",
    "a:extLst",
  ] as const;
  for (const rPr of Array.from(doc.getElementsByTagName("a:rPr"))) {
    expectRankOrder(rPr, rPrOrder, `${fileName} rPr`);
  }
}

function resolveZipPath(sourcePartDir: string, target: string): string {
  const parts = `${sourcePartDir}/${target}`.split("/");
  const norm: string[] = [];
  for (const part of parts) {
    if (!part || part === ".") continue;
    if (part === "..") norm.pop();
    else norm.push(part);
  }
  return norm.join("/");
}

interface ParsedBuild {
  tier: DeckTier;
  files: Map<string, Buffer>;
  slides: ReturnType<typeof createSlides>;
}

const parsed = {} as Record<DeckTier, ParsedBuild>;
let launchBuild: ParsedBuild;

beforeAll(async () => {
  for (const tier of ["light", "dark", "black"] as const) {
    const built = await buildDeckPptx({ tier });
    parsed[tier] = { tier, files: readZipEntries(built.data), slides: built.slides };
  }
  const launch = await buildDeckPptx({ tier: "light", content: "launch", seed: "raking-light" });
  launchBuild = { tier: "light", files: readZipEntries(launch.data), slides: launch.slides };
}, 120_000);

describe("buildDeckPptx ZIP / OPC / XML contract", () => {
  it("exports real .pptx presentation content type, 14 slides, 16:9 sldSz and valid well-formed XML parts", () => {
    for (const tier of ["light", "dark", "black"] as const) {
      const { files } = parsed[tier];
      const names = [...files.keys()];
      const slideFiles = names.filter((n) => /^ppt\/slides\/slide\d+\.xml$/.test(n));
      expect(slideFiles).toHaveLength(14);
      const parser = new DOMParser();
      let xmlCount = 0;
      for (const [name, buf] of files) {
        if (!name.endsWith(".xml") && !name.endsWith(".rels")) continue;
        xmlCount++;
        const text = buf.toString("utf8");
        const doc = parser.parseFromString(text, "application/xml");
        expect(doc.querySelector("parsererror"), `${tier} ${name} XML parse error`).toBeNull();
        for (const clr of Array.from(doc.getElementsByTagName("a:srgbClr"))) {
          expect(clr.getAttribute("val"), `${name} srgbClr`).toMatch(/^[0-9A-F]{6}$/);
        }
        if (name.endsWith(".xml")) expectOoxmlParagraphSequences(doc, `${tier}:${name}`);

        // Every internal OPC relationship target resolves inside the archive
        if (name.endsWith(".rels")) {
          const srcDir = name === "_rels/.rels" ? "" : (name.split("/_rels/")[0] ?? "");
          for (const rel of Array.from(doc.getElementsByTagName("Relationship"))) {
            if (rel.getAttribute("TargetMode") === "External") continue;
            const target = rel.getAttribute("Target") ?? "";
            const resolved = target.startsWith("/") ? target.slice(1) : resolveZipPath(srcDir, target);
            expect(files.has(resolved), `${name} -> ${target} (${resolved}) missing`).toBe(true);
          }
        }
      }
      expect(xmlCount).toBeGreaterThan(50);
      const ct = files.get("[Content_Types].xml")?.toString("utf8") ?? "";
      expect(ct).toContain("presentationml.presentation.main");
      expect(ct).not.toContain("presentationml.template.main");
      const pres = files.get("ppt/presentation.xml")?.toString("utf8") ?? "";
      expect(pres).toContain('cx="12192000"');
      expect(pres).toContain('cy="6858000"');
    }
  });

  it("gives every slide an explicit tier ground <p:bg>, 14 named custom layouts and no ghost placeholders", () => {
    for (const tier of ["light", "dark", "black"] as const) {
      const { files } = parsed[tier];
      const hex = DECK_HEX_TIERS[tier];
      const parser = new DOMParser();
      for (let i = 0; i < 14; i++) {
        const spec = SLIDES[i];
        if (!spec) continue;
        const doc = parser.parseFromString(
          files.get(`ppt/slides/slide${i + 1}.xml`)?.toString("utf8") ?? "",
          "application/xml",
        );
        const bgClr = doc.getElementsByTagName("p:bg")[0]?.getElementsByTagName("a:srgbClr")[0]?.getAttribute("val");
        expect(bgClr, `${tier} slide${i + 1} bg`).toBe(hex[spec.surface === "plate" ? "plate" : "bg"]);
        // No <p:ph> on slide shapes -> zero unfilled prompt ghosts in PowerPoint
        expect(doc.getElementsByTagName("p:ph")).toHaveLength(0);
      }
      const layoutFiles = [...files.keys()].filter((n) => /^ppt\/slideLayouts\/slideLayout\d+\.xml$/.test(n));
      const names = layoutFiles.map((f) => {
        const xml = files.get(f)?.toString("utf8") ?? "";
        return xml.match(/<p:cSld name="([^"]+)"/)?.[1];
      });
      for (const layout of SLIDES.map((s) => s.layout)) expect(names).toContain(layout);
    }
  });

  it("draws real editable text runs matching every spec TextEl in exact x/y/w/h geometry (EMU = px × 6350)", () => {
    const parser = new DOMParser();
    let totalTextBoxes = 0;
    for (let i = 0; i < SLIDES.length; i++) {
      const spec = SLIDES[i];
      if (!spec) continue;
      const expectedTexts = [...spec.els.filter((e) => e.t === "text"), ...(spec.title ? [spec.title] : [])];
      const doc = parser.parseFromString(filesText(parsed.light, `ppt/slides/slide${i + 1}.xml`), "application/xml");
      const spTree = doc.getElementsByTagName("p:spTree")[0];
      if (!spTree) throw new Error("missing spTree");
      const spTextShapes = Array.from(spTree.children).filter(
        (el) => el.tagName === "p:sp" && el.getElementsByTagName("a:t").length > 0,
      );
      expect(spTextShapes.length).toBe(expectedTexts.length);
      expectedTexts.forEach((e, k) => {
        const sp = spTextShapes[k];
        if (!sp) throw new Error("missing sp");
        const xfrm = Array.from(sp.getElementsByTagName("a:off"))[0];
        const ext = Array.from(sp.getElementsByTagName("a:ext"))[0];
        expect(Number(xfrm?.getAttribute("x")) / 6350).toBeCloseTo(e.x, 5);
        expect(Number(xfrm?.getAttribute("y")) / 6350).toBeCloseTo(e.y, 5);
        expect(Number(ext?.getAttribute("cx")) / 6350).toBeCloseTo(e.w, 5);
        expect(Number(ext?.getAttribute("cy")) / 6350).toBeCloseTo(e.h, 5);
        const joined = Array.from(sp.getElementsByTagName("a:t"))
          .map((t) => t.textContent ?? "")
          .join("");
        expect(joined).toBe(e.runs.map((r) => r.text).join(""));
        // Single soft-break paragraph structure per text box (no spcBef drift)
        expect(sp.getElementsByTagName("a:p")).toHaveLength(1);
        const brCount = sp.getElementsByTagName("a:br").length;
        const expectedBreaks = e.runs.filter((r) => r.break).length;
        expect(brCount).toBe(expectedBreaks);
        totalTextBoxes++;
      });
    }
    expect(totalTextBoxes).toBeGreaterThan(240);
  });

  it("gives Han runs CJK <a:ea> faces and lang=zh-CN while Latin display runs stay Georgia", () => {
    const parser = new DOMParser();
    let hanRuns = 0;
    for (const name of parsed.light.files.keys()) {
      if (!name.endsWith(".xml") || !/^ppt\/slides\/slide\d+\.xml$/.test(name)) continue;
      const doc = parser.parseFromString(filesText(parsed.light, name), "application/xml");
      for (const r of Array.from(doc.getElementsByTagName("a:r"))) {
        const t = r.getElementsByTagName("a:t")[0]?.textContent ?? "";
        const rPr = r.getElementsByTagName("a:rPr")[0];
        const ea = rPr?.getElementsByTagName("a:ea")[0]?.getAttribute("typeface");
        if (/[㐀-鿿]/u.test(t)) {
          hanRuns++;
          expect(rPr?.getAttribute("lang")).toBe("zh-CN");
          expect(["SimSun", "Microsoft YaHei"]).toContain(ea);
        }
      }
      // Never leave Consolas in <a:ea> anywhere (mono CJK tofu root cause)
      for (const ea of Array.from(doc.getElementsByTagName("a:ea"))) {
        expect(ea.getAttribute("typeface")).not.toBe("Consolas");
        expect(ea.getAttribute("typeface")).not.toBe("Georgia");
      }
    }
    expect(hanRuns).toBeGreaterThan(100);
    // Wordmark uses Georgia for Latin and brand-period hex for the dot run
    const cover = filesText(parsed.light, "ppt/slides/slide1.xml");
    expect(cover).toContain('typeface="Georgia"');
    expect(cover).toContain(`val="${DECK_HEX_TIERS.light["brand-period"]}"`);
  });

  it("embeds native picture assets (JPEG media, alt text, valid blip rels) and native editable chart/table", () => {
    const parser = new DOMParser();
    const expectedImages = SLIDES.flatMap((s) => s.els.filter((e) => e.t === "image"));
    const expectedMediaCount = new Set(expectedImages.map((i) => i.asset)).size;
    const mediaNames = [...parsed.light.files.keys()].filter((n) => n.startsWith("ppt/media/") && !n.endsWith("/"));
    expect(mediaNames).toHaveLength(expectedMediaCount);
    for (const m of mediaNames) {
      const bytes = parsed.light.files.get(m);
      expect(bytes?.[0]).toBe(0xff);
      expect(bytes?.[1]).toBe(0xd8);
      expect(bytes?.[2]).toBe(0xff);
    }

    let picCount = 0;
    for (let i = 0; i < SLIDES.length; i++) {
      const spec = SLIDES[i];
      if (!spec) continue;
      const expectedPics = spec.els.filter((e) => e.t === "image");
      if (expectedPics.length === 0) continue;
      const doc = parser.parseFromString(filesText(parsed.light, `ppt/slides/slide${i + 1}.xml`), "application/xml");
      const relDoc = parser.parseFromString(
        filesText(parsed.light, `ppt/slides/_rels/slide${i + 1}.xml.rels`),
        "application/xml",
      );
      const relMap = new Map<string, string>();
      for (const rel of Array.from(relDoc.getElementsByTagName("Relationship"))) {
        const id = rel.getAttribute("Id") ?? "";
        const target = rel.getAttribute("Target") ?? "";
        relMap.set(id, resolveZipPath("ppt/slides", target));
      }
      const pics = Array.from(doc.getElementsByTagName("p:pic"));
      expect(pics.length).toBe(expectedPics.length);
      pics.forEach((pic, k) => {
        picCount++;
        const expectedPic = expectedPics[k];
        expect(pic.getElementsByTagName("p:cNvPr")[0]?.getAttribute("descr")).toBe(expectedPic?.alt);
        const blip = pic.getElementsByTagName("a:blip")[0];
        const rid =
          blip?.getAttribute("r:embed") ??
          blip?.getAttributeNS("http://schemas.openxmlformats.org/officeDocument/2006/relationships", "embed") ??
          "";
        const target = relMap.get(rid) ?? "";
        expect(parsed.light.files.has(target), `blip target ${target}`).toBe(true);
      });
    }
    expect(picCount).toBe(expectedImages.length);

    // Native bar chart with shared 0–100 ticks (majorUnit = max/4 = 25)
    const chartXml = filesText(parsed.light, "ppt/charts/chart1.xml");
    expect(chartXml).toContain("<c:barChart>");
    expect(chartXml.match(/<c:ser>/g) ?? []).toHaveLength(2);
    expect(chartXml).toMatch(/<c:majorUnit val="25"\s*\/>/);

    // Native table: No Style No Grid + explicit row heights + column widths
    const cmpDoc = parser.parseFromString(filesText(parsed.light, "ppt/slides/slide11.xml"), "application/xml");
    const tbl = cmpDoc.getElementsByTagName("a:tbl")[0];
    expect(tbl).toBeDefined();
    const tblPr = tbl?.getElementsByTagName("a:tblPr")[0];
    expect(tblPr?.getAttribute("firstRow")).toBe("0");
    expect(tblPr?.getAttribute("bandRow")).toBe("0");
    expect(tblPr?.getElementsByTagName("a:tableStyleId")[0]?.textContent).toBe(
      "{2D5ABB26-0587-4C30-8999-92F81FD0307C}",
    );
    const trs = tbl ? Array.from(tbl.getElementsByTagName("a:tr")) : [];
    expect(trs).toHaveLength(5);
    for (const tr of trs) expect(Number(tr.getAttribute("h"))).toBe(108 * 6350);
    const gridCols = tbl ? Array.from(tbl.getElementsByTagName("a:gridCol")) : [];
    const sumEmu = gridCols.reduce((acc, g) => acc + Number(g.getAttribute("w")), 0);
    expect(sumEmu).toBe(1656 * 6350);
  });

  it("carries speaker notes for all 14 slides and selected tier + preset + seed flow into the export", () => {
    const notesNames = [...parsed.light.files.keys()].filter((n) => /^ppt\/notesSlides\/notesSlide\d+\.xml$/.test(n));
    expect(notesNames).toHaveLength(14);
    SLIDES.forEach((spec, i) => {
      const xml = filesText(parsed.light, `ppt/notesSlides/notesSlide${i + 1}.xml`);
      expect(xml).toContain(escapeXml(spec.notes));
    });

    // Dark export uses dark paper hex and light ink text on paper slides
    const darkS2 = filesText(parsed.dark, "ppt/slides/slide2.xml");
    expect(darkS2).toContain(`val="${DECK_HEX_TIERS.dark.bg}"`);
    expect(darkS2).toContain(`val="${DECK_HEX_TIERS.dark.ink}"`);
    const blackS2 = filesText(parsed.black, "ppt/slides/slide2.xml");
    expect(blackS2).toContain('val="000000"');

    // Content preset + seed in build options changes exported copy while keeping 14 slides and geometry
    const slides = createSlides({ content: "launch", seed: "raking-light" });
    for (let i = 0; i < 14; i++) {
      const spec = slides[i];
      if (!spec) continue;
      const xml = filesText(launchBuild, `ppt/slides/slide${i + 1}.xml`);
      if (spec.title) expect(xml).toContain(escapeXml(spec.title.runs[0]?.text ?? ""));
    }
    expect(launchBuild.slides).toHaveLength(14);
    expect(DECK_CONTENT_PRESETS.length).toBe(3);
  });

  it("rendered SpecStage uses the exact same TextEl boxes and text as the spec", () => {
    for (const slide of [SLIDES[0], SLIDES[10], SLIDES[13]]) {
      if (!slide) continue;
      const { container, unmount } = render(createElement(SpecStage, { slide }));
      const boxes = Array.from(container.querySelectorAll("[data-deck-text]"));
      const expected = [...slide.els.filter((e) => e.t === "text"), ...(slide.title ? [slide.title] : [])];
      expect(boxes).toHaveLength(expected.length);
      expected.forEach((e, k) => {
        const node = boxes[k] as HTMLElement | undefined;
        expect(node?.style.left).toBe(`${e.x}px`);
        expect(node?.style.top).toBe(`${e.y}px`);
        expect(node?.style.width).toBe(`${e.w}px`);
        expect(node?.style.height).toBe(`${e.h}px`);
        expect(node?.textContent).toBe(e.runs.map((r) => r.text).join(""));
      });
      const canvas = container.querySelector("[data-deck-canvas]") as HTMLElement | null;
      expect(canvas?.style.width).toBe("1920px");
      expect(canvas?.style.height).toBe("1080px");
      unmount();
    }
  });
});

function filesText(b: ParsedBuild, path: string): string {
  const v = b.files.get(path);
  if (!v) throw new Error(`missing zip entry ${path}`);
  return v.toString("utf8");
}

describe("OOXML post-process helpers (schema order & preservation)", () => {
  it("dedupePPr keeps the first pPr per a:p", () => {
    const xml = '<a:p><a:pPr algn="l"/><a:r><a:t>x</a:t></a:r><a:pPr algn="r"/></a:p>';
    const out = dedupePPr(xml);
    expect(out.match(/<a:pPr/g) ?? []).toHaveLength(1);
    expect(out).toContain('algn="l"');
  });

  it("normalizeSoftBreaks preserves bodyPr/lstStyle and merges multi-p runs with a:br plus one endParaRPr", () => {
    const body =
      '<a:bodyPr wrap="square" lIns="0"></a:bodyPr><a:lstStyle/>' +
      '<a:p><a:pPr algn="l"><a:lnSpc><a:spcPts val="2000"/></a:lnSpc><a:buNone/></a:pPr><a:r><a:rPr lang="en-US" sz="1000"/><a:t>line1</a:t></a:r><a:endParaRPr lang="en-US" sz="1000"/></a:p>' +
      '<a:p><a:pPr algn="l"><a:lnSpc><a:spcPts val="2000"/></a:lnSpc><a:buNone/></a:pPr><a:r><a:rPr lang="en-US" sz="1000"/><a:t>line2</a:t></a:r><a:endParaRPr lang="en-US" sz="1000"/></a:p>';
    const out = normalizeSoftBreaks(`<p:txBody>${body}</p:txBody>`);
    expect(out).toContain('<a:bodyPr wrap="square" lIns="0"></a:bodyPr><a:lstStyle/>');
    expect(out.match(/<a:p>/g)).toHaveLength(1);
    expect(out.match(/<a:endParaRPr/g)).toHaveLength(1);
    expect(out).toContain("</a:r><a:br/><a:r>");
    expect(out.indexOf("<a:lnSpc>")).toBeLessThan(out.indexOf("<a:spcBef>"));
    expect(out.indexOf("<a:spcAft>")).toBeLessThan(out.indexOf("<a:buNone/>"));
    expect(
      out.endsWith("</a:endParaRPr></a:p></p:txBody>") ||
        out.includes('<a:endParaRPr lang="en-US" sz="1000"/></a:p></p:txBody>'),
    ).toBe(true);
    // Idempotent on single paragraph
    expect(normalizeSoftBreaks(out)).toBe(out);
  });

  it("fixRunTypography cleans pitchFamily/charset and sets zh-CN lang with SimSun/YaHei ea faces", () => {
    const xml =
      '<a:p><a:r><a:rPr lang="en-US" sz="1200"><a:solidFill><a:srgbClr val="1E1B16"/></a:solidFill>' +
      '<a:latin typeface="Consolas" pitchFamily="34" charset="0"/><a:ea typeface="Consolas" pitchFamily="34" charset="-122"/><a:cs typeface="Consolas"/></a:rPr><a:t>注释 abc</a:t></a:r></a:p>';
    const out = fixRunTypography(xml);
    expect(out).toContain('lang="zh-CN" altLang="en-US"');
    expect(out).toContain(
      '<a:latin typeface="Consolas"/><a:ea typeface="Microsoft YaHei"/><a:cs typeface="Consolas"/>',
    );
    expect(out).not.toContain("charset");
  });

  it("injectTheme replaces color and font schemes with tier palette and Georgia/SimSun/Arial/YaHei", () => {
    const base =
      '<a:theme><a:themeElements><a:clrScheme name="Office"><a:dk1><a:srgbClr val="000000"/></a:dk1></a:clrScheme>' +
      '<a:fontScheme name="Office"><a:majorFont><a:latin typeface="Calibri"/></a:majorFont></a:fontScheme></a:themeElements></a:theme>';
    const out = injectTheme(base, "dark");
    expect(out).toContain(`<a:lt1><a:srgbClr val="${DECK_HEX_TIERS.dark.bg}"/></a:lt1>`);
    expect(out).toContain('<a:majorFont><a:latin typeface="Georgia"/><a:ea typeface="SimSun"/>');
    expect(out).not.toContain('name="Office"');
  });
});
