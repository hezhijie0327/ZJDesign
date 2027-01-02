#!/usr/bin/env node
// Sync CSS `--ease-spring` in src/tokens/tokens.css from the shared anime.js spring
// preset (`MOTION_SPRINGS.press`) so pure CSS spring transitions and JS/WAAPI
// spring flights run the exact same physical curve. Run `node scripts/sync-motion-spring.mjs`
// after editing `MOTION_SPRINGS.press` (pinned by tests/motion-engine-morph.test.tsx).
import { readFileSync, writeFileSync } from "node:fs";
import { MOTION_SPRINGS } from "../src/lib/motionPresets.ts";
import { createMotionSpring, sampleSpringLinear } from "../src/lib/springEase.ts";

const FILE = new URL("../src/tokens/tokens.css", import.meta.url);
const css = readFileSync(FILE, "utf8");
const nextCurve = sampleSpringLinear(MOTION_SPRINGS.press, 50);
const re = /(\s*--ease-spring:\s*)([^;]+)(;)/;
const match = css.match(re);
if (!match) throw new Error("--ease-spring declaration not found in src/tokens/tokens.css");

if (process.argv.includes("--check")) {
  const nums = (s) => (s.match(/-?\d+(?:\.\d+)?/g) || []).join("|");
  if (nums(match[2]) !== nums(nextCurve)) {
    console.error("--ease-spring is out of sync with MOTION_SPRINGS.press — run node scripts/sync-motion-spring.mjs");
    process.exit(1);
  }
  console.log("motion spring token in sync");
} else {
  const out = css.replace(re, (_, pre, _old, post) => `${pre}${nextCurve}${post}`);
  writeFileSync(FILE, out);
  const s = createMotionSpring(MOTION_SPRINGS.press);
  console.log(`Updated --ease-spring from anime.js spring (settlingDuration=${s.settlingDuration}ms): ${nextCurve}`);
}
