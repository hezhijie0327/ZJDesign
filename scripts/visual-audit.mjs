/**
 * Real-browser responsive & material visual audit (`pnpm audit:responsive`).
 *
 * Audits every playground route at five device classes plus locale/theme
 * cross-passes in headless Chromium (Edge/Chrome via puppeteer-core resolved
 * from lighthouse — no extra dependency):
 *   ultra-narrow 320 (touch), mobile 390 (touch), tablet 768 (touch),
 *   desktop 1440, ultrawide 2560, narrow-window 480 (non-touch),
 *   plus mobile dark/black (EN) and desktop dark (EN).
 *
 * Checks per route: page-level horizontal overflow (+ non-clipped culprits),
 * specimen error boundaries, header control viewport fit / 28px floor,
 * visible toolbar viewport fit, local asset HTTP errors, uncaught page errors.
 *
 * Also runs interactive material & component scenes (computed CSS + geometry):
 * mark-highlight foot placement, hero floating orbit edge clearance & overlap,
 * triptych local palette isolation + .theme-light computed tokens, Switch thumb
 * (ivory on light, warm stone on dark/black), pointer sheen tracking & background-only paint,
 * AudioPlayer / VideoPlayer theme bars, all three Lightboxes in light/dark/black,
 * and desktop/mobile Keycap clearances and shell geometry.
 *
 * Requires `pnpm build` and `vite build playground` first (or `pnpm audit:responsive:build`).
 * Output (gitignored): .lighthouse-archive/visual-audit/<timestamp>/
 * Options: --out <dir>  --only-special  --skip-special
 */

import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { dirname, extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { LIGHTBOX_OPEN_DIALOG_SELECTOR, LIGHTBOX_SPECIMEN_CARD_SELECTOR } from "./visual-audit-selectors.ts";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, "..");
const DIST = join(ROOT, "playground", "dist");
const STAMP = new Date().toISOString().replace(/[:.]/g, "-");
const DEFAULT_OUT = join(ROOT, ".lighthouse-archive", "visual-audit", STAMP);

const argv = process.argv.slice(2);
function argValue(flag) {
  const i = argv.indexOf(flag);
  return i >= 0 ? argv[i + 1] : undefined;
}
const OUT_DIR = argValue("--out") ? resolve(argValue("--out")) : DEFAULT_OUT;
const ONLY_SPECIAL = argv.includes("--only-special");
const SKIP_SPECIAL = argv.includes("--skip-special");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".mp4": "video/mp4",
  ".opus": "audio/ogg",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".flf": "text/plain; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
};

function serveStatic(dir) {
  const server = createServer((req, res) => {
    const url = new URL(req.url ?? "/", "http://127.0.0.1");
    const pathname = decodeURIComponent(url.pathname);
    const candidate = resolve(dir, `.${pathname}`);
    const safe = candidate.startsWith(resolve(dir)) ? candidate : "";
    const file =
      safe && existsSync(safe) && statSync(safe).isFile() ? safe : extname(pathname) ? null : join(dir, "index.html");
    if (!file || !existsSync(file)) {
      res.writeHead(404, { "Content-Type": "text/plain" });
      res.end("Not found");
      return;
    }
    res.writeHead(200, {
      "Content-Type": MIME[extname(file)] ?? "application/octet-stream",
      "Cache-Control": "no-store",
    });
    res.end(readFileSync(file));
  });
  return new Promise((resolvePromise) => {
    server.listen(0, "127.0.0.1", () => resolvePromise(server));
  });
}

function browserPath() {
  if (process.env.CHROME_PATH && existsSync(process.env.CHROME_PATH)) return process.env.CHROME_PATH;
  const candidates =
    process.platform === "darwin"
      ? [
          "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
          "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
          "/Applications/Chromium.app/Contents/MacOS/Chromium",
        ]
      : process.platform === "win32"
        ? [
            "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
            "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
          ]
        : ["/usr/bin/microsoft-edge", "/usr/bin/google-chrome", "/usr/bin/chromium"];
  const found = candidates.find((p) => existsSync(p));
  if (!found) throw new Error("No Chromium browser found — set CHROME_PATH");
  return found;
}

function parseRoutes() {
  const src = readFileSync(join(ROOT, "playground/src/lib/demos.ts"), "utf8");
  const lines = src.split("\n");
  let groupId = null;
  const items = [];
  for (let i = 0; i < lines.length; i++) {
    const m = /^\s*id: "([^"]+)",\s*$/.exec(lines[i]);
    if (!m) continue;
    const next = (lines[i + 1] ?? "").trim();
    if (next.startsWith("nameKey:")) {
      groupId = m[1];
    } else if (next.startsWith("title:") && groupId) {
      items.push({ route: `${groupId}/${m[1]}`, id: m[1], group: groupId });
    }
  }
  // Sanity floor only (duplicate/merged demo routes are pruned during convergence)
  if (items.length < 200) throw new Error(`route parser found too few demos: ${items.length}`);
  return items;
}

const SWEEP_PASSES = [
  { id: "ultra-narrow", width: 320, height: 720, mobile: true, touch: true, theme: "light", lang: "zh", shots: true },
  { id: "mobile", width: 390, height: 844, mobile: true, touch: true, theme: "light", lang: "zh", shots: true },
  { id: "tablet", width: 768, height: 1024, mobile: true, touch: true, theme: "light", lang: "zh", shots: true },
  { id: "desktop", width: 1440, height: 900, mobile: false, touch: false, theme: "light", lang: "zh", shots: true },
  { id: "ultrawide", width: 2560, height: 1440, mobile: false, touch: false, theme: "light", lang: "zh", shots: true },
  {
    id: "narrow-window",
    width: 480,
    height: 900,
    mobile: false,
    touch: false,
    theme: "light",
    lang: "zh",
    shots: false,
  },
  { id: "mobile-dark-en", width: 390, height: 844, mobile: true, touch: true, theme: "dark", lang: "en", shots: false },
  {
    id: "mobile-black-en",
    width: 390,
    height: 844,
    mobile: true,
    touch: true,
    theme: "black",
    lang: "en",
    shots: false,
  },
  {
    id: "desktop-dark-en",
    width: 1440,
    height: 900,
    mobile: false,
    touch: false,
    theme: "dark",
    lang: "en",
    shots: false,
  },
];

