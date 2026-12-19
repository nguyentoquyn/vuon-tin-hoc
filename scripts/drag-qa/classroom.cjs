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
      const c = await browser.newContext({ viewport: { width, height: 900 } });
      const p = await c.newPage();
      p.setDefaultTimeout(4500);
      p.on("pageerror", (e) => console.log("ERROR", e.message));
      const l = (s) => p.locator(s).first();
      const check = async () =>
        assert(
          await p.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        );
      await p.goto(origin + "/bai-hoc/python-lap-trinh-co-ban/");
      if (await l("#class-tools").isVisible()) await l("#class-tools").click();
      await l(".teacher-view summary").click();
      await l("[data-mask]").click();
      assert(await l(".tv-answer").isHidden());
      await l("[data-clock]").click();
      await l("[role=timer]").waitFor();
      await l("[data-reset]").click();
      await l("#present").click();
      await l(".teacher-view #present").waitFor();
      await l(".teacher-view [data-jump]").waitFor();
      await l(".teacher-view [data-jump]").selectOption({index:2});
      assert.equal(await l(".teacher-view [data-jump]").inputValue(),"");
      assert.equal(await l(".teacher-view [data-arc]").getAttribute("stroke-dasharray"),"100 100");
      await check();
      await p.keyboard.press("Escape");
      await l(".actions #present").waitFor();
      await l(".lesson-share > a").click();
      await l(".plan-card li").waitFor();
      await l(".plan-card input").fill("Buổi 1 · Python");
      await l(".plan-add").click();
      await l('[aria-label^="Đưa xuống"]').click();
      await check();
      await l("[data-class-share]").click();
      await l(".class-share canvas").waitFor();
      const href = await l(".class-share input").inputValue();
      assert(href.includes("#v1&"));
      const draft = () =>
        p.evaluate(() => localStorage.getItem("vt-class-plan-1"));
      const saved = await draft();
      const student = await browser.newPage({
        viewport: { width, height: 850 },
      });
      await student.goto(href);
      await student.locator(".plan-card li").first().waitFor();
      assert.equal(await student.locator(".plan-card li").count(), 2);
      assert.equal(
        await student.locator(".plan-card h2").textContent(),
        "Buổi 1 · Python",
      );
      assert.equal(
        await student.evaluate(() => localStorage.getItem("vt-class-plan-1")),
        null,
      );
      await student.close();
      await p.reload();
      await l(".plan-card li").waitFor();
      assert.equal(await draft(), saved);
      await check();
      await p.goto(origin + "/bai-hoc/python-lap-trinh-co-ban/");
      await l("[data-done]").click();
      await p.evaluate(() =>
        localStorage.setItem(
          "vt-path:schedule:python-lap-trinh-co-ban",
          JSON.stringify({ due: 20000, stage: 0 }),
        ),
      );
      await p.goto(origin + "/");
      await l("[data-now]").click();
      await l("[data-recalled]").click();
      assert(await l("[data-recalled]").isHidden());
      assert.equal(
        await p.evaluate(
          () =>
            JSON.parse(
              localStorage.getItem("vt-path:schedule:python-lap-trinh-co-ban"),
            ).stage,
        ),
        1,
      );
      console.log(width, "OK");
      await c.close();
    }
  } finally {
    await browser.close();
    server.close();
  }
});
