#!/usr/bin/env node
// Sync CSS easing tokens (`--ease-spring` and `--ease-enter/exit/standard`) in
// src/tokens/tokens.css from the shared anime.js motion specs (`MOTION_SPRINGS`
// and `MOTION_EASE_TUPLES`). Run `node scripts/sync-motion-spring.mjs` after
// editing motionPresets.ts (pinned zero-drift by tests/motion-engine-morph.test.tsx).
import { readFileSync, writeFileSync } from "node:fs";
import { MOTION_SPRINGS } from "../src/lib/motionPresets.ts";
import { createMotionSpring, formatEaseToken, sampleSpringLinear } from "../src/lib/springEase.ts";

const FILE = new URL("../src/tokens/tokens.css", import.meta.url);
let css = readFileSync(FILE, "utf8");
const nextCurve = sampleSpringLinear(MOTION_SPRINGS.press, 50);
const nums = (s) => (s.match(/-?\d+(?:\.\d+)?/g) || []).join("|");

if (process.argv.includes("--check")) {
  const mSpring = css.match(/\s*--ease-spring:\s*([^;]+);/);
  if (!mSpring || nums(mSpring[1]) !== nums(nextCurve)) {
    console.error("--ease-spring is out of sync with MOTION_SPRINGS.press — run node scripts/sync-motion-spring.mjs");
    process.exit(1);
  }
  for (const name of ["enter", "exit", "standard", "color"]) {
    const m = css.match(new RegExp(`\\s*--ease-${name}:\\s*([^;]+);`));
    if (!m || m[1].trim() !== formatEaseToken(name)) {
      console.error(`--ease-${name} is out of sync with MOTION_EASE_TUPLES — run node scripts/sync-motion-spring.mjs`);
      process.exit(1);
    }
  }
  console.log("all motion easing tokens in sync");
} else {
  css = css.replace(/(\s*--ease-spring:\s*)([^;]+)(;)/, (_, pre, _old, post) => `${pre}${nextCurve}${post}`);
  for (const name of ["enter", "exit", "standard", "color"]) {
    css = css.replace(
      new RegExp(`(\\s*--ease-${name}:\\s*)([^;]+)(;)`),
      (_, pre, _old, post) => `${pre}${formatEaseToken(name)}${post}`,
    );
  }
  writeFileSync(FILE, css);
  const s = createMotionSpring(MOTION_SPRINGS.press);
  console.log(
    `Updated easing tokens from anime.js spring & cubicBezier (spring settlingDuration=${s.settlingDuration}ms).`,
  );
}
