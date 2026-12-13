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
    const origin = "http://127.0.0.1:" + server.address().port;
    for (const width of [360, 820, 1440]) {
      const c = await browser.newContext({
        viewport: { width, height: 900 },
        hasTouch: width < 1000,
      });
      const p = await c.newPage();
      p.setDefaultTimeout(5500);
      p.on("pageerror", (e) => console.log("ERROR", e.message));
      const l = (s) => p.locator(s).first();
      const check = async () =>
        assert(
          await p.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        );
      await p.goto(origin + "/chuong-trinh/#lo-trinh");
      await l("[data-goal=python] summary").click();
      await check();
      assert.equal(await p.locator("[data-step]").count(), 62);
      await l("[data-goal=python] [data-continue]").click();
      await l("[data-path-head]").waitFor();
      await l("[data-done]").click();
      await p.reload();
      await l("[data-done]").waitFor();
      assert.match(await l("[data-done]").innerText(), /Bỏ dấu/);
      await check();
      await p.goto(origin + "/");
      assert.match(
        await l(".j-home").getAttribute("href"),
        /python-kiem-tra-du-lieu-nhap/,
      );
      await l(".j-home").click();
      await l("[data-later]").click();
      await p.goto(origin + "/");
      await l("[data-queue] summary").click();
      await l("[data-queue] a").click();
      await l("[data-later]").waitFor();
      assert.match(await l("[data-later]").innerText(), /Bỏ nhắc/);
      await p.goto(origin + "/bai-hoc/tim-kiem/");
      await l("[data-launch=game]").click();
      await l("[data-switch]").click();
      await p.waitForFunction(() =>
        document
          .querySelector("[data-status]")
          .textContent.includes("Game và mô phỏng"),
      );
      await check();
      await p.goto(origin + "/bai-hoc/a-star-tim-duong-heuristic/");
      await l("#lesson-review .go").click();
      const flip = async (label) => {
        await l("#lesson-review .answers button").click();
        await p.getByRole("button", { name: label, exact: true }).click();
      };
      await flip("Cần ôn lại");
      assert.match(await l("[data-later]").innerText(), /Bỏ nhắc/);
      await l("#lesson-review .go").click();
      await flip("Đã hiểu");
      assert.match(await l("[data-done]").innerText(), /Bỏ dấu/);
      console.log(width, "OK");
      await c.close();
    }
  } finally {
    await browser.close();
    server.close();
  }
});
