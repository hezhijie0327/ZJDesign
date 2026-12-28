import fs from "node:fs";
import path from "node:path";
import { cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { serializeCuratedSections } from "../playground/agent-docs/curated.ts";
import { dossierSheetViewDocData } from "../playground/src/demos/docs/docsDDossierDocData.ts";
import { touchpadExamples } from "../playground/src/demos/docs/virtualInputExamples.tsx";
import { enDocsD } from "../playground/src/lib/i18n/en/docsD.ts";
import { EN, type StringKey } from "../playground/src/lib/i18n/en.ts";
import { zhDocsD } from "../playground/src/lib/i18n/zh/docsD.ts";
import { ZH } from "../playground/src/lib/i18n/zh.ts";
import { assertExamplesRenderParity } from "./docsBDocTestUtils.tsx";

function walkTsFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const p = path.join(dir, entry.name);
    return entry.isDirectory() ? walkTsFiles(p) : /\.tsx?$/.test(entry.name) ? [p.replaceAll("\\", "/")] : [];
  });
}

// Exact predicate semantics used by the QR isolation guard in tests/qrcode-studio.test.tsx:
// forbids the scoped package literal or uqr import literal anywhere in playground/src except qr-code.tsx.
function qrForbiddenSpecifiers(source: string): readonly string[] {
  const found: string[] = [];
  if (source.includes("@icons-pack/react-simple-icons")) found.push("@icons-pack/react-simple-icons");
  if (source.includes('from "uqr"')) found.push('from "uqr"');
  return found;
}

// Exact substring predicate semantics used by the pilot-name source guard ("EventLog" / "useKnobs"):
// substring matching means ANY identifier embedding the token (e.g. FooEventLog) is caught, not just a bare name.
function pilotBannedTokens(source: string): readonly string[] {
  return ["EventLog", "useKnobs"].filter((token) => source.includes(token));
}

afterEach(() => {
  cleanup();
});

describe("Isolation regression 1: scoped simple-icons package literal never leaks into playground prose or code", () => {
  it("pins guard predicate semantics and passes the exact qrcode-studio walk over playground/src", () => {
    // Predicate rejects scoped literals in imports OR prose strings, accepts plain brand-package wording
    expect(qrForbiddenSpecifiers('import { SiGithub } from "@icons-pack/react-simple-icons";')).toEqual([
      "@icons-pack/react-simple-icons",
    ]);
    expect(qrForbiddenSpecifiers("Icons come from @icons-pack/react-simple-icons.")).toEqual([
      "@icons-pack/react-simple-icons",
    ]);
    expect(qrForbiddenSpecifiers('import { qr } from "uqr";')).toEqual(['from "uqr"']);
    expect(qrForbiddenSpecifiers("from the simple-icons brand package (github: SiGithub, wechat: SiWechat)")).toEqual(
      [],
    );

    const offenders: string[] = [];
    for (const file of walkTsFiles("playground/src")) {
      if (file === "playground/src/demos/qr-code.tsx") continue;
      const s = fs.readFileSync(file, "utf8");
      const hits = qrForbiddenSpecifiers(s);
      if (hits.length > 0) offenders.push(`${file}: ${hits.join(", ")}`);
    }
    expect(offenders).toEqual([]);
  });

  it("forbids any @icons-pack or react-simple-icons substring in docsD catalogs (EN and ZH) and D example files", () => {
    const enRaw = fs.readFileSync("playground/src/lib/i18n/en/docsD.ts", "utf8");
    const zhRaw = fs.readFileSync("playground/src/lib/i18n/zh/docsD.ts", "utf8");
    for (const text of [enRaw, zhRaw, ...Object.values(enDocsD), ...Object.values(zhDocsD)]) {
      expect(text).not.toContain("@icons-pack");
      expect(text).not.toContain("react-simple-icons");
    }

    for (const file of fs
      .readdirSync("playground/src/demos/docs")
      .filter((f) => f.startsWith("docsD") && f.endsWith("Examples.tsx"))
      .map((f) => path.join("playground/src/demos/docs", f))) {
      const s = fs.readFileSync(file, "utf8");
      expect(s, `${file} example code must not reference scoped simple-icons package`).not.toContain("@icons-pack");
      expect(s).not.toContain('from "uqr"');
    }

    // Meaning and parity preserved without the scoped literal
    const key = "demo.docsD.dossier.propIcons" as StringKey;
    const en = EN[key] as string;
    const zh = ZH[key] as string;
    expect(enDocsD[key as keyof typeof enDocsD]).toBe(en);
    expect(zhDocsD[key as keyof typeof zhDocsD]).toBe(zh);
    expect(Object.keys(enDocsD).sort()).toEqual(Object.keys(zhDocsD).sort());
    expect(en).toContain("simple-icons brand package");
    expect(zh).toContain("simple-icons 品牌图标包");
    expect(zh).toMatch(/[\u3400-\u9fff]/);
    for (const token of ["SiGithub", "SiWechat", "DEFAULT_ICONS", "lucide-react"]) {
      expect(en).toContain(token);
      expect(zh).toContain(token);
    }

    const md = serializeCuratedSections(dossierSheetViewDocData);
    expect(md).toContain("simple-icons brand package");
    expect(md).not.toContain("@icons-pack");
    expect(md).not.toContain("react-simple-icons");
  });
});

