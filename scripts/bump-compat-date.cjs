// Bump compatibility_date to the release date of the latest wrangler version
// published on npm, in playground/wrangler.jsonc (the design playground
// worker).
//
// Why the latest wrangler release date is the safe maximum: a compatibility
// date must not exceed the release date of the wrangler used to deploy, and
// Cloudflare Builds deploys with the latest wrangler.
//
// Plain Node.js with no dependencies; runs the same way from bash, zsh or
// PowerShell via `pnpm run bump-compat`.

const { execFileSync } = require("node:child_process");
const { readFileSync, writeFileSync } = require("node:fs");
const { join } = require("node:path");

// Windows resolves `npm` to npm.cmd, and current Node refuses to spawn
// .cmd/.bat shims directly (spawnSync EINVAL hardening) while args+shell
// is deprecated (DEP0190) — go through `cmd.exe /c` (a real executable,
// args stay structured) instead of spawning the shim.
const npmView = (/** @type {string[]} */ args) =>
  process.platform === "win32"
    ? execFileSync("cmd.exe", ["/c", "npm", "view", ...args], { encoding: "utf8" })
    : execFileSync("npm", ["view", ...args], { encoding: "utf8" });
const PACKAGE = "wrangler";
const WRANGLER_CONFIG = join(__dirname, "..", "playground", "wrangler.jsonc");

function latestWranglerRelease() {
  const version = npmView([PACKAGE, "version"]).trim();
  const time = JSON.parse(npmView([PACKAGE, "time", "--json"]));
  const iso = time[version];
  if (!iso) {
    throw new Error(`npm registry returned no release date for ${PACKAGE}@${version}`);
  }
  return { version, date: iso.slice(0, 10) };
}

function bump() {
  const { version, date } = latestWranglerRelease();
  let content = readFileSync(WRANGLER_CONFIG, "utf8");
  const current = content.match(/"compatibility_date"\s*:\s*"([^"]*)"/);
  if (!current) {
    console.warn(`WARN ${WRANGLER_CONFIG}: no compatibility_date found, skipped`);
    return;
  }
  if (current[1] === date) {
    console.log(`compatibility_date is already ${date} (wrangler ${version}) - nothing to do`);
    return;
  }
  content = content.replace(/"compatibility_date"\s*:\s*"[^"]*"/, `"compatibility_date": "${date}"`);
  writeFileSync(WRANGLER_CONFIG, content);
  console.log(`bumped: ${current[1]} -> ${date} (wrangler ${version})`);
  console.log(`  ${WRANGLER_CONFIG}`);
}

bump();
