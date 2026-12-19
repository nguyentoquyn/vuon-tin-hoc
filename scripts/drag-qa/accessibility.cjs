const { chromium } = require("playwright-core"),
  http = require("http"),
  fs = require("fs"),
  path = require("path");
const headers = fs.readFileSync("dist/_headers", "utf8").split("\n/")[0].split("\n").slice(1);
const server = http.createServer((req, res) => {
  for (const line of headers) {
    const [key, value] = line.trim().split(/: (.*)/, 2);
    res.setHeader(key, value);
  }
  let file = path.resolve("dist", "." + decodeURI(req.url.split("?")[0]));
  if (
    file !== path.resolve("dist") &&
    !file.startsWith(path.resolve("dist") + path.sep)
  )
    return res.end();
  if (fs.statSync(file, { throwIfNoEntry: false })?.isDirectory())
    file += "/index.html";
  res.setHeader(
    "Content-Type",
    {
      mjs: "text/javascript",
      html: "text/html",
      css: "text/css",
      js: "text/javascript",
      woff2: "font/woff2",
      svg: "image/svg+xml",
      json: "application/json",
      wasm: "application/wasm",
    }[file.split(".").pop()] || "application/octet-stream",
  );
  fs.createReadStream(file)
    .on("error", () => {
      res.statusCode = 404;
      res.end();
    })
    .pipe(res);
});
server.listen(0, "127.0.0.1", async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  const assert = require("node:assert/strict");
  try {
    const origin = "http://127.0.0.1:" + server.address().port;
    const urls = [
      "/",
      "/chuong-trinh/",
      "/thu-vien/",
      "/bai-hoc/tim-kiem/",
      "/luyen-python/", "/thi-thu/",
      "/cheatsheet/tim-kiem/",
      "/mo-phong/",
      "/mo-phong/bfs/",
      "/game/",
      "/game/arcade/?khu=thi&may=balo&man=1",
      "/tiet-hoc/",
      "/giao-vien/", "/dong-hanh/",
      "/ngoai-tuyen/",
      "/404.html",
      "/ban-do/", "/danh-gia/", "/data-studio/", "/doc-ma/",
      "/goc-hoc-tap/", "/ho-so/", "/logic-studio/", "/phan-vi-du/",
      "/phong-kham/", "/san-choi-python/", "/sql-studio/", "/tot-nghiep/", "/web-studio/",
    ];
    const rows = [];
    const smoke = await browser.newPage();
    await smoke.goto(origin);
    const worker = fs.readdirSync("dist/_astro").find(name => /^pythonTrace\.worker-.*\.js$/.test(name));
    assert(worker);
    const output = await smoke.evaluate(name => new Promise((resolve, reject) => {
      const w = new Worker("/_astro/" + name, {type:"module"});
      const timeout = setTimeout(() => reject(Error("Python timeout")), 30000);
      w.onerror = () => reject(Error("Worker failed"));
      w.onmessage = ({data}) => {
        if (data.type === "ready") return;
        clearTimeout(timeout);
        w.terminate();
        resolve(data);
      };
      w.postMessage({source:"print(12345)", stdin:""});
    }), worker);
    assert.equal(output.type, "result");
    assert.match(JSON.stringify(output.result), /12345/);
    await smoke.close();
    for (const width of process.argv.includes("--both") ? [320, 360, 1440] : [320]) {
      const c = await browser.newContext({
        viewport: { width, height: 900 },
        reducedMotion: "reduce",
      });
      if(width===1440) await c.addInitScript(()=>localStorage.setItem("vuon-tin-theme","light"));
      await Promise.all(
        [0, 1].map(async (j) => {
          const p = await c.newPage();
          await p.addInitScript({path: require.resolve("axe-core/axe.min.js")});
          const blocked = [];
          p.on("console", msg => {
            if (/content security policy/i.test(msg.text())) blocked.push(msg.text().slice(0,160));
          });
          p.setDefaultTimeout(10000);
          for (const url of urls.filter((_, i) => i % 2 === j)) {
            const res = await p.goto(origin + url);
            assert(res.ok(), url);
            await p.waitForFunction(
              () => !document.querySelector('astro-island[ssr][client="load"]'),
            );

            if(url.startsWith("/game/arcade/"))await p.waitForSelector(".ct-best",{state:"attached"});
            const result = await p.evaluate(async () =>
              (
                await axe.run(document, {
                  runOnly: {
                    type: "tag",
                    values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
                  },
                })
              ).violations.map((v) => [
                v.id,
                v.nodes.length,
                v.nodes.slice(0, 3).map((n) => [n.target, n.failureSummary]),
              ]),
            );
            const overflow = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
            if (overflow > 1) result.push(["overflow", overflow]);
            console.log(
              width,
              url,
              result.map((r) => r[0] + ":" + r[1]).join(" "),
            );
            rows.push({ width, url, result });
            assert.deepEqual(blocked, [], url + " " + blocked.join("\n"));
            fs.writeFileSync(".astro/accessibility.json", JSON.stringify(rows));
          }
        }),
      );
      await c.close();
    }
    if (rows.some((r) => r.result.length)) process.exitCode = 1;
  } finally {
    await browser.close();
    server.close();
  }
});