const CURATED_IDS = new Set([
  "palette",
  "phi",
  "switch",
  "family-mark",
  "favicons",
  "audio",
  "video",
  "lightbox-direct",
  "lightbox",
  "virtual-keyboard",
  "keycap",
  "pro-table",
  "table",
  "markdown",
  "reader",
  "chat-kit",
  "tape",
  "command-palette",
  "app-shell",
]);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function auditPageDom(page) {
  return page.evaluate(() => {
    const vw = window.innerWidth;
    const root = document.documentElement;
    const overflowX = Math.max(0, Math.max(root.scrollWidth, document.body?.scrollWidth ?? 0) - vw);

    function clippedAbove(el) {
      let node = el.parentElement;
      while (node && node !== root && node !== document.body) {
        const cs = getComputedStyle(node);
        if (
          cs.overflowX === "auto" ||
          cs.overflowX === "scroll" ||
          cs.overflowX === "hidden" ||
          cs.overflowX === "clip"
        ) {
          const r = node.getBoundingClientRect();
          if (r.right <= vw + 1) return true;
        }
        node = node.parentElement;
      }
      return false;
    }

    const offenders = [];
    if (overflowX > 1) {
      for (const el of document.querySelectorAll("body *")) {
        const r = el.getBoundingClientRect();
        if (r.width <= 0 || r.height <= 0) continue;
        if (r.right <= vw + 1 && r.left >= -1) continue;
        if (el.closest("[inert]")) continue;
        if (clippedAbove(el)) continue;
        offenders.push({
          tag: el.tagName.toLowerCase(),
          cls: String(el.getAttribute("class") ?? "").slice(0, 110),
          left: Math.round(r.left),
          right: Math.round(r.right),
          text: (el.textContent ?? "").trim().slice(0, 50),
        });
        if (offenders.length >= 6) break;
      }
    }

    const headerViolations = [];
    for (const btn of document.querySelectorAll("header button")) {
      const r = btn.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      if (r.width < 28 || r.height < 28 || r.left < -1 || r.right > vw + 1) {
        headerViolations.push({
          label: btn.getAttribute("aria-label") ?? (btn.textContent ?? "").trim().slice(0, 24),
          w: Math.round(r.width),
          h: Math.round(r.height),
          left: Math.round(r.left),
          right: Math.round(r.right),
        });
      }
    }

    const toolbarViolations = [];
    for (const tb of document.querySelectorAll('[role="toolbar"]')) {
      const r = tb.getBoundingClientRect();
      if (r.width === 0) continue;
      if (r.left < -2 || r.right > vw + 2) {
        toolbarViolations.push({ left: Math.round(r.left), right: Math.round(r.right), vw });
      }
    }

    const specimen = document.querySelector("[data-specimen-error]");
    return {
      overflowX: Math.round(overflowX),
      offenders,
      headerViolations,
      toolbarViolations,
      specimenError: specimen ? (specimen.textContent ?? "").slice(0, 200) : null,
      viteOverlay: Boolean(document.querySelector("vite-error-overlay")),
    };
  });
}

const FIXTURE_404_PATHS = new Set([
  // Deliberate failure-fixture URLs rendered by fallback/error demos
  "/no-such-image.png",
  "/no-such.png",
  "/og-card.jpg",
  "/avatar.jpg",
  "/media/missing-polaroid-fixture.webp",
  "/media/favicon-missing.png",
  "/media/missing-cover.webp",
  "/media/missing-avatar.webp",
  "/media/favicon-broken.png",
  "/media/does-not-exist-favicon.png",
  "/media/dead-tile.jpg",
]);

async function launchAuditBrowser() {
  const rootRequire = createRequire(import.meta.url);
  const fromLighthouse = createRequire(rootRequire.resolve("lighthouse"));
  const puppeteerMod = fromLighthouse("puppeteer-core");
  const puppeteer = puppeteerMod.default ?? puppeteerMod;
  return puppeteer.launch({
    executablePath: browserPath(),
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });
}

