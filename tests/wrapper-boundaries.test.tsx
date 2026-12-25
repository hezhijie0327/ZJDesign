import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { CallResultStrip, CallResults } from "../src/ai/calls/rowBase.tsx";
import { cardTilt, tapePhysics as physicalTape } from "../src/atoms/Tape/index.ts";
import { PaperSheet } from "../src/elements/PaperSheet/PaperSheet.tsx";
import { NoteSheet } from "../src/paper/NoteSheet.tsx";
import { tapePhysics as shimTape } from "../src/paper/Tape.tsx";

afterEach(cleanup);

function walkTs(dir: string, out: string[] = []): string[] {
  for (const ent of readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walkTs(p, out);
    else if (/\.tsx?$/.test(ent.name)) out.push(p);
  }
  return out;
}

const ROOT = process.cwd();
const BARREL_FILES = new Set(
  ["src/components/index.ts", "src/atoms/index.ts", "src/elements/index.ts", "src/matter/index.ts"].map((p) =>
    path.resolve(ROOT, p),
  ),
);
const SHIM_FILES = new Set(["src/paper/Tape.tsx"].map((p) => path.resolve(ROOT, p)));
const ALLOWED_BARREL_CONSUMERS = new Set(
  ["src/index.ts", "src/components/index.ts", "src/atoms/index.ts", "src/elements/index.ts", "src/matter/index.ts"].map(
    (p) => path.resolve(ROOT, p),
  ),
);

describe("Anti-shallow-wrapper & internal module boundary contract", () => {
  it("internal src/ code never routes through tier/component barrels, shims or package self-imports", () => {
    const violations: string[] = [];
    for (const file of walkTs(path.join(ROOT, "src"))) {
      const abs = path.resolve(file);
      const text = readFileSync(file, "utf8");
      const rel = path.relative(ROOT, abs);
      if (/(?:from\s+|import\s*\()\s*["']@hezhijie0327\/zjdesign(?:\/[^"']*)?["']/.test(text)) {
        violations.push(`${rel}: self-package import (must use relative physical module)`);
      }
      for (const m of text.matchAll(/from\s+["']([^"']+)["']/g)) {
        const spec = m[1]!;
        if (!spec.startsWith(".")) continue;
        const resolved = path.resolve(path.dirname(abs), spec);
        if (!ALLOWED_BARREL_CONSUMERS.has(abs) && BARREL_FILES.has(resolved)) {
          violations.push(`${rel}: imports tier/compatibility barrel ${spec}`);
        }
        if (SHIM_FILES.has(resolved)) {
          violations.push(`${rel}: internal code imports back-compat shim ${spec} (import physical module instead)`);
        }
      }
    }
    expect(violations).toEqual([]);
  });

  it("kept paper/Tape shim re-exports the exact physical implementation (identity ===)", () => {
    expect(shimTape).toBe(physicalTape);
  });

  it("CallResultStrip is the exact same component reference as CallResults (with optional head)", () => {
    expect(CallResultStrip).toBe(CallResults);
    const { getByTestId } = render(
      <CallResults
        head={[
          <div data-testid="head-cell" key="head">
            lead
          </div>,
        ]}
        results={[]}
      />,
    );
    expect(getByTestId("head-cell").textContent).toBe("lead");
  });

  it("NoteSheet forwards the full PaperSheet prop bag (tape.seed tilt, tapes, className) unchanged", () => {
    const firstSeed = "note-seed-a";
    const secondSeed = ["note-seed-b", "note-seed-c", "note-seed-d", "note-seed-e"].find(
      (s) => cardTilt(s) !== cardTilt(firstSeed),
    )!;
    expect(cardTilt(firstSeed)).not.toBe(cardTilt(secondSeed));

    for (const seed of [firstSeed, secondSeed]) {
      const props = { className: "px-4", tape: { seed }, tilt: "auto" as const };
      const note = render(<NoteSheet {...props} />);
      const paper = render(<PaperSheet {...props} />);
      const noteOuter = note.container.firstElementChild as HTMLElement;
      const paperOuter = paper.container.firstElementChild as HTMLElement;
      expect(noteOuter.className).toBe(paperOuter.className);
      expect(noteOuter.className).toContain(cardTilt(seed));
      note.unmount();
      paper.unmount();
    }
  });
});
