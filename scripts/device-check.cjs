#!/usr/bin/env node
/*
 * Cross-device smoke test (Playwright emulation, not real hardware).
 * Usage: node scripts/device-check.cjs [baseUrl] [outDir]
 *   baseUrl defaults to http://localhost:3200, outDir to screenshots/devices
 * Checks per device and page: loads with HTTP 200, no console/page errors,
 * no horizontal overflow, and the back-to-top arrow appears and returns to top.
 */
const pw = require("playwright");
const fs = require("fs");
const path = require("path");

const base = process.argv[2] || "http://localhost:3200";
const outDir = process.argv[3] || path.join(__dirname, "..", "screenshots", "devices");
fs.mkdirSync(outDir, { recursive: true });

const D = pw.devices;
const targets = [
  { name: "Chrome desktop", engine: "chromium", opts: { viewport: { width: 1440, height: 900 } } },
  { name: "Firefox desktop", engine: "firefox", opts: { viewport: { width: 1440, height: 900 } } },
  { name: "Safari desktop (Mac)", engine: "webkit", opts: { viewport: { width: 1440, height: 900 } } },
  { name: "Android Pixel 7", engine: "chromium", opts: D["Pixel 7"] },
  { name: "Samsung Galaxy S9+", engine: "chromium", opts: D["Galaxy S9+"] },
  { name: "Small Samsung Galaxy S8 (360px)", engine: "chromium", opts: D["Galaxy S8"] },
  { name: "iPhone 15", engine: "webkit", opts: D["iPhone 15"] },
  { name: "iPhone SE (small)", engine: "webkit", opts: D["iPhone SE"] },
  { name: "iPad (gen 7)", engine: "webkit", opts: D["iPad (gen 7)"] },
];
const pages = ["/en", "/ru", "/he", "/ru/contact", "/ru/calculator"];

(async () => {
  const browsers = {};
  let failures = 0;
  for (const t of targets) {
    browsers[t.engine] ||= await pw[t.engine].launch();
    const ctx = await browsers[t.engine].newContext({ ...t.opts, reducedMotion: "reduce" });
    // Hide the cookie banner; ignore frames (e.g. the map iframe) where storage is not allowed.
    await ctx.addInitScript(() => { try { if (window === window.top) localStorage.setItem("dg-consent", "denied"); } catch {} });
    // The CSP has upgrade-insecure-requests; WebKit applies it even to http://localhost, so drop it for local runs only.
    if (base.startsWith("http://localhost")) {
      await ctx.route("**/*", async (route) => {
        if (route.request().resourceType() !== "document" || !route.request().url().startsWith(base)) return route.continue();
        const res = await route.fetch();
        const headers = { ...res.headers() };
        for (const k of Object.keys(headers)) if (k.toLowerCase() === "content-security-policy") headers[k] = headers[k].replace(/upgrade-insecure-requests;?\s*/i, "");
        return route.fulfill({ response: res, headers });
      });
    }
    const issues = [];
    for (const p of pages) {
      const page = await ctx.newPage();
      const errs = [];
      page.on("pageerror", (e) => errs.push(`pageerror: ${e.message}`));
      page.on("console", (m) => {
        if (m.type() === "error" && !/google|maps|gstatic|Failed to load resource/i.test(m.text())) errs.push(`console: ${m.text().slice(0, 160)}`);
      });
      const res = await page.goto(base + p, { waitUntil: "load" });
      await page.waitForTimeout(600);
      if (!res || res.status() !== 200) issues.push(`${p}: HTTP ${res && res.status()}`);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (overflow > 1) issues.push(`${p}: horizontal overflow ${overflow}px`);
      if (p === "/ru") {
        const slug = t.name.replace(/[^a-z0-9]+/gi, "-").toLowerCase();
        await page.screenshot({ path: path.join(outDir, `${slug}.png`) });
        const btn = page.locator("button[title]").filter({ has: page.locator("svg.lucide-arrow-up") });
        await page.evaluate(() => window.scrollTo(0, 2500));
        await page.waitForTimeout(500);
        if (!(await btn.isVisible())) issues.push(`${p}: back-to-top not visible after scroll`);
        else {
          // Use a real tap on touch devices (locator.click() mis-targets fixed elements in mobile emulation).
          const box = await btn.boundingBox();
          if (t.opts.hasTouch) await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
          else await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
          await page.waitForTimeout(1200);
          const y = await page.evaluate(() => window.scrollY);
          if (y > 5) issues.push(`${p}: back-to-top left page at scrollY=${y}`);
        }
      }
      for (const e of errs) issues.push(`${p}: ${e}`);
      await page.close();
    }
    await ctx.close();
    failures += issues.length;
    console.log(`${issues.length ? "FAIL" : "PASS"}  ${t.name}${issues.length ? "\n      " + issues.join("\n      ") : ""}`);
  }
  for (const b of Object.values(browsers)) await b.close();
  process.exit(failures ? 1 : 0);
})();
