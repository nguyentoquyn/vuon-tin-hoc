const { chromium } = require("playwright-core"),
  http = require("http"),
  fs = require("fs"),
  path = require("path");
const server = http.createServer((req, res) => {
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
    const ctx = await browser.newContext({
      viewport: { width: 360, height: 800 },
      isMobile: true,
      hasTouch: true,
    });
    const p = await ctx.newPage(),
      cdp = await ctx.newCDPSession(p);
    p.setDefaultTimeout(4500);
    const rows = [],
      origin = "http://127.0.0.1:" + server.address().port;
    const ids = fs
      .readdirSync("dist/mo-phong")
      .filter(
        (id) =>
          fs.existsSync("dist/mo-phong/" + id + "/index.html") &&
          /ve-editor|vt-sort-field/.test(
            fs.readFileSync("dist/mo-phong/" + id + "/index.html", "utf8"),
          ),
      );
    assert.equal(ids.length, 175);
    const special = {
      bfs: [".ge-map button", ".ge-map button:nth-of-type(4)"],
      "icpc-cay-lca-rmq-euler": ['[data-vtree="4"]', '[data-vtree="3"]'],
      "day-con-tang-dai-nhat": ['[data-dpe="0"]', '[data-dpe="1"]'],
      "icpc-giao-doan-thang-toa-do-nguyen": [
        ".xe-plane button",
        ".xe-plane button:nth-of-type(2)",
      ],
      "sparse-table-truy-van-tinh": ['[data-xe="0"]', '[data-xe="2"]'],
      "bfs-duong-di-tren-luoi": ['[data-xe="0"]', '[data-xe="1"]'],
      "hsg11-dem-so-khong-cuoi-giai-thua": [
        ".fe-bank button:nth-child(2)",
        ".fe-slots button",
      ],
      "tong-doan-bang-mang-tien-to": [".sqe-bank button", ".sqe-row button"],
      "ucln-euclid-vong-lap": [
        ".nme-pieces button:nth-child(2)",
        ".nme-targets button",
      ],
    };
    const sample = [
      ...Object.keys(special),
      "heap-hang-doi-uu-tien",
      "sap-xep-tron",
      "sap-xep-radix-lsd",
    ];
    const handlers = ["graph", "extra", "math"].map((n) =>
      require("./" + n + ".cjs"),
    );
    const [mode = "all", output = "fpsall", ...selected] =
      process.argv.slice(2);
    assert(/^[a-zA-Z0-9_-]+$/.test(output));
    const cases =
      mode === "sample" ? sample : mode === "repeat" ? selected : ids;
    assert(cases.length && cases.every((id) => ids.includes(id)));
    for (const id of cases) {
      const row = { id };
      try {
        await cdp.send("Emulation.setCPUThrottlingRate", { rate: 1 });
        await p.goto(origin + "/mo-phong/" + id + "/");
        await p.waitForFunction(
          () => !document.querySelector("astro-island[ssr]"),
        );
        const editor = p.locator(".ve-editor,.vt-sort-field").first();
        await editor.evaluate((el) => {
          el.scrollIntoView({ block: "center", behavior: "instant" });
          const s = document.querySelector(".vt-more select");
          s.value = "4";
          s.dispatchEvent(new Event("change", { bubbles: true }));
          window.begin = () =>
            new Promise((resolve) => {
              const times = [];
              function frame(t) {
                times.push(t);
                if (times.length === 1) resolve();
                window.token = requestAnimationFrame(frame);
              }
              window.end = () => {
                cancelAnimationFrame(window.token);
                const dt = times.slice(1).map((v, i) => v - times[i]);
                return {
                  fps: +(
                    (1000 * dt.length) /
                    (times.at(-1) - times[0])
                  ).toFixed(1),
                  slow: dt.filter((v) => v > 33.5).length,
                  max: Math.round(Math.max(...dt)),
                  frames: dt.length,
                };
              };
              requestAnimationFrame(frame);
            });
        });
        const input = p.locator(".lab-input textarea"),
          old = await input.inputValue();
        async function drag(a, b) {
          async function pt(l) {
            if (Array.isArray(l)) return l;
            const r = await (
              typeof l === "string" ? p.locator(l).first() : l
            ).boundingBox();
            return [r.x + r.width / 2, r.y + r.height / 2];
          }
          const [x, y] = await pt(a),
            [u, v] = await pt(b);
          await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
          await p.evaluate(() => window.begin());
          for (let i = 0; i <= 16; i++)
            await cdp.send("Input.dispatchTouchEvent", {
              type: i ? "touchMove" : "touchStart",
              touchPoints: [
                { x: x + ((u - x) * i) / 16, y: y + ((v - y) * i) / 16 },
              ],
            });
          await cdp.send("Input.dispatchTouchEvent", {
            type: "touchEnd",
            touchPoints: [],
          });
          await p.waitForTimeout(90);
          row.drag = await p.evaluate(() => window.end());
        }
        if (special[id]) await drag(...special[id]);
        else if (await p.locator(".se-work").count())
          await drag(".se-bank button", ".se-slots button");
        else if (await p.locator(".vt-sort-field").count())
          await drag(
            ".vt-sort-field button",
            ".vt-sort-field button:nth-child(3)",
          );
        else for (const fn of handlers) if (await fn(p, drag, id)) break;
        row.changed = old !== (await input.inputValue());
        row.play = await p.evaluate(async () => {
          const button = document.querySelector(".vt-play");
          button.scrollIntoView({ block: "center", behavior: "instant" });
          await window.begin();
          button.click();
          await new Promise((r) => setTimeout(r, 780));
          return {
            ...window.end(),
            steps: +document.querySelector(".vt-track input").value,
          };
        });
        if (!row.changed || !row.play.steps || !row.drag?.frames)
          throw Error("invalid");
      } catch (e) {
        row.error = e.message.slice(0, 120);
      }
      rows.push(row);
      if (row.error || rows.length % 10 === 0) console.log(rows.length, row);
      fs.writeFileSync(".astro/" + output + ".json", JSON.stringify(rows));
    }
    if (rows.some((r) => r.error)) process.exitCode = 1;
    console.log("ok", rows.filter((r) => !r.error).length);
  } finally {
    await browser.close();
    server.close();
  }
});
