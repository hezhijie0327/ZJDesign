import { spawnSync } from "node:child_process";
import fs from "node:fs";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  barrelExportsForSubpath,
  demoModulePackageImports,
  generateAgentDocs,
  valueNamesFromExportClause,
  valueNamesFromImportClause,
} from "../playground/agent-docs/generate.ts";

const ROOT = process.cwd();

describe("agent docs value-only import extraction (verbatimModuleSyntax safe)", () => {
  it("skips inline type-only items and preserves runtime items in mixed import clauses", () => {
    expect(valueNamesFromImportClause("Value, type Props, type Other, AnotherValue")).toEqual([
      "Value",
      "AnotherValue",
    ]);
    expect(valueNamesFromImportClause("cn, type ButtonProps, Button as Btn, toast")).toEqual(["cn", "Button", "toast"]);
    expect(valueNamesFromImportClause("Value,\n  type Props,\n  AnotherValue,\n")).toEqual(["Value", "AnotherValue"]);
  });

  it("skips inline type-only items and type aliases in export clauses", () => {
    expect(valueNamesFromExportClause("type X, Y")).toEqual(["Y"]);
    expect(valueNamesFromExportClause("type A, B, C as D, E as F, G as type H, I")).toEqual(["B", "D", "F", "I"]);
  });

  it("filters whole-statement and inline type-only imports/exports in fixture files", () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "zj-agent-import-fixture-"));
    try {
      fs.mkdirSync(path.join(tmpDir, "playground/src/demos"), { recursive: true });
      fs.mkdirSync(path.join(tmpDir, "src"), { recursive: true });

      fs.writeFileSync(
        path.join(tmpDir, "playground/src/demos/fixture.tsx"),
        [
          'import type { WholeType } from "@hezhijie0327/zjdesign";',
          'import { Value, type Props, type Other, AnotherValue } from "@hezhijie0327/zjdesign";',
          'import { cn, type FragmentOpts } from "@hezhijie0327/zjdesign/styles";',
          '// import { CommentedOut } from "@hezhijie0327/zjdesign";',
          "export const fixture = true;",
          "",
        ].join("\n"),
        "utf8",
      );
      fs.writeFileSync(
        path.join(tmpDir, "src/index.ts"),
        [
          'export { type X, Y } from "./y";',
          'export type { WholeExportedType } from "./z";',
          'export { type Props as P, Button } from "./b";',
          'export { type OnlyType } from "./t";',
          "",
        ].join("\n"),
        "utf8",
      );

      const imports = demoModulePackageImports(tmpDir, "fixture");
      expect(imports.get("@hezhijie0327/zjdesign")).toEqual(["Value", "AnotherValue"]);
      expect(imports.get("@hezhijie0327/zjdesign/styles")).toEqual(["cn"]);
      for (const names of imports.values()) {
        for (const forbidden of ["WholeType", "Props", "Other", "FragmentOpts", "CommentedOut"]) {
          expect(names).not.toContain(forbidden);
        }
      }

      const barrel = barrelExportsForSubpath(tmpDir, ".");
      expect(barrel).toEqual(["Y", "Button"]);
      for (const forbidden of ["X", "WholeExportedType", "P", "Props", "OnlyType"]) {
        expect(barrel).not.toContain(forbidden);
      }
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it("compiles every generated route import block with real tsc --noEmit under verbatimModuleSyntax", () => {
    const generated = generateAgentDocs({ repoRoot: ROOT });
    const routeFiles = generated.filter(
      (f) => /^skills\/[^/]+\/[^/]+\.md$/.test(f.fileName) && !f.fileName.endsWith("/SKILL.md"),
    );
    expect(routeFiles).toHaveLength(266);

    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "zj-agent-tsc-test-"));
    try {
      const tsxFiles: string[] = [];
      const routeByBlock = new Map<string, string>();
      let cssBlocks = 0;

      for (const f of routeFiles) {
        const m = /Component \/ feature imports \(`(tsx|css)`\):\s*```(?:tsx|css)\n([\s\S]*?)```/.exec(f.content);
        expect(m, `missing Component/feature import block in ${f.fileName}`).not.toBeNull();
        if (!m) continue;
        const lang = m[1];
        const code = (m[2] ?? "").trim();
        expect(code.length, `empty import block in ${f.fileName}`).toBeGreaterThan(0);
        if (lang === "css") {
          expect(code).toMatch(/^@import\s+"@hezhijie0327\/zjdesign\/tokens";$/);
          cssBlocks++;
          continue;
        }
        const outName = `block-${String(tsxFiles.length).padStart(3, "0")}.tsx`;
        fs.writeFileSync(path.join(tmpDir, outName), `${code}\n`, "utf8");
        tsxFiles.push(outName);
        routeByBlock.set(outName, f.fileName);
      }

      // All 266 route pages have non-empty import blocks (TSX + CSS).
      expect(tsxFiles.length + cssBlocks).toBe(266);
      expect(cssBlocks).toBe(4);

      const tsconfig = {
        compilerOptions: {
          target: "ES2022",
          lib: ["ES2022", "DOM", "DOM.Iterable"],
          module: "ESNext",
          moduleResolution: "bundler",
          jsx: "react-jsx",
          strict: true,
          noUncheckedIndexedAccess: true,
          verbatimModuleSyntax: true,
          isolatedModules: true,
          allowImportingTsExtensions: true,
          skipLibCheck: true,
          noEmit: true,
          paths: {
            "@hezhijie0327/zjdesign": [path.join(ROOT, "src/index.ts")],
            "@hezhijie0327/zjdesign/*": [path.join(ROOT, "src/*")],
            "mdast-util-mark": [path.join(ROOT, "src/types/mdast-util-mark.d.ts")],
          },
        },
        include: [...tsxFiles, path.join(ROOT, "src/types")],
      };
      const tsconfigPath = path.join(tmpDir, "tsconfig.json");
      fs.writeFileSync(tsconfigPath, JSON.stringify(tsconfig, null, 2), "utf8");

      const rootRequire = createRequire(path.join(ROOT, "package.json"));
      const tscBin = path.join(path.dirname(rootRequire.resolve("typescript/package.json")), "bin", "tsc");
      const run = spawnSync(process.execPath, [tscBin, "--pretty", "false", "--noEmit", "-p", tsconfigPath], {
        cwd: ROOT,
        encoding: "utf8",
        maxBuffer: 20 * 1024 * 1024,
      });
      const output = `${run.stdout ?? ""}${run.stderr ?? ""}`;

      if (run.status !== 0 || output.includes("error TS")) {
        // Map any reported block files back to route names for a readable failure.
        const detailed = output.replace(/(block-\d+\.tsx)/g, (name) => `${name} [${routeByBlock.get(name) ?? "?"}]`);
        expect.fail(`tsc failed compiling generated import blocks (status ${run.status}):\n${detailed}`);
      }
      expect(run.status).toBe(0);
      expect(output).not.toContain("error TS");
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  }, 60_000);
});