async function runSweep(_sharedBrowser, baseUrl, routes, outDir) {
  const allItems = [{ route: "", id: "__home", group: "home" }, ...routes];
  const summary = [];
  const failures = [];
  const shotDir = join(outDir, "screenshots");
  mkdirSync(shotDir, { recursive: true });
  const CHUNK = 40;

  // Outer loop that guarantees EVERY route index is visited exactly once even
  // when an inner browser dies mid-chunk: track visited set per pass.
  async function runPassResilient(pass) {
    const visited = new Set();
    const remaining = () => allItems.map((x, i) => ({ ...x, idx: i })).filter((x) => !visited.has(x.idx));
    while (remaining().length > 0) {
      const batch = remaining().slice(0, CHUNK);
      const browser = await launchAuditBrowser();
      let browserGone = false;
      browser.on("disconnected", () => {
        browserGone = true;
      });
      const pageErrors = [];
      const localHttpErrors = [];
      const mainNavs = [];
      let currentRoute = "";
      try {
        const context = await browser.createBrowserContext();
        const page = await context.newPage();
        await page.setViewport({
          width: pass.width,
          height: pass.height,
          isMobile: Boolean(pass.mobile),
          hasTouch: Boolean(pass.touch),
          deviceScaleFactor: 1,
        });
        if (typeof page.setBypassServiceWorker === "function") await page.setBypassServiceWorker(true);
        await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
        await page.evaluateOnNewDocument(
          (theme, lang) => {
            try {
              localStorage.setItem("zj-theme", theme);
              localStorage.setItem("zj-design-lang", lang);
            } catch {
              // optional
            }
          },
          pass.theme,
          pass.lang,
        );
        await page.setRequestInterception(true);
        page.on("request", (req) => {
          const url = req.url();
          if (url.startsWith("data:") || url.startsWith("blob:") || url.startsWith(baseUrl)) {
            req.continue().catch(() => {});
          } else {
            req.abort("blockedbyclient").catch(() => {});
          }
        });
        page.on("pageerror", (err) =>
          pageErrors.push({ route: currentRoute, message: String(err.message ?? err).slice(0, 200) }),
        );
        page.on("response", (res) => {
          if (res.status() >= 400 && res.url().startsWith(baseUrl)) {
            const u = new URL(res.url());
            if (!FIXTURE_404_PATHS.has(u.pathname)) {
              localHttpErrors.push({ route: currentRoute, status: res.status(), url: u.pathname });
            }
          }
        });
        page.on("framenavigated", (frame) => {
          if (frame === page.mainFrame()) mainNavs.push({ route: currentRoute, url: frame.url() });
        });

        await page.goto(`${baseUrl}/#/`, { waitUntil: "domcontentloaded", timeout: 20000 });
        await sleep(250);

        for (const item of batch) {
          if (browserGone) break;
          currentRoute = item.route;
          pageErrors.length = 0;
          localHttpErrors.length = 0;
          mainNavs.length = 0;
          const hash = item.route ? `#/${item.route}` : "#/";
          try {
            await page.evaluate((h) => {
              window.location.hash = h;
              window.scrollTo(0, 0);
            }, hash);
            await page.waitForFunction(() => !document.querySelector("[data-demo-loading]"), { timeout: 8000 });
            await sleep(50);

            const m = await auditPageDom(page);
            const issues = [];
            if (m.overflowX > 1) issues.push({ kind: "overflow-x", px: m.overflowX, offenders: m.offenders });
            if (m.specimenError) issues.push({ kind: "specimen-error", detail: m.specimenError });
            if (m.viteOverlay) issues.push({ kind: "vite-overlay" });
            if (m.headerViolations.length) issues.push({ kind: "header-controls", detail: m.headerViolations });
            if (m.toolbarViolations.length) issues.push({ kind: "toolbar-viewport", detail: m.toolbarViolations });
            if (pageErrors.length) issues.push({ kind: "pageerror", detail: [...pageErrors] });
            if (localHttpErrors.length) issues.push({ kind: "local-http", detail: [...localHttpErrors] });
            const unexpectedNavs = mainNavs.filter((n) => !n.url.startsWith(`${baseUrl}/#`));
            if (unexpectedNavs.length) issues.push({ kind: "main-frame-navigation", detail: [...unexpectedNavs] });
            if (!page.url().startsWith(baseUrl)) issues.push({ kind: "unexpected-origin", url: page.url() });

            visited.add(item.idx);
            if (issues.length) {
              failures.push({ pass: pass.id, route: item.route || "home", issues });
            }
            if (pass.shots && (item.id === "__home" || CURATED_IDS.has(item.id))) {
              const name = item.route || "home";
              try {
                await page.screenshot({ path: join(shotDir, `${pass.id}__${name.replaceAll("/", "_")}.png`) });
              } catch {
                // non-fatal
              }
            }
          } catch (err) {
            // Do NOT mark visited: this item runs first on the next fresh browser.
            failures.push({
              pass: pass.id,
              route: item.route || "home",
              kind: "frame-detached-or-timeout-retry",
              detail: String(err?.message ?? err).slice(0, 180),
              retried: true,
            });
            break;
          }
        }
      } catch (err) {
        failures.push({
          pass: pass.id,
          kind: "batch-setup-error",
          detail: String(err?.message ?? err).slice(0, 180),
          retried: true,
        });
      } finally {
        await browser.close().catch(() => {});
      }

      // Guard against an item failing forever on fresh browsers too
      if (batch.every((b) => !visited.has(b.idx))) {
        const stuck = batch[0];
        visited.add(stuck.idx);
        failures.push({
          pass: pass.id,
          route: stuck.route || "home",
          kind: "repeated-browser-failure",
          detail: "Route prevented completion across two fresh browser instances",
        });
      }
    }

    // Home section shots on a fresh clean page
    if (pass.shots) {
      await saveScreenshots(pass, baseUrl, shotDir);
    }
    const passFailures = new Set(failures.filter((f) => f.pass === pass.id && !f.retried).map((f) => f.route || "home"))
      .size;
    const totalChecked = allItems.length;
    summary.push({ pass: pass.id, checked: totalChecked, routesWithIssues: passFailures });
    console.log(`[sweep] ${pass.id.padEnd(17)} checked=${totalChecked} routesWithIssues=${passFailures}`);
  }

  async function saveScreenshots(pass, base, dir) {
    try {
      const browser = await launchAuditBrowser();
      try {
        const context = await browser.createBrowserContext();
        const page = await context.newPage();
        await page.setViewport({
          width: pass.width,
          height: pass.height,
          isMobile: Boolean(pass.mobile),
          hasTouch: Boolean(pass.touch),
          deviceScaleFactor: 1,
        });
        await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
        await page.evaluateOnNewDocument(
          (theme, lang) => {
            try {
              localStorage.setItem("zj-theme", theme);
              localStorage.setItem("zj-design-lang", lang);
            } catch {}
          },
          pass.theme,
          pass.lang,
        );
        await page.goto(`${base}/#/`, { waitUntil: "domcontentloaded", timeout: 20000 });
        await sleep(300);
        for (const [idx, selector] of ["#landing-live", "#landing-directory"].entries()) {
          await page.evaluate((sel) => {
            document.querySelector(sel)?.scrollIntoView({ behavior: "instant", block: "start" });
          }, selector);
          await sleep(150);
          await page.screenshot({ path: join(dir, `${pass.id}__home-section-${idx}.png`) });
        }
        await context.close();
      } finally {
        await browser.close().catch(() => {});
      }
    } catch (err) {
      console.log(`[home-shots:${pass.id}] skipped: ${String(err?.message ?? err).slice(0, 80)}`);
    }
  }

  const safePass = async (pass) => {
    try {
      await runPassResilient(pass);
    } catch (err) {
      summary.push({ pass: pass.id, checked: 0, routesWithIssues: -1, fatal: String(err).slice(0, 160) });
    }
  };
  // Max 2 passes at once, each with its own fresh browser per 40-route chunk
  for (let i = 0; i < SWEEP_PASSES.length; i += 2) {
    await Promise.all(SWEEP_PASSES.slice(i, i + 2).map(safePass));
  }

  return {
    summary: summary.sort(
      (a, b) => SWEEP_PASSES.findIndex((p) => p.id === a.pass) - SWEEP_PASSES.findIndex((p) => p.id === b.pass),
    ),
    failures: failures.filter((f) => !f.retried),
  };
}