describe("Isolation regression 2: pilot EventLog / useKnobs guard semantics hold without hiding identifiers", () => {
  it("pins substring guard semantics (including why *EventLog suffix names still fail) and passes on all playground/src", () => {
    // Positive rejections — any identifier or string embedding EventLog is caught by substring guard
    for (const bad of [
      "EventLog",
      "TouchpadBareEventLog",
      "TouchpadBareEventLog.tsx",
      "export function VirtualInputEventLog() {",
      "const MyEventLogger = () => null;",
    ]) {
      expect(pilotBannedTokens(bad)).toContain("EventLog");
    }
    expect(pilotBannedTokens("useKnobs()")).toContain("useKnobs");

    // Domain-specific alternatives that do NOT embed the banned substring pass
    for (const ok of [
      "VirtualInputTouchpadLog",
      "TouchpadBareLogSpecimen",
      "touchpad-bare-log",
      "VirtualInputTouchpadLog.tsx",
    ]) {
      expect(pilotBannedTokens(ok)).toEqual([]);
    }

    // Run the ORIGINAL unscoped global pilot-name scan semantics over every playground/src module
    const offenders: string[] = [];
    for (const file of walkTsFiles("playground/src")) {
      const s = fs.readFileSync(file, "utf8");
      const hits = pilotBannedTokens(s);
      if (hits.length > 0) offenders.push(`${file}: ${hits.join(", ")}`);
    }
    expect(offenders).toEqual([]);

    // The badge-button-workbench / actions.tsx boundary tokens stay banned in actions.tsx too
    const actionsSrc = fs.readFileSync("playground/src/demos/actions.tsx", "utf8");
    for (const bad of ["KnobPanel", "useKnobs", "EventLog", "Event Bus"]) {
      expect(actionsSrc.includes(bad)).toBe(false);
    }
  });

  it("uses VirtualInputTouchpadLog with matching filename/export, unique filename and unchanged rendered UI", async () => {
    const exSrc = fs.readFileSync("playground/src/demos/docs/virtualInputExamples.tsx", "utf8");
    expect(exSrc.includes("EventLog")).toBe(false);
    expect(exSrc).toContain('filename: "VirtualInputTouchpadLog.tsx"');
    expect(exSrc).toContain("export function VirtualInputTouchpadLog(");

    const ex = touchpadExamples.find((item) => item.filename === "VirtualInputTouchpadLog.tsx");
    expect(ex).toBeTruthy();
    expect(ex!.id).toBe("touchpad-bare-log"); // stable example id / DOM anchor unchanged
    expect(pilotBannedTokens(`${ex!.id} ${ex!.filename} ${ex!.code}`)).toEqual([]);

    // Single exported function matching filename basename (example-module contract)
    const base = ex!.filename.replace(/\.tsx$/, "");
    expect(ex!.code).toMatch(new RegExp(`export function ${base}\\(`));
    expect(ex!.code.match(/^export function /gm)).toHaveLength(1);

    // Filename not duplicated across any *Examples.tsx in docs/
    const allFilenames: string[] = [];
    for (const file of fs.readdirSync("playground/src/demos/docs").filter((f) => f.endsWith("Examples.tsx"))) {
      const s = fs.readFileSync(path.join("playground/src/demos/docs", file), "utf8");
      for (const m of s.matchAll(/filename:\s*"([^"]+)"/g)) allFilenames.push(m[1]!);
    }
    expect(allFilenames.filter((f) => f === "VirtualInputTouchpadLog.tsx")).toHaveLength(1);

    // Specimen and emitted module code still render identical DOM (rename changed no UI behavior)
    await assertExamplesRenderParity(touchpadExamples);
  });
});
