/** Cold Chrome page loads against dist. Local gzip, no SW or WAN latency. */
const { chromium } = require("playwright-core");
const fs = require("node:fs");
const path = require("node:path");
const http = require("node:http");
const zlib = require("node:zlib");
const assert = require("node:assert/strict");

const root = path.resolve("dist");
const headers = fs.readFileSync("dist/_headers", "utf8")
  .split(/\r?\n\//)[0].trim().split(/\r?\n/).slice(1)
  .map(line => line.trim().split(/: (.*)/, 2));
const mime = {
  html:"text/html; charset=utf-8", css:"text/css", mjs:"text/javascript", js:"text/javascript",
  json:"application/json", wasm:"application/wasm", webmanifest:"application/manifest+json",
  svg:"image/svg+xml", webp:"image/webp", png:"image/png", woff2:"font/woff2"
};
const server = http.createServer((req, res) => {
  const route = new URL(req.url, "http://localhost").pathname;
  const file = path.resolve(root, "." + route + (route.endsWith("/") ? "index.html" : ""));
  if (!file.startsWith(root + path.sep) || !fs.statSync(file, {throwIfNoEntry:false})?.isFile()) {
    res.writeHead(404).end();
    return;
  }
  for (const [key, value] of headers) res.setHeader(key, value);
  const ext = path.extname(file).slice(1);
  res.setHeader("Content-Type", mime[ext] || "application/octet-stream");
  const stream = fs.createReadStream(file).on("error", () => res.destroy());
  if (/^(html|css|m?js|json|svg|webmanifest)$/.test(ext)) {
    res.setHeader("Content-Encoding", "gzip");
    stream.pipe(zlib.createGzip()).pipe(res);
  } else stream.pipe(res);
});

// Transfer ceilings in KiB cover document, scripts, fonts and visible artwork.
const scenarios = [
  ["/", ".welcome-tip [data-help]", 220],
  ["/thu-vien/", "#catalog-options select:enabled", 540],
  ["/bai-hoc/tim-kiem/", "#lesson-review", 230],
  ["/mo-phong/tim-kiem/", ".vt-play", 300],
  ["/game/", ".contest-door", 380],
  ["/game/arcade/?khu=thi&may=balo&man=1", ".ct-go", 500],
];
async function measure(browser, route, selector, budgetKiB) {
  const context = await browser.newContext({
    viewport: {width:360, height:800}, hasTouch:true, isMobile:true, serviceWorkers:"block"
  });
  try {
    const page = await context.newPage();
    page.setDefaultTimeout(20000);
    const client = await context.newCDPSession(page);
    await client.send("Emulation.setCPUThrottlingRate", {rate:4});
    await client.send("Emulation.setHardwareConcurrencyOverride", {hardwareConcurrency: 4});
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    page.on("response", r => { if (!r.ok()) errors.push(r.status() + " " + r.url()); });
    await page.addInitScript(() => {
      const metrics = window.__pageStats = {lcp:0, cls:0, longest:0, blocking:0, shifts:[]};
      let first = -Infinity, last = -Infinity, score = 0;
      function observe(type, record) {
        new PerformanceObserver(list => list.getEntries().forEach(record)).observe({type, buffered:true});
      }
      observe("largest-contentful-paint", e => metrics.lcp = Math.round(e.startTime));
      observe("longtask", e => {
        metrics.longest = Math.max(metrics.longest, e.duration);
        metrics.blocking += Math.max(0, e.duration - 50);
      });
      observe("layout-shift", e => {
        if (e.hadRecentInput) return;
        if (e.startTime - last > 1000 || e.startTime - first > 5000) {
          first = e.startTime;
          score = 0;
        }
        last = e.startTime;
        score += e.value;
        metrics.cls = Math.max(metrics.cls, score);
        if (e.value >= 0.005) metrics.shifts.push({
          ms:Math.round(e.startTime), score:+e.value.toFixed(4),
          nodes:e.sources.map(({node}) => node?.tagName + "." + (node?.getAttribute?.("class") || ""))
        });
      });
    });
    await page.goto("http://127.0.0.1:" + server.address().port + route);
    await page.waitForSelector(selector, {state:"attached"});
    await page.waitForFunction(() => !document.querySelector("astro-island[ssr][client=load]"));
    await page.evaluate(() => document.fonts.ready.then(() => null));
    await page.waitForTimeout(1000); // bounded post-hydration observation window
    const data = await page.evaluate(() => {
      const resources = [...performance.getEntriesByType("navigation"), ...performance.getEntriesByType("resource")];
      return {
        ...window.__pageStats,
        ...Object.fromEntries(["js","css"].map(ext => [ext+"KiB",
          Math.ceil(resources.filter(r => new URL(r.name).pathname.endsWith("."+ext))
            .reduce((n,r) => n + r.transferSize, 0) / 1024)])),
        cls: +window.__pageStats.cls.toFixed(4),
        fcp: Math.round(performance.getEntriesByName("first-contentful-paint")[0]?.startTime || 0),
        KiB: Math.ceil(resources.reduce((n,r) => n + r.transferSize, 0) / 1024),
        lite: document.documentElement.hasAttribute("data-lite"),
      };
    });
    return {route, ...data, budgetKiB, errors};
  } finally {
    await context.close();
  }
}

async function main() {
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  const browser = await chromium.launch({channel:"chrome", headless:true});
  const results = [];
  try {
    for (const scenario of scenarios) {
      const runs = [];
      const count = process.argv.includes("--median") ? 3 : 1;
      for (let i = 0; i < count; i++) runs.push(await measure(browser, ...scenario));
      const row = {...runs[0]};
      if (count > 1) {
        for (const key of ["fcp","lcp","cls","longest","blocking","KiB","jsKiB","cssKiB"])
          row[key] = runs.map(r => r[key]).sort((a,b) => a-b)[1];
        row.errors = runs.flatMap(r => r.errors);
        row.lite = runs.every(r => r.lite && r.fcp && r.lcp);
        row.samples = runs;
        delete row.shifts;
      }
      console.log(JSON.stringify(row));
      results.push(row);
    }
    fs.mkdirSync(".astro", {recursive:true});
    fs.writeFileSync(".astro/perf08.json", JSON.stringify(results,null,2));
    for (const row of results) {
      assert.deepEqual(row.errors, [], row.route);
      assert(row.lite && row.fcp > 0 && row.lcp > 0, row.route + " missing measurements or lite mode");
      assert(row.KiB <= row.budgetKiB, row.route + " transfer budget exceeded");
      assert(row.cls <= 0.1, row.route + " CLS > 0.1");
      assert(row.lcp <= 4000, row.route + " LCP > 4000ms");
    }
  } finally { await browser.close(); }
}
main().catch(e => { console.error(e); process.exitCode = 1; }).finally(() => server.close());