/** Find a route by exact group/id or suffix fallback. */
function routeFor(routes, id, group) {
  const exact = routes.find((r) => r.id === id && (!group || r.group === group));
  return exact ? exact.route : (routes.find((r) => r.id === id)?.route ?? "");
}

async function gotoRoute(page, route, extraWait = 120) {
  await page.evaluate(
    (hash) => {
      window.location.hash = hash;
      window.scrollTo(0, 0);
    },
    route ? `#/${route}` : "#/",
  );
  await page.waitForFunction(() => !document.querySelector("[data-demo-loading]"), { timeout: 12000 });
  await sleep(extraWait);
}

async function setThemeAndReload(page, theme) {
  await page.evaluate((t) => localStorage.setItem("zj-theme", t), theme);
  await page.reload({ waitUntil: "domcontentloaded", timeout: 20000 });
  await page.waitForFunction(() => Boolean(document.querySelector("h1")), { timeout: 12000 });
  await sleep(200);
}

async function specialShot(page, dir, name, selector) {
  const path = join(dir, `${name}.png`);
  try {
    if (selector) {
      const el = await page.$(selector);
      if (el) {
        await el.screenshot({ path });
        return path;
      }
    }
    await page.screenshot({ path });
  } catch (err) {
    console.log(`[shot:${name}] fallback: ${String(err?.message ?? err).slice(0, 80)}`);
    try {
      await page.screenshot({ path });
    } catch {
      // page gone — skip screenshot, keep metrics
    }
  }
  return path;
}

async function runSpecialScenes(_browser, baseUrl, routes, outDir) {
  const dir = join(outDir, "special");
  mkdirSync(dir, { recursive: true });
  const results = {};

  const persist = () => {
    writeFileSync(join(outDir, "special.json"), JSON.stringify(results, null, 2));
  };

  const runScene = async (name, fn) => {
    const browser = await launchAuditBrowser();
    browser.process()?.on("exit", (code, sig) => {
      console.log(`[scene-browser:${name}] exited code=${code} signal=${sig}`);
    });
    try {
      const context = await browser.createBrowserContext();
      await fn(context);
      await context.close().catch(() => {});
    } catch (err) {
      results.__sceneErrors = results.__sceneErrors || {};
      results.__sceneErrors[name] = String(err?.message ?? err).slice(0, 240);
      console.log(`[scene-error:${name}]`, String(err?.message ?? err).slice(0, 200));
    } finally {
      await browser.close().catch(() => {});
      persist();
    }
  };

  // S1 — mark-highlight foot anchoring at hero & prose line-heights
  await runScene("S1", async (context) => {
    {
      results.markHighlight = {};
      const page = await context.newPage();
      await page.setViewport({ width: 1440, height: 960, deviceScaleFactor: 2 });
      await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "no-preference" }]);
      await page.goto(`${baseUrl}/#/`, { waitUntil: "domcontentloaded" });
      await setThemeAndReload(page, "light");
      await sleep(200);
      for (const tier of ["light", "dark", "black"]) {
        await setThemeAndReload(page, tier);
        const measure = await page.evaluate(() => {
          const host = document.querySelector("h1 .mark-highlight");
          const hr = host.getBoundingClientRect();
          const ps = getComputedStyle(host, "::before");
          const bottomPx = Number.parseFloat(ps.bottom);
          const heightPx = Number.parseFloat(ps.height);
          const topFromBoxBottom = bottomPx + heightPx;
          const stripTopFromHostTop = hr.height - topFromBoxBottom;
          return { bottomPx, heightPx, hostH: hr.height, topFraction: stripTopFromHostTop / hr.height };
        });
        const h1 = await page.$("h1");
        await h1.screenshot({ path: join(dir, `hero-title-${tier}-1440.png`) });
        results.markHighlight[tier] = { ...measure, pass: measure.topFraction >= 0.6 };
      }
      await setThemeAndReload(page, "light");
      await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
      await gotoRoute(page, "", 250);
      const h1m = await page.$("h1");
      await h1m.screenshot({ path: join(dir, "hero-title-light-390.png") });
      await page.close();
    }
  });

  // S2 — hero floating glass orbit: edge clearance & zero content collision under parallax
  await runScene("S2", async (context) => {
    {
      results.heroOrbit = {};
      const page = await context.newPage();
      for (const width of [1280, 1440, 1920, 2560]) {
        await page.setViewport({ width, height: 1000, deviceScaleFactor: 1 });
        await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "no-preference" }]);
        await page.goto(`${baseUrl}/#/`, { waitUntil: "domcontentloaded" });
        await setThemeAndReload(page, "light");
        await sleep(250);
        const widthReports = [];
        for (const [label, mx, my] of [
          ["left-extreme", 2, 280],
          ["right-extreme", width - 2, 280],
        ]) {
          await page.mouse.move(mx, my);
          await sleep(280);
          const report = await page.evaluate(() => {
            const cards = Array.from(document.querySelectorAll("[data-hero-orbit] > div")).map((a) => {
              const r = a.getBoundingClientRect();
              return { name: a.textContent?.trim(), left: r.left, right: r.right, top: r.top, bottom: r.bottom };
            });
            const heroRoot = document.querySelector("[data-hero-orbit]")?.parentElement?.parentElement ?? document.body;
            const targetSelectors = ["h1", "p", "dl", '[role="radiogroup"]'];
            const targets = [];
            for (const sel of targetSelectors) {
              for (const el of heroRoot.querySelectorAll(sel)) {
                if (el.closest("[data-hero-orbit]")) continue;
                const r = el.getBoundingClientRect();
                if (r.width > 0)
                  targets.push({
                    sel,
                    text: (el.textContent ?? "").trim().slice(0, 18),
                    left: r.left,
                    right: r.right,
                    top: r.top,
                    bottom: r.bottom,
                  });
              }
            }
            for (const el of heroRoot.querySelectorAll("button, a")) {
              if (el.closest("[data-hero-orbit]")) continue;
              const r = el.getBoundingClientRect();
              if (r.width > 0 && r.height > 0)
                targets.push({
                  sel: "action",
                  text: (el.textContent ?? "").trim().slice(0, 18),
                  left: r.left,
                  right: r.right,
                  top: r.top,
                  bottom: r.bottom,
                });
            }
            const overlaps = [];
            for (const c of cards) {
              for (const t of targets) {
                const ix = Math.min(c.right, t.right) - Math.max(c.left, t.left);
                const iy = Math.min(c.bottom, t.bottom) - Math.max(c.top, t.top);
                if (ix > 2 && iy > 2)
                  overlaps.push({ card: c.name, target: `${t.sel}:${t.text}`, ix: Math.round(ix), iy: Math.round(iy) });
              }
            }
            const minEdge = Math.min(...cards.map((c) => Math.min(c.left, window.innerWidth - c.right)));
            return { cards, minEdgePx: Math.round(minEdge * 10) / 10, overlaps };
          });
          widthReports.push({ position: label, ...report });
          if (width === 1440 || width === 2560) {
            await page.screenshot({ path: join(dir, `hero-orbit-${width}-${label}.png`) });
          }
        }
        results.heroOrbit[width] = {
          reports: widthReports,
          pass: widthReports.every((r) => r.cards.length === 4 && r.minEdgePx >= 16 && r.overlaps.length === 0),
        };
      }
      await page.close();
    }
  });

  // S3 — triptych local palette isolation + .theme-light computed values inside dark page
  await runScene("S3", async (context) => {
    {
      results.triptych = {};
      const page = await context.newPage();
      await page.setViewport({ width: 1440, height: 960, deviceScaleFactor: 2 });
      await page.goto(`${baseUrl}/#/`, { waitUntil: "domcontentloaded" });
      await setThemeAndReload(page, "light");
      await gotoRoute(page, "", 200);
      await page.evaluate(() => document.querySelector("#landing-live")?.scrollIntoView({ behavior: "instant" }));
      await sleep(150);

      const before = await page.evaluate(() => ({
        htmlClass: document.documentElement.className,
        bodyBg: getComputedStyle(document.body).backgroundColor,
        tiers: Array.from(document.querySelectorAll("[data-local-theme]")).map((c) =>
          c.getAttribute("data-local-theme"),
        ),
      }));
      await page.screenshot({ path: join(dir, "triptych-global-light-initial.png") });

      // Click first card's inner primary action, then second card's bottom cycle button
      await page.evaluate(() => {
        const cards = document.querySelectorAll("[data-local-theme]");
        cards[0]?.querySelector("button")?.click();
        const secondButtons = cards[1]?.querySelectorAll("button");
        secondButtons?.[secondButtons.length - 1]?.click();
      });
      await sleep(350);
      const after = await page.evaluate(() => ({
        htmlClass: document.documentElement.className,
        bodyBg: getComputedStyle(document.body).backgroundColor,
        tiers: Array.from(document.querySelectorAll("[data-local-theme]")).map((c) =>
          c.getAttribute("data-local-theme"),
        ),
      }));
      await page.screenshot({ path: join(dir, "triptych-global-light-after-local-clicks.png") });
      results.triptych.lightGlobal = {
        before,
        after,
        pass:
          before.htmlClass === after.htmlClass && before.bodyBg === after.bodyBg && after.tiers[1] !== before.tiers[1],
      };

      // Now global dark: .theme-light card must compute real light tokens
      await setThemeAndReload(page, "dark");
      await page.evaluate(() => document.querySelector("#landing-live")?.scrollIntoView({ behavior: "instant" }));
      await sleep(150);
      const darkScope = await page.evaluate(() => {
        const cards = Array.from(document.querySelectorAll("[data-local-theme]"));
        const firstPaper = cards[0]?.querySelector(".bg-paper");
        return {
          htmlClass: document.documentElement.className,
          bodyBg: getComputedStyle(document.body).backgroundColor,
          cardBg: cards[0] ? getComputedStyle(cards[0]).backgroundColor : null,
          lightPaperBg: firstPaper ? getComputedStyle(firstPaper).backgroundColor : null,
          tiers: cards.map((c) => c.getAttribute("data-local-theme")),
        };
      });
      await page.screenshot({ path: join(dir, "triptych-global-dark-with-light-card.png") });
      results.triptych.darkGlobal = {
        ...darkScope,
        pass: darkScope.lightPaperBg === "rgb(255, 254, 251)" && darkScope.htmlClass.includes("dark"),
      };
      await page.close();
    }
  });

  // S4 — Switch token thumb (--switch-thumb per tier) across light/dark/black
  await runScene("S4", async (context) => {
    {
      results.switch = {};
      const page = await context.newPage();
      const switchRoute = routeFor(routes, "switch");
      for (const tier of ["light", "dark", "black"]) {
        await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
        await page.goto(`${baseUrl}/#/${switchRoute}`, { waitUntil: "domcontentloaded" });
        await setThemeAndReload(page, tier);
        await gotoRoute(page, switchRoute, 250);
        const knobs = await page.evaluate(() => {
          return Array.from(document.querySelectorAll('[role="switch"]'))
            .slice(0, 6)
            .map((s) => {
              const span = s.querySelector("span");
              return {
                checked: s.getAttribute("aria-checked"),
                bg: span ? getComputedStyle(span).backgroundColor : null,
                track: getComputedStyle(s).backgroundColor,
              };
            });
        });
        const expectedThumb = { light: "rgb(255, 254, 251)", dark: "rgb(133, 125, 110)", black: "rgb(133, 125, 110)" }[
          tier
        ];
        results.switch[tier] = { knobs, pass: knobs.length > 0 && knobs.every((k) => k.bg === expectedThumb) };
        await specialShot(page, dir, `switch-demo-${tier}-1440`, "main section");
        if (tier === "light") {
          await specialShot(page, dir, "switch-bench-toolbar-light", '[role="toolbar"]');
        }
      }
      await page.close();
    }
  });

  // S5 — pointer sheen tracking & background-only paint
  await runScene("S5", async (context) => {
    {
      results.sheen = {};
      const page = await context.newPage();
      await page.setViewport({ width: 1440, height: 960, deviceScaleFactor: 2 });
      await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "no-preference" }]);
      await page.goto(`${baseUrl}/#/brand/awesome`, { waitUntil: "domcontentloaded" });
      await setThemeAndReload(page, "light");
      for (const tier of ["light", "dark"]) {
        await setThemeAndReload(page, tier);
        await gotoRoute(page, "brand/awesome", 250);
        await page.evaluate(() =>
          document
            .querySelector("button.card-sheen, a.card-sheen")
            ?.scrollIntoView({ block: "center", behavior: "instant" }),
        );
        await sleep(200);
        const cardHandle = await page.$("button.card-sheen, a.card-sheen");
        const box = await cardHandle.boundingBox();
        const px = box.x + Math.min(box.width - 20, 120);
        const py = box.y + Math.min(box.height - 20, 80);
        await page.mouse.move(px, py, { steps: 4 });
        await sleep(350);
        const state = await page.evaluate(() => {
          const card = document.querySelector("button.card-sheen, a.card-sheen");
          const cs = getComputedStyle(card);
          const p = card.querySelector("p, span");
          return {
            alpha: Number.parseFloat(cs.getPropertyValue("--sheen-alpha")),
            spotX: cs.getPropertyValue("--spot-x"),
            spotY: cs.getPropertyValue("--spot-y"),
            bgImage: cs.backgroundImage.slice(0, 60),
            paragraphBgImage: p ? getComputedStyle(p).backgroundImage : null,
          };
        });
        await cardHandle.screenshot({ path: join(dir, `sheen-hover-${tier}.png`) });
        results.sheen[tier] = {
          ...state,
          pass: state.alpha > 0.9 && state.bgImage.includes("radial-gradient") && state.paragraphBgImage === "none",
        };
      }
      await page.close();
    }
  });

  // S6 — AudioPlayer, VideoPlayer and all three Lightboxes across tiers & widths
  await runScene("S6", async (context) => {
    {
      results.media = { players: {}, lightboxes: {} };
      const audioRoute = routeFor(routes, "audio", "media");
      const videoRoute = routeFor(routes, "video", "media");
      const page = await context.newPage();

      const expectedSurface = { light: "rgb(252, 252, 250)", dark: "rgb(31, 29, 25)", black: "rgb(11, 11, 12)" };
      for (const tier of ["light", "dark", "black"]) {
        await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
        await page.goto(`${baseUrl}/#/${audioRoute}`, { waitUntil: "domcontentloaded" });
        await setThemeAndReload(page, tier);
        await gotoRoute(page, audioRoute, 250);
        const audioCheck = await page.evaluate(() => {
          const el = document.querySelector("audio")?.closest("div");
          if (!el) return null;
          return {
            bg: getComputedStyle(el).backgroundColor,
            text: getComputedStyle(el).color,
            overflow: el.scrollWidth - el.clientWidth,
          };
        });
        // Capture outer bar (parent of audio element)
        const audioBar = await page.$("audio");
        if (audioBar) {
          const barHandle = await audioBar.evaluateHandle((a) => a.parentElement);
          await barHandle.asElement()?.screenshot({ path: join(dir, `audio-bar-${tier}-1440.png`) });
        }
        results.media.players[`audio-${tier}`] = {
          ...audioCheck,
          pass: Boolean(audioCheck && audioCheck.bg === expectedSurface[tier] && audioCheck.overflow <= 1),
        };

        await gotoRoute(page, videoRoute, 300);
        await specialShot(page, dir, `video-${tier}-1440`, "main section");
        const videoCheck = await page.evaluate(() => {
          const video = document.querySelector("video");
          const frame = video?.parentElement?.parentElement;
          return frame ? { bg: getComputedStyle(frame).backgroundColor } : null;
        });
        results.media.players[`video-${tier}`] = {
          ...videoCheck,
          pass: Boolean(videoCheck && videoCheck.bg === expectedSurface[tier]),
        };
      }

      // Narrow mobile audio/video check at 320 & 390 light
      for (const width of [320, 390]) {
        await page.setViewport({ width, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
        await setThemeAndReload(page, "light");
        await gotoRoute(page, audioRoute, 250);
        const narrowAudio = await page.evaluate(() => {
          const el = document.querySelector("audio")?.closest("div");
          return el
            ? { overflow: el.scrollWidth - el.clientWidth, right: el.getBoundingClientRect().right, vw: innerWidth }
            : null;
        });
        results.media.players[`audio-light-${width}`] = {
          ...narrowAudio,
          pass: Boolean(narrowAudio && narrowAudio.overflow <= 1 && narrowAudio.right <= width + 1),
        };
        await specialShot(page, dir, `audio-bar-light-${width}`, "main section");
        await gotoRoute(page, videoRoute, 250);
        await specialShot(page, dir, `video-frame-light-${width}`, "main section");
      }

      await page.close().catch(() => {});

      // Lightboxes on media/lightbox-direct: deterministic per-card openers on
      // fresh isolated pages (no shared history stack between lightbox cases).
      const lbRoute = routeFor(routes, "lightbox-direct", "media");
      const scenarios = [
        { card: 0, kind: "shell", tier: "light", width: 1440, height: 900, mobileFlag: false },
        { card: 0, kind: "shell", tier: "dark", width: 1440, height: 900, mobileFlag: false },
        { card: 0, kind: "shell", tier: "black", width: 1440, height: 900, mobileFlag: false },
        { card: 1, kind: "viewer", tier: "light", width: 1440, height: 900, mobileFlag: false },
        { card: 1, kind: "viewer", tier: "dark", width: 1440, height: 900, mobileFlag: false },
        { card: 1, kind: "viewer", tier: "black", width: 1440, height: 900, mobileFlag: false },
        { card: 2, kind: "results", tier: "light", width: 1440, height: 900, mobileFlag: false },
        { card: 2, kind: "results", tier: "dark", width: 1440, height: 900, mobileFlag: false },
        { card: 2, kind: "results", tier: "black", width: 1440, height: 900, mobileFlag: false },
        { card: 1, kind: "viewer", tier: "light", width: 390, height: 844, mobileFlag: true },
        { card: 1, kind: "viewer", tier: "light", width: 320, height: 720, mobileFlag: true },
        { card: 2, kind: "results", tier: "light", width: 390, height: 844, mobileFlag: true },
        { card: 2, kind: "results", tier: "light", width: 320, height: 720, mobileFlag: true },
      ];

      for (const sc of scenarios) {
        const page = await context.newPage();
        const key = `${sc.kind}-${sc.tier}-${sc.width}`;
        try {
          await page.setViewport({
            width: sc.width,
            height: sc.height,
            deviceScaleFactor: 2,
            isMobile: sc.mobileFlag,
            hasTouch: sc.mobileFlag,
          });
          await page.evaluateOnNewDocument((t) => {
            try {
              localStorage.setItem("zj-theme", t);
            } catch {
              // storage optional
            }
          }, sc.tier);
          await page.goto(`${baseUrl}/#/${lbRoute}`, { waitUntil: "domcontentloaded", timeout: 20000 });
          await page.waitForFunction(
            (cardSelector) =>
              !document.querySelector("[data-demo-loading]") &&
              Array.from(document.querySelectorAll(cardSelector)).some((s) => s.querySelector("button")),
            { timeout: 12000 },
            LIGHTBOX_SPECIMEN_CARD_SELECTOR,
          );
          await sleep(150);
          const opened = await page.evaluate(
            (cardIndex, cardSelector) => {
              const sections = Array.from(document.querySelectorAll(cardSelector)).filter(
                (s) => s.querySelectorAll("button").length > 0,
              );
              const sec = sections[cardIndex];
              const btn = sec?.querySelector("button");
              if (!btn) return { ok: false, sectionCount: sections.length };
              btn.click();
              return { ok: true, sectionCount: sections.length, label: (btn.textContent ?? "").trim() };
            },
            sc.card,
            LIGHTBOX_SPECIMEN_CARD_SELECTOR,
          );
          await sleep(500);

          const metrics = await page.evaluate(
            (info) => {
              const intersects = (a, b) =>
                !(a.right <= b.left || a.left >= b.right || a.bottom <= b.top || a.top >= b.bottom);
              if (info.kind === "results") {
                const root = Array.from(document.querySelectorAll(info.dialogSelector)).find(
                  (d) => getComputedStyle(d).position === "fixed",
                );
                if (!root) return { missing: true, info: info.opened };
                const bars = Array.from(root.children).map((c) => getComputedStyle(c).backgroundColor);
                return { rootBg: getComputedStyle(root).backgroundColor, bars };
              }
              const dlg = document.querySelector("dialog.lightbox[open]");
              if (!dlg) return { missing: true, info: info.opened };
              const dlgBg = getComputedStyle(dlg).backgroundColor;
              // Only measure buttons belonging to this dialog's own chrome, not nested page buttons behind it
              const btns = Array.from(dlg.querySelectorAll("button")).map((b) => b.getBoundingClientRect());
              const overlapsButtons = btns.some((a, i) => btns.slice(i + 1).some((b) => intersects(a, b)));
              if (info.kind === "shell") {
                const card = dlg.firstElementChild;
                return { dlgBg, cardBg: card ? getComputedStyle(card).backgroundColor : null, overlapsButtons };
              }
              const img = dlg.querySelector("img");
              const stage = img?.closest(".overflow-hidden") ?? dlg.querySelector(".overflow-hidden");
              const ir = img?.getBoundingClientRect();
              const sr = stage?.getBoundingClientRect();
              const insideStage =
                ir && sr
                  ? ir.top >= sr.top - 1 &&
                    ir.bottom <= sr.bottom + 1 &&
                    ir.left >= sr.left - 1 &&
                    ir.right <= sr.right + 1
                  : false;
              return {
                dlgBg,
                overlapsButtons,
                imageInsideStage: insideStage,
                imgRect: ir
                  ? [Math.round(ir.left), Math.round(ir.top), Math.round(ir.right), Math.round(ir.bottom)]
                  : null,
                stageRect: sr
                  ? [Math.round(sr.left), Math.round(sr.top), Math.round(sr.right), Math.round(sr.bottom)]
                  : null,
              };
            },
            { kind: sc.kind, opened, dialogSelector: LIGHTBOX_OPEN_DIALOG_SELECTOR },
          );

          const expected =
            sc.kind === "results"
              ? sc.tier === "light"
                ? "rgb(246, 245, 242)"
                : sc.tier === "dark"
                  ? "rgb(22, 21, 18)"
                  : "rgb(0, 0, 0)"
              : expectedSurface[sc.tier];
          const ok =
            sc.kind === "results"
              ? metrics.rootBg === expected
              : sc.kind === "shell"
                ? metrics.dlgBg === "rgba(0, 0, 0, 0)" && !metrics.overlapsButtons && metrics.cardBg === expected
                : metrics.dlgBg === expected && metrics.imageInsideStage && !metrics.overlapsButtons;
          results.media.lightboxes[key] = { ...metrics, pass: Boolean(ok) };
          await page.screenshot({ path: join(dir, `lightbox-${key}.png`) });
        } catch (err) {
          results.media.lightboxes[key] = { pass: false, error: String(err?.message ?? err).slice(0, 160) };
        } finally {
          await page.close().catch(() => {});
        }
      }
    }
  });

  // S7 — Keycap precision clearances & shell geometry across viewports and tiers
  await runScene("S7", async (context) => {
    {
      results.keyboard = {};
      const kbRoute = routeFor(routes, "virtual-keyboard", "virtual-input");
      const cases = [
        { name: "light-1440", width: 1440, height: 960, mobile: false, tier: "light" },
        { name: "dark-1440", width: 1440, height: 960, mobile: false, tier: "dark" },
        { name: "tablet-window-1024", width: 1024, height: 800, mobile: false, tier: "light" },
        { name: "narrow-window-800", width: 800, height: 800, mobile: false, tier: "light" },
        { name: "ultrawide-2560", width: 2560, height: 1200, mobile: false, tier: "light" },
        { name: "mobile-390", width: 390, height: 844, mobile: true, tier: "light" },
        { name: "mobile-320", width: 320, height: 760, mobile: true, tier: "light" },
        { name: "mobile-dark-390", width: 390, height: 844, mobile: true, tier: "dark" },
      ];
      for (const c of cases) {
        const page = await context.newPage();
        await page.setViewport({
          width: c.width,
          height: c.height,
          isMobile: c.mobile,
          hasTouch: c.mobile,
          deviceScaleFactor: 2,
        });
        await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
        await page.goto(`${baseUrl}/#/${kbRoute}`, { waitUntil: "domcontentloaded" });
        await setThemeAndReload(page, c.tier);
        await gotoRoute(page, kbRoute, 350);

        const m = await page.evaluate(() => {
          const groups = Array.from(document.querySelectorAll('[role="group"]')).filter(
            (g) => g.querySelectorAll(":scope button").length > 20,
          );
          const panel = groups[groups.length - 1];
          if (!panel) return { found: false };
          const pr = panel.getBoundingClientRect();
          const keys = Array.from(panel.querySelectorAll("button")).filter((b) => b.getBoundingClientRect().width > 0);
          let minSide = 999;
          let minVert = 999;
          const violations = [];
          const flatShells = [];
          for (const btn of keys) {
            const br = btn.getBoundingClientRect();
            const spans = Array.from(btn.querySelectorAll(":scope > span")).filter(
              (s) => s.getBoundingClientRect().width > 0,
            );
            for (const sp of spans) {
              const sr = sp.getBoundingClientRect();
              const side = Math.min(sr.left - br.left, br.right - sr.right);
              const vert = Math.min(sr.top - br.top, br.bottom - sr.bottom);
              minSide = Math.min(minSide, side);
              minVert = Math.min(minVert, vert);
              if (side < 1.5 || vert < 2) {
                violations.push({
                  label: btn.getAttribute("aria-label"),
                  side: Math.round(side * 10) / 10,
                  vert: Math.round(vert * 10) / 10,
                });
              }
            }
            const cs = getComputedStyle(btn);
            if (Number.parseFloat(cs.borderRadius) === 0 || cs.boxShadow === "none") {
              flatShells.push(btn.textContent?.trim());
            }
          }
          return {
            found: true,
            panelRect: {
              left: Math.round(pr.left),
              right: Math.round(pr.right),
              width: Math.round(pr.width),
              vw: innerWidth,
            },
            keyCount: keys.length,
            minSidePx: Math.round(minSide * 10) / 10,
            minVertPx: Math.round(minVert * 10) / 10,
            violations: violations.slice(0, 10),
            flatShells,
          };
        });
        // Screenshot the last large role=group via element handle
        const handles = await page.$$('[role="group"]');
        for (let i = handles.length - 1; i >= 0; i--) {
          const n = await handles[i].evaluate((el) => el.querySelectorAll(":scope button").length);
          if (n > 20) {
            await handles[i].screenshot({ path: join(dir, `keyboard-${c.name}.png`) });
            break;
          }
        }
        const pass =
          m.found &&
          m.panelRect.left >= -1 &&
          m.panelRect.right <= m.panelRect.vw + 1 &&
          m.violations.length === 0 &&
          m.flatShells.length === 0;
        results.keyboard[c.name] = { ...m, pass: Boolean(pass) };
        await page.close();
      }
    }
  });

  persist();
  return results;
}

async function main() {
  if (!existsSync(join(DIST, "index.html"))) {
    throw new Error(
      "playground/dist missing — run `pnpm build && vite build playground` before `pnpm audit:responsive`",
    );
  }
  mkdirSync(OUT_DIR, { recursive: true });
  const rootRequire = createRequire(import.meta.url);
  const fromLighthouse = createRequire(rootRequire.resolve("lighthouse"));
  const puppeteerMod = fromLighthouse("puppeteer-core");
  const puppeteer = puppeteerMod.default ?? puppeteerMod;

  const server = await serveStatic(DIST);
  const port = server.address().port;
  const baseUrl = `http://127.0.0.1:${port}`;
  const browser = await puppeteer.launch({
    executablePath: browserPath(),
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });

  const started = Date.now();
  try {
    const routes = parseRoutes();
    console.log(`auditing ${routes.length} demo routes + home -> ${OUT_DIR}`);
    let special = {};
    let specialError = null;
    if (!SKIP_SPECIAL) {
      try {
        special = await runSpecialScenes(browser, baseUrl, routes, OUT_DIR);
      } catch (err) {
        specialError = String(err?.stack ?? err);
      }
    }
    await browser.close().catch(() => {});
    const sweep = ONLY_SPECIAL ? { summary: [], failures: [] } : await runSweep(null, baseUrl, routes, OUT_DIR);
    writeFileSync(join(OUT_DIR, "sweep.json"), JSON.stringify(sweep, null, 2));

    const report = {
      baseUrl: "(ephemeral static server)",
      durationMs: Date.now() - started,
      sweeps: sweep.summary,
      sweepFailures: sweep.failures,
      special: special,
      specialError: specialError,
    };
    writeFileSync(join(OUT_DIR, "report.json"), JSON.stringify(report, null, 2));

    const sweepIssueCount = sweep.failures.length;
    let specialFailCount = 0;
    const walk = (obj) => {
      if (!obj || typeof obj !== "object") return;
      if (typeof obj.pass === "boolean") {
        if (!obj.pass) specialFailCount += 1;
        return;
      }
      for (const v of Object.values(obj)) walk(v);
    };
    walk(special);
    if (special.__sceneErrors) specialFailCount += Object.keys(special.__sceneErrors).length;

    console.log("\n=== VISUAL AUDIT SUMMARY ===");
    for (const s of sweep.summary) {
      console.log(`  ${s.pass.padEnd(18)} ${s.checked} routes, issues on ${s.routesWithIssues}`);
    }
    console.log(`  sweep failing entries: ${sweepIssueCount}`);
    console.log(`  special scene checks failing: ${specialFailCount}`);
    console.log(`  report: ${join(OUT_DIR, "report.json")}`);
    process.exitCode = sweepIssueCount > 0 || specialFailCount > 0 ? 1 : 0;
  } finally {
    await browser.close().catch(() => {});
    server.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
